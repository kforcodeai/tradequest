#!/usr/bin/env python3
"""Read-only CLI for the populated delayed-EP pilot SQLite database."""
import argparse
import json
from pathlib import Path
import sqlite3

BASE=Path(__file__).resolve().parents[1]


def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("command",choices=["summary","list","show","bars"])
    parser.add_argument("key",nargs="?")
    parser.add_argument("--all",action="store_true",help="Include the complete retained seed cohort")
    parser.add_argument("--start")
    parser.add_argument("--end")
    args=parser.parse_args()
    release=json.loads((BASE/"data/latest-release.json").read_text())["release_id"]
    db=sqlite3.connect(f"file:{BASE/'data/delayed_ep.sqlite'}?mode=ro",uri=True);db.row_factory=sqlite3.Row
    if args.command=="summary":
        rows=db.execute("SELECT case_kind,classification,count(*) AS cases,sum(selected) AS selected FROM pilot_case WHERE release_id=? GROUP BY case_kind,classification ORDER BY case_kind,classification",(release,))
    elif args.command=="list":
        query="SELECT event_id,classification,case_kind,selected,label_status,net_pnl_mu/1000000.0 AS net_pnl_proxy_inr,net_r_on_initial_risk_sum AS net_r FROM v_pilot_casebook WHERE release_id=?"
        if not args.all:query+=" AND selected=1"
        rows=db.execute(query+" ORDER BY classification,event_id",(release,))
    elif args.command=="show":
        if not args.key:parser.error("show requires an event ID, for example TRENT-2023-08-09")
        rows=[{"result":json.loads(r[0])} for r in db.execute("SELECT result_json FROM pilot_case WHERE release_id=? AND event_id=?",(release,args.key))]
    else:
        if not args.key:parser.error("bars requires an NSE symbol")
        rows=db.execute("SELECT date,open_mu/1000000.0 AS open,high_mu/1000000.0 AS high,low_mu/1000000.0 AS low,close_mu/1000000.0 AS close,volume,isin,artifact_id FROM market_bar WHERE release_id=? AND instrument_id=? AND date>=? AND date<=? ORDER BY date",(release,args.key,args.start or "0000-01-01",args.end or "9999-12-31"))
    print(json.dumps({"release_id":release,"research_only":True,"rows":[dict(r) for r in rows]},indent=2))
    db.close()


if __name__=="__main__":main()
