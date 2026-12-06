## 32. Pyramiding, adding, and trading around a core

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Add only when price revalidates demand at a named trigger with room left to run. Give each add its own stop, and keep total capital risk inside the original per-trade budget, so an add risks open profit rather than fresh capital. Trade around a 50%–2/3 core only with simple resting buybacks, not perfect ones.

**Q513. What evidence must exist before a first add is permitted?**
*Taught + Default (test).* On Day 0, two things must be true. First, a decent pullback near the highs has bounced, which "revalidates the demand that came in in the first five minutes". Second, room is left for the day: at 8–9% above the previous close, ~11–12% left was "enough to pyramid" (MC P4-R43, P4-R44). On later days the evidence is a shakeout to the 10 MA, a break of an intraday flag, or a small up bar showing holders aren't selling (MC P6-R33, P6-R38, DD P5-R12). Default (test): the core's stop must already be at or above cost, so the add risks open profit, not new capital (DD P5-R39).

**Q514. Are adds allowed only to profitable positions, and how is a profitable position defined after costs?**
*Inferred + Default (test).* Yes. Every add point taught sits above a working entry after an initial move (MC P4-R43, P7-R40). Anurag's scaling rule is to risk open profit and keep capital risk small (DD P5-R39). Default (test): a position counts as profitable only when its stop can sit at or above weighted average cost plus measured round-trip charges, and that stop is still at least one normal pullback below price (MC P7-R15). Take the charge figure from your last 20 contract notes, not from memory.

**Q515. What exact new trigger supports each add rather than simply a desire for more exposure?**
*Taught.* The sources name five triggers:
- Day 0: a bounce from a pullback near the highs, with ~10% or more room to the day's band (MC P4-R43, P4-R44).
- Day 0: the break of an intraday flag after the first move (DD P5-R12).
- Day 0: Anish's scale-in from 12.5% to 25% once the third candle confirms the tighter ~2% invalidation. Anurag: "I don't do it, but nice" (MC P4-R39).
- Days 1–5: a pullback that shakes out on the 10 MA (MC P6-R33).
- Days 1–5: a break above a red bar's high, or the next green bar, after a small white bar (MC P6-R38).

Write the trigger's name in the journal before you submit the order. Wanting more exposure is not a trigger.

**Q516. Is an add close to the original entry attractive because risk is controlled or because price has failed to progress?**
*Inferred.* Usually it means price has failed to progress. The best EPs show near-zero MAE: "winning horses never come back to the gate" (DD P5-R10). A failed pullback makes a stop-out likely (DD P5-R11). Anurag's adds sit above a strong Day-0 entry. When one pulled back toward his cost, that first entry's cushion let him hold (MC P7-R40). So an add near the first entry is valid only after price has progressed, pulled back and reclaimed (MC P7-R16, P7-R21). Adding to a position that never left cost is averaging into a stall.

**Q517. Does each add have its own stop or share a common thesis-level stop?**
*Taught + Your call.* The sources show three methods:
- Anish gives each tranche its own stop: the first entry at the day low (~4%), the add at the breakout low (MC P4-R39).
- Anurag trails the whole position under the latest reclaimed pullback, e.g. at ₹320 the stop goes to ₹314 (MC P7-R20).
- Chirag ignores chart structure and uses a fixed ~1.5% rupee stop (DD P4-R24, P4-R27).

Default (test): use a separate stop for each tranche on Day 0, each no more than 2% below its fill. Once the core's stop is at or above cost, merge them into one stop under the last reclaimed pullback.

**Q518. What is the aggregate rupee loss if all tranches exit at their intended protective levels?**
*Default (test).* Add up shares × (fill − stop) for every tranche, then add the round-trip charges. Example on a ₹20 lakh account:
- Core: 500 shares at ₹1,000 with the stop raised to cost risks ₹0 before charges.
- Add: 231 shares at ₹1,080 (12.5%) with a 2% stop at ₹1,058.4 risks ~₹5,000, or 0.25% of equity.

Rule: the total must stay within the original per-trade risk of 0.5% of equity (MC P4-R36). Compute it and record it before each add.

**Q519. What is the aggregate equity loss if the enlarged position gaps through those levels?**
*India fact + Default (test).* A stop doesn't guarantee its price (SEBI risk disclosure). Bonde's sizing assumes there is no large adverse gap (SB-RISK2014-R5). Stress-test the position as value × assumed gap. A non-F&O stock can't move more in one session than its band (2/5/10/20%). F&O stocks have dynamic bands that can widen. Example: 37.5% of equity in one stock, hit by a 10% gap-down open, loses 3.75% of equity against 0.25% planned. Default (test): size the position so that a gap equal to its band (10% for F&O stocks) loses no more than 3% of equity. Qullamaggie caps overnight exposure at 30% per instrument (Q-SETUPS2021-R2).

**Q520. How does weighted average cost change after each add, and can ordinary noise now threaten the whole position?**
*Default (test) + Taught.* New average cost = Σ(shares × fill) ÷ Σ shares. Example: 500 shares at ₹1,000 plus 250 at ₹1,080 gives ~₹1,026.7. A ~4.9% dip from ₹1,080 then takes the whole position back to cost. That is about 2.5 days' range for a 2%-ADR stock but a single ordinary day for a 5%-ADR stock. This is why Anurag values the strong Day-0 entry: it lets him hold through pullbacks toward cost (MC P7-R38, P7-R40). Default (test): after an add, the gap between price and average cost must be at least 1× ADR. Otherwise the add was too big. Don't move a stop to cost while one normal dip can hit it (MC P7-R15).

**Q521. What caps the number, size, and timing of adds?**
*Taught + Default (test).* The sources teach these caps:
- Margin: ~3–4 bids a day, and when margin is full you stay with what you hold (MC P7-R7, P7-R17).
- Room left in the day (MC P4-R44).
- Liquidity: Day 0 is the best day to build size (MC P7-R39).
- Anish's full size of 25% (MC P4-R39).
- An ~80%-size Bandhan position ate Anurag's margin until he trimmed it (DD P2-R21).

Default (test): at most two adds per event, each no bigger than half the core, and the total no more than 30% of equity overnight. Day-0 adds go in before ~11:00 IST, when enthusiasm fades (MC P6-R20). Later adds need a daily-chart trigger and must come more than 10 sessions before the next result date.

**Q522. Is a large original gain being used to justify an add with poor prospective risk-reward?**
*Inferred + Default (test).* Check for it every time. An add must stand on its own risk-reward, since "RR is the only edge" (DD P3-R21). Don't add into extension:
- After 2–3 big bars, a pullback is due (MC P6-R29).
- Desperate entries in extended stocks are a named mistake (MC P6-R40).
- A clearly extended stock needs a long consolidation first (MC P7-R11).

Test: would you take this exact entry, stop and size as a fresh trade with no position? If not, skip the add. Default (test): no add while the close is more than 2 ADRs above the 10-day MA.

**Q523. How are realised profits, unrealised profits, and fresh capital treated when calculating the risk budget for an add?**
*Taught + Your call.* Anurag splits open risk into capital risk (initial stops) and profit risk (open profit a pullback can take back) (DD P5-R38). He scales by keeping capital risk small and accepting large profit risk: "manage like a day trader, hold like a positional trader" (DD P5-R39). Yet he hedges when open profit reaches ~8.5R, because "you would never take a 7–8R risk at entry" (DD P4-R8). Bonde lets accumulated gains raise his risk (SB-RISK2014-R7). Default (test):
- Each add's fresh capital risk is at most 0.5% of equity.
- Realised profit joins equity at the next weekly sizing refresh (SB-RISK2014-R6).
- Hedge or trim once a single position has more than 5R of open profit at risk.

**Q524. When should a failed add be removed while the original position remains intact?**
*Inferred + Default (test).* Remove it when the add's own trigger fails, i.e. it loses the reclaimed pullback or flag it was bought on. Losing the trail level after a move up shows that buying momentum is weakening (DD P5-R15). Anish's tranche stops work this way: the breakout-low stop takes out the add, and the day-low stop keeps the first entry (MC P4-R39). Default (test): exit the add at its own stop (≤2% below its fill), or if the day closes below its trigger bar's low. The core keeps its own stop. Record the add's result as a separate tranche.

**Q525. What evidence supports trimming and buying back around a core compared with simply holding?**
*Taught + Default (test).* Only one replay and a risk argument. In Anurag's Day-1 replay, he entered at ~₹740 and hedge-sold part at ₹837.5 on a breakdown after an upper circuit. He kept the core and bought back near the sell price (DD P3-R48, P4-R1–R9). His argument: a 12.5% open gain on a 1.5% stop is ≈8.5R of open profit at risk (DD P4-R8). Chirag adopted "sell and buy back imperfectly" from Anurag (DD P4-R12). No win rate or expectancy was given. Default (test): over at least 30 episodes, compare the actual net P&L from trims and buybacks with a shadow line that holds the full position on the core stop. Keep the practice only if it wins after charges and fewer than 20% of buybacks are missed.

**Q526. What re-entry or buyback rule prevents a temporary trim from permanently missing the intended larger move?**
*Taught.* Place a resting buyback order when you sell. Anurag's was ~₹3–4 [?] above the sale. After a ₹837.5 sale, he moved it to ~₹836–837 once price dipped (DD P4-R5, P4-R6, P4-R9). Don't wait for a perfect setup such as a 10 DMA catch-up, a flag or a tight bar. Missing that moment by 10–30 minutes can lose the whole position (DD P3-R50). If the stock falls far below your level (₹800/₹780), sort out the re-entry the next morning (DD P4-R10). Re-buying higher is fine, because persistent stocks keep reappearing in scans. Re-enter with a fresh stop and drop the value-investor ego (DD P2-R22, P2-R23).

**Q527. How are increased charges, taxes, attention demands, and execution errors included when evaluating active management around a core?**
*India fact + Default (test).* Every trim and buyback is a round trip. It pays brokerage, STT, exchange transaction charges, the SEBI fee, stamp duty on the buy, GST and a DP charge on delivery sells. Check the current NSE/SEBI circulars and your broker's tariff for rates. Each sale also realises a gain, so check its tax treatment with a tax adviser. Attention is a cost too: Anurag placed the buyback and left for work (DD P4-R9, P4-R14). Default (test): log every around-the-core action with its charges, slippage in R and minutes of screen time. Include all of them in the Q525 comparison.

**Q528. How is pyramid performance attributed so a good initial entry does not hide consistently poor additions?**
*Default (test).* Give every tranche its own row under the trade ID, with fill, own stop, R at entry, exit and net P&L. Report three numbers:
1. core-only R;
2. adds-only R and win rate;
3. add P&L against a no-add counterfactual.

If adds show negative expectancy over at least 30 adds, stop adding, even if whole trades are profitable. A blended trade P&L hides exactly this. Anurag credits his strong Day-0 entry for making the adds holdable (MC P7-R40).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** per-tranche fills, weighted cost, candidate add trigger, current stops, and event/portfolio headroom.
- **Decision:** An add requires fresh permission under current notional, capacity, and stress constraints, even if its original-capital loss is covered by paper profit.
- **Acceptance check:** Removing a failed add must leave correct residual protection for the core. Treat partial cash sales and buybacks through the holdings ledger, not an assumed independent short position.
