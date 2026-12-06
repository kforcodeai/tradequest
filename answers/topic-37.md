## 37. Event database, trade journal, and attribution

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Each quarter, build a point-in-time event database from the exchange event calendar and a ≥3% gap scanner, as in MC Part 1. Link every candidate, skip, attempt, tranche and broker fill to its event row. Losses can then be attributed, and another person can rebuild every result from the raw records.

**Q593. What unique identifiers connect the company, catalyst, event date, setup variant, entry attempt, and position tranches?**
*Taught + Default (test).* Chirag gives every gap row a serial number (SRN) so sheets can be joined with VLOOKUP (MC P1-R10). His event key from the calendar is Symbol + Date (MC P1-R13). Default (test): use a chain of IDs.

| ID | Format | Example |
|---|---|---|
| EventID | SYMBOL-YYYYMMDD of Day 0, plus a catalyst code (RES, NEWS, ORDER, POLICY) | DCBBANK-20251020-RES |
| SetupID | EventID plus variant (D0, FT1, FR1) | …-RES-D0 |
| AttemptID | SetupID plus attempt number | …-D0-A2 |
| TrancheID | AttemptID plus tranche number | …-A2-T1 |

Broker order and trade numbers attach to TrancheID. Store the ISIN too, so the record survives symbol changes.

**Q594. Are all discovered candidates recorded, including skipped trades, unfilled orders, and complete failures?**
*Taught + Default (test).* Yes. Chirag's database is every ≥3% gap whose date matches a results date, not only the winners (MC P1-R7, P1-R14–R16). He builds it from post-market EPs, which are the easiest to identify objectively (MC P1-R5). Failed EPs are the validation set (DD P3-R17), and you should count where the setup failed too (MC P6-R41). Default (test): every name on the 9:08 list gets a row with one status: traded, skipped (with reason code), order unfilled, or removed (with time).

**Q595. What point-in-time filing, chart, quote, breadth, and volatility snapshots are saved before decisions?**
*Default (test).* Save these before each entry, with timestamps:
- the results PDF or announcement from the NSE/BSE feed, with its filing time;
- a screenshot of the 9:08 gap list;
- the daily and 1-min charts at the decision minute;
- bid-ask depth at the order;
- NIFTY level, India VIX, advance-decline count and sector index at 9:15.

The masterclass workflow already uses a TradingView list and an auto-updated results sheet (MC P1-R17, P1-R25). Save their state, not just the links.

**Q596. Can the record reconstruct what was visible at the actual entry time without later information?**
*Taught + Default (test).* It has to. Decisions are judged in the context of what was visible then, e.g. at 9:20 (MC P7-R18). In the "Lock" [?] replay, the 1-min chart later looked like a buy at a huge green bar's high. Live, it was a normal entry above a red bar (DD ~2:01:53, P5-R23). Default (test): write the decision row before the outcome and lock it. Store screenshots rather than redrawn charts. Keep raw 1-min or tick data for the session.

**Q597. Are intended entry, actual fills, intended stop, stop changes, and actual exit fills timestamped separately?**
*Default (test).* Yes, each in its own field:
- the planned trigger and the order time;
- the fill time and price, from the broker's tradebook;
- the planned stop;
- every stop change (time, old level, new level, reason);
- the exit trigger time and the exit fill.

Slippage = fill − trigger, in ₹ and in R. The masterclass narrates exactly this chain: a fill at ₹1,231, a trail to ₹1,219, then under the 9:38 bar, then to cost (MC P4-R49–R52).

**Q598. How are partial fills, additions, trims, re-entries, and remaining holdings represented without losing the event-level picture?**
*Default (test).* Use three linked tables:
1. **Events:** one row per event.
2. **Attempts:** one row per entry attempt, including re-entries.
3. **Fills:** every broker fill, with TrancheID, side, quantity, price and time.

Holdings at any moment are the running sum of fills. Event P&L is the sum of all fills under the EventID. Hedge sales and buybacks are fills tagged "hedge" (DD P4-R1–R9), so a trade around a core stays one event.

**Q599. Are gross P&L, all trading costs, financing costs, and net P&L recorded consistently?**
*India fact + Default (test).* Take every charge from the contract notes, per fill:
- brokerage;
- STT;
- exchange transaction charges;
- SEBI fee;
- stamp duty;
- GST;
- DP charges on delivery sells;
- MTF interest, if used.

Check current rates against the NSE/SEBI circulars and your broker's tariff; don't hard-code them. Net P&L = gross − all charges. Report R both gross and net, and record tax separately, at the account level.

**Q600. How are maximum adverse excursion and maximum favourable excursion measured over the actual holding period?**
*Default (test).* For a long tranche with initial per-share risk r0, MAE is `max(0, E-min_executable_mark_while_held)/r0`; MFE is `max(0, max_executable_mark_while_held-E)/r0`. State whether marks use trades, bids, or modelled exits. For changing quantities and adds, calculate the time-varying position's cash P&L path and divide by frozen attempt R0; do not apply the final quantity to earlier bars. Keep post-exit opportunities in a separate research series.

**Q601. Are alternative post-exit paths tracked separately so later price action is not mistaken for risk actually held?**
*Taught + Default (test).* Yes. Keep post-exit highs and lows at +5, +20 and +60 sessions in a separate research table, never in trade R. Review them only in scheduled reviews. Watching a sold stock day to day is "trading my ego" (DD P2-R29). They are useful for rule research, e.g. Chirag's count of how many breakeven stop-outs a wider trail would have saved (DD P4-R22).

**Q602. What tags capture market regime, sector, catalyst quality, liquidity, gap size, prior structure, and management style?**
*Default (test).* Suggested tags:
- **Regime:** NIFTY versus its 50-day MA, India VIX percentile, and the count of EPs working this season (MC P5-R4).
- **Sector and theme.**
- **Catalyst:** type, plus the revenue → operating profit → EPS growth chain (MC P2-R6).
- **Liquidity:** market cap and 20-day median turnover.
- **Gap:** % from the previous close, and first-bar colour.
- **Prior structure:** 5- and 20-day pre-event returns (MC P3-R26, P3-R32), base length (DD P2-R43), and context (neglected, mild uptrend, Stage 3, large base) (MC P3-R6).
- **Management:** objective (velocity, hybrid or magnitude) and stop type.

**Q603. What records explain why a valid candidate was skipped: capital, attention, execution, uncertainty, or a rule-based veto?**
*Default (test) + Taught.* Use one primary code per skip, plus a free-text note written before the outcome:
- **CAP:** margin was full. GIC was skipped this way (MC P7-R7, P7-R17).
- **ATTN:** too many tiles, so it was missed (MC P7-R23).
- **EXEC:** the order wasn't placed in time (DD P4-R41).
- **UNC:** doubtful, kept in the tile without priority (MC P6-R48).
- **VETO:** a rule fired, logged with its rule ID, e.g. gap above 10%, extended against ADR, or illiquid.

**Q604. How is a loss attributed among selection, trigger, sizing, execution, management, and unavoidable uncertainty?**
*Default (test) + Taught.* Walk the chain and stop at the first failure:
1. **Selection:** did it pass every filter?
2. **Trigger:** was the fill at the planned trigger?
3. **Sizing:** did actual size match the formula?
4. **Execution:** was slippage above 0.2R?
5. **Management:** did stop moves follow the objective?

If nothing failed, label the loss unavoidable. Anurag: only immediate breakdowns should end at full −1R, and ~80% of trades allow a raised stop (DD P5-R17). So a full −1R after an initial burst points to management. With ~80% of gap-ups failing (DD P4-R31), "unavoidable" is the normal label for a clean loss.

**Q605. What distinguishes an event that never followed through from an entry stopped before the stock later succeeded?**
*Taught + Default (test).* Keep two outcome fields: the event outcome and the trade outcome. Default (test) event outcome: did the stock make a close above the Day-0 high within 20 sessions, and what was its +20-session return? DCB was the stock of the season, yet most traders were stopped out on Day 1 (MC P6-R22). In BDL, "the entry failed, not the stock" (MC P7-R19). Qullamaggie lost money on AFRM despite its later strength (Q-EP2021-R8).

**Q606. How are discretionary overrides and their stated reasons preserved before the outcome is known?**
*Default (test) + Taught.* Record each override as it happens, as a locked journal row or a timestamped voice note. Note the rule overridden, the reason and the expected result. Anurag's Bandhan trim ("this doesn't feel right") is the kind of override to log (DD P5-R29). The same log can measure Chirag's narrow discretionary band around 1R (DD P4-R29). Compare overrides with rule outcomes every 20 overrides.

**Q607. What review identifies systematic differences between the written plan and what the broker records show happened?**
*Default (test).* Each month, reconcile the journal against the broker's tradebook and contract notes. Count, by rule:
- fills that weren't in the plan;
- sizes more than 10% off the formula;
- stops missing, or placed late (minutes from fill to stop);
- exits that didn't follow the rule.

A setup should be explicit enough for another trader to reproduce (SB-SETUP2014-R3). The reconciliation shows where your own practice drifts from it.

**Q608. Can another person reproduce the reported results from the underlying event and fill records?**
*Taught + Default (test).* That is Bonde's standard for a well-defined setup (SB-SETUP2014-R3). Chirag shares his EP deep-dive watchlist and process so others can repeat it every quarter (MC ~0:04:17, P1-R4). Default (test): keep the raw files:
- the event-calendar export and scanner output;
- the broker tradebook CSV and the contract notes.

Add one spreadsheet or script that recomputes every R and net P&L from them. Test it once a year by having a peer recompute one quarter from scratch.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** immutable source snapshots, decisions, reservations, order events, fills, corporate actions, and cash ledger.
- **Decision:** Link event, attempt, tranche, and account without collapsing them. Correct records append a revision; they do not overwrite what the agent knew.
- **Acceptance check:** Reconstruct every fill and rejected signal from the log. Corporate actions adjust share counts and cost consistently; publication time governs when a feature could first be used.
