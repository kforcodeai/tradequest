## 33. Overnight exposure, weekends, and event calendars

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The objective chosen before entry decides the carry, not the day's P&L. Velocity trades finish the day flat or with the stop at cost. Hybrid and magnitude trades carry on their stop. Because an Indian stop can't trade before 9:15, size every overnight hold for a gap through the stop.

**Q529. What must be true at the close to carry an opening EP trade overnight?**
*Taught + Default (test).* The pre-entry objective must be hybrid, magnitude or a fund-manager bias. A velocity trade that failed is never switched to a carry on the fly (MC P5-R25, P6-R26, P7-R33). The stock should not have really declined after the gap. Of DCB: "That in itself is a good sign" (MC P6-R25). Default (test): carry only if all three hold:
1. the close is above the entry trigger and the breakout bar's low;
2. the stop is unchanged or above cost;
3. the position passes the gap stress test in Q536–Q537.

**Q530. Does close location within the day's range change the carry decision, and what evidence supports that rule?**
*Default (test).* The sources give no close-location rule. Mayank asked about a Day-1 close at "50% or above" (presumably of the range). Anurag said only that "many do so", and warned about extension (MC P6-R29). Default (test): close location value (CLV) = (close − low) ÷ (high − low). Carry only if CLV ≥ 0.5. After 50 or more carried trades, compare next-day and 5-day net R by CLV quartile. Keep the rule only if the top half beats the bottom half after costs.

**Q531. Is the stock holding its relevant breakout structure or merely closing above the purchase price?**
*Taught + Inferred.* Judge the structure, not your entry price. The levels that matter are the trigger bar's low, the breakout bar's low and the last reclaimed pullback (DD P5-R9, P5-R14, MC P7-R20, P7-R21). Losing the trail level after a move up means the first buying momentum is weakening (DD P5-R15). On the daily chart, check that price holds above the resistance or ATH it cleared (MC P4-R53) and the key EMAs it cleared at the breakout (MC P3-R37). A close above cost but below the breakout bar's low is a failed structure.

**Q532. Is enough ordinary liquidity likely to remain after the exceptional event day?**
*Taught + Default (test).* Usually less than on Day 0. Day 0 is the most liquid day (MC P7-R39, DD P1-R17), and an EP brings liquidity to stocks that are normally illiquid (MC P5-R40). Chirag's universe floor is ₹5 cr turnover, possibly ₹10 cr (DD P2-R37). Default (test): carry no more than 2% of the stock's 20-day median daily turnover, excluding Day 0. Trim anything above that before 15:20 IST.

**Q533. What company, sector, domestic, and global events can occur before the next session?**
*India fact.* Possible events before the next open:
- **Company:** the stock's own disclosures under SEBI LODR Reg 30, such as orders, pledges, rating actions or management changes; analyst meets or earnings-call transcripts; replies to exchange clarification requests; a move into ASM/GSM.
- **Sector:** peers' results and read-across (DD P3-R41), policy news (budget, PLI, duties) and commodity prices.
- **Domestic:** RBI policy, CPI or GDP releases, government decisions and election results.
- **Global:** the US session and Fed, crude oil, geopolitics, and GIFT Nifty trading overnight.

Each evening, read the NSE/BSE corporate-announcement feed and the event calendar for your holdings and their peers.

**Q534. How does an upcoming conference call, clarification, regulatory decision, or management interview change overnight exposure?**
*Taught + Default (test).* Treat it as a second event. Over-tracked or "confused" names often wait for management direction before moving (DD P1-R11). Most EPs that worked had doubt about growth cleared by management commentary (MC P5-R50). Managements talking down good results is rare but happens, e.g. HBL Engineering and Goodluck [?] (MC P5-R54). Default (test): if a concall, regulatory order or exchange clarification is due before the next open, carry only the core (≤50% of planned size) or have the stop at cost. Re-read the transcript or announcement before 9:00 IST.

**Q535. Are weekend and long-holiday holds sized differently from ordinary overnight holds?**
*Default (test) + India fact.* The sources don't say. Weekends and NSE trading holidays stretch the gap to 3–4 days; the masterclass database adjusts expected gap dates for this (MC P1-R14, P1-R15). Results declared on Friday evening or Saturday hit on Monday (MC P4-R20). Default (test): over a weekend, use two-thirds of the weekday gap cap (Q537). Over a holiday of two days or more, use half. Test the rule by comparing your journal's Monday and post-holiday opening gaps with Tuesday–Friday gaps.

**Q536. What adverse opening gap could occur without any trade being possible near the intended stop?**
*India fact + Default (test).* Opening auction prices can differ materially from a prior close or planned stop, and auction orders are not stop orders. Evaluate overnight loss through scenario executable prices, including no-fill states, rather than assuming protection at the trigger. Session mechanics and timing must come from the effective profile, not the historical 09:08 routine. Preserve both indicative and matched opening values for the simulation. [IN-SESSION](india-market-reference.md#sessions).

**Q537. How much total account equity is exposed to that gap across correlated overnight positions?**
*Default (test).* Sum position value × assumed gap across all carries. Treat same-sector or same-theme names as one position, since peers move together (DD P3-R41). Example: three PSU banks at 20% of equity each hit by a 7% sector gap-down lose 4.2% of equity, against 1.5% planned at 0.5% each. Default (test): cap total gap loss at 5% of equity, and cap one theme at 40%. Bonde warns that multiple positions add up (SB-RISK2014-R4). Anurag argues that scaling needs double-digit open risk (DD P5-R37, P5-R38), so where to set this cap is the trader's call.

**Q538. What if fresh negative information arrives after the close but before the protective order can execute?**
*India fact + Default (test).* Record after-hours information immediately, assess its materiality, and prepare an executable next-session plan. Indian cash-equity access does not mirror US extended-hours trading; AMO scheduling and an opening-auction instruction are not equivalent to an after-hours fill or stop protection. Actual participation depends on the next session, security, order eligibility, and broker route. Maintain an incident state for a materially invalidated overnight thesis until residual exposure is actually reduced. [IN-SESSION](india-market-reference.md#sessions).

**Q539. What is the plan if the next session begins with a gap below the stop, an opening halt, or a lower circuit?**
*Default (test).* If price opens through invalidation, use the predeclared gap-exit procedure for that venue, phase, and broker. Verify quantity, supported order type, and current executable liquidity. A marketable limit can bound price but remain unfilled; a market-style order cannot create buyers at a locked lower band. Record blocked exit, partial exit, and ongoing exposure explicitly. Do not promise an exit in the first minute or book an assumed opening fill.

**Q540. If the stock gaps favourably beyond the planned profit-taking zone, how is the opening decision made?**
*Taught + Default (test).* The sources set no profit targets, so the scenario plan decides. Anurag's Day-1 map after an upper circuit (DD P3-R47–R49):
- gap-up and higher: even more extended;
- gap-up, then breakdown: sell part as a hedge and keep a 50%–2/3 core;
- flat open: no decision point, watch the follow-through;
- gap-down: the most bearish.

Protect more as the gain grows: 12.5% on a 1.5% stop is ≈8.5R of open profit (DD P4-R8). Default (test): if the first 5 minutes break the opening bar's low, hedge-sell a third and rest the buyback at the sell price.

**Q541. Is holding through the next earnings release permitted, or does that create an entirely new event bet?**
*Taught + Default (test).* It is a new bet. An earnings EP buys about one quarter of momentum and is retested at the next result (DD P2-R9). Each result is a QoQ test: delivered, on track, projections intact (DD P2-R1–R3). Persistent winners like Trent passed each test and gave the biggest pyramids (DD P2-R8). India fact: results are due within 45 days of quarter end (60 for Q4), and the board-meeting date is announced on the exchange beforehand. Default (test): hold through results only if the stop is at or above cost and the position fits the gap cap (Q537).

**Q542. What verified change in the original catalyst requires reducing exposure before a price-based exit appears?**
*Inferred + Default (test).* The sources exit on price, but the thesis has two legs, context and price action (MC P4-R42). Default (test): cut to the core or exit when a verified filing reverses the catalyst. Examples:
- an order cancellation;
- a guidance cut on the concall;
- an auditor's resignation or qualified opinion;
- restated results or a pledge invocation;
- SEBI or exchange action, or a move into ASM/GSM that raises margins.

Media reports don't count until the company confirms them on the NSE/BSE feed. Planted or induced news is a known risk (MC P5-R52).

**Q543. Are all protective orders valid for the next session, or must they be recreated and checked?**
*India fact + Taught.* Ordinary NSE/BSE orders, stop-losses included, are day orders: an unfilled order is cancelled at the close. Re-place carried stops every morning. Many brokers offer GTT (good-till-triggered) orders that persist. They only send a limit order once triggered, so a gap can leave it unfilled. Broker quirks matter. ICICI blocks double margin, so the stop goes in after the fill; Zerodha can attach a % stop (DD P5-R3, P5-R4). Default (test): a 9:00–9:14 checklist confirms that every carried position has a live stop at the planned level.

**Q544. How does the overnight position limit differ from the intraday limit, and why?**
*Default (test) + India fact.* Neither intraday nor overnight stops guarantee execution. Intraday size must satisfy planned-stop, spread/impact, concentration, and shock limits; overnight carry additionally needs multi-session gap and no-liquidity scenarios. Use the same rupee exposure ledger and show both original-capital risk and current-NAV risk. The overnight cap is an explicit policy parameter; the source's large Day-0 liquidity does not prove adequate next-session exit capacity.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** official calendar, current close mechanism, upcoming filings, authorisation, and overnight scenario capacity.
- **Decision:** Make carry permission a predeclared objective plus a current risk decision. The last continuous print and the official auction close can differ.
- **Acceptance check:** Stops that do not survive a phase transition require an explicit alternative. A weekend gap is not limited by the ordinary daily band or guaranteed first-minute execution.
