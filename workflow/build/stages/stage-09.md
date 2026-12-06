## S9. Day-0 entry trigger

**When:** Day 0. At 9:15 IST for an anticipation entry; by default in minutes 2–4 after the open (in Waaree RTL the bid went in between 9:16 and 9:17). The examples' entries all came within the first ~5–15 minutes.
**Taught by:** Anurag with Shubham, Priyanshu, Anish and Jibin (MC Part 4 [~1:36:28](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5788s)–1:48:48); Vishwa (Part 5 [~1:56:43](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7003s)–2:04:52); Avinash, Mayank and Vishwa (Part 6 [~2:30:51](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9051s)–2:37:03); Anurag, Vivek and Akshat (Part 7 [~3:10:06](https://www.youtube.com/watch?v=okLjHxgiDqE&t=11406s)–3:15:11, ~3:24:59, ~3:29:04–3:30:05).
**Inputs:** Current timestamped charts and quotes, selected S8 entry/management version, conditional-trigger or signal definition, maximum fill and expiry, and current account resources for S10 validation.
**Output:** A timestamped entry signal or conditional-trigger specification, with maximum fill, invalidation, expiry and cancellation conditions. S10 must validate and reserve resources before submission; a signal is not an order or fill.
**Advance if / Reject if:** Advance only on the selected variant's observable trigger and valid input times. Skip an attempt outside its gap, extension, stop, price or expiry limits. No order is submitted until S10 passes; anticipation and intrabar variants cannot use a completed bar from the future.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Enter on the 1-minute chart at the first-bar high, with a trigger order placed the moment the setup bar shows. After a strong green first bar, wait for a pause near the highs in minutes 2–4. After a red first bar, set the trigger at its high straight away. Buy at 9:15 only with a bias and in a season where EPs are already working, and accept a 2% loss if the first bar fails. Skip oversized gaps, big rejection bars and extended openers; if the stock runs without you, it is missed.

**W9.1. Which chart timeframe is used for the entry, and why only for EPs?**
*Taught.* The 1-minute chart, for the Day-0 entry only. Anurag: "this is something we do in EP, where we go literally onto a one-minute time frame, because it is so dynamic" (MC P4-R28 ~1:38:30). Asked by Niranjan whether that holds only for EPs: "Only for EPs. Only for EPs" (P7-R28 ~3:24:59). It buys precision. On 5-minute bars Waaree RTL's entry would have come later (~1:48:48). The price is noise afterwards: "many a time 1 minute can also be noise", so don't negate a trade on one bar (P4-R45; → S11). Reviews go to 5-minute and higher frames (P7-R26). DD gives the reason it is EP-only: tick and trade density is high only in an EP's opening minutes, and 5-, 10- or 15-minute bars give up much of the first five minutes (DD P3-R26, P3-R28). If the confirmation comes inside the first minute, "you can get in at 30 seconds also… The time frame is immaterial" (DD P4-R40).

**W9.2. After a strong green first bar, what pattern do you wait for?**
*Taught.* A small pause near the highs: "a couple of maybe small bars" in minutes 2–4 (Shubham, Priyanshu; MC P4-R29 ~1:37:29–1:38:30). Waaree RTL's first bar was "strong" and had "extended a bit already since the open". Shubham would "prefer buying it", but not there: "it can run away as well". Priyanshu: "If it had run away straight, I'd hardly have taken it." Anurag summed it up: "everyone right now is very happy with the first-minute bar, and now they're looking at the second-to-fourth minute for a kind of a consolidation." On the peak day he said of GIC: "This is consolidating very well right now… So here either the bid will come, or you are getting ready for a bid" (P7-R9 ~3:13:10). An inside-candle build-up keeps a name on the watchlist (Jubilant, P7-R5). How many bars, how deep and how tight the pause must be is not defined (see Not answered).

**W9.3. Where does the bid go, and when is it placed?**
*Taught.* At the first-bar high, placed the moment the setup bar is visible. Priyanshu: "a buy above the high: my limit order, maybe around the first bar's high" (MC P4-R30 ~1:39:31). Anurag adds three rules:
- "The moment a negative bar comes in… start tracking it a lot more keenly: how the next bar is actually reacting to the negative bar" (P4-R32).
- Keep the order at the first-bar high whether the next bar is similar or breaks down first. Even after a breakdown, that is "the best-case entry you would have gotten, for confirmation" (P4-R31).
- Optimise for time: put the bid in "the moment you've seen this bar", not after working out the size (P4-R34 ~1:43:35).

A break above the first minute's high is what made GIC "better" on the peak day (P7-R8). The same anchor serves a red first bar (→ W9.5). The bid is a trigger above the price, not a resting buy (→ W9.11).

*Inferred — execution boundary:* this is chart-entry teaching. Before submitting even a resting buy trigger, run S10 at the maximum permitted fill and reserve resources. Record whether the setup uses a completed bar or intrabar information; a completed first bar cannot justify a fill before that bar closes. Trigger, acknowledgement and confirmed fill are separate states (operating guide §2).

**W9.4. How did the Waaree RTL entry unfold, with prices and clock times?**
*Taught.* The replay was 13 Oct, and Waaree RTL was the day's only tradable gap, ~4–5% measured from the previous close (MC P4-R27 ~1:36:28).
- **9:15:** a strong first 1-minute bar, green (Vishwa, ~1:56:43). No one in the replay bought it; all looked to minutes 2–4 (P4-R29).
- **9:16:** "a negative bar". Priyanshu planned a buy at the first-bar high (P4-R30).
- **Between 9:16 and 9:17:** the bid went in at ₹1,230, "the moment you've seen this bar" (P4-R34 ~1:43:35). Anurag read "the high is 1231, the low is 1212" on screen; which bar those levels belong to needs the chart (see Q818).
- **Replay clock heard as "99" (9:19 [?]):** Anurag asked whether you could size and bid inside one minute. Answer: "flat mathematics" (P4-R33; → W10.9).
- **Entry marked at ₹1,231** (~1:40:33). Then "still not triggered… Now it's triggered", after "a good contraction" and "the perfect bar, which actually validated your entry" (~1:45:40).

The fill time is not stated. Shubham's stop was a flat 2%, about ₹25 (→ W10.1). Anish would have missed the trade had it fallen straight to ~1140 (~1:43:35). Priyanshu's own trade came later, "on the breakout" (~1:37:29).

**W9.5. What changes when the first bar is red?**
*Taught.* The red bar is itself the setup bar, so there is no waiting for minutes 2–4. Persistent (the 15th) opened ~3–4% up with a "big negative bar" spanning ~1.5%. Avinash placed the entry "at the day high" (the first-bar high) with "the day low as the stop loss", "right at the first minute itself", because "the first minute is a red bar" (MC P6-R2 ~2:30:51). Anurag: "the typical negative-bar kind of breakout setup." Mayank: "most of us even took this trade". It triggered and "never even troubled you, even for 1 minute" (~2:40:09). On the peak day Vivek saw "three negative bars" [?] and would only track them for "a failed breakdown" (P7-R3). Anurag, after the easy entries, starts "looking at entries in the negative bars" (~3:11:06). DD: a slightly red first bar is Anurag's best open, and the red bar is only an anchor for gauging demand (DD P4-R38, P5-R24; see Q836).

**W9.6. When is an anticipation entry at 9:15 allowed, and how is it placed?**
*Taught.* Vishwa's "leap of faith" is a market order placed before the open, so you are "bought immediately" on the first 9:15 candle (MC P5-R1 ~1:56:43). Anurag: "the earliest point of anticipation entry" (~1:57:44). Vishwa stacks the conditions: the gap-up context, good results and "all the fundamental review", the relisting (Waaree RTL), and the "major context" that EPs are working this season, "when we see that four or five have worked before" (P5-R4). Otherwise seasons give "gap and trap, gap and trap". Anurag adds the bias rule: "It can never work without a bias. If you don't have a bias, why would you not wait for the confirmation?" (P5-R15). A theme can supply it: 2–3 PSU banks have run, and the next one gaps on a good result (P5-R16). From then on Anurag asks at every setup whether you'd enter at 9:15 (P5-R5). Pre-open order rules → W9.11.

**W9.7. What does the anticipation entry risk, and how did it play out?**
*Taught.* If the stock breaks down or the first bar is negative, "just keep that 2% stop loss and exit". The alternative is "a half position with a 4% stop loss" (Vishwa, MC P5-R2, P5-R3 ~1:57:44). Anurag: "high-risk, high-reward"; if the stock works, "the only way you can get stopped out is if it completely crashes at that same time" (P5-R12). Day 0 can fail even in later winners: DCB's "very shitty Day-1 move", and Waaree RTL's "Day 1 did not really work for your entry" (P5-R13; Day 1 = the gap day here). Thyrocare is the live case: it gapped ~15.6–16% and broke down, so a 9:15 buyer "would have exited at a 2% loss" (Vishwa, P6-R14 ~2:37:03). Early in a season there is no validation yet (P5-R8). Who does it: Vishwa, and prop desks, which bought M&M and Tata Motors on monthly auto numbers without waiting (~2:03:51; see Q828, Q840).

**W9.8. How much confirmation should you demand before bidding?**
*Taught.* It depends on your bias. "It becomes trader-specific: what level of confirmation do you need before you put in the bid?" (MC P5-R14 ~2:03:51). On Waaree RTL: Vishwa wanted none, Shubham "waited even one minute", and Priyanshu bought later on a breakout. With no bias, wait for confirmation (P5-R15). A bias lets you act early. GIC and Muthoot gave entries that needed a bid "the moment the 9:16 [?] candle got over", and Anurag: "I would have missed this too, unless I had a stock bias here" (P7-R4 ~3:11:06). "If you have a bias, then obviously that bias takes your decision" (P6-R12). DD adds Chirag's warning: between 9:15 and 9:18 [?], "the more confirmation points we find [look for], the more difficulty there will be". With a bias or momentum in your favour, "you just look for something to place an order — nothing else" (DD P5-R25, P5-R26).

**W9.9. Which Day-0 entries are not taken?**
*Taught.*
- **Oversized gaps.** Thyrocare at ~15.6–16%: "not much point in tracking it" (Avinash, MC P6-R1 ~2:30:51). Keep ~3–10%. A stock that opens at the 20% circuit shows on the list, "but you're not taking that now" (P6-R45).
- **Huge rejection bars.** Thyrocare's low-cheat or above-the-green-bar entry: "the rejection here is too big" (P6-R11).
- **Extended against the ADR.** Muthoot: "the prior move, [and the move] in the first candle itself, is quite high compared to the ADR", so the stop is too wide. Skip even a pullback "unless it consolidates for a long period of time" (participant, P7-R10, P7-R11).
- **Runaways** with no pause (P4-R29; → W9.10).
- **Dead tiles.** If a name goes "completely out of action", watch ~3 minutes, then remove it from the tile (P6-R4).
- **Illiquid names** (P5-R56).

Caveat: Anurag later called the Muthoot skip a "mini bias": "even in Muthoot an entry was forming" (~3:18:22; MC inconsistency #11).

**W9.10. "Missed is missed": what if the stock runs away without you?**
*Taught (conflict).* Let it go for the day. Anish: "When I talk to Anurag I say, 'Missed is missed.' Earlier I used to be like, 'I'll go anywhere in the day and take it.' Now… if I don't get it at the right time, ignore it for the day" (MC P5-R28 ~2:09:35). He ties it to fewer attempts on a prop desk with client money. Shubham and Priyanshu accept that a strong opener "can run away" (P4-R29). Missing early entries is normal without a bias (P7-R4). What remains is the EP "family" of later entries: follow-through, EP pullback, failure reset and re-entry (→ S13). DD differs. Anurag: "Just because I've missed the five, ten and fifteen minutes doesn't mean I missed the next six hours", so keep looking from 9:30 (DD P2-R33). Expect to miss five or six straight green 1-minute bars after the open (DD P5-R2). Priyanshu's own Waaree RTL trade was a later breakout (MC ~1:37:29; see Q317, Q336).

**W9.11. Which order type carries the trigger, and what do exchange rules allow?**
*Taught + Inferred + India fact.* The speakers say "bid", "limit order… around the first bar's high" (MC P4-R30, P4-R31) and "placing it at the day high" (P6-R2). The notes call the last one a buy-stop. The intent is to buy only when the price rises through the level. Inferred: a plain buy limit placed above the current price is marketable and fills at once, below your level. A trigger needs a stop-type order (trigger plus limit) or a broker's conditional order (see Q449). India fact: NSE's regular pre-open excludes stop-loss orders, so a trigger order can't sit in the auction. Order types and conditional triggers differ by broker; Kite, for example, documents orders and GTT separately ([IN-SESSION](../answers/india-market-reference.md#sessions), [IN-BROKER](../answers/india-market-reference.md#broker-adapters)). Vishwa's open entry is a pre-open order. Market orders are accepted only from 9:00 to 9:05, and all matched orders fill at one equilibrium price (see Q959, Q962). Check your broker's current documentation.

**W9.12. Should the order be placed in advance?**
*Taught + India fact.* Yes, where you can anticipate the trigger. Anurag on Jibin: "wherever he is putting his limit orders, [it's] I think in anticipation of where it's going to trigger". Jibin: "All of them, of course, didn't work out that well" (MC P4-R35 ~1:40:33). The time argument: at 9:17 you can't "calculate your position size and enter the bid within that 1 minute". Hence flat mathematics (P4-R33; → W10.9), and a bid placed "the moment you've seen this bar" (P4-R34). DD adds the number: a manual entry at 9:16–9:17 takes about 15–30 seconds, so typing it at 9:16 means missing it. Place the order in advance at the trigger level (DD P4-R41, P5-R1). India fact: stop-loss orders are not accepted in NSE's regular pre-open, so a trigger order is for the continuous session ([IN-SESSION](../answers/india-market-reference.md#sessions)).

**W9.13. How volatile are the first 5–10 minutes, and how does that shape the trigger?**
*Taught.* Very. Waaree RTL "was very volatile in the first five to 10 minutes", and the 1-minute chart was used only "to get in at a precise entry" (MC P4-R28 ~1:48:48). Time-optimised bidding pays off "in those 5 to 10 minutes" (P4-R34). In the peak-day replay, entries and stops are done "in real time, within the 5 minutes" (P7-R13). With 8 tiles, "two or three would already have gone out in your first two to four minutes" (P7-R23). Persistent and Waaree RTL were both entered "within the first 10 to 15 minutes" (P6-R17). The first half hour carries "the bulk of the volumes" (~3:23:57). Day-0 stop-outs come "within the first hour", and enthusiasm fades after ~11:00 (P6-R19, P6-R20). So the order must be ready before the setup bar closes, and the size must already be worked out. DD: buy with the institutions in the first 1–5 minutes; many EPs resolve in 5–15 minutes (DD P3-R12, P4-R14).

**W9.14. What were the peak-day entries: BDL's "perfect ORB" and Ashapura's "aggressive entry"?**
*Taught (conflict).* On the peak day ("the 14th", month unstated), BDL was "like the perfect opening range breakout that has happened till now", and Priyanshu or Aditya had taken it (MC ~3:14:10). With GIC [?] and Ashapura there were "three entries till now", but Anurag took only Ashapura and BDL because his margin was full (P7-R7, ~3:15:11). The stops were Ashapura at ~₹664 with "a 2% stop loss, ₹12–13", and BDL with "a ₹30 stop loss" (P7-R14). Of a participant's Ashapura entry Anurag said: "This is actually a very aggressive entry… but a good run, if you are aware" (P7-R12). BDL's stop went to cost and it stopped out "at cost, or else below cost". Ashapura "just survived" (~3:20:24–3:21:24). Chirag's lesson, as Anurag repeats it: "the entry has failed, but your stock has not actually failed" (P7-R19; → S13). Open point: a ₹30 stop described as the same as 2% implies BDL near ₹1,500, which doesn't fit the ₹320 → ₹314 example (MC inconsistency #14).

**W9.15. Why take the Day-0 entry at all, if conviction comes later?**
*Taught.* Niranjan asked whether, with conviction coming later, you can ever hold a magnitude portion from Day 0. Anurag: "No, but Day 0 gets you in at a very early stage" (MC ~3:29:04). He lists what it gives:
- **The earliest entry:** "this is the point where you and the institutions are in sync. This is the earliest point of a Stage 2… You can't have a better entry than this" (P7-R37 ~3:30:05).
- **Two buffers:** "I am able to pyramid a lot more at a lower cost", and to hold through "the many pullbacks" (P7-R38).
- **Liquidity:** "a very liquid day… you can't have a better day than this to build size" (P7-R39).

On his marked chart, a strong first entry let him hold when a second pyramid pulled back to his cost (P7-R40). DD adds "the bottom of the pole" and liquidity as the real limit on size (DD P1-R16, P1-R17; see Q895).

**W9.16. Can you scale into the entry?**
*Taught.* Yes; two staged entries are taught, and Anurag uses neither. The entry-side decision is to start at half size when you can't yet see where the trade is invalidated. Anish (prop desk) sizes the first lot off the ~4% day-low stop, at about 12.5%, because at the start of the red 9:16 candle you can't know whether it ends "2% down, 3% down, or 4% down". Confirmation comes only "when I know the third candle", and had it dropped to ~1140, "the trade is missed" (MC P4-R39 ~1:42:35–1:43:35). Vishwa's open-entry variant is "a half position with a 4% stop loss… at least we have some position to build up on later" (P5-R3). Anurag on Anish's plan: "Alternative trading. I don't do it, but nice." The add to 25% and each lot's stop are in W11.14; the risk arithmetic is in W10.11 (see Q821).

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Choose the trigger from the selected entry variant; record bar interval, completion rule, level and data receipt time.
- For completed-bar confirmation, wait until the bar is available. An intrabar trigger is a separate experiment.
- Green-bar pause and red-bar-high entries have different conditions; apply the chosen definition and stop anchor (W9.2, W9.6).
- Treat opening anticipation separately: it cannot rely on the eventual first-bar low or a later season label.
- Fix maximum acceptable fill, expiry and cancellation conditions; no chase after price exceeds the limit.
- Route trigger specification through S10 before submitting any order, including a resting buy trigger.
- Confirm broker support and order semantics; an above-market buy limit is not a conditional breakout trigger.
- On timeout or a cancel/fill race, reconcile before retrying; protection follows confirmed residual quantity.

### Conflicts at this stage
- **Open entry vs waiting:** Vishwa buys at 9:15 (MC P5-R1) vs Shubham and Priyanshu wait for minutes 2–4 (MC P4-R29). Anurag: it's trader-specific but needs a bias (MC P5-R14, MC P5-R15). DD: Anurag calls the 9:15 order the point "in sync with the institution" (DD P1-R15), closer to Vishwa.
- **Red first bar:** enter on a break of its high right after the first minute (Avinash, MC P6-R2) vs only track it for a failed breakdown (Vivek, MC P7-R3). DD sides with entering (DD P4-R38).
- **Missed is missed** (Anish, MC P5-R28) vs keep looking from 9:30 (Anurag, DD P2-R33). Priyanshu's later breakout entry on Waaree RTL (MC ~1:37:29) sits with DD.
- **Vishwa's open-entry example:** argued on Waaree RTL (MC ~1:56:43) vs Thyrocare called "the example of what Vishwa was referring to" (MC ~2:36:00) (MC inconsistency #12).
- **Gap size:** rank largest first (MC P3-R49) vs keep 3–10% and skip Thyrocare's 16% (MC P6-R45, MC P6-R1) (MC inconsistency #3).
- **Muthoot:** skipped as extended against the ADR (MC P7-R10) vs "even in Muthoot an entry was forming", a "mini bias" (MC ~3:18:22) (MC inconsistency #11).
- **Waaree RTL bar levels:** "the high is 1231, the low is 1212", read next to a ₹1,230 bid. Which bar they describe needs the chart (MC ~1:43:35; see Q818).
- **BDL:** a ₹30 stop "the same" as 2% implies ~₹1,500 vs the ₹320 → ₹314 trail example (MC inconsistency #14).

### Not answered by the sources
- **What counts as the minute-2–4 "consolidation".** Bar count, depth and range are never given. *Default (test):* a pause of 2–4 one-minute bars whose low sits within 2% of the first-bar high; bid at the first-bar high (see Q313).
- **The widest usable red first bar.** Not stated. *Default (test):* range ≤2% of price, the stop bracket (MC P7-R29; see Q311).
- **How long a trigger stays live.** Not taught. *Default (test):* cancel an unfilled first-bar trigger 15 minutes after the open, the window in which Waaree RTL and Persistent were entered (MC P6-R17). A later entry needs a new structure with a stop ≤2% before 11:00 (see Q336).
- **Maximum slippage on the fill.** Not taught; Waaree RTL filled ₹1 above the ₹1,230 bid. *Default (test):* test a maximum entry fill of trigger + 0.3% as an explicit price limit, then size using that maximum fill. It is not a guarantee of execution or a substitute for liquidity checks (see Q450).
- **Gaps of 10–15%.** Only "don't focus" at 10–12%+ (MC P6-R45). *Your call;* keep this as a separate research variant. The selected 3–10% variant remains watch-only above 10%; a narrow first bar does not override its gap gate.
- **How to count the 4–5 EPs that have "worked".** Not defined. → S1.
- **Price limit on a pre-open order.** Vishwa uses a market order. *Default (test):* a pre-open limit at the highest open you would accept, with any leftover cancelled in the first seconds after 9:15 (see Q962).
