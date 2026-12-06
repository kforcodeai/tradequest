## 19. Day-0 opening entries and opening-range construction

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The taught Day-0 entry is a resting buy at the first 1-minute bar's high (or at the high of a short minute-2–4 consolidation) with a flat stop of 2% or less; a blind 9:15 entry needs a bias formed beforehand, and a stock that runs away is simply missed.

**Q305. What conditions permit an immediate opening entry rather than waiting for a defined price structure?**
*Taught.* Only a bias formed in advance. Vishwa's pre-placed 9:15 order needs stacked context: a good gap context, good fundamentals, and 4–5 EPs already working this season (MC P5-R1, P5-R4). A theme can supply the bias, as when 2–3 PSU banks have already run (MC P5-R16). Anurag: an anticipation entry "can never work without a bias" (MC P5-R15). Exit at the 2% stop if the first bar fails (MC P5-R2); an open buyer of Thyrocare's 16% gap lost 2% (MC P6-R14). Note the tension: in DD, Anurag calls the 9:15 order the point "in sync with the institution" (DD P1-R15), while in MC he waits for structure (MC P4-R29).

**Q306. How are indicative pre-open prices distinguished from executable prices and the actual opening print?**
*India fact + Taught.* Chirag's 09:08 scan is historical teaching (MC P1-R24). Under NSE's current regular pre-open, market and limit orders are accepted in the initial 09:00–09:05 phase; only limit-order activity follows, with random closure during 09:08–09:10. The indicative equilibrium price can change until closure; the published auction result establishes the open. If no price is discovered, the first continuous-session trade establishes it. Use actual session state and feed receipt time, not a fixed 09:08 timestamp. Checked 8 November 2026: [NSE pre-open](https://www.nseindia.com/static/products-services/equity-market-pre-open); [dated session reference](india-market-reference.md#sessions).

**Q307. Is an auction entry available and suitable for the chosen broker, order type, and security?**
*India fact + Taught + Default (test).* Verify broker, product, security and session support. Vishwa's market-order example is teaching (MC P5 ~1:56:43), not proof of current broker behaviour. NSE's current pre-open accepts market orders only in the initial five-minute phase and excludes stop-loss orders; an AMO is a broker instruction until exchange/order status is confirmed. A limit order constrains purchase price but does not guarantee a fill or immediate protection. Default (test): specify maximum permitted price, quantity, auction eligibility, residual-order handling and post-fill protection before submission; run the shared contract's cash/risk checks. Do not infer an attached-stop capability. Checked 8 November 2026: [NSE pre-open](https://www.nseindia.com/static/products-services/equity-market-pre-open).

**Q308. What exact event defines the opening range: elapsed seconds, a completed bar, or a specified sequence of trades?**
*Taught + Default (test).* The sources anchor on the first completed 1-minute bar, 9:15:00–9:15:59 (MC P4-R28, P6-R2), then let minutes 2–4 form a consolidation (MC P4-R29). Anurag says the time frame is "immaterial": you can act at 30 seconds if the confirmation is there (DD P4-R40, P3-R29). Default: define the opening range as the high and low of the first completed 1-minute bar on your execution vendor's chart, and log the vendor, because bars from different feeds differ.

**Q309. Is the trigger based on the first trade above a level, a sustained trade, or a completed candle close?**
*Taught.* The first trade above the level, not a candle close. Anurag enters when the first bar is taken out within the first minute and doesn't wait for the 5-minute bar to close (DD P4-R39). Orders rest as buy-stops or limits at the first-bar high (MC P4-R30, P6-R2). Examples sit at or just below the high: ₹1,230 against Waaree RTL's ₹1,231 high (MC P4-R34). The DD example (an order at ~₹4,380 against a ~₹4,400 bar) doesn't reconcile and needs the chart (DD inconsistencies #10).

**Q310. How do one-minute, five-minute, and longer opening ranges change entry price, stop width, and missed-trade frequency?**
*Taught + Default (test).* The 1-minute range gives the earliest and tightest entry. On 5-, 10- or 15-minute bars you can give up much of the first five minutes' move (DD P3-R28); in Waaree RTL, a 5-minute chart would have entered later (MC P4 ~1:38:30). Wider ranges widen stops: Waaree RTL's opening-range low was ~4% away against a 2% flat stop, which halves size (MC P4-R36). Qullamaggie uses 1-, 5- or 60-minute ranges with the session low as stop (Q-EP2021-R2, Q-EP2021-R3). Default: test 1- vs 5-minute triggers on the same events and compare entry price, stop %, fill rate and expectancy.

**Q311. What makes a first red candle a usable demand anchor rather than a sign of genuine selling pressure?**
*Taught + Default (test).* Anurag calls a slightly red first bar after a gap the best opening: the gap is the first validation of demand, and taking out the red bar reconfirms it (DD P4-R38 ~1:50:07). Chirag: the red bar has "no meaning"; it is only an anchor (DD P5-R24). Persistent's ~1.5% red bar worked with a buy-stop at its high and a stop at its low (MC P6-R2, P6-R3); Thyrocare's rejection was "too big" (MC P6-R11). Vivek would only track a red bar, looking for a failed breakdown (MC P7-R3). Default: usable if its range is ≤2%, less than half the gap is filled, and it doesn't close in its bottom 20%.

**Q312. What qualifies as a tight opening bar relative to price, spread, and the stock's normal movement?**
*Taught + Default (test).* Tight means the stop fits your bracket: "a tight stop is a function of a tight entry", 2% or less (MC P7-R29). Large caps need less, and 2% can be "overkill" (MC P6-R6). A first move that is large against the ADR means the stock is extended (MC P7-R10). Default: first-bar range ≤2% of price, ≤50% of the 20-day ADR%, and at least 10× the spread.

**Q313. Is the entry above the first-bar high, above an inside range, or above a later pivot, and when is each allowed?**
*Taught + Default (test).*

- Above the first-bar high: the default, especially after a red first bar (MC P6-R2, DD P4-R38).
- Above a minute-2–4 consolidation or inside range: after a strong green first bar (MC P4-R29, P7-R5).
- Above a later pivot such as an intraday flag: mainly a pyramid point, not the first entry (DD P5-R12, MC P4-R43).
- A failed breakdown after a red bar: Vivek's tracking idea (MC P7-R3).

Default: use the first-bar high when its range is ≤2%; otherwise wait for an inside range ≤2% within the first 15 minutes.

**Q314. What price or tick buffer applies to the trigger, and why?**
*Taught + Default (test).* The sources use no buffer. Anurag bid ₹1,230 against a ₹1,231 high (MC P4-R34), warns against hyper-precise levels (MC P4-R50), and adds no stop buffer for low-ADR stocks (MC P7-R30). Default: trigger at the first-bar high + 1 tick (check NSE's current tick-size table) and limit at trigger + 0.3%. Test whether a 1-tick buffer or a 0.1% buffer changes the false-trigger rate.

**Q315. How long may a trigger remain valid before the context becomes stale?**
*Taught + Default (test).* Entries and initial stops go in within about the first 5 minutes (MC P7-R13), many EPs resolve in 5–15 minutes (DD P4-R14), and decisions are judged in the 9:20 context (MC P7-R18). Gap-day enthusiasm fades after 11:00 (MC P6-R20). Default: cancel an unfilled Day-0 opening order at 9:30. Anything later needs a fresh setup (DD P2-R33).

**Q316. If the first bar is exceptionally wide, what alternative entry can restore acceptable risk geometry?**
*Taught + Default (test).* Options: wait for a minute-2–4 consolidation and use its low (Waaree RTL's third bar, ~2%, MC P4-R38); use a flat 2% or rupee stop instead of the day's low, which sits 4–6% away and "destroys the math" (DD P5-R6, P4-R24); or enter half size on the wide stop and add after the tighter level holds (Anish's 12.5% → 25%, MC P4-R39; Vishwa's half position with a 4% stop, MC P5-R3). Skip it if the rejection is too big (MC P6-R11) or the first move is large against the ADR (MC P7-R10). Conflict: Qullamaggie and Stockbee use the session or event-day low as the stop (Q-EP2021-R3, SB-FLOW2014-R5), and MC participants preferred the day low on Persistent's narrow red bar (MC P6-R3).

**Q317. If the stock rises through several bars without an anchor, when must the trade be accepted as missed?**
*Taught + Default (test).* At once. "Missed is missed" (MC P5-R28); if it runs straight away, accept missing it (MC P4-R29). Five or six back-to-back green 1-minute bars are "the most difficult to take" and usually get missed (DD P5-R2). Default: if price trades more than one planned stop distance (2%) above your would-be trigger without a pause, mark it missed and move it to the follow-through list (MC P6-R29, P3-R43).

**Q318. What is the maximum acceptable slippage or extension beyond the trigger before the order must be cancelled?**
*Default (test).* The sources give no number, only "don't chase" (MC P4-R29, P5-R28). Default: cancel if the fill would land more than 0.3%, or more than 15% of the stop distance, above the trigger, whichever is smaller. On a 2% stop both equal 0.3%, so a ₹1,231 trigger caps at about ₹1,235. Review fills monthly; if average slippage exceeds 10% of R, tighten the limit.

**Q319. How are the stop and quantity recalculated from the actual fill rather than the intended price?**
*Taught + Default (test).* Recalculate from the fill. Chirag sizes as rupee risk ÷ rupee stop (₹10,000 ÷ ₹10 = 1,000 shares) and rounds mentally (DD P4-R25, P3-R1). Shubham's flat 2% on a ₹1,231 fill is about ₹25 (MC P4-R37). Default: stop = fill × (1 − stop %) or the anchor level, whichever is higher. If the actual risk exceeds the planned risk by more than 20%, sell the excess shares at once rather than widen the stop.

**Q320. What exact price behaviour immediately after the fill confirms or contradicts the opening-entry thesis?**
*Taught.* Confirms: little or no trade below cost, a near-zero MAE ("winning horses never come back to the gate", DD P5-R10); a pullback that is reclaimed (MC P7-R21); a later breakout bar stronger than the trigger bar (DD P5-R14). Contradicts: a failed pullback (DD P5-R11); losing the breakout-bar low or trail level after the move (DD P5-R15); volume with no price progress (DD P3-R13). A single breakdown bar is a caution, not an automatic exit (MC P4-R47). Expect the answer by ~9:45–10:00 (DD P4-R34).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** actual continuous-session open, bar-completion times, trigger observation, best executable quotes, and expiry.
- **Decision:** For completed first-bar logic, the bar high becomes usable only after completion. A live partial-bar entry is a different declared variant.
- **Acceptance check:** Backtests cannot enter at 09:15 using the final 09:15–09:16 high or low. Reconcile any auction print folded into the first chart bar.
