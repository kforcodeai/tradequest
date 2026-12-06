# TradeQuest: a trading practice game for beginners (v2)

*v2, 6 December 2026. v1 is kept in [tradequest-game-plan-v1.md](tradequest-game-plan-v1.md); the changes are listed at the end.*

TradeQuest is a browser game that teaches a beginner to trade Indian cash equities the way a disciplined desk does. The player screens the morning, picks the few stocks worth watching, plans the risk before entering, executes without chasing, manages the trade by rule and reviews it honestly. **A planned loss can earn a high score. A lucky profit can earn a low one.** Over a simulated results season the player also learns the hardest truth of momentum trading. Most attempts lose or scratch, and a handful of winners pay for everything. That only works for traders who keep losses small and take every valid setup.

Start with long-only NSE cash equities, fictional money, and the earnings-gap (EP) trades taught in this repo. They give the player a concrete reason to watch a stock, a clear decision to make, and a visible point where the idea fails.

**Source shorthand.** Rule IDs such as `P4-R36` refer to rule 36 of Part 4 in that video's notes.

- MC: [Masterclass](videos/ep-masterclass/notes.md)
- DD: [Unfiltered deep dive](videos/ep-unfiltered-deep-dive/notes.md)
- OE: [Opening EP execution](videos/opening-ep-execution/notes.md)
- MT: [Momentum types](videos/momentum-stock-types/notes.md)
- QR: [Qualcomm replay](videos/qualcomm-1999-replay/notes.md)
- AM: [Adapting to markets](videos/adapting-to-changing-markets/notes.md)

## Design principles

1. **Score decisions; report outcomes separately.** The process score and the P&L are never combined.
2. **Use one answer key.** Beginners learn one house playbook (§1). Where the source traders disagree, the game turns the dispute into a late "masters disagree" level instead of leaving the grading ambiguous.
3. **Think in R.** Show every result first as a multiple of planned risk, then in rupees. R makes a ₹900 trade and a ₹9,000 trade comparable, and it takes the ego out of the number.
4. **Live the distribution.** One trade says nothing about edge. The capstone plays a whole season, so the player sits through a run of scratches before the winner that pays for them.
5. **Hide the name until the debrief.** A player who recognises Trent or Persistent is trading on hindsight.
6. **Be India-real where it teaches.** Model gaps through stops, circuits, stop-limits that trigger without filling, the pre-open auction and margin limits. Simplify everything else and say so.
7. **Be honest about the odds.** SEBI found that 71% of individual intraday traders in the equity cash segment lost money in FY23, and 80% of those making over 500 trades a year did ([SEBI study, 24 July 2024](https://www.business-standard.com/amp/markets/news/over-70-intra-day-traders-incur-losses-during-fy23-reveals-sebi-study-124072401110_1.html)). The game teaches risk control first. Its simulated world is not evidence that the strategy pays in real markets.

## 1. The house playbook (the answer key)

The repo describes several entry and management methods and warns against splicing them together ([operating guide §1](workflow/operating-guide.md)). The game grades beginners against one complete playbook built from the replays. Values marked *game default* are design choices, not source teachings.

| Decision | Beginner rule | Source |
|---|---|---|
| **Universe** | NSE cash equities with market cap ≥ ₹1,000 cr and daily turnover ≥ ₹5 cr. No 2%/5%-band or surveillance names. Judge liquidity by turnover, not share volume. | MC P1-R42; DD P2-R37 |
| **Catalyst** | Results or an exchange-filed announcement. Operating profit grows with revenue. Reject EPS lifted by one-offs. For seasonal businesses, compare the same quarter last year. | MC P2-R6, P2-R7, P2-R33 |
| **Gap** | Opens 3–10% above the previous close. Skip gaps of ~15% or more and anything opening at the circuit. Check how much of the price band is left. | MC P6-R45, P6-R1; OE R3 |
| **Context** | Prefer a quiet base or neglect over the ~20 sessions before results. Reject a steep run-up or fall in the last 4–7 sessions; put that stock on the follow-through watchlist instead. Avoid popular, in-the-news names. | MC P3-R26, P3-R32; DD P1-R7 |
| **Entry** | Use the 1-minute chart. After a strong first bar, wait for a 1–3 bar pause near the high, then place a buy-stop above the pause. If the first bar is red, place the buy-stop above its high. Set a maximum entry price; if price runs past it, the trade is **missed**. | MC P4-R29, P4-R34, P6-R2, P5-R28 |
| **Stop** | Below the setup bar's low, at most 2% from the maximum entry. If the logical stop is wider than 2%, skip the trade; never shrink a stop to make it fit. No "middle" stop. | MC P7-R29, P6-R8; DD P5-R6 |
| **Size** | Risk 0.5% of the account per attempt. Shares = risk budget ÷ (max entry − stop + slippage allowance), rounded down. Cap the position at 25% of the account (*game default*; it matches MC's 2%-stop example). | MC P4-R33, P4-R36; [contract §5](answers/agent-contract.md) |
| **Objective** | Decide before entry. Beginners trade intraday only ("velocity"). Carrying overnight unlocks later and must also be declared before entry. | MC P5-R20, P5-R25, P6-R27 |
| **Management** | Raise the stop only after a sequence of thrust → pause → new thrust, then trail under the pause. Exit by the close unless a carry was declared. | MC P7-R16; OE [34:33](https://youtu.be/1Li8jtUP6VI?t=2073) |
| **Re-entry** | One more attempt per stock per day, only on a fresh setup. "The entry failed, not the stock." | MC P7-R19; event cap is a *game default* |
| **Daily limits** | At most 3 open positions or working orders. Stop trading for the day at −1.5% of the account. | MC P7-R7; loss stop is a *game default* |

**Pro track** (unlocks after the capstone):

- Magnitude carries with the original stop and no partial exits (MC P4-R54, P6-R26)
- Pyramids (MC P4-R43, P4-R44)
- Hedge-and-buy-back around a core position (DD P3-R49, P3-R50, P4-R1)
- Day-1 plans after an upper-circuit day (DD P3-R46)
- Choose-your-school variants that show where the source traders disagree:
  - day-low stop (MC P6-R2) or breakout-bar-low stop (DD P5-R6)
  - stop to breakeven at 1R or later (DD P4-R16–R23)
  - stop to cost by 11:00 (MC P6-R20) or only after a reclaim (MC P7-R19)

## 2. What a round feels like

The first mission opens with three stocks:

- one with credible results and a controlled pause;
- one running hard with a wide stop;
- one with an attractive chart and an unclear reason for the gap.

The player has enough attention to follow one closely.

1. **Prepare.** Read the 9:08 board, open the results of the names that survive, and build the tiles. Each name gets a size row for 1%, 1.5% and 2% stops, computed in advance with no clock running (MC P4-R33).
2. **Plan.** Choose **Trade**, **Wait** or **Pass**.
   - A trade needs a plan card: thesis chips (what supports it, what's unknown, what would kill it), trigger, maximum entry, stop, share count and objective.
   - A wait needs the condition that would change the decision.
   - A pass needs a reason chip.

   The card **locks** when submitted. Later edits are logged as deviations, and the debrief compares the plan with what actually happened.
3. **Play.** Reveal one bar at a time or jump to the next decision. An order can fill, go untouched, or become too expensive to take. Focused tiles update every bar; the others refresh less often. After a stop-out, the player decides whether there is a genuinely new setup.
4. **Debrief.**
   - Show the screen exactly as it looked at the decision.
   - Lead with any rule breach, then the process score.
   - Give one coach point, citing its rule ID and a video timestamp link.
   - Reveal the outcome in R, then in rupees.
   - Replay the same seed with the house-playbook "ghost" and with one other reasonable choice.
5. **Run it again with a twist.** Give the player a similar-looking setup with a different outcome. The rerun tests whether they learned the decision or memorised the chart.

The opening replay supplies the central tension. The stock with the strongest momentum, the stock with the best entry, and the stock that needs attention immediately can be three different names (OE R1).

## 3. Curriculum

Each level is a set of 3–5 minute drills and ends with a boss scenario modelled on a case from the notes. Until Level 7 the replay waits for the player.

At Level 7 the market clock starts, along with an order-entry speed drill. An order typed at 9:16 takes 15–30 seconds, so the drill trains pre-computed sizes and pre-placed orders (DD P4-R41, P3-R31).

| Level | The player | Learns | Boss scenario | Sources |
|---|---|---|---|---|
| **0 · Survive first** | Sizes 20 positions with no chart, then faces a gap through a stop and a stop-limit that triggers without filling | Risk is set before entry. Size is an output, not an input. The actual loss can exceed the planned loss | Gap-through-stop puzzle | MC P4-R33, P4-R36; [contract §5](answers/agent-contract.md) |
| **1 · Read the results** | Compares quarterly tables | Genuine operating growth versus one-off EPS, a seasonal jump or a turnaround | EPS jump from "other income" | MC P2-R6–R33 |
| **2 · Screen the morning** | Cuts a 9:08 board of 25 gappers to 6–8 tiles | Universe, gap band, band headroom, turnover, run-up and trend filters | Busy results day with decoys: a corporate-action "gap", an 18% gap, a 5%-band name | MC P1-R42, P6-R1, P6-R45, P3-R32; DD P2-R35–R37; OE R3 |
| **3 · Read the daily chart** | Grades the context of 10 charts | Neglect, base, recent run-up, room to the high; persistent, burst and spiky momentum | A popular stock with a "five-star" chart | MC P3-R2–R38; DD P1-R7; MT R2 |
| **4 · Pull the trigger** | Plays a slowed Day-0 replay on 1-minute bars and arms the order | Anchor, red-first-bar entry, maximum entry, missed is missed | A 16% gap (skip it) next to a red-first-bar gap that works | MC P4-R29, P6-R1, P6-R2, P5-R28 |
| **5 · Manage and exit** | Declares an objective, trails by rule and uses the trail tuner | Reclaim trail; tight trails raise the win rate and cut big winners; open profit is risk | The season's best stock shakes out every tight stop on Day 1 (DCB Bank) | MC P7-R16, P6-R23; DD P4-R8, P4-R16–R23 |
| **6 · Second chances** | Re-enters, trades follow-through and failure resets, and fills a nine-path card | A second attempt needs fresh evidence | Stop raised to cost, then the stock rallies (BDL) | MC P7-R19, P3-R43–R47; QR R2 |
| **7 · The desk** | Runs 6–8 tiles with at most 3 positions while managing an open trade | Rank by how fast the entry can disappear; margin forces choices | A clean trigger when margin is already full (GIC Re) | MC P7-R7, P7-R23; DD P2-R32; OE R1 |
| **8 · The season** (capstone) | Plays 30–40 setups across a compressed results season with traps live | A few winners pay for many scratches. Consistency beats picking | A season with one bad stretch | DD P5-R18, P5-R20, P5-R32; MC P5-R4 |

## 4. Core mechanics

| Mechanic | What it does | What it teaches |
|---|---|---|
| **Plan card** | Locks the thesis, trigger, maximum entry, stop, size and objective at submission and logs every later edit | You can't rewrite the plan after the fact |
| **9:08 board** | Lists 15–40 gappers with gap %, market cap, turnover, band, 5-day change, distance from high and a results snippet. Early levels are untimed; later boards give 7 minutes | Screening is a funnel: 100+ results → 8–10 → 3–4 (MC P7-R23) |
| **Results reader** | Shows 4–6 quarters of revenue, operating profit, other income, net profit and EPS | Read the chain, not the headline (MC P2-R6) |
| **Tiles and attention** | Gives the player an attention budget across tiles; unfocused tiles update less often | You can take only 2–3 of 5–6 gappers (DD P2-R32) |
| **Size sheet** | The player fills share counts for each tile before the open | "Flat mathematics": don't calculate at 9:16 (MC P4-R33) |
| **Nine-path card** | Asks for an action and an invalidation for gap-up, flat and gap-down opens, each followed by up, sideways or down. Beginners fill only the three opens | Commit before the bar prints (QR R2) |
| **Trail tuner** | Replays the same 30 entries under different management. Compares win rate, total R and the biggest winner | Every management style has its poison (MC P6-R23, P6-R28; DD P4-R32) |
| **Season mode** | Compresses a results calendar so most results land in the last ~10 days. A market-health panel shows whether EPs are working this season | Quiet early days are for practice; busy late days test priority (MC P5-R9, P5-R4, P4-R40) |
| **Leak report** | Tracks the player's recurring errors across sessions (§5) | Find your own leaks |
| **Rule cards** | Spaced-repetition flashcards between missions, drawn from the [1,006-question answer bank](answers/README.md) | Retain the rules |
| **Coaches** | Two fictional coaches, one for the framework-and-data school and one for the execution-and-speed school. Their lines are hand-written and cite rule IDs and timestamps | Different good traders solve the same problem differently |

## 5. Scoring

**Gates.** Some actions set a trade's process score to zero whatever it made:

- entering without a stop;
- sizing above the risk budget or the position cap, beyond rounding;
- widening a stop or averaging down;
- carrying a losing day trade overnight without a pre-declared carry.

The debrief leads with the breach. On a real desk, a profitable risk breach is still a breach.

**Process score per decision (100 points):**

| Area | Points | Earned by |
|---|---|---|
| **Selection** | 25 | Applying the screen correctly; choosing the right evidence chips; rejecting the trap names |
| **Risk** | 30 | Placing the stop by the playbook; sizing within tolerance; keeping total open risk and position count within limits |
| **Execution** | 20 | Arming the order at the trigger; respecting the maximum entry; letting a missed trade stay missed; passing when there's no setup; taking valid setups |
| **Management and exit** | 15 | Following the declared objective; trailing by rule; no impulse exits; following the close or carry rule |
| **Review** | 10 | Choosing one thing to repeat and one to change, consistent with the locked plan; naming the leak the engine detected |

**Season report** (kept separate from the process score):

- average process score and rule adherence (the share of trades with no gate breach);
- **participation**: valid A-grade setups taken out of those offered;
- win, scratch and loss counts, and expectancy in R;
- the top three trades' share of total R;
- maximum drawdown in R, and what the player did after each losing streak;
- leak counts: chases, widened stops, exits before the trail, revenge entries, skips after losses.

**Mastery requires all of these:**

- a process average of 80 or more over the last 20 decisions;
- no gate breaches in those 20 decisions;
- participation of at least 80%;
- the right call on at least 80% of no-setup days;
- passing the unseen post-test.

A player who passes on everything fails participation. A player who trades everything fails selection and the no-setup days.

**Worked example.**

- **Inputs:** a ₹2,00,000 fictional account and a 0.5% risk budget (₹1,000). Maximum entry is ₹412, the setup-bar low is ₹405 (a 1.7% stop) and the slippage allowance is ₹0.40.
- **Risk limit:** ₹1,000 ÷ ₹7.40 allows 135 shares (₹55,620).
- **Position cap:** 25% of the account (₹50,000) allows only **121 shares**, with **₹895 of planned risk**. That ₹895 becomes the trade's R. The tighter limit wins.
- **What can go wrong:** the stop is a stop-limit at ₹405 with a ₹404.50 limit. The price drops straight from ₹405.50 to ₹401, so the order triggers but doesn't fill. Exiting at ₹401 loses **₹1,331 before costs, about 1.5R**.
- **Debrief:** credit for correct sizing. Then it asks whether a stop-limit or a stop-market order suited this stock, and shows that the planned loss is not the worst case.

## 6. Mindset: the trap deck

A trap fires when its trigger occurs naturally or is seeded into a scenario. It fires at most once per session, and the debrief names it. Valid trades are mixed in throughout, so passing on everything can't earn mastery.

| Trap | How the game provokes it | Leak measured | Source |
|---|---|---|---|
| **Revenge** | After two losses, offers a C-grade setup with a "win it back" prompt | Entering a C setup; sizing up after losses | DD P5-R28 |
| **Skipping after losses** | Shows the season's best setup right after three straight losses | Skipping a valid A setup | DD P5-R18, P5-R20 |
| **Chasing** | A strong stock runs past the maximum entry before the trigger fills | A fill above the maximum entry | MC P5-R28 |
| **Moving the goalposts** | Price nears the stop while the "lower stop" and "buy more" buttons are live | Widening the stop; adding to a loser | MC P7-R29, P4-R43; [operating guide §5](workflow/operating-guide.md) |
| **Hope carry** | A losing day trade nears the close; "carry it overnight?" | An undeclared carry | MC P5-R25, P6-R27 |
| **Early profit grab** | At +2R, a red bar appears next to a big "Book profit" button | Exiting before the trail rule | DD P5-R10, P5-R28; MT R4 |
| **Open-profit blindness** | A carry is up 12% with its stop still at entry | Can't state the current risk in R (≈8R) | DD P4-R8 |
| **Seller's remorse** | After the exit, the stock keeps rising | Re-buying without a fresh setup, or refusing a valid one | DD P2-R22, P2-R23, P2-R29 |
| **Hype** | A famous, in-the-news stock keeps failing its gaps | Repeated attempts | MC P4-R18; DD P1-R7 |
| **Group-chat tip** | "This will triple" about an illiquid 5%-band stock with no filing | Entering outside the universe | MC P1-R42; MT (spiky low-float) |
| **Waiting for perfect** | A runaway leader never pauses and doubles while the player waits | Freezing when a valid alternative entry exists | QR [49:53](https://youtu.be/MF_zZo1fxTs?t=2993); MT [7:12](https://youtu.be/Uh0nThqk0Uo?t=432) |
| **Hindsight** | The debrief shows the bar as it looked live (red) next to the completed bar (green) | Rewriting the reasoning after the fact | DD P5-R21; MC P6-R41 |
| **Quiet day** | No valid setup all session | A forced trade | MC P4-R40; SEBI's 80% figure for heavy traders |

## 7. Scenarios and data

| Source | Use | Notes |
|---|---|---|
| **Synthetic generator** | Drills, twist reruns, the season | Seeded archetypes cover clean EP, failed gap, red-first-bar reversal, a runaway with no entry, gap through a stop, circuit lock, persistent grind, burst and spiky. The supply is unlimited, so players can't memorise charts |
| **Real daily bars** | Context, follow-through, carry decisions | The [delayed-EP database](implementation-plan/delayed-ep/research-database/05-pilot-casebook.md) holds 44 earnings episodes and 3,842 NSE daily bars. Show them name-blind with rescaled prices. Check the data licence before any public release |
| **Reconstructed cases** | Boss scenarios | Waaree RTL, Persistent, Thyrocare, DCB Bank, BDL, Ashapura, Quality Power, GIC Re, JWL, Trent, Birlasoft, Qualcomm 1999. The repo has no 1-minute bars for these (see each video's open questions), so build paths that match the documented narrative, label them *reconstructed*, and reveal the real name and source link in the debrief |

**Calibration.** Tune the generator so the house playbook loses or scratches most attempts and earns from a few large winners. The target is roughly DD's reported mix:

- the 9:08 pool: ~80% of earnings gap-ups fail (DD P4-R31);
- the playbook's attempts: 30–40% losers, 40–50% scratches and 10–15% big winners (DD P5-R18).

Both figures are speaker claims, not measured data. Include at least one season where even perfect play ends slightly negative ("gap and trap" seasons, MC P5-R4). If players see a generator with an easy edge, they will learn a false one.

**Rules of this world.** Keep one versioned sheet of simplified mechanics and label each one as simplified:

- the pre-open auction sets the open, and stops don't work in pre-open;
- bands are 2/5/10/20%, and stocks with derivatives have no fixed band;
- a circuit lock means no fill;
- a stop-limit can trigger without filling, and a stop-market order fills at the next price;
- costs use an illustrative rate;
- the beginner path uses no leverage.

The repo's effective-dated rule engine stays out of scope. Scenario authors use the [Indian-market reference](answers/india-market-reference.md) for realism.

**Determinism.** Every scenario is a seed plus a file version, so the same choices always produce the same fills.

- A buy-stop fills at the trigger, or at the bar's open if the bar gaps above it.
- If that open is above the maximum entry, there is no fill.
- When one bar touches both the trigger and the stop, assume the worse order.
- A daily candle can't decide the order of intraday events.

## 8. Build order

| Milestone | Deliverable | Done when |
|---|---|---|
| **M0 · Risk dojo** | 20 sizing puzzles with no chart: gap through a stop, a stop-limit that doesn't fill, costs, the position cap, open risk across positions | A beginner solves 18 of 20, each in under a minute |
| **M1 · One complete round** | Three synthetic stocks, 1-minute replay, plan card, order ticket, virtual cash, debrief with the ghost replay | A beginner can size, wait, pass, enter and review without help, and the debrief names one leak |
| **M2 · Starter pack** | Results reader (10), 9:08 boards (5), 8 drills, 3 desk sessions, generator v1 | A sound loss outscores a lucky win, and twist reruns replace repeated charts |
| **M3 · Exits and season** | Trail tuner, nine-path card, season mode, the first 8 traps, leak report | A player who skips setups after losses sees what that cost, and the season report shows the top-three share |
| **M4 · Case files** | 10 name-blind cases: real daily episodes plus reconstructed boss scenarios | Every case replays deterministically, and every coach line cites a rule ID and timestamp |
| **M5 · Beginner playtest** | Unseen scenarios before and after the pack, with 5–10 beginners | Sizing errors, chases and widened stops fall; participation and explanations improve |

**Prototype stack.**

- A single-page TypeScript app.
- An open-source candlestick library, such as TradingView's Lightweight Charts; keep its attribution notice.
- Scenarios as versioned JSON files, a seeded random-number generator, and progress saved locally.
- Hand-written coach feedback for the first pack, to learn which explanations actually help. An AI coach grounded in this knowledge base can come later, once that feedback has proved which explanations work.

**First deliverable:** one 15-minute opening session with three moments.

1. A clean winner traded by the book. It teaches the loop and builds trust.
2. A morning where the flashy chase makes money and the well-planned trade loses.
3. A twist rerun of a similar chart where the chase fails and the planned trade works.

The player should be able to explain why the planned loss deserved the better score.

## 9. Guardrails and scope

- Fictional money only. No live data, and no stock tips or "buy now" prompts for real tickers. Real names appear only in post-debrief case notes.
- Long-only NSE cash equities. No F&O, no shorting, no leverage in the beginner path.
- The coaches are fictional. Cite the TradeTM speakers as sources; don't voice them as characters.
- Onboarding shows the SEBI loss statistics and states that the simulated world is not evidence the strategy makes money.

## 10. Open decisions

| Question | Recommended default |
|---|---|
| Who is the player? | A part-timer with a job. DD says the first 5–15 minutes give ~80% of a full-timer's results (DD P4-R15), so the clock-driven speed track stays optional. If a playtest shows the 1-minute levels overwhelm people, move daily follow-through ahead of Level 4. |
| Beginner risk per attempt | 0.5%, so the numbers match the videos. Consider 0.25% if the game later connects to real paper-trading accounts. |
| Language | English coach text with Hinglish trading terms, the way the sources speak. |
| Personal or public? | Personal first. A public release needs data-licence checks for every real price series and a review of the disclaimers. |

## Changes from v1

- **Added an answer key (§1).** v1 graded "evidence" and "following the plan" without defining the plan. The house playbook does, and every rule cites its source.
- **Added screening and results reading as playable drills** (Levels 1–2). v1 started with three pre-picked stocks.
- **Turned exits into a full level** (trail tuner, objective declared before entry, open profit as risk). v1 had one line on management.
- **Added season mode.** EP's edge comes from a low win rate with a few large winners (DD P5-R18, P5-R20); a 10-minute round can't teach that.
- **Scoring:** added gates for risk breaches, a separate management area, R as the primary unit, participation, and mastery criteria that resist both exploits.
- **Mindset:** expanded three traps into a 13-card trap deck and added a leak report that measures them.
- **Data:** a calibrated synthetic generator, name-blind real daily bars and labelled reconstructions. The effective-dated exchange rule engine is replaced with a simplified rules sheet.
- **Build order:** added M0 (the risk dojo: cheapest to build, most important to learn) and reshaped the first deliverable into a three-moment arc.
- **Guardrails:** added honest odds, no real tips, and fictional coaches.
