#!/usr/bin/env python3
"""Build an append-only persistent casebook from cached real evidence.

No network unless --collect-audit is supplied. No broker/order API integration.
Daily fills are explicitly hypothetical open/stop proxies, not actual executions.
"""
from __future__ import annotations
import argparse
import collections
import datetime as dt
import hashlib
import importlib.util
import json
from pathlib import Path
import sqlite3
from zoneinfo import ZoneInfo

BASE = Path(__file__).resolve().parents[1]
SOURCE = BASE / "sources/market-pilot"
DATA = BASE / "data"
DATABASE = DATA / "delayed_ep.sqlite"
TZ = ZoneInfo("Asia/Kolkata")


def load_module(name, filename):
    spec = importlib.util.spec_from_file_location(name, BASE / "tools" / filename)
    value = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(value)
    return value


def canonical(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"))


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def mu(value):
    return round(value * 1000000)


def timestamp(date, clock):
    return int(dt.datetime.fromisoformat(date + "T" + clock).replace(tzinfo=TZ).timestamp())


def insert(db, table, **values):
    db.execute(f"INSERT INTO {table} ({','.join(values)}) VALUES ({','.join('?' for _ in values)})", tuple(values.values()))


def normalized_inputs():
    engine = load_module("engine", "pilot_replay.py")
    profile = json.loads((BASE / "pilot-profile.json").read_text())
    seeds = json.loads((BASE / "pilot-seeds.json").read_text())["events"]
    vendor = json.loads((SOURCE / "vendor-normalized.json").read_text())
    primary = json.loads((SOURCE / "nse-collection-manifest.json").read_text())
    bars = collections.defaultdict(list)
    for bar in primary["bars"]:
        bars[bar["symbol"]].append(bar)
    for rows in bars.values():
        rows.sort(key=lambda b: b["date"])
    results = []
    for seed in seeds:
        market = bars[seed["symbol"]]
        v = vendor[seed["price_symbol"]]
        vmap = {b["date"]: b for b in v["bars"]}
        comparisons = [b["close"] / vmap[b["date"]]["close"] for b in market if b["date"] in vmap
            and abs((dt.date.fromisoformat(b["date"]) - dt.date.fromisoformat(seed["event_date"])).days) < 30]
        factor = sorted(comparisons)[len(comparisons) // 2]
        dividend = {date: amount * factor for date, amount in v["dividends"].items()}
        result = engine.replay(seed, market, profile, dividend, set(v["splits"]))
        result.pop("bars")
        result["vendor_price_scale_factor"] = factor
        result["source_event"] = seed
        result["price_basis"] = "NSE_CONTEMPORANEOUS_RAW"
        result["cost_basis"] = profile["cost_model"]["name"]
        result["fill_qualification"] = "SIMULATED_UNVERIFIED_OPEN_AND_STOP_PROXIES"
        # Verify all required observed vendor-calendar sessions are represented.
        if result.get("response_date"):
            d0 = next(i for i, b in enumerate(v["bars"]) if b["date"] > seed["event_date"])
            if result["response_date"] != v["bars"][d0]["date"]:
                result.update(classification="DATA_MISSING", reason="FIRST_EXPECTED_RESPONSE_SESSION_MISSING", trades=[], trace=[])
            final = result["trades"][0].get("exit_date") if result["trades"] else None
            if not final and result["classification"] in ("NON_TRIGGER", "BLOCKED"):
                final = v["bars"][d0 + profile["confirmation"]["last_session_offset_from_response"]]["date"]
            if result["classification"] == "NO_SETUP":
                final = v["bars"][d0]["date"]
            if final:
                expected = {b["date"] for b in v["bars"][d0-1:] if b["date"] <= final}
                missing = sorted(expected - {b["date"] for b in market})
                if missing:
                    result.update(classification="DATA_MISSING", reason="MISSING_EXPECTED_INSTRUMENT_SESSIONS", missing_sessions=missing,
                                  trades=[], trace=[])
        results.append(result)
    return profile, seeds, vendor, primary, bars, results


def select_daily(results):
    selected = []
    for category in ("WINNER", "LOSER", "NON_TRIGGER", "BLOCKED"):
        rows = sorted((r for r in results if r["classification"] == category), key=lambda r: (r["event_date"], r["symbol"]))
        if len(rows) < 2:
            raise ValueError(f"Need two genuine {category} examples; only {len(rows)} available. Do not change thresholds to fill a quota.")
        selected.extend(r["event_id"] for r in rows[:2])
    return set(selected)


def make_audits(seeds, results, selected, bars, profile, collect):
    collector = load_module("collector", "collect_pilot_sources.py")
    engine = load_module("engine_audit", "pilot_replay.py")
    seed_map = {s["id"]: s for s in seeds}
    plans = []
    # Prefer a true ambiguous trigger/stop candle, then an independent stop-fill audit.
    for seed in sorted(seeds, key=lambda s: (s["event_date"], s["symbol"])):
        if seed["id"] in selected:
            continue
        finding = engine.ambiguous_sequence(seed, bars[seed["symbol"]], profile)
        if finding:
            plans.append({"event_id": seed["id"], "date": finding["date"], "reason": finding["reason"], "sequence": finding})
            break
    used_issuers = {seed_map[x["event_id"]]["symbol"] for x in plans}
    for result in sorted(results, key=lambda r: (r["event_date"], r["symbol"])):
        if result["event_id"] in selected or result["symbol"] in used_issuers or not result["trades"]:
            continue
        plans.append({"event_id": result["event_id"], "date": result["trades"][0]["exit_date"],
                      "reason": "INTRADAY_STOP_EXECUTION_NOT_VERIFIED"})
        break
    if len(plans) != 2:
        raise ValueError("Two distinct data-audit candidates have not been established")
    audits = []
    for plan in plans:
        day = dt.date.fromisoformat(plan["date"])
        url = collector.price_url(seed_map[plan["event_id"]]["price_symbol"], "1m", day.isoformat(), (day+dt.timedelta(days=1)).isoformat())
        cache = SOURCE / "requests" / (hashlib.sha256(url.encode()).hexdigest()+".json")
        if not cache.exists() and not collect:
            raise ValueError("Audit request not cached; run with --collect-audit")
        request = collector.fetch(url)
        if request["status"] == 200:
            raise ValueError("Intraday data returned successfully: resolve the audit, do not label it missing")
        if request["status"] != 422:
            raise ValueError("Unexpected source failure requires inspection; not automatically classified as unavailable historical data")
        error = json.loads((SOURCE / request["object_path"]).read_text())["chart"]["error"]
        if "last 30 days" not in error["description"]:
            raise ValueError("Source error did not establish the expected historical coverage gap")
        plan.update(request=request, classification="DATA_MISSING", outcome="UNKNOWN",
                    profile_id="DEP-CASEBOOK-DATA-QUALIFICATION-1", source_error=error["description"])
        if "sequence" in plan:
            plan["sequence"].pop("bars", None)
        audits.append(plan)
    return audits


def build(collect=False):
    profile, seeds, vendor, primary, bars, results = normalized_inputs()
    selected = select_daily(results)
    audits = make_audits(seeds, results, selected, bars, profile, collect)
    (SOURCE / "data-audits.json").write_text(json.dumps(audits, indent=2)+"\n")
    auth = {r["event_id"]: r for r in json.loads((SOURCE / "event-authentication.json").read_text())}
    assert all(auth[s["id"]]["status"] == "DATE_VERIFIED_PRIMARY_SOURCE" for s in seeds)
    pinned_files = [BASE / n for n in ("schema.sql", "pilot-schema.sql", "pilot-profile.json", "pilot-data-audit-profile.json", "pilot-seeds.json")]
    pinned_files += [BASE / "tools" / n for n in ("pilot_replay.py", "build_pilot_database.py", "prepare_pilot.py", "authenticate_pilot_events.py", "collect_pilot_sources.py")]
    pinned_files += [SOURCE / n for n in ("collection-manifest.json", "event-authentication.json", "vendor-normalized.json", "nse-collection-manifest.json", "data-audits.json")]
    release_spec = {"created_on": "2026-11-09", "research_only": True, "inputs": {str(p.relative_to(BASE)): sha(p) for p in pinned_files},
                    "population": f"{len(seeds)} manually discovered earnings seeds; outcome-selected case examples; not unbiased validation",
                    "execution_clock": "Close planning; open-only review after the following opening print; hypothetical adverse open proxy. No contemporaneous post-open quote verified.",
                    "completed_bar_review_time_IST": "23:59:59; conservative end-of-day bucket, including special-session dates",
                    "selection": {"daily": sorted(selected), "data_audits": [a["event_id"] for a in audits]},
                    "limitations": ["Proxy friction, not certified historical tariff", "No queue/circuit sellability proof", "No funded multi-stock portfolio",
                                    "Reconstructed daily timing, not original collector receipts", "Dividend amounts from vendor actions after unit reconciliation"]}
    release_hash = hashlib.sha256(canonical(release_spec).encode()).hexdigest()
    release = "pilot-" + release_hash[:20]
    DATA.mkdir(exist_ok=True)
    release_path = DATA / (release + ".json")
    release_path.write_text(json.dumps(release_spec, indent=2)+"\n")
    db = sqlite3.connect(DATABASE)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys=ON")
    if not db.execute("SELECT name FROM sqlite_master WHERE name='schema_meta'").fetchone():
        db.executescript((BASE / "schema.sql").read_text())
    db.executescript((BASE / "pilot-schema.sql").read_text())
    if db.execute("SELECT 1 FROM pilot_build WHERE release_id=?", (release,)).fetchone():
        db.close()
        print("Existing identical release retained:", release)
        return release
    now = int(dt.datetime.now(dt.timezone.utc).timestamp())
    db.execute("BEGIN")
    artifacts = {}

    def artifact(path, kind, source="LOCAL_RESEARCH", origin=None, captured=None):
        digest = sha(path)
        ident = "a-" + digest
        db.execute("INSERT OR IGNORE INTO artifact VALUES (?,?,?,?,?,?,?,?)", (ident, kind, source, origin or str(path.relative_to(BASE)),
            str(path.relative_to(BASE)), captured or now, digest, "UNVERIFIED"))
        artifacts[digest] = ident
        return ident

    for path in pinned_files:
        artifact(path, "PINNED_INPUT")
    manifest_id = artifact(release_path, "DATASET_MANIFEST")
    # Preserve raw requests, including failed accesses, with separate attempt records.
    for request_file in sorted((SOURCE / "requests").glob("*.json")):
        request = json.loads(request_file.read_text())
        obj = SOURCE / request["object_path"] if request.get("object_path") else None
        aid = artifact(obj, "RAW_HTTP_PAYLOAD", "PUBLIC_SOURCE", request["url"],
                       int(dt.datetime.fromisoformat(request["captured_at"]).timestamp())) if obj else None
        db.execute("INSERT OR IGNORE INTO source_attempt VALUES (?,?,?,?,?,?)", ("req-" + sha(request_file), request["url"],
            request["captured_at"], str(request["status"]), aid, request.get("error")))
    for info in auth.values():
        artifact(SOURCE / info["object_path"], info["capture_kind"], "PRIMARY_COMPANY_OR_EXCHANGE", info["url"])
    insert(db, "dataset_release", id=release, manifest_artifact_id=manifest_id, status="DRAFT",
           population_spec_artifact_id=artifacts[sha(BASE/"pilot-seeds.json")], coverage_artifact_id=artifacts[sha(SOURCE/"nse-collection-manifest.json")],
           price_basis="NSE_CONTEMPORANEOUS_RAW", created_at=now)
    for aid in sorted(set(artifacts.values())):
        insert(db, "dataset_artifact", release_id=release, artifact_id=aid, role="FROZEN_RESEARCH_INPUT")
    db.execute("UPDATE dataset_release SET status='FROZEN' WHERE id=?", (release,))
    for seed in seeds:
        symbol = seed["symbol"]
        db.execute("INSERT OR IGNORE INTO issuer VALUES (?,?)", (symbol, seed["name"]))
        isins = {b.get("isin") for b in bars[symbol] if b.get("isin")}
        db.execute("INSERT OR IGNORE INTO instrument VALUES (?,?,?,?,?,?)", (symbol, symbol, "NSE", sorted(isins)[0] if len(isins)==1 else None, "ORDINARY_CASH_EQUITY", "INR"))
        db.execute("INSERT OR IGNORE INTO catalyst_event VALUES (?,?,?,?,?)", (seed["id"], symbol, "EARNINGS", None, "SELECTED_SOURCE_EXAMPLE"))
        info = auth[seed["id"]]
        event_version = seed["id"] + "-v1"
        db.execute("INSERT OR IGNORE INTO event_version VALUES (?,?,?,?,?,?,?,?,?)", (event_version, seed["id"], 1,
            artifacts[info["sha256"]], None, timestamp(seed["event_date"], "23:59:59"), "RECONSTRUCTED_CONSERVATIVE", now, None))
    for bar in primary["bars"]:
        insert(db, "market_bar", release_id=release, instrument_id=bar["symbol"], date=bar["date"], provider="NSE_ARCHIVE",
            artifact_id=artifacts[bar["artifact_sha"]], open_mu=mu(bar["open"]), high_mu=mu(bar["high"]), low_mu=mu(bar["low"]),
            close_mu=mu(bar["close"]), volume=round(bar["volume"]), isin=bar.get("isin"))
    profiles = [(profile["profile_id"], profile["family"], BASE/"pilot-profile.json"),
                ("DEP-CASEBOOK-DATA-QUALIFICATION-1", "DATA_QUALIFICATION", BASE/"pilot-data-audit-profile.json")]
    run_ids = []
    for pid, family, path in profiles:
        versioned = pid + "-" + sha(path)[:12]
        db.execute("INSERT OR IGNORE INTO strategy_profile VALUES (?,?,?,?,?,?)", (versioned, family, "FROZEN", artifacts[sha(path)], "[]", 1))
        experiment = release + "-" + family
        insert(db, "experiment", id=experiment, release_id=release, profile_id=versioned, protocol_artifact_id=manifest_id,
            research_policy_artifact_id=artifacts[sha(path)], fill_cost_artifact_id=artifacts[sha(BASE/"pilot-profile.json")],
            registered_at=now, trial_budget=1, final_holdout_status="SEALED")
        run_id = experiment + "-run"
        insert(db, "research_run", id=run_id, experiment_id=experiment, fold="DISCOVERY", status="RUNNING", availability_mode="RECONSTRUCTED",
            code_sha=sha(BASE/"tools/pilot_replay.py"), started_at=now, execution_mode="OFFLINE_RESEARCH")
        run_ids.append(run_id)
    daily_run, audit_run = run_ids
    benchmark = vendor["^NSEI"]["bars"]
    seed_map = {s["id"]: s for s in seeds}
    result_map = {r["event_id"]: r for r in results}

    def snapshot_decision(cohort, event, symbol, date, kind, values, ident, opening=False):
        knowledge = timestamp(date, "09:15:01" if opening else "23:59:59")
        history = [b for b in benchmark if b["date"] < date or (b["date"] == date and not opening)]
        regime = "INSUFFICIENT_BENCHMARK_HISTORY"
        if len(history) >= 20:
            regime = "ABOVE_TRAILING_20_SESSION_MEAN" if history[-1]["close"] >= sum(b["close"] for b in history[-20:])/20 else "BELOW_TRAILING_20_SESSION_MEAN"
        response = result_map.get(event, {})
        initial = max(response.get("response_return", -1), response.get("opening_gap", -1))
        feature = {**values, "market_regime": regime, "price_observation": "OPEN_ONLY" if opening else "COMPLETED_DAILY_BAR",
                   "availability_basis": "RECONSTRUCTED", "response_return":response.get("response_return"),
                   "opening_gap":response.get("opening_gap"), "initial_response_bucket": "AT_OR_ABOVE_2_PERCENT" if initial >= .02 else "BELOW_2_PERCENT"}
        snapshot_id = ident + "-features"
        insert(db, "feature_snapshot", id=snapshot_id, release_id=release, instrument_id=symbol, event_version_id=event+"-v1",
            observed_through=knowledge, input_available_at=knowledge, computed_at=now, code_sha=sha(BASE/"tools/pilot_replay.py"),
            input_manifest_artifact_id=manifest_id, values_json=canonical(feature))
        insert(db, "decision", id=ident, cohort_id=cohort, feature_snapshot_id=snapshot_id, decision_at=knowledge, kind=kind,
            reason=values.get("reason", "PILOT_"+kind))
        return ident, knowledge

    for result in results:
        event, symbol = result["event_id"], result["symbol"]
        cohort = daily_run + "-" + event
        category = result["classification"]
        terminal = {"WINNER":"TRADED", "LOSER":"TRADED", "BREAKEVEN":"TRADED", "NON_TRIGGER":"NO_TRIGGER", "NO_SETUP":"NO_SETUP",
                    "BLOCKED":"BLOCKED", "CENSORED":"CENSORED", "DATA_MISSING":"DATA_MISSING"}[category]
        insert(db, "cohort_member", id=cohort, run_id=daily_run, instrument_id=symbol, event_id=event, event_version_id=event+"-v1",
            family=profile["family"], eligibility="UNKNOWN" if category=="DATA_MISSING" else "EXCLUDED" if category=="NO_SETUP" else "ELIGIBLE",
            terminal_status=terminal, reason=result["reason"])
        trails = []
        for i, step in enumerate(result["trace"]):
            if step["kind"] not in ("WATCH", "TRAIL"):
                continue
            dec, at = snapshot_decision(cohort, event, symbol, step["date"], step["kind"], step, cohort+f"-d{i}")
            if step["kind"] == "TRAIL":
                trails.append((step, dec, at))
        if not result["trace"] and result.get("response_date"):
            snapshot_decision(cohort, event, symbol, result["response_date"], "SKIP",
                {"reason":result["reason"], "response_return":result["response_return"], "opening_gap":result["opening_gap"]}, cohort+"-gate")
        if category == "BLOCKED":
            day = result["entry_candidate_date"]
            opening = next(b["open"] for b in bars[symbol] if b["date"]==day)
            snapshot_decision(cohort, event, symbol, day, "SKIP", {"reason":result["reason"], "observed_open":opening,
                "maximum_fill":result["maximum_fill"], "prior_base_low":result["base_low"]}, cohort+"-blocked", opening=True)
        observed = bool(result["trades"] and result["trades"][0].get("exit_date")) and category in ("WINNER","LOSER","BREAKEVEN")
        net_mu, risk_mu = None, None
        if observed:
            trade = result["trades"][0]
            dec, at = snapshot_decision(cohort, event, symbol, trade["entry_date"], "ENTER", {"observed_open":trade["entry"] / 1.001,
                "planned_proxy_fill":trade["entry"], "initial_stop":trade["initial_stop"], "qty":trade["qty"],
                "maximum_fill":result["maximum_fill"], "base_dates":result["base_dates"]}, cohort+"-entry", opening=True)
            attempt = cohort+"-attempt-1"
            risk_mu = trade["qty"] * (mu(trade["entry"])-mu(trade["initial_stop"]))
            insert(db, "attempt", id=attempt, cohort_id=cohort, ordinal=1, entry_decision_id=dec, initial_risk_mu=risk_mu)
            buy_order, buy_fill = attempt+"-buy", attempt+"-buy-fill"
            insert(db, "order_intent", id=buy_order, attempt_id=attempt, decision_id=dec, side="BUY", purpose="ENTRY", qty=trade["qty"],
                activation_at=at+1, expires_at=timestamp(trade["entry_date"],"15:30:00"), limit_price_mu=mu(result["maximum_fill"]),
                stop_price_mu=None, idempotency_key=buy_order)
            insert(db, "fill", id=buy_fill, order_id=buy_order, filled_at=at+2, qty=trade["qty"], price_mu=mu(trade["entry"]),
                charges_mu=mu(trade["entry_charge"]), model_note="Post-opening-print market proxy, +10bps; not verified against contemporaneous quotes", execution_mode="SIMULATED")
            bmap = {b["date"]:b for b in bars[symbol]}
            insert(db, "fill_evidence", fill_id=buy_fill, bar_artifact_id=artifacts[bmap[trade["entry_date"]]["artifact_sha"]],
                precision="OPEN_PROXY", interval_start=timestamp(trade["entry_date"],"09:15:00"), interval_end=timestamp(trade["entry_date"],"09:16:00"),
                fill_verified=0, assumption="Hypothetical post-open execution from daily opening print; exact quote/queue unknown")
            working_dec, working_at, stop = dec, at, trade["initial_stop"]
            stop_orders=[]
            for number, replacement in enumerate([None]+trails):
                if replacement is not None:
                    step, working_dec, working_at = replacement
                    stop = step["new_stop"]
                if replacement is None:
                    activation=at+3
                else:
                    next_dates=[b["date"] for b in bars[symbol] if b["date"]>step["date"]]
                    activation=timestamp(next_dates[0],"09:15:00")
                oid=attempt+f"-stop-{number}"
                insert(db,"order_intent",id=oid,attempt_id=attempt,decision_id=working_dec,side="SELL",purpose="PROTECTIVE_EXIT",qty=trade["qty"],
                    activation_at=activation,expires_at=None,limit_price_mu=None,stop_price_mu=mu(stop),idempotency_key=oid)
                stop_orders.append((oid,activation))
            for (old,_),(new,activation) in zip(stop_orders,stop_orders[1:]):
                insert(db,"pilot_order_event",id=old+"-replace",order_id=old,effective_at=activation,state="CANCELED_REPLACED",note="Simulated next-session stop replacement: "+new)
            exit_order=stop_orders[-1][0]
            exit_open=trade["exit_reason"] in ("STOP_GAP_OPEN","TIME_EXIT_NEXT_OPEN")
            exit_time=timestamp(trade["exit_date"],"09:15:10" if exit_open else "15:30:00")
            if trade["exit_reason"]=="TIME_EXIT_NEXT_OPEN":
                prior=max(b["date"] for b in bars[symbol] if b["date"]<trade["exit_date"])
                exit_dec,exit_dec_at=snapshot_decision(cohort,event,symbol,prior,"EXIT",{"reason":"HOLDING_LIMIT_REACHED"},cohort+"-time-exit")
                insert(db,"pilot_order_event",id=exit_order+"-cancel",order_id=exit_order,effective_at=exit_time-1,state="CANCELED_TIME_EXIT",note="Replaced by the scheduled next-open exit")
                exit_order=attempt+"-time-exit-order"
                insert(db,"order_intent",id=exit_order,attempt_id=attempt,decision_id=exit_dec,side="SELL",purpose="DISCRETIONARY_EXIT",qty=trade["qty"],
                    activation_at=timestamp(trade["exit_date"],"09:15:00"),expires_at=None,limit_price_mu=None,stop_price_mu=None,idempotency_key=exit_order)
            sell_fill=attempt+"-sell-fill"
            insert(db,"fill",id=sell_fill,order_id=exit_order,filled_at=exit_time,qty=trade["qty"],price_mu=mu(trade["exit"]),charges_mu=mu(trade["exit_charge"]),
                model_note=trade["exit_reason"]+"; bar chronology/marketability assumed, no L2 fill proof",execution_mode="SIMULATED")
            insert(db,"fill_evidence",fill_id=sell_fill,bar_artifact_id=artifacts[bmap[trade["exit_date"]]["artifact_sha"]],
                precision="OPEN_PROXY" if exit_open else "DAILY_BAR_ONLY",interval_start=timestamp(trade["exit_date"],"09:15:00"),
                interval_end=timestamp(trade["exit_date"],"15:30:00"),fill_verified=0,assumption="Daily stop/open proxy; exact intraday execution unresolved")
            dividend_mu=mu(trade["dividend_receivable_inr"])
            net_mu=trade["qty"]*(mu(trade["exit"])-mu(trade["entry"]))+dividend_mu-mu(trade["entry_charge"])-mu(trade["exit_charge"])
            for suffix,date,kind,cash,receivable,fid in [
                ("fund",trade["entry_date"],"RESEARCH_CAPITAL",mu(100000),0,None),
                ("buy",trade["entry_date"],"BUY",-trade["qty"]*mu(trade["entry"])-mu(trade["entry_charge"]),0,buy_fill),
                ("sell",trade["exit_date"],"SELL",trade["qty"]*mu(trade["exit"])-mu(trade["exit_charge"]),0,sell_fill),
                ("div",trade["exit_date"],"DIVIDEND_RECEIVABLE",0,dividend_mu,None)]:
                insert(db,"pilot_cash_ledger",id=attempt+"-"+suffix,cohort_id=cohort,date=date,kind=kind,cash_delta_mu=cash,receivable_delta_mu=receivable,fill_id=fid)
        label="OBSERVED" if observed else "UNKNOWN" if category=="DATA_MISSING" else "CENSORED" if category=="CENSORED" else "NOT_APPLICABLE"
        through = result.get("entry_candidate_date") or result.get("response_date") or result["event_date"]
        if observed:
            through = result["trades"][0]["exit_date"]
        elif category == "NON_TRIGGER":
            observed_dates = [b["date"] for b in vendor[seed_map[event]["price_symbol"]]["bars"]]
            response_index = observed_dates.index(result["response_date"])
            through = observed_dates[response_index+profile["confirmation"]["last_session_offset_from_response"]]
        result["measured_through_date"] = through
        insert(db,"outcome",cohort_id=cohort,label_status=label,net_pnl_mu=net_mu,initial_risk_sum_mu=risk_mu,
            measured_through=timestamp(through,"23:59:59"),reason="SIMULATED_PROFILE_RESULT: "+result["reason"])
        insert(db,"pilot_case",id=cohort,cohort_id=cohort,release_id=release,event_id=event,classification=category,case_kind="DAILY_REPLAY",
            selected=int(event in selected),event_source_url=seed_map[event]["event_url"],result_json=canonical(result))
    for audit in audits:
        event=audit["event_id"];seed=seed_map[event];cohort=audit_run+"-"+event
        insert(db,"cohort_member",id=cohort,run_id=audit_run,instrument_id=seed["symbol"],event_id=event,event_version_id=event+"-v1",family="DATA_QUALIFICATION",
            eligibility="UNKNOWN",terminal_status="DATA_MISSING",reason=audit["reason"])
        insert(db,"outcome",cohort_id=cohort,label_status="UNKNOWN",net_pnl_mu=None,initial_risk_sum_mu=None,
            measured_through=timestamp(audit["date"],"23:59:59"),reason=audit["source_error"])
        insert(db,"pilot_case",id=cohort,cohort_id=cohort,release_id=release,event_id=event,classification="DATA_MISSING",case_kind="DATA_AUDIT",selected=1,
            event_source_url=seed["event_url"],result_json=canonical({**audit,"source_event":seed,"symbol":seed["symbol"],"event_date":seed["event_date"]}))
    for run_id in run_ids:
        db.execute("UPDATE research_run SET status='COMPLETE' WHERE id=?",(run_id,))
    insert(db,"pilot_build",release_id=release,daily_run_id=daily_run,audit_run_id=audit_run,built_at=now,manifest_json=canonical(release_spec))
    assert not db.execute("PRAGMA foreign_key_check").fetchall()
    db.commit()
    db.close()
    (DATA/"latest-release.json").write_text(json.dumps({"release_id":release,"database":str(DATABASE.relative_to(BASE)),"research_only":True},indent=2)+"\n")
    print("BUILT",DATABASE,"release",release,"daily events",len(results),"selected examples",len(selected)+len(audits))
    return release


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--collect-audit",action="store_true",help="Allow bounded public intraday qualification requests")
    args=parser.parse_args()
    build(args.collect_audit)
