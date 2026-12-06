#!/usr/bin/env python3
"""Meaningful replay fixtures plus read-only checks of the actual populated DB.

Does not place orders or download data. Fictional engine fixtures and real-source
database checks are reported separately. Passing does not establish a trading edge.
"""
from __future__ import annotations
import collections
import copy
import datetime as dt
import hashlib
import importlib.util
import json
from pathlib import Path
import sqlite3

BASE=Path(__file__).resolve().parents[1]
SOURCE=BASE/"sources/market-pilot"
DATA=BASE/"data"


def require(value,message):
    if not value:raise AssertionError(message)


def load(name,file):
    spec=importlib.util.spec_from_file_location(name,BASE/"tools"/file)
    module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module);return module


def fixture():
    day=dt.date(2024,1,1);dates=[]
    while len(dates)<40:
        if day.weekday()<5:dates.append(day.isoformat())
        day+=dt.timedelta(days=1)
    values=[(100,101,99,100),(103,105,102,104),(105,108,105,106),(106,108,105,107),
            (107,108,105,107),(108,112,107,111),(111,113,110,112),(112,114,111,113),(113,115,112,114)]
    values += [(114,116,113,115)]*(40-len(values))
    return [{"date":date,"open":o,"high":h,"low":l,"close":c,"volume":100000} for date,(o,h,l,c) in zip(dates,values)]


def main():
    engine=load("engine_test","pilot_replay.py")
    profile=json.loads((BASE/"pilot-profile.json").read_text())
    seed={"id":"FICTIONAL-ENGINE-FIXTURE","symbol":"FICTIONAL","event_date":"2024-01-01"}
    checks=[]
    def check(name,test):test();checks.append(name)
    def replay(bars):return engine.replay(seed,bars,profile)
    baseline=replay(fixture());trade=baseline["trades"][0]
    check("completed-close signal enters only in the following session",lambda:require(trade["entry_date"]==fixture()[6]["date"] and baseline["confirmation_date"]==fixture()[5]["date"],"Signal/fill clock wrong"))
    check("next-open proxy differs from observed confirmation close",lambda:require(abs(trade["entry"]-111*1.001)<1e-9,"Same-close fill or slippage missing"))
    def current_high():
        bars=fixture();bars[5]["high"]=200
        require(replay(bars)["trades"][0]["entry_date"]==trade["entry_date"],"Confirmation day's high leaked into its preceding base")
    check("base excludes the confirmation candle",current_high)
    def gap_block():
        bars=fixture();bars[6].update(open=114,high=116,low=110,close=115)
        out=replay(bars);require(out["classification"]=="BLOCKED" and not out["trades"],"Gap bound ignored")
    check("gap above maximum price produces no trade",gap_block)
    def width_block():
        bars=fixture()
        for i in (2,3,4):bars[i]["low"]=100
        require(replay(bars)["reason"]=="STRUCTURAL_STOP_WIDTH_OR_INVALIDATION","Width budget ignored")
    check("wide structural stop blocks entry",width_block)
    def gap_loss():
        bars=fixture();bars[7].update(open=100,high=102,low=98,close=100)
        out=replay(bars)["trades"][0]
        require(out["exit_reason"]=="STOP_GAP_OPEN" and out["net_r"] < -1,"Gap loss was incorrectly capped at -1R")
    check("adverse gap can lose more than one initial R",gap_loss)
    def trailing():
        steps=[s for s in baseline["trace"] if s["kind"]=="TRAIL"]
        require(steps and all(s["new_stop"]>s["old_stop"] and s["effective_next_session"] for s in steps),"Trail loosened or applied early")
        require(steps[0]["date"]>=fixture()[8]["date"],"Trail preceded three completed holding sessions")
    check("trailing is monotone and future-effective",trailing)
    def nontrigger():
        bars=fixture()
        for b in bars[5:]:b.update(open=106,high=108,low=105,close=107)
        for b in bars[25:]:b.update(open=200,high=205,low=199,close=204)
        out=replay(bars);require(out["classification"]=="NON_TRIGGER" and not out["trades"],"Late breakout or non-trigger became a trade")
    check("non-trigger stays unfilled after expiry",nontrigger)
    def truncated():
        out=replay(fixture()[:10]);require(out["classification"]=="CENSORED" and out["trades"][0]["entry_date"]==trade["entry_date"] and "exit_date" not in out["trades"][0],"Future availability changed an earlier entry or invented an exit")
    check("truncated future preserves entry and censors open exposure",truncated)
    def future_mutation():
        bars=fixture()
        for b in bars[7:]:
            for k in ("open","high","low","close"):b[k]*=3
        out=replay(bars)["trades"][0]
        require(all(out[k]==trade[k] for k in ("entry_date","entry","qty","initial_stop","initial_risk_inr")),"Future prices changed prior entry/initial risk")
    check("later prices cannot alter entry or initial risk",future_mutation)
    check("time exit uses a later open",lambda:require(trade["exit_reason"]=="TIME_EXIT_NEXT_OPEN" and trade["exit_date"]==fixture()[21]["date"],"Holding-limit clock wrong"))
    print(f"PASS {len(checks)} fictional engine causality/risk fixtures")
    for name in checks:print("  "+name)

    latest=json.loads((DATA/"latest-release.json").read_text())["release_id"]
    manifest=json.loads((DATA/(latest+".json")).read_text())
    for name,digest in manifest["inputs"].items():
        require(hashlib.sha256((BASE/name).read_bytes()).hexdigest()==digest,"Pinned input changed: "+name)
    db=sqlite3.connect(f"file:{DATA/'delayed_ep.sqlite'}?mode=ro",uri=True);db.row_factory=sqlite3.Row
    require(db.execute("PRAGMA integrity_check").fetchone()[0]=="ok","SQLite integrity error")
    require(not db.execute("PRAGMA foreign_key_check").fetchall(),"Foreign-key error")
    selected=[dict(r) for r in db.execute("SELECT * FROM v_pilot_casebook WHERE release_id=? AND selected=1",(latest,))]
    counts=collections.Counter(r["classification"] for r in selected)
    require(counts=={k:2 for k in ("WINNER","LOSER","NON_TRIGGER","BLOCKED","DATA_MISSING")},"Two-per-category selection failed")
    require(len({r["event_id"] for r in selected})==10,"Selected examples repeat an economic event")
    all_cases=[dict(r) for r in db.execute("SELECT * FROM v_pilot_casebook WHERE release_id=?",(latest,))]
    require(len([r for r in all_cases if r["case_kind"]=="DAILY_REPLAY"])==44,"Seed cohort denominator changed")
    require(len(all_cases)==46,"Audit records lost or mixed into daily population")
    require(db.execute("SELECT count(*) FROM market_bar WHERE release_id=?",(latest,)).fetchone()[0]==3842,"Primary bar count changed")
    auth=json.loads((SOURCE/"event-authentication.json").read_text())
    require(len(auth)==44 and all(r["status"]=="DATE_VERIFIED_PRIMARY_SOURCE" for r in auth),"Event authentication incomplete")
    for info in auth:require(hashlib.sha256((SOURCE/info["object_path"]).read_bytes()).hexdigest()==info["sha256"],"Primary event evidence changed")
    primary=json.loads((SOURCE/"nse-collection-manifest.json").read_text())
    require(len(primary["records"])==436 and all(r["status"]==200 for r in primary["records"]),"NSE archive acquisition incomplete")
    for record in primary["records"]:
        require(hashlib.sha256((SOURCE/record["object_path"]).read_bytes()).hexdigest()==record["sha256"],"NSE raw object changed")
    modeled=0
    for row in all_cases:
        result=json.loads(row["result_json"])
        fills=[dict(r) for r in db.execute("SELECT f.*,o.side,fe.fill_verified,fe.precision FROM attempt a JOIN order_intent o ON o.attempt_id=a.id JOIN fill f ON f.order_id=o.id JOIN fill_evidence fe ON fe.fill_id=f.id WHERE a.cohort_id=?",(row["id"],))]
        if row["case_kind"]=="DATA_AUDIT":
            require(not fills and row["net_pnl_mu"] is None and row["label_status"]=="UNKNOWN","Audit received invented P&L")
            request=result["request"]
            require(request["status"]==422 and hashlib.sha256((SOURCE/request["object_path"]).read_bytes()).hexdigest()==request["sha256"],"Actual failed intraday request missing")
        elif row["classification"] in ("WINNER","LOSER"):
            modeled+=1
            require(len(fills)==2 and all(f["fill_verified"]==0 for f in fills),"Modeled fills claimed verification or were duplicated")
            gross=sum(f["qty"]*f["price_mu"]*(1 if f["side"]=="SELL" else -1) for f in fills)
            charges=sum(f["charges_mu"] for f in fills)
            receivable=db.execute("SELECT sum(receivable_delta_mu) FROM pilot_cash_ledger WHERE cohort_id=?",(row["id"],)).fetchone()[0] or 0
            require(gross-charges+receivable==row["net_pnl_mu"],"Fill/cost/outcome P&L does not reconcile")
            balance=db.execute("SELECT sum(cash_delta_mu+receivable_delta_mu) FROM pilot_cash_ledger WHERE cohort_id=?",(row["id"],)).fetchone()[0]
            require(balance==100000*1000000+row["net_pnl_mu"],"Standalone episode cash ledger does not reconcile")
            require((row["net_pnl_mu"]>0)==(row["classification"]=="WINNER"),"Winner/loss sign differs from net proxy")
            t=result["trades"][0]
            require(abs(row["net_pnl_mu"]/1e6-t["net_pnl_proxy_inr"])<.001,"Rounded ledger diverges from replay")
            require(all(dt.date.fromisoformat(t[k]).weekday()<5 for k in ("entry_date","exit_date")),"Special opening session needs qualification")
        else:
            require(not fills and row["net_pnl_mu"] is None,"Non-trade given fictional fills/P&L")
    for row in db.execute("SELECT d.kind,d.decision_at,f.observed_through,f.input_available_at,f.values_json FROM decision d JOIN feature_snapshot f ON f.id=d.feature_snapshot_id JOIN cohort_member c ON c.id=d.cohort_id JOIN research_run r ON r.id=c.run_id JOIN experiment e ON e.id=r.experiment_id WHERE e.release_id=?",(latest,)):
        require(row["observed_through"]<=row["decision_at"] and row["input_available_at"]<=row["decision_at"],"Future input accepted")
        feature=json.loads(row["values_json"])
        require(not any(k in feature for k in ("net_pnl_proxy_inr","net_r","exit_date","exit_reason","mfe_r")),"Outcome leaked into a feature")
        if feature["price_observation"]=="OPEN_ONLY":require(not any(k in feature for k in ("close","high","low","volume")),"Final current bar leaked into opening review")
    require(db.execute("SELECT research_only,execution_enabled FROM schema_meta").fetchone()==(1,0) or tuple(db.execute("SELECT research_only,execution_enabled FROM schema_meta").fetchone())==(1,0),"Execution guard changed")
    source_profile=json.loads((BASE.parent/"source-informed-profile.json").read_text())
    require(source_profile["account_policy"] is None and source_profile["execution_enabled"] is False,"Actual account/source draft changed")
    db.close()
    print(f"PASS real-data release: {len(all_cases)} case records, 10 distinct selected events, 3,842 bars, 436 raw archives, 44 primary event dates")
    print(f"PASS {modeled} completed hypothetical episodes reconcile fills, proxy costs, fixed risk and standalone cash; audits/non-trades have no invented P&L")
    print("NOT ESTABLISHED: unbiased expectancy, certified historical fees, original receipt times, queue/sellability or actual broker fills")


if __name__=="__main__":main()
