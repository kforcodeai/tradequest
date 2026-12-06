#!/usr/bin/env python3
"""Download public pilot sources to immutable objects. No credentials or orders."""
from __future__ import annotations
import argparse
import concurrent.futures
import datetime as dt
import hashlib
import json
from pathlib import Path
import time
import urllib.error
import urllib.parse
import urllib.request

BASE = Path(__file__).resolve().parents[1]
SOURCES = BASE / "sources/market-pilot"


def fetch(url: str, *, refresh=False) -> dict:
    key = hashlib.sha256(url.encode()).hexdigest()
    record_path = SOURCES / "requests" / (key + ".json")
    if record_path.exists() and not refresh:
        record = json.loads(record_path.read_text())
        if record.get("sha256"):
            assert hashlib.sha256((SOURCES / record["object_path"]).read_bytes()).hexdigest() == record["sha256"]
        return record
    for path in (SOURCES / "objects", SOURCES / "requests"):
        path.mkdir(parents=True, exist_ok=True)
    record = {"url": url, "captured_at": dt.datetime.now(dt.timezone.utc).isoformat(), "rights_status": "UNVERIFIED"}
    data = None
    try:
        request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "*/*"})
        with urllib.request.urlopen(request, timeout=25) as response:
            data = response.read()
            record.update(status=response.status, final_url=response.url, content_type=response.headers.get("Content-Type"))
    except urllib.error.HTTPError as exc:
        data = exc.read()
        record.update(status=exc.code, error=str(exc))
    except Exception as exc:
        record.update(status="NETWORK_ERROR", error=str(exc))
    if data is not None:
        sha = hashlib.sha256(data).hexdigest()
        object_path = SOURCES / "objects" / sha
        if not object_path.exists():
            object_path.write_bytes(data)
        record.update(sha256=sha, bytes=len(data), object_path="objects/" + sha)
    if record_path.exists():
        prior = record_path.with_name(record_path.stem + "." + str(time.time_ns()) + ".json")
        record_path.rename(prior)
    record_path.write_text(json.dumps(record, indent=2) + "\n")
    return record


def price_url(symbol, interval="1d", start="2023-01-01", end="2025-07-01"):
    epoch = lambda date: int(dt.datetime.fromisoformat(date).replace(tzinfo=dt.timezone.utc).timestamp())
    query = urllib.parse.urlencode({"period1": epoch(start), "period2": epoch(end), "interval": interval, "events": "div,splits"})
    return "https://query1.finance.yahoo.com/v8/finance/chart/" + urllib.parse.quote(symbol) + "?" + query


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--refresh", action="store_true")
    args = parser.parse_args()
    seeds = json.loads((BASE / "pilot-seeds.json").read_text())
    tasks = {s["event_url"]: "event:" + s["id"] for s in seeds["events"]}
    for symbol in sorted({s["price_symbol"] for s in seeds["events"]} | {"^NSEI"}):
        tasks[price_url(symbol)] = "prices:" + symbol
    records = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        jobs = {pool.submit(fetch, url, refresh=args.refresh): (url, kind) for url, kind in tasks.items()}
        for job in concurrent.futures.as_completed(jobs):
            url, kind = jobs[job]
            record = job.result()
            records.append({"purpose": kind, **record})
            print(json.dumps({"purpose": kind, "status": record["status"], "bytes": record.get("bytes", 0)}), flush=True)
    manifest = {"collected_on": "2026-11-09", "profile_sha256": hashlib.sha256((BASE / "pilot-profile.json").read_bytes()).hexdigest(),
                "seed_sha256": hashlib.sha256((BASE / "pilot-seeds.json").read_bytes()).hexdigest(), "requests": sorted(records, key=lambda r: r["url"])}
    (SOURCES / "collection-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")


if __name__ == "__main__":
    main()
