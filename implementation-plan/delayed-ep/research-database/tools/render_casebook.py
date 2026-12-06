#!/usr/bin/env python3
"""Export the persistent casebook to Markdown, CSV and optional real-price plots."""
from __future__ import annotations
import argparse
import collections
import csv
import datetime as dt
import hashlib
import json
from pathlib import Path
import re
import sqlite3

BASE=Path(__file__).resolve().parents[1]
DATA=BASE/"data"
CASES=BASE/"cases"


def money(value):
    return "—" if value is None else f"₹{value:,.2f}"


def plot_case(row, result, bars, target):
    import matplotlib
    matplotlib.use("Agg")
    import matplotlib.pyplot as plt
    from matplotlib.patches import Rectangle
    event=result["source_event"]["event_date"]
    event_i=next((i for i,b in enumerate(bars) if b["date"]>=event),0)
    final=result.get("measured_through_date",result.get("date",event))
    end_i=next((i for i,b in enumerate(bars) if b["date"]>=final),event_i+20)
    rows=bars[max(0,event_i-4):min(len(bars),max(end_i+4,event_i+18))]
    dates=[b["date"] for b in rows]
    fig,(ax,vol)=plt.subplots(2,1,figsize=(13,7.4),sharex=True,gridspec_kw={"height_ratios":[4,1]})
    for i,b in enumerate(rows):
        o,h,l,c=(b[k+"_mu"]/1e6 for k in ("open","high","low","close"))
        color="#16846a" if c>=o else "#c04b54"
        ax.vlines(i,l,h,color=color,lw=1)
        ax.add_patch(Rectangle((i-.31,min(o,c)),.62,max(abs(c-o),max(h-l,.01)*.02),color=color,alpha=.85))
        vol.bar(i,b["volume"]/1e6,color=color,width=.65)
    event_x=next((i for i,d in enumerate(dates) if d>=event),0)
    ax.axvline(event_x,color="#64748b",ls=":",label="Announcement date (time reconstructed)")
    trades=result.get("trades",[])
    if trades and trades[0].get("exit_date"):
        trade=trades[0]
        for key,color,label,marker in (("entry","#1d4ed8","Simulated entry","^"),("exit","#7c3aed","Simulated exit","v")):
            date=trade[key+"_date"]
            if date in dates:
                x=dates.index(date)
                ax.scatter(x,trade[key],c=color,marker=marker,s=90,zorder=5,label=label)
                ax.annotate(f"{key} {trade[key]:,.2f}",(x,trade[key]),xytext=(6,14 if key=="entry" else -22),textcoords="offset points",fontsize=9,color=color)
        stop=trade["initial_stop"];trail_by_date={s["date"]:s["new_stop"] for s in result.get("trace",[]) if s["kind"]=="TRAIL"}
        xs=[];ys=[]
        for i,date in enumerate(dates):
            if trade["entry_date"]<=date<=trade["exit_date"]:
                xs.append(i);ys.append(stop)
            if date in trail_by_date:stop=trail_by_date[date]
        ax.step(xs,ys,where="post",color="#d97706",lw=1.5,label="Stop active on each session")
    elif row["case_kind"]=="DATA_AUDIT":
        audit=result.get("sequence")
        if audit:
            ax.axhline(audit["hypothetical_trigger"],color="#1d4ed8",ls="--",label="Hypothetical trigger")
            ax.axhline(audit["hypothetical_stop"],color="#d97706",ls="--",label="Hypothetical stop")
        if result["date"] in dates:
            ax.axvspan(dates.index(result["date"])-.5,dates.index(result["date"])+.5,color="#f59e0b",alpha=.18,label="Intraday evidence missing")
    elif result.get("confirmation_date"):
        ax.axhline(result["maximum_fill"],color="#1d4ed8",ls="--",label="Maximum permitted fill")
        ax.axhline(result["initial_stop"],color="#d97706",ls="--",label="Proposed structural stop")
        if result["entry_candidate_date"] in dates:
            x=dates.index(result["entry_candidate_date"])
            ax.scatter(x,result["proposed_entry"],marker="x",c="#b91c1c",s=90,label="Policy-blocked entry proxy")
    else:
        for step in result.get("trace",[]):
            if step["kind"]=="WATCH" and step["date"] in dates:
                ax.scatter(dates.index(step["date"]),step["base_high"],marker="_",c="#1d4ed8",s=90)
        ax.plot([],[],color="#1d4ed8",label="Prior-base highs reviewed; no close confirmation")
    ax.set_title(f"{result['source_event']['symbol']} • {event} earnings • {row['classification']}\nNSE raw daily bars | outcome view | hypothetical execution and proxy costs",loc="left",fontsize=13,pad=15)
    ax.set_ylabel("Price (INR)");vol.set_ylabel("Volume\n(million)")
    ax.grid(alpha=.17);vol.grid(axis="y",alpha=.17)
    ax.legend(loc="best",fontsize=8,framealpha=.9)
    ticks=list(range(0,len(dates),max(1,len(dates)//8)))
    vol.set_xticks(ticks);vol.set_xticklabels([dates[i] for i in ticks],rotation=30,ha="right",fontsize=8)
    fig.text(.08,.015,"Selected research example. Later bars are visible. A daily candle does not verify a quoted fill or the intraday path.",fontsize=8,color="#475569")
    fig.tight_layout(rect=(0,.04,1,1));fig.savefig(target,dpi=150);plt.close(fig)


def main():
    parser=argparse.ArgumentParser();parser.add_argument("--charts",action="store_true");args=parser.parse_args()
    latest=json.loads((DATA/"latest-release.json").read_text())["release_id"]
    db=sqlite3.connect(f"file:{DATA/'delayed_ep.sqlite'}?mode=ro",uri=True);db.row_factory=sqlite3.Row
    order={"WINNER":0,"LOSER":1,"NON_TRIGGER":2,"BLOCKED":3,"DATA_MISSING":4}
    rows=[dict(r) for r in db.execute("SELECT * FROM v_pilot_casebook WHERE release_id=? AND selected=1",(latest,))]
    rows.sort(key=lambda r:(order[r["classification"]],json.loads(r["result_json"])["event_date"],r["event_id"]))
    assert len(rows)==10
    CASES.mkdir(exist_ok=True)
    index=[];exports=[];artifacts=[]
    for number,row in enumerate(rows,1):
        result=json.loads(row["result_json"]);seed=result["source_event"]
        name=f"{number:02d}-"+re.sub(r"[^a-z0-9]+","-",row["classification"].lower()+"-"+row["event_id"].lower()).strip("-")
        bars=[dict(b) for b in db.execute("SELECT * FROM market_bar WHERE release_id=? AND instrument_id=? ORDER BY date",(latest,seed["symbol"]))]
        file=CASES/(name+".md");chart=CASES/(name+".png")
        if args.charts:plot_case(row,result,bars,chart)
        trade=(result.get("trades") or [{}])[0]
        net=row["net_pnl_mu"]/1e6 if row["net_pnl_mu"] is not None else None
        rvalue=row["net_r_on_initial_risk_sum"]
        lines=[f"# {number:02d} · {seed['symbol']} · {row['classification']}","",f"[Casebook index](../05-pilot-casebook.md). Earnings announcement date: **{seed['event_date']}**. [Primary source]({seed['event_url']}).","",
               f"Database case ID: `{row['id']}`. Case kind: `{row['case_kind']}`. Source price basis: NSE contemporaneous raw daily bars.","",
               f"![{seed['symbol']} historical price case]({chart.name})","","## What was identified","",
               "The company earnings date was checked against a primary company/exchange document or a captured rendering of its official page. Original live dissemination/receipt time is unverified; the research clock uses the announcement date at 23:59:59 IST and starts with the next observed session.",""]
        if row["case_kind"]=="DAILY_REPLAY":
            lines += [f"The next-session close return was **{result.get('response_return',0):+.2%}**, and its opening gap versus the preceding close was **{result.get('opening_gap',0):+.2%}**. This is the pilot's price-response gate; financial quality, surprise and institutional participation were not inferred from the chart.","",
                      f"The rule reviewed {result['base_count']} three-session bases with at most 10% high/low depth. Entry required a later completed close above the preceding base high during response offsets 4–15.","","## Entry and stop","",
                      "| Field | Recorded value |","|---|---|",
                      f"| Confirmation | {result.get('confirmation_date','None within expiry')} |",
                      f"| Entry review session | {result.get('entry_candidate_date','None')} |",
                      f"| Proposed entry proxy | {money(result.get('proposed_entry'))} |",
                      f"| Maximum fill | {money(result.get('maximum_fill'))} |",
                      f"| Initial stop | {money(result.get('initial_stop'))} |",
                      f"| Base dates | {', '.join(result.get('base_dates',[])) or 'No confirmed base'} |","",
                      "The opening print is reviewed before the simulated order decision. The proxy fill is that open plus 10 basis points. The exact later quoted fill, queue position and continuous sellability have not been verified.",""]
            if trade.get("exit_date"):
                total_charges=trade["entry_charge"]+trade["exit_charge"]
                stressed=net-total_charges
                lines += ["## Management and result","","| Field | Simulated result |","|---|---|",
                          f"| Entry / exit dates | {trade['entry_date']} → {trade['exit_date']} |",
                          f"| Entry / exit proxy | {money(trade['entry'])} → {money(trade['exit'])} |",
                          f"| Shares | {trade['qty']} |",f"| Fixed initial gross risk | {money(trade['initial_risk_inr'])} |",
                          f"| Cash dividend receivable | {money(trade['dividend_receivable_inr'])} |",
                          f"| Charge proxy | {money(total_charges)} |",f"| Net P&L after declared proxy | {money(net)} |",
                          f"| Net R | {rvalue:+.4f}R |",f"| Exit reason | `{trade['exit_reason']}` |",
                          f"| Same fills with charge proxy doubled | {money(stressed)} |","",
                          "The stop can only rise. After three completed holding sessions, it follows the lowest low of the last three completed sessions, with the change active in the next session. Adds and retries are disabled. The maximum hold is 15 completed sessions, followed by an opening-price exit proxy.",""]
                if row["classification"]=="WINNER" and stressed<=0:
                    lines += ["**Fragile positive:** this example is barely positive under the baseline assumptions and turns negative when the charge proxy doubles. It should not be presented as a robust successful setup.",""]
                lines += ["The charge model is an illustrative 20 basis points per side plus ₹25 on exit; it is not a certified historical tariff. R uses the initial gross structural risk. This is a hypothetical historical replay, not an actual broker trade.",""]
            elif row["classification"]=="BLOCKED":
                width=(result["proposed_entry"]-result["initial_stop"])/result["proposed_entry"]
                lines += ["## Why no position was opened","",f"Reason: **`{result['reason']}`**. Proposed structural width was **{width:.2%}**, versus the pilot's 8% ceiling. The fill proxy must also remain within 1% above the confirmation close.","",
                          "This is a reproducible research-policy rejection. There is no evidence that a real broker order or exchange queue rejected an order. No P&L, initial-risk multiple or fabricated fill is assigned.",""]
            else:
                lines += ["## Why no position was opened","",f"Reason: **`{result['reason']}`**. The entry window ended on **{result['measured_through_date']}**. The setup never produced the selected completed-close confirmation during that window.","",
                          "A later rally, a different trigger or an intraday high does not create a fill under this version. This event remains in the denominator with no trade P&L.",""]
        else:
            lines += ["## The unresolved field","",f"Audit session: **{result['date']}**. Reason: **`{result['reason']}`**.","",
                      f"The one-session one-minute request returned **HTTP {result['request']['status']}**. Provider response: historical one-minute data for that date is outside its available thirty-day window. [Requested source]({result['request']['url']}). The exact response is archived by hash in the database release.",""]
            sequence=result.get("sequence")
            if sequence:
                b=sequence["bar"]
                lines += [f"The actual daily candle opened at {money(b['open'])}, reached {money(b['high'])} and {money(b['low'])}, and closed at {money(b['close'])}. A hypothetical trigger at {money(sequence['hypothetical_trigger'])} and stop at {money(sequence['hypothetical_stop'])} were both touched. The opening price lies between those levels. Daily OHLC cannot determine which came first.","",
                          "**This is an intraday feasibility example, not a qualified trade under the daily baseline.** The corresponding daily earnings event may fail that baseline's response gate. It is retained to demonstrate a real chronology gap.",""]
            else:
                lines += ["Daily prices permit a bar-based replay of this episode, but they do not independently verify the post-open or stop execution. This stricter audit records the actual intraday coverage gap. It does not substitute a daily simulator result for verified execution.",""]
            lines += ["Outcome: **UNKNOWN**. No trade, fill, P&L or R is assigned in the data-audit run. A licensed historical intraday source may resolve this gap; the failed provider request does not establish that the data is unavailable everywhere.",""]
        lines += ["## Evidence and interpretation","",f"- [Frozen release](../data/{latest}.json)",f"- [Database](../data/delayed_ep.sqlite)",
                  "- [Complete rules and limitations](../pilot-profile.json)","- [Replay and stored case queries](../06-running-the-pilot.md)","",
                  "The ten displayed examples were selected using their outcomes/quality states. They explain mechanics and failure modes; they cannot estimate a win rate or establish which criteria work generally.",""]
        file.write_text("\n".join(lines))
        export={"case":number,"symbol":seed["symbol"],"event_date":seed["event_date"],"category":row["classification"],"kind":row["case_kind"],
                "entry_date":trade.get("entry_date"),"exit_date":trade.get("exit_date"),"net_pnl_proxy_inr":net,"net_r":rvalue,"source_url":seed["event_url"],"case_id":row["id"]}
        exports.append(export)
        index.append(f"| [{number:02d} · {seed['symbol']}](cases/{file.name}) | {seed['event_date']} | {row['classification']} | {money(net)} | {f'{rvalue:+.4f}R' if rvalue is not None else '—'} |")
        artifacts.append({"case_id":row["id"],"markdown":"cases/"+file.name,"markdown_sha256":hashlib.sha256(file.read_bytes()).hexdigest(),
                          "chart":"cases/"+chart.name,"chart_sha256":hashlib.sha256(chart.read_bytes()).hexdigest() if chart.exists() else None})
    with (DATA/"selected-cases.csv").open("w",newline="") as f:
        writer=csv.DictWriter(f,fieldnames=list(exports[0]));writer.writeheader();writer.writerows(exports)
    all_rows=[dict(r) for r in db.execute("SELECT event_id,classification,case_kind,selected,label_status,net_pnl_mu,net_r_on_initial_risk_sum FROM v_pilot_casebook WHERE release_id=? ORDER BY event_id,case_kind",(latest,))]
    with (DATA/"all-cohort-members.csv").open("w",newline="") as f:
        writer=csv.DictWriter(f,fieldnames=list(all_rows[0]));writer.writeheader();writer.writerows(all_rows)
    counts=collections.Counter(r["classification"] for r in all_rows if r["case_kind"]=="DAILY_REPLAY")
    bars_count=db.execute("SELECT count(*) FROM market_bar WHERE release_id=?",(latest,)).fetchone()[0]
    content=["# First populated delayed-EP research casebook","","Built 9 November 2026. **Ten real historical examples: two per requested outcome/data category.** [Research index](README.md).","",
             f"The persistent [SQLite database](data/delayed_ep.sqlite) contains **{len(all_rows)-2} earnings episodes**, **{bars_count:,} NSE daily bars**, two separate data audits and ten selected case studies. Original company/filing dates were checked; all records retain source hashes and the frozen release.","",
             "The cases use a small, explicit research hypothesis. They are not practitioner-certified delayed EPs, actual brokerage trades or an independently validated trading edge. The source-informed strategy draft and actual account policy remain unchanged.","",
             "| Case | Earnings date | Category | Net P&L proxy | Net R |","|---|---|---|---|---|",*index,"",
             "## What these examples establish","","- A case database can preserve authentic earnings evidence, contemporary raw prices, causal snapshots, simulated orders/fills and non-trading outcomes together.",
             "- The blocked cases are research-policy exclusions. The missing-data cases are actual failed intraday requests with unknown outcomes under a stricter audit.",
             "- At least one positive example is close to breakeven and cost-sensitive. Category counts alone say little about economic usefulness.","",
             "## Full retained seed cohort","",f"Daily-profile counts: {', '.join(f'{k}: {v}' for k,v in sorted(counts.items()))}. All episodes remain in [the cohort export](data/all-cohort-members.csv), including initial-gate failures. The two data audits use a separate profile and are not added to daily-profile performance statistics.","",
             "The initial seeds were manually sourced, and the cohort was expanded after an initial vendor screen to obtain examples in the requested categories. The ten displayed cases were then selected by category. These are explicit selection biases; this collection is a demonstration dataset, not an unbiased validation population.","",
             "## Reproduce and inspect","","[Commands, SQL, database fields and limitations](06-running-the-pilot.md). [Daily profile](pilot-profile.json). [Data-audit profile](pilot-data-audit-profile.json). [Selected-case CSV](data/selected-cases.csv).",""]
    (BASE/"05-pilot-casebook.md").write_text("\n".join(content))
    manifest={"release_id":latest,"database":"data/delayed_ep.sqlite","database_sha256":hashlib.sha256((DATA/"delayed_ep.sqlite").read_bytes()).hexdigest(),
              "selected_counts":dict(collections.Counter(r["classification"] for r in rows)),"case_documents":artifacts,"daily_counts":dict(counts),"bars":bars_count}
    (DATA/"pilot-build-manifest.json").write_text(json.dumps(manifest,indent=2)+"\n")
    db.close()
    print("Exported",len(rows),"case documents, selected/all-cohort CSVs", "and charts" if args.charts else "")


if __name__=="__main__":main()
