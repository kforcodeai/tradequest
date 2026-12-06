## S11. Day-0 in-trade management

**When:** From the fill to the close of the gap day (Day 0). In the Waaree RTL replay the bid went in between 9:16 and 9:17 IST; most management decisions are over by about 11:00.
**Taught by:** Anurag with Shubham, Anish and Aditya (MC Part 4 [~1:44:37](https://www.youtube.com/watch?v=okLjHxgiDqE&t=6277s)–1:56:41); Akshat, Niranjan, Shubham and Anurag (Part 5 [~2:05:32](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7532s)–2:09:35); Avinash and Anurag (Part 6 [~2:37:03](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9423s)–2:43:54); Anurag and Anish (Part 7 [~3:15:11](https://www.youtube.com/watch?v=okLjHxgiDqE&t=11711s)–3:22:27 and [~3:29:04](https://www.youtube.com/watch?v=okLjHxgiDqE&t=12544s)–3:30:05). The deep dive adds Anurag's and Chirag's trailing rules.
**Inputs:** each filled position (entry price, quantity, initial stop and R from S10); the objective tagged before entry (velocity, hybrid or magnitude, from S8); the live 1-minute chart (first bar, trigger and breakout bars, latest 1-min swing low, the 1-min 10 MA); the previous close and the stock's price band; margin in use; the other live tiles.
**Output:** Reconciled exposure, fills, protection and exit intents, each with reason and time; adds have fresh S8–S10 checks. Still-open positions face S12 checks before the applicable session cut-off.
**Advance if / Reject if:** Apply the predeclared management and incident rules. A stop crossing creates an exit condition, not proof of a fill. Carry eligibility requires S12; new adds/re-entries must fit remaining event and portfolio budgets.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Once filled, the trade is managed by the objective set before entry, not by feel. With no stock bias, the velocity style trails tight on the 1-minute chart (under the swing low, then under the breakout bar, then cost-plus) aiming for a stop near cost by about 11:00, which does not eliminate capital risk; it scratches many trades, like Waaree RTL, and keeps the ones that never come back, like Persistent. Part 7 adds the refinement Anurag endorses: raise the stop only after a pullback is reclaimed and trail just under it, which is what BDL lacked, though this pulls against the 11:00 rule. Some biased hold examples retain the original stop; Shubham's magnitude example omits partials, while hybrid partials remain unspecified. (Day numbering: the speakers call the gap day "Day 1" in these replays; here it is Day 0.)

**W11.1. Once filled, what are the risk steps, in order?**
*Taught.* Anurag lists three, once "our risk is on in the trade" (MC P4-R46 ~1:48:48–1:49:48):
1. Watch for "the selling pattern".
2. "If in between you have to make an adjustment", decide how to adjust the stop.
3. As Anish said, decide "how do you have to pyramid", and how you manage "risk within the pyramid".

His rider: this is "a very minute time frame" that "may be subject to a lot of noise", so decide how much rejection you need before acting (P4-R45). Steps 1 and 2 are W11.2–W11.11 below; step 3 is W11.13–W11.14. (see Q822)

**W11.2. What is the stop protecting, and when is raising it "too early"?**
*Taught.* Raise the stop only at "an optimum point where your thesis of buying here is failing" (MC P4-R41 ~1:45:40). The thesis has two legs: context (good results, a good gap context) and price action ("a good contraction", then "the perfect bar, which actually validated your entry") (P4-R42). On the bars right after the Waaree RTL fill, Shubham said "Not here", "Too early, as of now", "Still no". Anish adds a floor: don't move to cost while price is so close that "if one drop comes, it will blow straight through… it's too close to the stop loss now" (P7-R15 ~3:16:16). DD adds Anurag's yardstick: a healthy pullback after entry "should not be as deep as the LOD" (DD P5-R8 ~1:54:30). (see Q822, Q499)

**W11.3. What counts as a selling pattern, and what is only 1-minute noise?**
*Taught + Default (test).* "Selling pattern" is never defined. What is taught:
- The 1-min chart is only for a precise entry in a stock "very volatile in the first five to 10 minutes"; "many a time, 1 minute can also be noise" (MC P4-R28, P4-R45 ~1:48:48).
- A small breakdown bar after entry calls for being "a bit cautious, in terms of if I need to take an early exit", not for an exit (P4-R47 ~1:49:48).
- How much to tighten "depends on how big the reversal is, and the context" (P4-R48).
- DD adds: if a post-entry pullback fails, "the stop-out chance is very high"; losing the breakout or trail level after a move up "invalidates the whole EP theory" (DD P5-R11, P5-R15 ~1:55:32–1:56:37).

Default (test): count as selling only a 1-min close below the breakout bar's low, or a lower high followed by a break of the pullback low. A single red bar that holds the breakout bar's low is noise.

**W11.4. In the velocity style, what is the trailing sequence, and what triggers each step?**
*Taught.* Shubham's sequence on Waaree RTL, which Anurag says "most of us would have played" (MC P6 ~2:39:06):
1. A green bar breaks the recent high (1243): stop to just below "the recent swing, the one-minute swing" low (P4-R49 ~1:49:48–1:51:50).
2. About 1R [?] in profit: stop to just below the low of the breakout bar, though that is "slightly below your cost" (P4-R51 ~1:52:52–1:53:53).
3. "It's extended a bit" and "might show a pullback now": stop to cost-plus (P4-R52 ~1:53:53).

From then on, "you're risking only your profits… None of your capital is on the line" (~1:54:54). Each step is set off by a price event, not by the clock. The cost-plus amount is never stated. (see Q545, Q551)

**W11.5. How did Avinash trail Persistent, and how did it work out?**
*Taught.* Avinash bought above Persistent's red first bar with a 1.5% stop (MC P6-R2, ~2:37:03). Two steps:
1. Stop below the breakout bar, "still not at cost", because "it can give a pullback near the moving average, the 1-minute 10 or so" (P6-R15).
2. Breakeven "after the high of the red bar that comes next after the breakout bar gets crossed" (P6-R16 ~2:38:04).

Anurag: "you're playing it the same way Shubham was playing it." Result: Persistent "never even troubled you, even for 1 minute"; even a 1% stop would have survived, and a 20–35% [?] position could have been built (~2:39:06–2:40:09). The same process scratched Waaree RTL, so don't judge it by the outcome (P6-R17; → W8.13). Expect most such trades to end at "a minor loss or at breakeven" (P6-R18; outcome mix → W8.12). Whether the "10" is simple or exponential is not stated. (see Q839, Q841)

**W11.6. How was Waaree RTL managed on Day 0, bar by bar, and how did it end?**
*Taught + Inferred.* 13 Oct; Shubham trading, Anurag replaying (MC Part 4). Anurag calls this gap day "pure Day 1" (~1:55:56).
1. Bid ₹1,230 at the first-bar high, placed between 9:16 and 9:17; entry marked ₹1,231; a flat 2% stop, "roughly about ₹25" (P4-R34, P4-R37 ~1:43:35–1:44:37). Inferred: stop ≈ ₹1,206.
2. "Now it's triggered", after "a good contraction" and "the perfect bar". Raising the stop: "too early" (P4-R41 ~1:45:40).
3. A decent pullback near the highs; a bounce would give "a revalidation of the demand". Pyramid discussion (W11.13).
4. A small breakdown bar (heard as "32" [?]): caution, no exit (P4-R47).
5. A green bar through 1243: stop to ₹1,219, just under the 1-min swing low (P4-R49 ~1:50:50–1:51:50). Inferred: open risk falls from ₹25 to ₹12.
6. About 1R [?] up: stop just below the low of the 9:38 breakout bar, "slightly below your cost" (P4-R51).
7. "It's extended a bit": stop to cost-plus. Daily check: at the ATH and "clearing the highs" (P4-R52, P4-R53).
8. "You're now out at cost" (~1:54:54); Part 6 says it stopped out "within, say, the next two hours" (~2:40:09).

The exit price and time aren't stated. (see Q818, Q824, Q826)

**W11.7. Was the breakout-bar step triggered at "1R" or after "one hour"?**
*Taught + Inferred.* The captions say "one hour" (MC P4 ~1:52:52). The notes read it as 1R [?], and the exchange supports that: Anurag asked "Can you measure how much it has gone from the—", Shubham asked "From where shall I take it — the entry?", then said "it has exceeded 1…". So it is a distance from entry, not a clock time (P4-R51; open questions, Part 4). If R is the ₹25 stop, 1R is about ₹1,256 (Inferred). DD supports R-based steps: Chirag moves the stop to cost or cost-plus once an EP trade "moves 1R in your favour" (DD P4-R16 ~1:39:38). Keep "1R [?]" on any rule built on this step. (see Q826)

**W11.8. How precise should the trigger of a trailed stop order be?**
*Taught + Default (test).* Not hyper-precise. For the ₹1,219 stop, Aditya would enter "1219.15" [?] (or trigger 1219, limit 1215), because "sometimes it touches a little and goes back up", and with a big position "even a little bit makes a difference" (MC P4-R50 ~1:51:50). Anurag: "Why do you need to keep it so precise?" A level like 122x can be hit while 1219 isn't. Aditya: "22 will get hit but 19 won't get hit… I guess I'll have to keep it loose then." Anurag ("People get shaken out a lot in this") promised to "come back to this" and never did (MC overview, Gaps). Default (test): specify tick-valid trigger and limit prices from the chosen invalidation and broker support, with execution allowance included in sizing. Record triggered-but-unfilled stops. The ambiguous example does not establish a universal 0.5–1% limit offset. (see Q825)

**W11.9. When should the stop go to cost: by about 11:00, or only after a pullback is reclaimed?**
*Taught (sources conflict) + Default (test).* Both positions are Anurag's (MC inconsistencies #9):
- Time-based: the Day-0 stop-out "is always going to happen within the first hour"; "after 11 o'clock most of the enthusiasm is off", and by then "you need to be in a position where… you have no capital at risk" (MC P6-R19, P6-R20 ~2:41:10).
- Structure-based: BDL failed "only because we raised our stop loss too tight". Better to "wait for the pullback, and let that pullback get reclaimed" (P7-R19, P7-R20 ~3:19:24), as Anish did by waiting for Ashapura to cross ₹710 (P7-R16).

DD differs again: Anurag's "win-rate hack" goes to cost-plus "as fast as possible" (DD P4-R32); Chirag moves at 1R, chosen from data within 1R–3R (DD P4-R16, P4-R20). Default (test): compare separate fast-cost and reclaimed-pullback policies on identical entries. Specify the chosen rule and any time override before entry; the earlier proposal combining a reclaim with an 11:00/1R override is an additional unvalidated variant. Compare net returns, drawdown and missed winners, not scratch count alone. (see Q500, Q858)

**W11.10. What is the refined trail after a reclaim, and how did Ashapura play out on Day 0?**
*Taught.* Raise the stop only after the stock has pulled back and reclaimed the pullback, then trail it just under that pullback, not to cost (MC P7-R16, P7-R20). "The moment that pullback gets reclaimed, that is the strongest indication that the demand is sustaining" (P7-R21). Worked example: "if at 320 your stop loss was moved to the 314 region, it would have stayed there", after it "regained 320" (~3:19:24–3:20:24; the stock is heard as "DEPL", probably BDL). Ashapura on the 14th: entry ~₹664 [?], "a very aggressive entry… but a good run, if you are aware" (P7-R12); a 2% stop, "₹12–13" (P7-R14). Anish would go to cost "only if it now crosses 710" (P7-R15 ~3:16:16). Anurag: "this has literally gone to the moon" (probably Ashapura [?]); on the higher timeframe, "Ashapura just survived. And see where the actual reclaim of it happened" (~3:21:24). (see Q857)

**W11.11. What happened to BDL, and what is the lesson?**
*Taught.* BDL looked "like the perfect opening range breakout" (MC P7 ~3:14:10). It was one of the two positions margin allowed, with "like a ₹30 stop loss" (P7-R14 ~3:15:11). The stop was then raised: "BDL had come to cost", and it stopped out "at cost, or else below cost… just around that" (~3:17:20, ~3:20:24). Quoting Chirag: "the entry has failed, but your stock has not actually failed… We failed here only because we raised our stop loss too tight" (P7-R19 ~3:19:24). Higher-timeframe verdict: "BDL fails" (~3:21:24). Lesson: wait for a reclaimed pullback before raising (W11.10); treat an over-tight stop-out as a re-entry case (→ W13.9). Open point: a ₹30 stop that is "the same" as 2% implies a ~₹1,500 stock, which doesn't fit the ₹320 → ₹314 example if "DEPL" is BDL (MC inconsistencies #14). (see Q858)

**W11.12. What timing facts shape Day-0 management?**
*Taught.*
- The first 5–10 minutes are very volatile, which is why entries use the 1-min chart (MC P4-R28 ~1:48:48).
- Waaree RTL and Persistent were both entered "very tight within the first 10 to 15 minutes" (P6-R17 ~2:40:09).
- Day-0 stop-outs come "within the first hour"; "after 11 o'clock most of the enthusiasm is off" (P6-R19, P6-R20 ~2:41:10).
- "Most of your action got over within the first hour"; once the stops are up, the only risk is "a late pullback and you getting stopped out at cost" (P7-R25 ~3:22:27).
- Waaree RTL's cost stop was hit "within, say, the next two hours" (~2:40:09).

DD adds: feedback arrives "by 9:45–10:00", which is why fast stop-raising suits EPs (DD P4-R34 ~1:48:04). (see Q497)

**W11.13. When and where do you pyramid on Day 0, and how much room must be left?**
*Taught + Inferred + India fact.* Anurag's Day-0 add point is a bounce from "a decent pullback" near the highs, which gives "a revalidation of the demand that came in in the first five minutes" (MC P4-R43 ~1:46:41). The room check: Waaree RTL was "8 to 9% up" from the previous close, with "about 11 to 12% more buffer left for the day… That is enough buffer to pyramid" (P4-R44). A strong Day-0 entry lets Anurag "pyramid a lot more at a lower cost" (P7-R38 ~3:29:04). The "shakeout on a 10" add is a later, daily-chart add (→ W12.12). DD adds: the break of an intraday flag after the first move is a pyramid point, one Anurag missed in a replay (DD P5-R12 ~1:55:32). Inferred: 8–9% plus 11–12% assumes a ~20% band. India fact: read the security's actual upper limit from exchange data before counting room. (see Q965, Q513)

**W11.14. How did Anish scale in, and what stop did each tranche carry?**
*Taught + Inferred.* Anish (prop desk) sizes the first entry off the wide day-low stop (~4%), so about 12.5%, then adds to his "actual position size", 25%, at the pyramid point, "where I know that the initial gap has been confirmed" (MC P4-R39 ~1:42:35, ~1:47:43). Each tranche keeps its own stop. Anurag's summary: "your first entry came in here with a day-low stop loss; the second entry came in here with a breakout-low stop loss" (Anish: "the second candle's range"; the level is heard as "125 125" [?], so it needs the chart). Anurag noted the first tranche's real risk is 0.25%, not 0.5%; Anish half-disputed it. His verdict: "Alternative trading. I don't do it, but nice." Inferred: after the add, the worst case is both tranches hitting their own stops, which can exceed the 0.5% budget unless the first stop is raised. (see Q821, Q517)

**W11.15. How do you manage several Day-0 positions at once?**
*Taught.*
- Margin allows only "three to four bids… in a day"; on the 14th Anurag was "already full on margin" and took only Ashapura and BDL (MC P7-R7 ~3:12:07, ~3:15:11).
- Stay with what you hold: "because we only have positions for two stocks, we are still staying with them". GIC, the third candidate, wasn't taken; it "would be dangling" (P7-R17 ~3:18:22). Judge that choice on "the 9:20 context" (P7-R18).
- Anurag calls a stop-at-cost position "risk-free" and says "your attention is not going to go on it"; those words are source teaching, not a guarantee of execution (P7-R22 ~3:21:24).
- On a real day, pullbacks in older EPs and existing positions also take attention (P7-R24).
- Six to eight Persistent-like winners a quarter, taken with size, use the whole margin (P6-R21 ~2:41:10).

(see Q859, Q860)

**W11.16. What does "risking profits rather than risking capital" mean in practice?**
*Taught.* With no stock bias, Anurag and Shubham "don't want to risk capital, because we don't have a reason to"; they are "more comfortable risking profits rather than risking capital" (MC P5-R23 ~2:08:35). In practice the stop goes to cost-plus once the trade has run, so a reversal costs only open profit: "now you're risking only your profits… None of your capital is on the line" (P4-R52 ~1:54:54). Shubham's reason: "not all of these moves will work in my favour", so he keeps "the ones that… don't come back to the point where I entered. And I take many such trades" (P5-R22). The cost, per Akshat: without the move to cost, "as of the end of the day he would still be in the trade" (~2:05:32). DD extends it to scaling up: small capital risk, "very large profit risk"; "manage like a day trader, but hold it like a positional trader" (DD P5-R38, P5-R39 ~2:16:37). (see Q827)

*Inferred — operational qualification:* the capital-versus-profit distinction assumes exit near the stop. Both open gains and original capital remain exposed to gaps, slippage and failed execution; current-equity giveback is a separate risk metric. Stop-at-cost positions retain exposure and incident monitoring (agent contract §§5–6).

**W11.17. If you came in with a bias, or a hybrid or magnitude objective, what changes on Day 0?**
*Taught.* Keep the original stop instead of trailing to cost. Shubham, on review: "If I had to trade it differently, I would probably not have raised my stop loss." Anurag: "you could very well have kept it there" (MC P5-R24 ~2:08:35). Niranjan [?] held Waaree RTL through the day only "because I had a strong bias" from its earlier EPs, its "choppy by nature" daily structure and its "two-day prior move also, an up-move" (P5-R17–R19 ~2:05:32–2:06:34). The mismatch to avoid is trailing velocity-tight and then holding as a hybrid (P6-R27). Choosing the objective, and what each implies, is W8.3–W8.4. (see Q830)

**W11.18. Do you take partial profits on Day 0, and what is decided at the close?**
*Taught + Your call + Default (test).* No Day-0 partials are taught. With a magnitude objective, Shubham "wouldn't take a partial profit either" (MC P4-R54 ~1:55:56). The close was decided before entry: Anish classifies each trade as a day trade or a carry, and "cannot decide on the fly [?]… 'It didn't work, so I'll carry it'" (P5-R25, P5-R26 ~2:08:35–2:09:35); holding overnight "purely depends on the objective of your trade" (Niranjan; Anurag: "Correct", P7-R33 ~3:27:01). A velocity trade still open at the close with its stop at cost-plus is never addressed. Your call: a "day trade" tag exits by the close; a hybrid or magnitude tag carries (→ S12). Default (test): carry is considered only if that branch was permitted before entry and S12 funding, stress and protection checks pass. A stop at or above cost is insufficient; gaps can lose original capital. Day-trade-only positions follow their planned exit deadline. DD's hedge sale is a Day-1 tool (→ W12.14).

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Manage only confirmed exposure with valid protection; reconcile partial fills, rejected modifications and cancellations.
- Apply the preselected trail, not whichever of 11:00, 1R or a reclaim looks best afterwards (W11.9).
- A move to cost still carries costs, slippage, gaps and failed-exit risk; continue monitoring account exposure and order state.
- For a long, never loosen an existing stop merely to accommodate a change of objective; a new experiment requires separate evaluation.
- An add returns through S8–S10, consumes remaining event/portfolio capacity and gets a documented stop. Do not raise the original stop solely to fit the add.
- Use the defined partials rule. MC's no-partials example does not specify every hybrid trade.
- Preserve valid protection when inhibiting new risk; a kill switch must not blindly cancel the only exit protection.
- Before the session's applicable carry/exit cut-off, run S12; stop-at-cost alone does not permit carry.

### Conflicts at this stage
- **When to go to cost** (MC inconsistencies #9): no capital at risk by ~11:00 (MC P6-R20) vs BDL's lesson to wait for a reclaimed pullback (P7-R19, P7-R20). No KB convention; W11.9 proposes a test.
- **MC vs DD on trailing:** in DD Anurag goes to cost-plus "as fast as possible" and, "like how I normally am", keeps the stop at cost (DD P4-R32, P5-R13), which matches the MC velocity style but not MC P7-R20's "not to cost". Chirag (DD) moves at 1R, chosen from data (DD P4-R16, P4-R20).
- **Shubham's objective** (MC inconsistencies #7): "magnitude" in Part 4 (~1:55:56), "most likely hybrid" in Part 5 (~2:06:34); either way he managed velocity-style. Anurag: not a mismatch without a bias (MC P5-R21), but trailing velocity-tight and then holding as a hybrid is (P6-R27).
- **Pyramiding:** Anurag rejects Anish's wide-stop scale-in ("I don't do it, but nice", P4-R39) yet pyramids his own Day-0 entries (P7-R38, P7-R40). Different methods, not a contradiction.
- **BDL's price** (MC inconsistencies #14): a ₹30 stop "the same" as 2% implies ~₹1,500; the ₹320 → ₹314 example implies ~₹320 if "DEPL" is BDL. Needs the chart.

### Not answered by the sources
- **What a "selling pattern" is.** Never defined. Default (test): W11.3.
- **The cost-plus amount.** Never stated. Default (test): entry plus per-share allocated charges and the selected adverse exit allowance, rounded to a valid tick. This is a planned breakeven level, not a guaranteed zero-loss exit (see Q503).
- **Stop-order precision.** Anurag's promised answer never came. Default (test): W11.8.
- **Risk inside a pyramid.** Named as a step (MC P4-R46) but never worked out. Default (test): recompute all tranches and remaining event/portfolio capacity before adding. If capacity is insufficient, reduce or skip the add; do not move the original stop solely to finance it. Each tranche and the whole event retain explicit rupee budgets.
- **How much band room is "enough" to pyramid.** Only the 11–12% example. Default (test): add only if room to the upper band is at least 3× the distance from the add price to its stop (see Q965).
- **Which 10 MA.** "The 1-minute 10" is not specified as simple or exponential. Default (test): 10-period EMA on 1-min bars; compare with the simple MA after 30 trades. It is a different MA from the "shakeout on a 10" pyramid, which is a multi-day add on the daily chart (→ W12.12).
- **A velocity trade still open at the close.** Not addressed. Default (test): W11.18.
- **Choosing between the 11:00 rule and the reclaim rule.** Default (test): W11.9.
