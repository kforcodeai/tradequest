#!/usr/bin/env python3
"""Normalize cached vendor history and collect primary NSE daily archives.

Preparation and price reconciliation only; does not select a different strategy.
Use --nse to download public archives, otherwise cached inputs only.
"""
from __future__ import annotations
import argparse
import collections
import concurrent.futures
import csv
import datetime as dt
import importlib.util
import io
import json
from pathlib import Path
import zipfile
from zoneinfo import ZoneInfo

BASE = Path(__file__).resolve().parents[1]
SOURCE = BASE / "sources/market-pilot"


def module(name, file):
    spec = importlib.util.spec_from_file_location(name, BASE / "tools" / file)
    value = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(value)
    return value


def vendor_data():
    manifest = json.loads((SOURCE / "collection-manifest.json").read_text())
    result = {}
    for row in manifest["requests"]:
        if not row["purpose"].startswith("prices:") or row["status"] != 200:
            continue
        symbol = row["purpose"].split(":", 1)[1]
        raw = json.loads((SOURCE / row["object_path"]).read_text())["chart"]["result"][0]
        quote = raw["indicators"]["quote"][0]
        date = lambda epoch: dt.datetime.fromtimestamp(epoch, ZoneInfo("Asia/Kolkata")).date().isoformat()
        bars = []
        for i, timestamp in enumerate(raw["timestamp"]):
            if any(quote[k][i] is None for k in ("open", "high", "low", "close")):
                continue
            bars.append({"date": date(timestamp), **{k: quote[k][i] for k in ("open", "high", "low", "close", "volume")},
                         "artifact_sha": row["sha256"], "source_url": row["url"], "price_basis": "VENDOR_AS_RETURNED"})
        result[symbol] = {"bars": bars, "dividends": {date(x["date"]): x["amount"] for x in raw.get("events", {}).get("dividends", {}).values()},
                          "splits": [date(x["date"]) for x in raw.get("events", {}).get("splits", {}).values()]}
    return result


def nse_url(date):
    day = dt.date.fromisoformat(date)
    if date >= "2024-07-08":
        return f"https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_{day:%Y%m%d}_F_0000.csv.zip"
    return f"https://nsearchives.nseindia.com/content/historical/EQUITIES/{day:%Y}/{day:%b}/cm{day:%d%b%Y}bhav.csv.zip".replace(day.strftime("%b"), day.strftime("%b").upper())


def nse_rows(record, date, symbols):
    raw = (SOURCE / record["object_path"]).read_bytes()
    if raw.startswith(b"PK"):
        archive = zipfile.ZipFile(io.BytesIO(raw))
        raw = archive.read(next(n for n in archive.namelist() if n.lower().endswith(".csv")))
    output = []
    for untrimmed in csv.DictReader(io.StringIO(raw.decode("utf-8-sig"))):
        row = {k.strip(): v.strip() if v else v for k, v in untrimmed.items() if k}
        symbol = row.get("SYMBOL", row.get("TckrSymb"))
        series = row.get("SERIES", row.get("SctySrs"))
        if symbol not in symbols or series != "EQ":
            continue
        fields = {"open": ("OPEN", "OpnPric", "OPEN_PRICE"), "high": ("HIGH", "HghPric", "HIGH_PRICE"),
                  "low": ("LOW", "LwPric", "LOW_PRICE"), "close": ("CLOSE", "ClsPric", "CLOSE_PRICE"),
                  "volume": ("TOTTRDQTY", "TtlTradgVol", "TTL_TRD_QNTY")}
        bar = {"date": date, "symbol": symbol, "isin": row.get("ISIN"), "series": series,
               "artifact_sha": record["sha256"], "source_url": record["url"], "price_basis": "NSE_CONTEMPORANEOUS_RAW"}
        for field, choices in fields.items():
            bar[field] = float(next(row[k] for k in choices if k in row))
        assert 0 < bar["low"] <= min(bar["open"], bar["close"]) <= max(bar["open"], bar["close"]) <= bar["high"], (date, symbol)
        assert bar["volume"] >= 0
        output.append(bar)
    return output


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--nse", action="store_true")
    args = parser.parse_args()
    collector = module("collector", "collect_pilot_sources.py")
    replay = module("replay", "pilot_replay.py")
    profile = json.loads((BASE / "pilot-profile.json").read_text())
    seeds = json.loads((BASE / "pilot-seeds.json").read_text())["events"]
    data = vendor_data()
    results, ambiguous, dates = [], [], set()
    for seed in seeds:
        vendor = data[seed["price_symbol"]]
        out = replay.replay(seed, vendor["bars"], profile, vendor["dividends"], set(vendor["splits"]))
        results.append({k: v for k, v in out.items() if k != "bars"})
        d0 = next(i for i, b in enumerate(vendor["bars"]) if b["date"] > seed["event_date"])
        stop = d0 + 34 if out["classification"] != "NO_SETUP" else d0 + 1
        dates.update(b["date"] for b in vendor["bars"][d0-1:stop])
        audit = replay.ambiguous_sequence(seed, vendor["bars"], profile)
        if audit:
            ambiguous.append({k: v for k, v in audit.items() if k != "bars"})
            dates.update(b["date"] for b in vendor["bars"][d0-1:d0+17])
    (SOURCE / "vendor-normalized.json").write_text(json.dumps(data, indent=2) + "\n")
    (SOURCE / "preliminary-vendor-screen.json").write_text(json.dumps({"warning": "VENDOR_SCREEN_ONLY_NOT_FINAL_NSE_RAW_REPLAY",
         "results": results, "ambiguous_sequences": ambiguous, "nse_dates_to_fetch": sorted(dates)}, indent=2) + "\n")
    print("Vendor screen", dict(collections.Counter(x["classification"] for x in results)), flush=True)
    print("Sequence-audit candidates", [(a["event_id"], a["date"]) for a in ambiguous], flush=True)
    if not args.nse:
        return
    symbols = {s["symbol"] for s in seeds}
    records, bars = [], []

    def get_date(date):
        record = collector.fetch(nse_url(date))
        if record["status"] != 200:
            # Documented public alternate report, no auth/access-control bypass.
            day = dt.date.fromisoformat(date)
            alternate = collector.fetch(f"https://nsearchives.nseindia.com/products/content/sec_bhavdata_full_{day:%d%m%Y}.csv")
            record = alternate if alternate["status"] == 200 else record
        return date, record

    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        jobs = [pool.submit(get_date, date) for date in sorted(dates)]
        for i, future in enumerate(concurrent.futures.as_completed(jobs), 1):
            date, record = future.result()
            records.append({"date": date, **record})
            if record["status"] == 200:
                bars.extend(nse_rows(record, date, symbols))
            if i % 20 == 0 or record["status"] != 200 or i == len(jobs):
                print(json.dumps({"completed": i, "total": len(jobs), "date": date, "status": record["status"], "bars": len(bars)}), flush=True)
    (SOURCE / "nse-collection-manifest.json").write_text(json.dumps({"records": sorted(records, key=lambda x: x["date"]),
         "bars": sorted(bars, key=lambda x: (x["symbol"], x["date"]))}, indent=2) + "\n")


if __name__ == "__main__":
    main()
