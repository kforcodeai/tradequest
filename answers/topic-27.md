## 27. Portfolio exposure, correlation, and aggregate risk

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Keep planned capital risk small and visible as the sum of entry-to-stop risk. Budget separately for gaps, correlated themes and open-profit giveback. The sources limit exposure mainly through margin and conviction, so most portfolio caps here are defaults to test.

**Q433. What is the total planned loss if every open protective stop executes at its intended price?**
*Default (test).* Report two sums: planned original-capital loss `Σq*max(E-S,0)` and current-equity giveback `Σq*max(M-S,0)`, with costs and execution allowances separately included. A stop above entry can reduce the first while leaving the second substantial. Add pending-order resource reservations and each attempt's remaining event budget. Stops and unfilled sale instructions do not release capital automatically. Portfolio limits must be mandate parameters, not inferred from a speaker's 3–4 bids.

**Q434. What is the total plausible loss if several positions gap through their stops together?**
*Default (test).* Stress loss = Σ position value × scenario gap. Run two scenarios each evening: (a) every holding opens 7% below the previous close, a broad shock; (b) each sector or theme cluster gaps 15% down together. Fully invested at 25% sizes (Chirag is "always fully invested", DD P4-R18), scenario (a) costs 7% of equity, i.e. 14R. Default limits: scenario (a) ≤8% of equity, and the worst cluster in (b) ≤6%. A stop does not guarantee execution (SEBI risk disclosure).

**Q435. How are risk to original capital and potential giveback of unrealised profit recorded separately?**
*Taught + Default (test).* With entry E, mark M, stop S, and q shares, report `q*max(E-S,0)` as planned original-capital loss, `q*max(M-max(E,S),0)` as open-profit giveback, and `q*max(M-S,0)` as current-mark-to-stop loss, before allowances. If M<E, part of the original-capital decline already exists, so the first two are not blindly added as a fresh current-equity risk. Preserve Anurag's capital/profit distinction (DD P5-R38) while keeping these accounting bases explicit.

**Q436. Does a profitable position with a stop above entry still create material account-equity risk?**
*Taught + India fact + Default (test).* Yes. Anurag uses “risk-free” for a stop at/above entry (MC P7-R22); it means no planned entry-capital loss at that trigger price, not guaranteed protection of capital. A gap or failed execution can lose principal, while open profit above the stop already belongs to current NAV. Track entry-capital loss, current-NAV giveback and multi-session stressed loss separately (Q431). Source choices about risking profits do not exempt the position from issuer, liquidity or portfolio limits.

**Q437. What maximum gross exposure, net exposure, leverage, and single-stock concentration are permitted?**
*Your call + Default (test).* The sources show 25% positions (MC P4-R36) and 20–35% as buildable (MC P6 ~2:39:06). Anurag's Bandhan position was "nearly 80% of the size" before he trimmed it (DD P2-R21; the unit is unclear). Chirag is always fully invested (DD P4-R18), and margin is their binding limit (MC P7-R7). Qullamaggie keeps ≤30% per instrument overnight (Q-SETUPS2021-R2). Default for a cash-long swing book:
- Gross exposure: ≤100% of equity overnight, with no leverage (CNC only).
- Net exposure: equal to gross, since there are no shorts.
- Single stock: ≤25% at entry, ≤30% after pyramids.
- Intraday leverage (MIS): Day 0 only, closed or converted to CNC with cash before the broker's square-off.

**Q438. What caps apply to a sector, theme, business group, catalyst type, and reporting date cluster?**
*Default (test).* The sources set no caps. They treat themes as a source of bias: PSU banks ran in sequence (MC P5-R16), and peers re-rate after a leader's result (DD P3-R41). Default caps:
- Sector or theme: ≤2 positions and ≤40% of equity.
- Business group (one promoter group): ≤40% of equity.
- Reporting dates: at most 2 open trades whose next results fall within the same 3 sessions.
- Catalyst type: no cap, but tag it for review.

Since 60–65% of results land in the season's last ~10 days (MC P5-R9), the date-cluster cap will bind mostly then.

**Q439. Are several apparently different EPs actually one correlated bet on policy, commodities, interest rates, or risk appetite?**
*Inferred.* Often, yes. The sources' theme moves are each one policy bet: defence, PSU, EV and rail (DD P2-R13), and shipbuilding (Cochin/Mazagon, MC P3 ~1:01). Commodity sectors such as cement, dairy and sugar move together on input costs (DD P3-R41). PSU banks move on rates and credit. In a weak market, all EPs stall (Trent, 2023; DD P1-R12). Default: tag each position with its driver: policy, commodity, rates, consumption or global tech. Positions that share a driver count as one cluster for Q434 and Q438.

**Q440. How is correlation assessed during stress rather than only during calm historical periods?**
*Default (test).* Measure co-movement only on stress days: days when the NIFTY 500 fell ≥1.5%, or India VIX (NSE's 30-day implied volatility of NIFTY options) rose ≥15%. Use 2 years of daily returns. For each pair, also count how often both fell more than 3% on the same day. Put a pair in one cluster if its stress correlation is ≥0.6 or it falls together on ≥50% of those days. Anurag's conviction test points the same way: a stock that holds up while the market corrects (MC P6-R36) is showing low stress correlation.

**Q441. How does adding a new position change the portfolio's estimated loss under a market shock?**
*Default (test).* Reprice the entire portfolio under each joint scenario with the candidate and outstanding reservations included, then subtract the baseline scenario loss. Do not add a stock's broad-market and sector losses twice if those are alternative scenarios; if they are combined, specify how scenario prices are constructed. Check incremental cash, concentration, original-capital risk, and current-NAV stress independently. An entry may fit one constraint and fail another.

**Q442. What cash and margin reserves remain available for adverse gaps, changing margins, and new opportunities?**
*Taught + India fact + Default (test).* Anurag trims running positions to keep margin for the next week's EPs (DD P5-R27, P2-R21). Once margin is full, he can't bid (MC P7-R7). Cash-delivery (CNC) longs carry no variation margin. Intraday (MIS) and margin-funded (MTF) positions depend on broker and exchange margins, which can rise in volatile markets; check SEBI's current margin framework. Default: in results season, keep ≥25% of equity free for new Day-0 entries. Carry no leveraged exposure overnight.

**Q443. What is the event-level loss limit across repeated entries in the same stock?**
*Taught + Default (test).* Re-entry is allowed: "the entry failed, not the stock" (MC P7-R19), and DCB needed re-entries (MC P6-R24). Chirag warns against re-attempting a hyped stock that keeps failing, as with Waaree (MC P4-R18). Default: cap each event, Day 0 to Day 5, at 2 full-R losses or 3 attempts, whichever comes first. Then leave the stock alone until a new catalyst or a fresh base. Breakeven scratches count as attempts, and their charges count as losses (Q462).

**Q444. What daily or weekly limit includes realised losses, open losses, and operational mistakes?**
*Default (test).* Not taught. Anurag warns that cutting risk at every 10% drawdown optimises for drawdowns, not upside (DD P5-R34). Daily: stop new entries once realised losses + open losses + error costs reach 3R (1.5%). Weekly: halve per-trade risk after a 6R (3%) net loss, and restore it after 3R of gains. Book order errors, such as a wrong quantity or a missing stop, at their full rupee cost in the same tally. Review the limits after 100 trades.

**Q445. What happens when several valid triggers arrive after the aggregate risk budget is already committed?**
*Taught + Default (test).* They are skipped. With his margin full, Anurag took only Ashapura and BDL and let GIC go: "if I had margin for the third stock, GIC would have entered" (MC P7-R7, P7-R17). Set priority early ("get your first bias", P7-R6) and re-rank bar by bar (P7-R8). A position already at cost needs no attention, which frees your focus but not your budget (P7-R22). Default: keep a written ranking by 9:20. A later trigger can replace a held position only through the Q446 rotation rule.

**Q446. Can a winner be reduced to fund a new EP, and what evidence justifies the rotation?**
*Taught + Your call.* Yes. Anurag cut Bandhan by a third to pyramid Thermax, calling it practical rather than perfect (DD P2-R21), and "part rule, part discretion" (DD P5-R27). Decide by your objective: if you need churn, prefer stocks in absolute momentum (DD P2-R18). Beware the survivor bias of Trent-style holds (P2-R19). Default evidence: the held stock is ≥10 sessions past its last closing high and below its daily 10 EMA, and the new EP is a Day-0 trigger with a full plan. Trim to fund it, and keep at least half the core.

**Q447. How are risks aggregated across multiple brokers, accounts, and overlapping strategies?**
*Default (test).* Aggregate issuer/theme exposure across accounts for monitoring, while retaining account-specific NAV, cash, collateral, authorisation, orders, and risk caps. Combined wealth is not automatically deployable in any one broker account or legally separate owner account. Reserve resources where the order will execute and apply both local and aggregate limits. Join instruments by issuer/ISIN with corporate-action mappings, without netting orders across venues as if they shared one book.

**Q448. What exact actions follow a portfolio-risk breach, and in what order are positions reduced?**
*Default (test).* Stockbee's responses are less exposure, no new positions and tighter protection (SB-SA2019-R2). Act in this order:
1. Cancel pending entry orders and stop new entries.
2. For positions still risking capital, cut size or tighten the stop to the last valid structure.
3. Reduce the biggest contributor to the breached stress scenario. Start with the weakest follow-through: no new high in 5 sessions.
4. Trim winners only if still in breach, keeping a 50%–2/3 core (DD P3-R49).

Log each step with its time.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** all accounts, pending orders, original-capital risk, current mark-to-stop giveback, issuer/theme exposure, and scenarios.
- **Decision:** Report each risk measure separately and reserve capacity before submitting concurrent orders. Open profits cannot cancel correlated stress exposure.
- **Acceptance check:** An add can pass the entry-to-stop calculation while failing concentration or multi-session gap loss. Stress prices need stated references and joint scenarios.
