## S10. Initial stop and position size

**When:** Plan the stop and quantity before order submission, including conditional entries. Reconcile and protect confirmed fills promptly under the broker method and specified incident timeout; the historical “within five minutes” is not an allowed protection delay.
**Taught by:** Anurag, Shubham and Anish (MC Part 4 [~1:40:33](https://www.youtube.com/watch?v=okLjHxgiDqE&t=6033s)–1:44:37); Anurag, Avinash and Priyanshu (Part 6 [~2:31:53](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9113s)–2:33:56, ~2:39:06); Anurag (Part 7 [~3:15:11](https://www.youtube.com/watch?v=okLjHxgiDqE&t=11711s)), answering Niranjan (Part 7 [~3:24:59](https://www.youtube.com/watch?v=okLjHxgiDqE&t=12299s)–3:26:01).
**Inputs:** Selected entry/stop variant, maximum permitted fill, invalidation, valid ticks, adverse execution allowance, cost model, mandate budgets, cash/positions/working orders, liquidity and stress capacity.
**Output:** Validated invalidation, maximum fill, constrained quantity and atomic cash/risk reservation; then an order intent, reconciled fills and confirmed valid protection. S11 manages only the verified exposure.
**Advance if / Reject if:** Advance only when the selected stop variant and every cash, cost, liquidity, event and portfolio constraint passes. Missing required values → watch-only. For a structural-stop variant, a stop beyond its permitted width means wait or skip; a flat stop or wider-stop entry is a separately selected variant, not an improvised fallback.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

The stop is 2% or tighter, and its width is set by how tight the entry is. It goes at a bar low, at the day low if that is close enough, or at a flat 2%. Very high-priced stocks get rupee stops, and no buffer is added. Size is the risk budget divided by the stop (0.5% risk: 25% at 2%, 12.5% at 4%), worked out in advance. Avoid the "middle" stop: be tight with big size, or deep with small size by design.

**W10.1. Where does the initial stop go?**
*Taught (conflict).* The options named, by case:
- **Flat 2% below entry:** Shubham's default, "roughly about ₹25" on ₹1,231 (MC P4-R37 ~1:44:37); "a 2% stop loss, ₹12–13" on Ashapura's ~₹664 (P7-R14 ~3:15:11).
- **The third bar's low (~2%)** in Waaree RTL, "where… the post-pullback demand is coming in"; it fails if "a strong supply" comes in (P4-R38).
- **The day low:** ~4% in Waaree RTL, too wide (P4-R36); ~1.5% in Persistent, where the group used it (P6-R3).
- **The second bar's low:** Priyanshu on Persistent (P6-R3).
- **The gap low** as a trader's deep stop: ₹1,178 in Waaree RTL (Vishwa, P5-R35).
- **A rupee stop** for very high-priced stocks (→ W10.7).

What ties them together: whichever level gives 2% or less (P7-R29). DD differs on the day low: never use it, because it sits 4–6% away; anchor on the breakout-bar low instead (DD P5-R6, P5-R9; see Q820, Q837).

**W10.2. How tight should the stop be?**
*Taught.* 2% or less. Niranjan asked whether Anurag uses a fixed 2% when the first 1-minute bar spans more than 2%. Anurag: "2%, or if I can take it lower. We actually started with 4 or 5%. Gradually it started going down, because our entries became tighter… So a tight stop loss is more a function of a tight entry" (MC P7-R29 ~3:24:59). On Persistent: "even a 1.5% stop loss was sufficient, because the stock did not need a 2% stop loss" (~3:26:01). In the replay, "even if you had kept even a 1% kind of stop loss, you would not have been taken out" (~2:39:06), and a participant took it with "1.25 or 1.5" (~2:33:56). On a large cap, 2% "would at times have been an overkill" (P6-R6). DD agrees: Anurag's stops are "at most 1.5 to 2%", and Chirag uses ~1.5% (DD P5-R5, P4-R24).

**W10.3. What if the first 1-minute bar is wider than 2%, as on a high-ADR stock?**
*Taught + Inferred.* Don't widen the stop to fit the bar. That was Niranjan's exact case, and Anurag's answer stayed "2%, or if I can take it lower" (MC P7-R29 ~3:24:59). Inferred from the sources: the wide first bar is then not your anchor. The choices are:
- wait for a tighter structure, such as Waaree RTL's pause in minutes 2–4 and its third-bar low (P4-R29, P4-R38);
- use a flat 2% stop off the entry, accepting that it isn't at a chart level (Shubham, P4-R37);
- skip, if the first-candle move is large against the ADR (P7-R10).

Anish's answer to the same uncertainty was half size on the wide stop (→ W9.16, W10.11). What the sources rule out is a stop between those choices (→ W10.5).

**W10.4. When is the day low the right stop?**
*Taught (conflict) + Inferred.* When it falls inside the bracket. Persistent's red first bar spanned ~1.5%, so the day low gave a 1.5% stop, and the group preferred it to the second-bar low: "the day low would have been better" (MC P6-R3 ~2:31:53). Waaree RTL's day low was ~4% away: "your size will become very small in that" (P4-R36 ~1:41:34). Anurag also rejects going a little below the day low for safety: "if this is going to run, will it even then cut the day low and come up? That may still take out your 2% stop loss" (P6-R9). DD differs: Anurag never uses the LOD, which is 4–6% away and "will completely destroy the math"; a healthy pullback shouldn't go that deep (DD P5-R6, P5-R8). Inferred comparison: MC's narrow day-low entry and DD's rejection of day-low stops are distinct variants. The narrow day-low example does not prove DD adopted an exception. Choose and test one explicit anchor rule.

**W10.5. What is the stop "bracket", and why is there no "middle" stop?**
*Taught + Inferred.* A participant asked whether Anurag keeps one fixed figure, as he himself did with "a flat… 5% risk and a 2% stop loss". Anurag: "I keep a bracket in my mind" (MC P6-R5 ~2:32:55). That means 2% or tighter, fitted to the stock, not one number. The thing to avoid is "the middle stop loss, where it is neither protecting you for a deeper pullback, nor is it giving you a tight entry for a big size" (P6-R8 ~2:33:56). He ties it to the objective discussion: "magnitude-wise… conviction-wise: the bigger problem is the middle path." Size then follows the choice: "you scale your position also accordingly" (P6-R10). Inferred: choose one end, either tight with a big size, or deep with a small size, such as the ₹1,178 gap low at ~12% of capital (W10.10).

**W10.6. Do you add a buffer on a low-ADR stock?**
*Taught.* No. Niranjan: on a low-ADR stock the first candle won't span 2%, so do you pad the stop out? Anurag: "No, I will keep it the tightest possible… Because if a Persistent, an Ashapura, has to work, right, it will work… So 1.5% [or] 2% really does not differ for me, then" (MC P7-R30 ~3:26:01). The reasoning matches DD: the best EPs "are immediate winners" and rarely trade much below your cost (DD P5-R10). A tighter stop buys a bigger size (MC P6-R10). The price is more shake-outs, which the sources accept (→ W8.11).

**W10.7. When are rupee stops used?**
*Taught (conflict) + Inferred.* For very high-priced stocks. Anurag: "this quarter your Power India… and even the 3M that you took… those are stocks of ₹30 [read as ₹30,000-priced]… where we go to rupee-based stop losses" (MC P6-R7 ~2:32:55). Neither stop level is given, and "two ways" is unclear. In the peak-day replay a rupee stop also appears on BDL: "a ₹30 stop loss", described as the same as Ashapura's 2% (P7-R14). That implies a price near ₹1,500 (MC inconsistency #14). Inferred: at ₹30,000 one share is 3% of a ₹10 lakh account, so the stop and the quantity are naturally set in rupees and whole shares. DD differs: Chirag uses a fixed rupee stop of about 1.5% on every stock, for speed (₹10 on ₹600–700, ~₹4.5 on ₹300), and sizes as rupee risk ÷ rupee stop (DD P4-R24, P4-R25; see Q846).

**W10.8. How much is risked per trade, and how is the size worked out?**
*Taught (conflict) + Inferred.* 0.5% of the portfolio in the masterclass example, with position % = risk % ÷ stop %. Anurag on Waaree RTL: "if you take, say, a 0.5% kind of a risk, and you take a 4% kind of a stop loss, your size will reduce to roughly about 12 to 13%". A 2% stop gives "a reasonable amount of size", the 25% that recurs later (MC P4-R36 ~1:41:34). The captions say "5%", and only 0.5% fits the arithmetic (MC inconsistency #8). A participant's "flat… 5% risk and a 2% stop loss" (~2:32:55) is probably the same mishearing. A tighter stop gives a bigger size: on Persistent you "could easily have built anywhere between 20 to 35%" (~2:39:06). Inferred table at 0.5% risk: 4% → 12.5%; 2% → 25%; 1.5% → 33%; 1% → 50% (see W10.16 for a cap). Anurag's own risk percentage is never stated (see Q418, Q420).

**W10.9. What is "flat mathematics"?**
*Taught + Inferred.* Working out the size in advance from a fixed stop, so that no arithmetic happens inside the trigger minute. Anurag asked: at 9:17, "would you have so much time to actually calculate your position size and enter the bid within that 1 minute?" Shubham [?]: "Not exactly. So I just do, like, flat mathematics" (MC P4-R33 ~1:39:31). Inferred: with a flat 2% stop and 0.5% risk, every position is ~25% of capital, so quantity = 25% of capital ÷ price. DD adds Chirag's version: a fixed ~1.5% rupee stop for speed, and mental maths in place of an exact quantity calculation, e.g. ₹10,000 ÷ ₹10 = 1,000 shares (DD P4-R24, P4-R25, P3-R25). The table to prepare is in Not answered below.

**W10.10. What does this look like in rupees on a ₹10 lakh account?**
*Inferred.* Risk = 0.5% × ₹10,00,000 = ₹5,000. Quantity = ₹5,000 ÷ the rupee stop, rounded down.
- **Waaree RTL, flat 2%:** entry ₹1,231, stop ₹1,206 (₹25) → 200 shares, ₹2,46,200 (24.6% of capital).
- **Waaree RTL, gap-low stop:** ₹1,178 (₹53, 4.3%) → 94 shares, ₹1,15,714 (11.6%), risk ₹4,982.
- **Ashapura, 2%:** ~₹664, stop ₹651 (₹13) → 384 shares, ₹2,54,976 (25.5%), risk ₹4,992.
- **A Persistent-type 1.5% stop** → 33% of capital (₹3.33 lakh). At 1% → 50% (₹5 lakh), above the cap proposed in W10.16. Persistent's price isn't given in the sources.
- **A ~₹30,000 stock with a ₹450 rupee stop (1.5%)** → 11 shares, ₹3.3 lakh (33%), risk ₹4,950 (see Q846).

These are frictionless illustrations before caps. They ignore slippage and charges (Q419); the Ashapura and high-priced examples also exceed the proposed 25% cap. Actual quantity must satisfy all constraints, not just the risk division; see operating guide §5 for a cost-aware example.

**W10.11. How do a scale-in and a half position change the risk?**
*Taught (conflict) + Inferred.* Half size on a double-width stop leaves the planned risk unchanged. Anish's first lot is ~12.5%, sized off the ~4% day-low stop. Anurag: "your initial size is 12½%; your actual risk is not 0.5%, it is 0.25%" (heard as "5%" and "25"), i.e. 12.5% × the ~2% where the trade was really invalidated (MC P4-R39 ~1:42:35). Anish answered "Is that so? No, no", and Anurag later summarised the first lot's stop as the day low (~1:47:43). Inferred: with that stop at the day low, the first lot's planned risk is 12.5% × 4% = 0.5%. It is 0.25% only if you exit at the 2% invalidation (see Q428). The second 12.5% carries its own risk to the breakout low, a level that needs the chart (→ W11.14). Vishwa's "half position with a 4% stop loss" also risks 0.5%, the same as full size at 2% (P5-R3).

**W10.12. Does a hybrid or magnitude objective change the stop and the size?**
*Taught + Inferred.* Yes. With a bias you may keep the original stop instead of trailing to cost (Shubham; Anurag: "you could very well have kept it there", MC P5-R24 ~2:08:35). A trader's deep stop for a held Waaree RTL was the gap low, ₹1,178. It is a bet "that the pullback that comes won't be deep enough and won't be sharp enough, and the MAs will catch up", and it was still hit on the spoken "Day 3" (P5-R35 ~2:12:36). Carrying on Anish's desk means accepting "the whole stop loss" (~2:08:35). Inferred: a deep stop at 0.5% risk means roughly half the size (W10.10), and the "middle stop" warning applies: deep with small size, or tight with big size, never in between (P6-R8). A velocity trade uses the tight end of the bracket at full size (P4-R37).

**W10.13. How precise should the stop-order trigger be?**
*Taught + India fact.* Not hyper-precise. The masterclass case is Aditya's "1219.15" [?] on Waaree RTL's trailed stop. Anurag: "Why do you need to keep it so precise?" A level like 122x can be hit while 1219 isn't, and "people get shaken out a lot in this" (MC P4-R50 ~1:51:50–1:52:52; → W11.8). The same lesson applies to the initial stop: put it at a level the stock shouldn't revisit if the trade is working, not at the exact paisa. India fact: the tick size comes from the security's tier for the date. If the date-specific tick were ₹0.10, 1219.15 would be invalid; that conditional calculation cannot establish what was said in a 2025 replay. Keep both caption interpretations uncertain until the historical tick and audio/chart are checked (see Q974).

**W10.14. When is the stop order placed, and what protection does it give?**
*Taught + India fact + Inferred.* Stops are set "in real time, within the 5 minutes" of the entries (MC P7-R13 ~3:15:11). DD gives the mechanics. With ICICI, Anurag places the stop order only after the buy fills, because placing both together blocks margin twice. A broker that attaches a flat % stop after the fill (Zerodha, per Aishwarya [?]) lets you enter it directly (DD P5-R3, P5-R4). India fact: NSE's regular pre-open excludes stop-loss orders. Stops do not carry into the closing auction session as ordinary protection; at NSE that session currently covers cash stocks with derivatives, 15:15–15:35, with revised timings scheduled from 7 December 2026 ([IN-SESSION](../answers/india-market-reference.md#sessions)). Exchange stop orders and broker conditional triggers (e.g. Kite's GTT) are different mechanisms ([IN-BROKER](../answers/india-market-reference.md#broker-adapters); see Q401, Q402). Inferred: until the stop is acknowledged, the position is unprotected.

*Inferred — operational application:* use a verified broker capability matrix rather than the speakers' platform anecdotes. On partial fills, protect confirmed residual quantity and reconcile remaining entry/protection. On timeout, query order/trade state before retrying. Do not duplicate the entry or full-size stop. A triggered stop-limit may remain unfilled; an acknowledged conditional trigger does not guarantee an exit (agent contract §6).

**W10.15. What is the gap risk on a position you carry?**
*India fact + Inferred.* A carried stop does not guarantee the opening exit price (see Q961). Stop-loss orders can't sit in the pre-open, so an overnight gap below your stop is not guaranteed an exit at that stop. An auction exit requires a separate supported order; an ordinary stop can act only in a permitted session and may still fail to fill ([IN-SESSION](../answers/india-market-reference.md#sessions)). Inferred arithmetic: a 25% position that opens 10% below the entry loses 2.5% of capital, five times the 0.5% plan. A 6% gap down on the same position costs 1.5%. The sources don't discuss this. Their carry stops are the original stop and the gap low (MC P5-R24, P5-R35), and most Day-0 trades shown had been trailed to cost before the close (P6-R20). The carry decision itself is in S12.

**W10.16. Is there a maximum position size, and how does margin limit it?**
*Taught + Default (test).* No cap is taught. The sizes shown are 25% at a 2% stop (MC P4-R36), Anish's "actual position size" of 25% (P4-R39), and "anywhere between 20 to 35%" on Persistent (~2:39:06). Margin is the limit that binds: about 3–4 bids a day, and on the peak day Anurag held only Ashapura and BDL because he was "already full on margin" (P7-R7, P7-R17; → W7.7). Six to eight Persistent-like winners a quarter, with size, mean "utilising your whole margin" (P6-R21). DD: one Bandhan Bank position was "nearly 80% of the size" and exhausted his margin, so he trimmed it by a third to pyramid Thermax (DD P2-R21). Default (test): cap a new Day-0 position at 25% of capital, and at 30% including pyramids. A 1% stop then risks 0.25%, not 0.5% (see Q423).

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Read the selected stop variant and mandate budget; 0.5% risk and 2% stops are source examples, not implicit account settings.
- Choose a valid invalidation known at decision time. If a structural stop exceeds the variant limit, wait or skip; fixed-percentage stops are a separate variant.
- Size at maximum permitted fill with adverse exit allowance and quantity-dependent costs (operating guide §5).
- Take the largest valid whole-share quantity satisfying cash, attempt/event, issuer/theme, portfolio and liquidity constraints; round prices then recompute.
- Reserve cash and risk atomically across positions and pending orders. A smaller stop does not waive notional or stress limits.
- After every fill, reconcile actual quantity, remaining entry and valid protection promptly; no five-minute grace period is implied.
- Unknown order state or failed protection → inhibit new risk, retain valid protection and execute the incident procedure.
- Freeze original R0 and event-budget usage. Recheck stress and funding at S12 before any overnight carry.

### Conflicts at this stage
- **The day low:** preferred on Persistent at ~1.5% (MC P6-R3) vs too wide on Waaree RTL at ~4% (MC P4-R36) vs never using the LOD (DD P5-R6). Keep the MC narrow day-low variant separate from DD's breakout-bar variant; do not silently reconcile the disagreement.
- **Day low vs second-bar low** on Persistent: the group vs Priyanshu (MC P6-R3).
- **Flat 2% vs a bracket:** Shubham (MC P4-R37), the participant at ~2:32:55 and Anurag's DD "at most 1.5 to 2%" (DD P5-R5) vs a bracket fitted to the stock (MC P6-R5). One reading fits both: 2% is the ceiling, and a flat stop is the default inside it (see Q900).
- **Risk per trade:** 0.5% vs the captions' "5%" (MC inconsistency #8).
- **Anish's first-lot risk:** 0.25% (Anurag) vs 0.5% if the day-low stop is kept (see Q428). Anish disputed it on air.
- **Rupee stops:** only for ~₹30,000 stocks (Anurag, MC P6-R7) vs a fixed rupee stop on every stock (Chirag, DD P4-R24).
- **BDL's ₹30 stop** at "the same" 2% implies ~₹1,500, against the ₹320 → ₹314 example (MC inconsistency #14).

### Not answered by the sources
- **The account-level risk limit.** No total open-risk or daily-loss limit is taught. *Default (test):* total capital at risk on new Day-0 entries ≤2% (four entries at 0.5%), which matches ~3–4 bids a day (MC P7-R7).
- **A position-size cap.** *Default (test):* 25% at entry, 30% with pyramids (see Q423).
- **The capital figure risk is measured on.** Not stated. *Default (test):* the lower of net asset value at the open and current net asset value (see Q417).
- **Slippage and charges in the risk figure.** Not taught. *Default (test):* use the maximum permitted fill, adverse exit allowance and quantity-dependent round-trip cost function from agent contract §5; solve for the largest quantity satisfying every cap (see Q419).
- **What "margin" means.** The sources never say whether it is cash or broker leverage. *Your call.*
- **Stop-order trigger and limit spacing.** Never answered; Anurag promised to return to it (MC ~1:52:52). *Default (test):* choose trigger/limit spacing from valid ticks, liquidity and broker support; include adverse execution in sizing. No generic 0.5–1% spacing is established by the source (see operating guide §5) (see Q405, Q825).
- **When to switch from a % stop to a rupee stop.** Not stated beyond ~₹30,000 prices. *Default (test):* always express the stop in valid ticks; if one share's risk exceeds the budget, skip the trade (see Q427).
- **The flat-mathematics table.** *Default (test):* the evening before, write for each candidate the quantity at 1%, 1.5% and 2% stops, capped at 25% of capital.
- **Anurag's own risk percentage.** Never stated.
