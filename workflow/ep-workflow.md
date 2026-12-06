# The EP workflow, step by step: questions and answers

This document follows the Episodic Pivot (EP) workflow taught in TradeTM's **[Episodic Pivots Masterclass](https://www.youtube.com/watch?v=okLjHxgiDqE)** (Chirag Kedia and Anurag Krishnan, 3:31:07, uploaded 2025-11-28). It goes in the order a trader works: from building the season's database, through the evening before and the 9:08 screen, to the entry, the stop, managing the trade, carrying it, re-entering, and the review.

At each stage it asks the **decision questions a trader, or a trading agent, must answer at that point**, and answers each from the knowledge base in this repository, with citations. The masterclass is the spine. The [Unfiltered Deep Dive](https://www.youtube.com/watch?v=_ru5Z-DJkCA) (same speakers, 2026-05-15) and the blog notes add points or flag disagreements, and are marked as such.

What the masterclass does **not** give is said plainly in each stage's "Not answered by the sources" list. It has no formal decision tree, no ranking rule, no profit targets, and no operational definitions of velocity, hybrid or magnitude. Proposed starting values are labelled *Default (test)* or *Your call*. They are research alternatives, not a combined executable policy.

**Operational review, 8 November 2026:** the [operating guide](operating-guide.md) applies the existing agent contract to this material. It separates entry variants, makes risk checks precede orders, defines point-in-time research, and resolves conflicting proposed defaults. Read it before using the cards. [Review findings and limits](review.md) explain the changes.

## How to use this document

- **Preparing a season or a day:** read a stage's questions in full.
- **During a replay or an authorised session:** use the generated [session checklist](session-checklist.md), with the selected policy and the operating guide. Stage cards are proposed operational checks; the answers preserve historical teaching. A card cannot fill an unspecified risk or execution parameter.
- **Building the agent:** each stage lists its inputs, its output and its gate (advance if / reject if). The [map to the agent contract](#map-to-the-agent-contract) shows where each stage sits in the [decision contract](../answers/agent-contract.md).

## Conventions

| Item | Convention |
|---|---|
| Question IDs | `W<stage>.<n>`, e.g. W4.3 is the third question of stage S4. IDs are stable; cite them. |
| Labels | *Taught* (a source says it) · *Inferred* (a reading of how the sources apply) · *India fact* (exchange or regulatory mechanics, verified in [india-market-reference.md](../answers/india-market-reference.md)) · *Default (test)* (a proposed starting rule, not in the sources; a hypothesis to test) · *Your call* (depends on your capital, time or mandate). Rules are in [answer-guide.md](../guides/answer-guide.md). |
| Citations | `MC P4-R20 ~1:32:17` is masterclass Part 4, rule 20, at about 1:32:17 ([part notes](../videos/ep-masterclass/notes/)). `DD P3-R5` is the deep dive. `SB-…`, `Q-…`, `WW-…` are [blog notes](../blogs/README.md). `see Q818` points to the [answers](../answers/) (Q001 onwards). |
| Source hierarchy | Use timestamped English transcripts in `videos/<slug>/parts/en-clean/` to check notes. These are edited translations/caption clean-ups, not independently verified audio. Keep `[?]` uncertainty; consult raw captions and the original audio/chart for disputed wording, speaker, date or price. Phrase matching alone cannot verify a claim. |
| Day numbering | **Day 0 = the gap day.** The speakers sometimes call the gap day "Day 1" ([inconsistency #1](../videos/ep-masterclass/inconsistencies.md)); those references are converted here. |
| Clock | IST. The masterclass's "9:08" comes from the pre-open schedule it was recorded under. Since 7 September 2026, NSE closes pre-open order entry at a random moment between 9:08 and 9:10, so a 9:08 price can still be indicative (*India fact*, [NSE pre-open](https://www.nseindia.com/static/products-services/equity-market-pre-open); see Q959). |
| Status | Taught rules are teaching, not validated policy. A *Default (test)* number is a hypothesis. Nothing here is approved for live execution until a policy version adopts it ([agent contract §1](../answers/agent-contract.md)). |

## The workflow at a glance

| When (IST) | Stage | What happens | Hands on |
|---|---|---|---|
| Each results season (illustrated September-quarter season: 1 Oct–~15 Nov) | [S0](#s0) | Build or refresh the study database of past EPs | Event-linked study list, including failures |
| Before each session | [S1](#s1) | Is it EP season, and is the season working? | Permission and aggressiveness |
| Evening before | [S2](#s2), using [S5](#s5) + [S6](#s6) | Process flow B: results → earnings quality → technical context → focus list → priority list | Priority list |
| Before the gap list settles (~9:00–9:07) | [S3](#s3) | Morning results sheet, filters, earlier EPs for pullbacks, pre-market orders | Filtered morning sheet |
| ~9:07/9:08 to 9:15 | [S4](#s4), using [S5](#s5) + [S6](#s6) | Process flow A: gap list → technical context → result | Names to tile |
| ~9:15 to ~9:20 | [S7](#s7) | Tile 6–8 charts, form the first bias, drop dead tiles, respect margin | Ranked live tiles |
| Before each entry | [S8](#s8) | Set the objective: velocity, hybrid or magnitude | Objective per name |
| ~9:15 onwards, usually minutes 2–4 | [S9](#s9) | Specify/detect the Day-0 trigger on the 1-minute chart | Signal and maximum permitted fill; no order yet |
| Before submission, and again on fills | [S10](#s10) | Validate stop, quantity, cash, event and portfolio risk; reserve resources | Order intent, reconciled fills and valid protection |
| Fill to the close of Day 0 | [S11](#s11) | Risk steps, trailing, stop-to-cost timing, pyramids | Trailed stop, adds or exit |
| Close of Day 0 to about Day 5 | [S12](#s12) | Carry or not, the ideal path, conviction, exits | Held position or exit |
| Days after the EP (bases of ~1–20 days) | [S13](#s13) | Follow-through, EP pullback, failure reset, re-entry | A new, separately judged attempt |
| After the close, weekly, season end | [S14](#s14) | Review, journal, practise | Lessons and rule changes |

```mermaid
flowchart TD
  S0[S0 Build the study database] --> S1[S1 Season and market context]
  S1 --> S2[S2 Evening before: flow B]
  S1 --> S3[S3 Pre-open routine]
  S2 --> S3
  S3 --> S4[S4 9:08 screen: flow A]
  S5{{S5 Technical context}} -.used by.-> S2
  S6{{S6 Fundamental read}} -.used by.-> S2
  S5 -.used by.-> S4
  S6 -.used by.-> S4
  S4 --> S7[S7 Prioritise, tile, first bias]
  S7 --> S8[S8 Objective before entry]
  S8 --> S9[S9 Specify or observe trigger]
  S9 --> S10[S10 Validate stop, size, cash and risk]
  S10 -->|passed and resources reserved| O[Submit, reconcile fills, protect]
  S10 -->|failed or unknown| W[Watch or skip; no new order]
  O -->|confirmed exposure and protection| S11[S11 Day-0 management]
  O -->|unknown order or failed protection| I[Incident: reconcile and reduce risk]
  S11 --> S12[S12 Carry, Days 1-5, exits]
  S11 -->|stopped out, stock still strong| S13[S13 Follow-through, failure reset, re-entry]
  S12 --> S13
  S4 -->|steep run-up or gap into 200 MA: skip Day 0| S13
  S13 --> S8
  S12 --> S14[S14 Review and practice]
  S13 --> S14
  S14 -.next season.-> S0
```

## Map to the agent contract

| Contract state ([agent-contract.md §4](../answers/agent-contract.md)) | Stage | Notes |
|---|---|---|
| `DISCOVERED` | S3, S4 | A result on the sheet, or a gap on the list |
| `EVENT_CHECKED` | S6, S4 | The result is real, recent and not a one-off |
| `ELIGIBILITY_CHECKED` | S3 | Market cap, circuit band, liquidity, surveillance |
| `CONTEXT_RANKED` | S5, S7 | Neglect, trend, run-up, extension; first bias |
| `WATCHING` | S7 | On a tile, no order yet |
| `TRIGGERED` | S9 | Signal observed, or trigger specified for a conditional order; no submission implied |
| `RISK_CHECKED` | S8, S10 | Policy, stop, quantity, cash, event and portfolio constraints pass before submission |
| `ORDER_INTENT` → `ENTRY_WORKING` | S10 | Reserve resources, submit once, reconcile acknowledgement |
| `PART_FILLED` / `FILLED` → `PROTECTION_PENDING` → `PROTECTED` | S10 | Protect confirmed quantity; acknowledgement alone is not a fill or exit |
| `DATA_UNKNOWN` / `ORDER_STATE_UNKNOWN` / `EXECUTION_INCIDENT` | Any operational stage | Inhibit new risk, retain valid protection, reconcile; use the contract's incident procedure |
| `MANAGING` | S11, S12 | Trail, pyramid, carry |
| `EXIT_WORKING` → `CLOSED` | S11, S12 | Stop hit or exit |
| New evaluation after `CLOSED` | S13 | A re-entry is a new attempt; it does not reset the event's loss budget |
| (post-trade) | S14 | Journal and attribution |

## Stages

236 questions across 15 stages.

| Stage | Questions |
|---|---|
| [S0. Build and refresh the EP study database](#s0) | W0.1–W0.14 (14) |
| [S1. Season and market context: is this a time to trade EPs?](#s1) | W1.1–W1.11 (11) |
| [S2. Evening before: process flow B (fundamental → technical → focus list → priority list)](#s2) | W2.1–W2.14 (14) |
| [S3. Pre-open routine (before the gap list settles)](#s3) | W3.1–W3.12 (12) |
| [S4. The 9:08 screen: process flow A (gap → technical → result)](#s4) | W4.1–W4.16 (16) |
| [S5. Check module: technical context](#s5) | W5.1–W5.22 (22) |
| [S6. Check module: fundamental read](#s6) | W6.1–W6.19 (19) |
| [S7. Prioritise, tile, and form the first bias](#s7) | W7.1–W7.14 (14) |
| [S8. Choose the objective before entry](#s8) | W8.1–W8.15 (15) |
| [S9. Day-0 entry trigger](#s9) | W9.1–W9.16 (16) |
| [S10. Initial stop and position size](#s10) | W10.1–W10.16 (16) |
| [S11. Day-0 in-trade management](#s11) | W11.1–W11.18 (18) |
| [S12. Carry decision, Days 1–5, and exits](#s12) | W12.1–W12.16 (16) |
| [S13. Follow-through, EP pullbacks, failure resets, re-entry](#s13) | W13.1–W13.17 (17) |
| [S14. Review, journaling, and practice](#s14) | W14.1–W14.16 (16) |

---

<a id="s0"></a>

## S0. Build and refresh the EP study database

**When:** After each results season ends, as the quarterly deep dive, and before the next season. The Oct–Nov 2025 season used results dates from 1 Oct to ~15 Nov; the masterclass that demonstrates it was uploaded on 28 Nov 2025. Not used on a live morning.
**Taught by:** Chirag (MC Part 1 [~0:03:17](https://www.youtube.com/watch?v=okLjHxgiDqE&t=197s)–0:21:00); Anurag replays the resulting day-wise list (MC Part 4 [~1:32:17](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5537s)–1:35:22). DD adds Chirag's live universe sort (DD Part 2 [~0:52:15](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=3135s)–0:56:23).
**Inputs:** Daily prices and adjustment history, event-calendar discovery rows, actual filings/revisions with publication and receipt times, and a dated venue/security session calendar.
**Output:** A reproducible candidate/event study list with verified catalyst links or explicit unknowns, inclusion/skip reasons, and outcome labels released only when their horizon matures.
**Advance if / Reject if:** For the historical reconstruction, keep the ≥3% gap/date-match screen as described below. For event research, advance only after verifying the actual announcement and its availability time against the applicable session; preserve unmatched rows as unverified candidates, not confirmed results EPs. See operating guide §3.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

The database is a study tool, not a live tool. It captures the objective case: results declared after the close, followed by a ≥3% gap at the next open. That leaves out news-only EPs, delayed Day-1/Day-2 reactions and most during-market EPs. Build it after each season, replay it day by day, and include the failures. Live, you skip it and sort the whole universe by gap at 9:08.

<a id="w0-1"></a>

**W0.1. Why build a database at all, and is it for study or for live trading?**
*Taught.* For study. Chirag decides the purpose first, then the process: database → context (selection) → action (MC P1-R1, P1-R2 ~0:03:17). His stated purposes are to learn the deep-dive process; to see how EP trading happens in the real market, step by step through the day; to review the quarter (which stocks were EPs, which ran, how they behaved after the gap, where extra entries and exits could have been taken); and to run a live simulation (~0:04:17–0:05:20). "This database will be mostly useful to you in situations like the simulation" (~0:19:26). The scope is stock selection and identification; trade management is deferred (MC P1-R3). It is the same process he used for his 2017–2022 EP research (~0:07:52). (see Q911)

<a id="w0-2"></a>

**W0.2. Which EPs go into the database, and why only those?**
*Taught.* Post-market EPs: results declared after the close, gap next morning. Chirag splits EPs by context into post-market and during-market (MC P1-R5 ~0:06:50). Post-market EPs are "the easiest" and "very objective". During-market EPs are "a bit challenging": you usually can't trade them in market hours that day, so you trade them later as an EP follow-through or EP failure reset (MC P1-R6). Post-market EPs alone are enough: they give a large enough sample, and the learning carries over to follow-through and failure-reset trades (MC P1-R8 ~0:07:52). A during-market list is an optional add-on (W0.9). (see Q912)

<a id="w0-3"></a>

**W0.3. What does the gap scanner qualify, and on what software?**
*Taught.* It is an AmiBroker exploration (caption "ME Broker"). It has many columns, such as liquidity filters, a gap-up filter and other data he uses later, but "my main filter here, the one that works as the qualifier, is 3%" (MC P1-R7, P1-R9 ~0:08:53). Anurag measures the gap from the previous close (MC P4-R27 ~1:36:28). Copy the exploration output into a "Data Sheet" in Excel and add an SRN column (1, 2, 3 …) so rows can be matched by VLOOKUP (MC P1-R10 ~0:09:55). A second scanner shows today's high, today's low and the "undercut"; he says it should have been merged into the first and is "not that important" (~0:09:55). The columns and liquidity values appear only on screen, and the data feed is never named. (see Q913)

<a id="w0-4"></a>

**W0.4. Why 3%, and is it a hard line?**
*Taught + Default (test).* Post-market EPs come in many situations, so "we need an objective cut-off mark… Without it we won't consider it an EP" (MC P1-R7 ~0:07:52). For the database, 3% is the qualifier. Live, it bends: "usually we look at 3%-plus; we can look at smaller too" (MC P1-R35), 2.5% "in some cases" (MC P3-R48). DD adds Chirag's ~2% on a negative open: "2% is equivalent to 3% on a good day" (DD P2-R36). Default (test): scan the database at ≥2% and tag each row 2–3%, 3–10% or >10%, so you can test whether the 2–3% band behaves like 3–10% before trading it (see Q924).

<a id="w0-5"></a>

**W0.5. Where do the results dates come from, and what date window is pulled?**
*Taught + India fact.* From the exchange site (likely NSE; shown only on screen): Announcements → Event Calendar, custom range **1 October to roughly 15 November**, "most of your EPs come in by then"; click Go and download (MC P1-R11 ~0:09:55). You can go back as far as you like, provided you have the 3% gap data; Chirag offered to provide it (~0:10:56). India fact: NSE's Event Calendar has Equity and SME tabs, a Purpose filter, presets up to "Last 24 Months", a Custom range and a CSV download (Q954). The September-quarter deadline is 14 November (45 days), which is why the window ends near the 15th (Q943; the link is inferred).

<a id="w0-6"></a>

**W0.6. Which board-meeting purposes are deleted, and how is the event list cleaned?**
*Taught + Inferred.* Press Ctrl+T to make a table, filter Purpose, keep only **Financial Results**, and delete the rest. He selected "these five" non-earnings purposes; only meeting rescheduled, [fund] raising and stock split are named (MC P1-R12 ~0:10:56–0:13:17; the captions go silent during an Excel glitch, ~0:12:47–0:13:17). Then delete Company name, Purpose and Other Details, keep **Symbol and Date**, and sort Symbol A→Z, then Date oldest→newest (MC P1-R13). The reason: only an earnings date can explain a results gap. Inferred caution: a "meeting rescheduled" row may carry the real new date, so deleting it can leave a stale date and tag a genuine gap "No" (see Q948).

<a id="w0-7"></a>

**W0.7. How is a gap matched to its result (the EP Qualifier sheet)?**
*Taught + Inferred.* Copy the Data Sheet columns from SRN up to the Date/Time column into the EP Qualifier sheet, then VLOOKUP the board-meeting date in (~0:14:20). A formula returns the weekday number and adds the days to the next trading day: a **Friday (5) adds 3** (Saturday, Sunday, Monday). Example: Friday 10 Oct 2025 gives an expected gap date of 13-10-2025 (MC P1-R14 ~0:15:21). Add the holiday number (W0.8). If the expected date equals the scanner's gap date, the sheet shows "Yes": the gap is results-driven (MC P1-R16 ~0:16:22). Inferred: Friday = 5 implies Monday = 1 numbering, as in Excel's WEEKDAY(date, 2), so Monday–Thursday and Sunday add 1 and Saturday adds 2. The formula ("1257" in the captions) isn't read out, and the lookup key isn't shown. (see Q916)

*Inferred — operational correction:* this sheet matches dates, not information availability or causation. Preserve the teaching for reconstruction; production research needs the actual filing, revision, publication/receipt times, stable issuer identity and a session calendar. A result dated Friday but released after Monday's open cannot explain Monday's auction. Special sessions and several filings per issuer require explicit handling (agent contract §3).

<a id="w0-8"></a>

**W0.8. How are exchange holidays handled, and what did the 2025 season need?**
*Taught + Inferred.* Search the NSE holiday list and put a holiday number in a column: **0** for most rows, **1** for a one-day holiday, **2** for a two-day festival; "generally only one will be added" (MC P1-R15 ~0:15:21–0:16:22). He names "holidays in October" and Guru Nanak Jayanti "on the 5th" (November). His example: if the expected gap date is the 21st and the market is shut, put 2; a date on the 24th needs nothing. Q917 checks this against NSE's 2025 holiday circular: 2 Oct, 21–22 Oct and 5 Nov were holidays, with a Muhurat session on 21 Oct. So a Monday 20 Oct result maps to 23 Oct with a "2", which skips the Muhurat session as a first response (see Q917, Q918).

<a id="w0-9"></a>

**W0.9. How are during-market EPs caught, and what does that filter miss?**
*Taught.* In the same scanner, remove the gap-up filter and add a net-change filter, e.g. the stock is up **4% or 6% on the board-meeting date**. No date matching is needed (MC P1-R18 ~0:17:23–0:18:24). A 4%-on-the-result-date list can come from Chartink [?], which is fine "if you take the recent quarter" (MC P1-R21 ~0:20:28). The miss: the 4% must happen the same day, so Day-1 and Day-2 reactions are not captured (Chirag says "second-day or third-day move"). Catching them means going through the earnings list stock by stock. With about 2,300 stocks he needed about three sheets; a market-cap filter shortens it, but it stays "hectic" (MC P1-R19, P1-R20). Liquidity or market-cap filters need separate work. (see Q921)

<a id="w0-10"></a>

**W0.10. What happens to the qualified list, and what do you study in it?**
*Taught.* Import the "Yes" list into TradingView date-wise (MC P1-R17 ~0:17:23). He shared it as the "EP deep-dive watchlist" to copy (~0:04:17). In his original research he also typed in result details and ORB entries; that's no longer needed because the results sheet updates automatically (~0:17:23). Anurag replays the list "day by day", reading the gap's context and the results each day. He skipped 6–7 Oct ("hardly about two to five results") and started on 13 Oct (MC P4 ~1:32:17). Study the failures too. DD: validate any factor on all failed EPs, not cherry-picked winners (DD P3-R17). MC: count where the setup failed (MC P6-R41). (see Q594)

<a id="w0-11"></a>

**W0.11. How does live trading differ from the database?**
*Taught.* "You don't have to do anything." Open the stock screener (likely TradingView's), sort by gap-up, select every gap above 3%, add them to a watchlist, then sort them by context (MC P1-R22 ~0:19:26). The gap data settles at 9:08, which leaves 7 minutes (MC P1-R24) → see S4. DD adds Chirag's version. He sorts a "Total Universe" list at 9:08 that is already filtered: market cap ₹1,000 cr–₹2 lakh cr, no 5%-band stocks [?], turnover ≥₹5 cr (he is considering ₹10 cr). He sorts that list rather than an existing portfolio, because names already added there aren't re-added and gappers get missed (DD P2-R35, DD P2-R37, DD P2-R42). (see Q920, Q881)

<a id="w0-12"></a>

**W0.12. How often is the deep dive repeated, and how long does it take?**
*Taught + Default (test).* Every results quarter. The next one comes "after January–February, when this whole EP [season] is done", and he planned a monthly version for momentum-burst trades (MC P1-R4 ~0:06:21). The time it takes is not taught. The on-screen database demonstration ran from ~0:06:48 to 0:21:00, including an Excel glitch. The whole deep dive with replays filled the 3:31:07 session, uploaded about two weeks after the 14 Nov deadline. Default (test): build the database within a week of the deadline, budget one working day to build it and one 3–4 hour session to replay it, then log the actual time and adjust.

<a id="w0-13"></a>

**W0.13. What does the database structurally miss?**
*Taught + Inferred.*
- **News-only EPs.** Cochin Shipyard "won't qualify in your gap-up [list], because it's news-based" (MC P3-R19 ~1:01:37).
- **During-market EPs**, unless you add the net-change list (MC P1-R6, P1-R18).
- **Delayed Day-1/Day-2 reactions**, the speaker's "second-day or third-day move" (MC P1-R19). DD explains them: informed buyers wait for day-one emotion to fade, and committees take time (DD P1-R10, DD P1-R13).
- **Non-gappers that hit the upper circuit** by the close, from Aishwarya's last-quarter study (DD P2-R34).
- **Gaps under 3%**, which are sometimes traded live (W0.4).
- Inferred: pre-open releases, reschedules and special sessions break the date match (see Q919).

Record these as a known sample bias.

<a id="w0-14"></a>

**W0.14. What does DD say about Chirag's scan and database, and does it match?**
*Taught.* DD never rebuilds the database. It matches on the 3% qualifier, the sort by gap and the watchlist (DD P2-R35). It adds the live universe filters (W0.11), notes that the delayed-EP idea "came up when we did research on EP in 2022" (DD ~0:21:46), and says to add a factor only if data on failed EPs shows it cuts failures (DD P3-R17, DD P3-R19). It differs on scope. The MC database keeps only results-matched gaps (MC P1-R16). In DD, Chirag "I don't even look at the earnings now". After 2–3 quarters he trades plain gap days all year, earnings or news (DD P2-R46, DD P2-R47, DD P2-R49). His current practice implies a wider study set: every gap day.

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Choose the discovery population and thresholds before inspecting outcomes; retain all qualifying events, failures and untradeable names (W0.4, W0.13).
- Export meeting dates for discovery, then verify each actual filing and its publication/receipt time. A meeting-date match alone is not a confirmed earnings catalyst.
- Map receipt time to the applicable exchange/security session calendar, including special sessions; keep during-session and delayed responses separate.
- Store official open, comparable previous close and adjustment basis. Preserve indicative gaps separately; exclude mechanical corporate-action gaps from earnings labels.
- Build a study list with stable issuer/event IDs, revisions and provenance; log missing data and sample exclusions.
- Compute outcome labels only after their observation horizon completes; feed matured outcomes to S1.
- Replay the full candidate population and portfolio constraints, then compare source variants separately (operating guide §§1, 7).

### Conflicts at this stage
- **Gap cut-off.** The database uses a fixed 3% (MC P1-R7); live it drops to 2.5% "in some cases" (MC P3-R48) or ~2% on a negative open (DD P2-R36). No KB convention; tag bands in the database (W0.4).
- **Results-only vs any gap.** The MC database tags only results-matched gaps (MC P1-R16). In DD, Chirag trades gap days without looking at earnings (DD P2-R47, DD P2-R49). This is a cross-video update, not listed in either inconsistencies file.
- **Universe filters.** The MC database applies no market-cap or turnover filter in the qualifier (MC P1-R9, P1-R21). DD's live Total Universe applies ₹1,000 cr–₹2 lakh cr and ≥₹5 cr turnover (DD P2-R37). Keep the study set wide and tag these fields, so the live filter can be tested on it.

### Not answered by the sources
- **The data source and the scanner's columns** (liquidity values, the "undercut" definition) are only on screen. *Default (test):* store gap %, previous close, open, high, low, close, traded value, market cap and band on every row (Q913).
- **The weekday formula and the lookup key** aren't read out, and neither is a rule for a symbol with two results meetings in the window. *Default (test):* key by issuer/ISIN plus event/revision ID, preserve publication and receipt times, and resolve the applicable session with an exchange calendar; deduplicate exchange copies without losing dissemination times (Q915).
- **The windows for other quarters** aren't given. *Default (test):* from the quarter's first day to its deadline plus one day: ~1 Jan–15 Feb, ~1 Apr–31 May, ~1 Jul–15 Aug (deadlines per Q943).
- **What "worked" means** in the study (follow-through definition, horizon) isn't defined. *Default (test):* use the separately proposed W1.5 Day-5 definition, count every qualifying row, and release its label only after that observation horizon completes; Q187 uses a twenty-event sample with different proposed bands.
- **How long the build takes** isn't stated (W0.12).

---

<a id="s1"></a>

## S1. Season and market context: is this a time to trade EPs?

**When:** Before each results season, then re-checked every evening and morning as results and outcomes come in (Sept-quarter season: 1 Oct–~15 Nov).
**Taught by:** Vishwa and Anurag (MC Part 5 [~1:56:43](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7003s)–2:04:52); Anurag (MC Part 4 [~1:32:17](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5537s)–1:44:37; Part 6 [~2:41:10](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9670s), [~2:49:52](https://www.youtube.com/watch?v=okLjHxgiDqE&t=10192s); Part 7 [~3:20:24](https://www.youtube.com/watch?v=okLjHxgiDqE&t=12024s)); Chirag's "overall context" chapter (MC Part 1 [~0:21:00](https://www.youtube.com/watch?v=okLjHxgiDqE&t=1260s)). DD: Anurag on weak markets and themes (DD Part 1 [~0:24:10](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=1450s); Part 3 [~1:24:48](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=5088s)).
**Inputs:** The results calendar (results per day); the outcomes of this season's qualifying gaps so far, by sector; theme news (peer results, monthly auto volumes); the tone of today's open; margin already in use.
**Output:** Dated market/season observations, the selected policy permission state, outstanding exposure and available capacity. Unknown permission is watch-only.
**Advance if / Reject if:** Advance only under the selected market-permission policy. The taught 4–5-winner and bias examples are context, not automatic authorisation; opening anticipation needs its own specified variant and S8–S10 checks.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

The masterclass's season context is about whether EPs are working, not about the index. Results arrive late in the season, so validation comes only mid-season. Vishwa describes waiting for about 4–5 worked EPs before opening anticipation; that count is not a standalone policy gate. Themes (banks early in 2025, PSU banks in sequence, monthly auto volumes) can supply the bias that an open entry needs. A weak market can stall a gap (DD), but neither video vetoes trades on index trend.

<a id="w1-1"></a>

**W1.1. What does "overall context" mean in MC Part 1, and what exactly is checked?**
*Taught + Inferred.* It is only a chapter title ("Setting overall context: how to frame the EP story before any analysis", ~0:21:00). The word "overall" is never spoken in the masterclass transcript. Under that title Chirag splits context into fundamental and technical (~0:21:02). He gives the two process flows: gap → results at 9:08, and fundamentals on the prior day → technical (MC P1-R35, P1-R36). He filters the results sheet by market cap, circuit and CMP (MC P1-R41). There is no index, breadth or sector check. The video description's "Overall → Fundamental → Technical" three-layer system is not taught as such. Inferred: the nearest thing to an overall read is Vishwa's "major context", whether EPs are working this season (MC P5-R4; W1.4).

<a id="w1-2"></a>

**W1.2. Why does the results season matter so much?**
*Taught.* DD gives the case. For Anurag the results season is "a big harvest season" (DD ~0:04:34). It runs roughly 120–150 days a year, and in it "your top momentum stocks will always comprise the earnings winners, some news-based winners and some theme-based winners" (DD P1-R18). When you scale up in India the limit is liquidity, not setups, and EP days supply it (DD P1-R17); so put pyramiding and capital where liquidity flows (DD P1-R19). MC: Day 0 is "a very liquid day… you can't have a better day to build size" (MC P1-R49). Off-season, Chirag trades plain gaps all year, for swing trades and to keep his hand-eye coordination (DD P2-R49).

<a id="w1-3"></a>

**W1.3. When is EP season, and how are results spread through it?**
*Taught + India fact.* For the September quarter, Chirag pulls results dates from 1 Oct to ~15 Nov (MC P1-R11). Anurag: "60 to 65% of the results actually come in the last 10 days", and the first 20–30 days hold only about a third; "a lot gets collated together at the same time" (MC P5-R9 ~2:01:49). The 2025 replay shows the shape. On 6–7 Oct there were "hardly about two to five results"; 13 Oct had two gap-ups, "a very light day" (MC P4 ~1:32:17–1:34:20). On a peak day, "the 14th", there were 266 results on the 13th and ~15–20 gap-ups (MC P6 ~2:54:22; month not stated). India fact: the September-quarter deadline is 14 November (Q943, Q944). The next season follows in January–February (MC P1-R4).

<a id="w1-4"></a>

**W1.4. How do you know the season is working, and what changes once it is?**
*Taught.* Vishwa: "in some seasons EP doesn't work. Gap and trap, gap and trap, gap and trap happens a lot." "When we see that four or five have worked before, then we can take the leap of faith" (MC P5-R4 ~1:58:45). The leap is a pre-market market order filled on the 9:15 candle, exited at a 2% stop if the first bar fails, or a half position with a 4% stop (MC P5-R1–R3). He calls a working season plus good fundamentals "one of the best contexts". Anurag: "You can do that". From then on he asks at every setup whether you'd enter at 9:15 (MC P5-R5). Only the permission for open entries changes (→ W3.7, W3.8, S9). Even then the gap day can fail in stocks that work later: DCB and Waaree, whose gap day Anurag calls "Day 1" (MC P5-R13).

<a id="w1-5"></a>

**W1.5. How do you count the “four or five” EPs that have worked?**
*Taught + Inferred + Default (test).* Vishwa supplies a count without defining success, denominator or observation window (MC P5-R4). Anurag questions whether validation exists that early in the replay (MC P5-R8). DD's ~80% failure statement (DD P4-R31) has no reconciled population or horizon here; it cannot serve as a measured baseline.

Default (test), specific to this workflow: an event works if its Day-5 close exceeds its Day-0 close and no daily close from Day 1 through Day 5 is below the Day-0 low. Use the last ten **fully matured** qualifying events; pending events remain pending. Test ≥4 successes out of those ten as a context flag, with sample size and sector concentration reported. Before ten matured events exist, the flag is unknown. A Day-5 outcome becomes usable only after that session's close is received. Q187 uses the same Day-5 success definition over twenty events with different proposed bands; the ten-event/four-success gate here is a separate experiment. This flag alone does not permit opening anticipation.

<a id="w1-6"></a>

**W1.6. What should you do early in a season, before you can know?**
*Taught.* Assume you don't know. "EP validation you obviously won't have so early in the season"; by mid-season "you start seeing the rough trend" (MC P5-R8 ~2:01:49). So take no leap-of-faith open entries. Without a bias, wait for confirmation: "If you don't have a bias, why would you not wait for the confirmation?" (MC P5-R15 ~2:03:51). Use the light days to practise execution, as Anurag used 13 Oct, "the precursor for the next days" (MC P4-R40 ~1:43:35). Watch which sectors work first: "BFSI was a very, very easy catch early in the season… All the banks were working" (MC P5-R10). Keep earlier results on watch for pullbacks (MC P4-R24).

<a id="w1-7"></a>

**W1.7. How many good EPs should a quarter give, and how does that relate to margin?**
*Taught.* Anurag: "if you end up getting even six to eight stocks in a quarter like this [Persistent, which never revisited cost], and you end up getting a size, you will end up utilising your whole margin" (MC P6-R21 ~2:41:10). The rest of the sentence is garbled ("multiple [आवर्स]"). The same passage says most EP trades end at a minor loss or breakeven (MC P6-R18). Margin also caps a single day at ~3–4 bids (MC P7-R7) → S7. DD adds Anurag's numbers. He takes 30–40 EP trades a year, and the 10–15% that "really go big" have a double-digit impact. "Two to four" of them put him up "20% plus every quarter", and "three and six trades" end up "making your year" (DD P5-R18–R20). He trims older positions to keep margin for next week's EPs (DD P5-R27).

<a id="w1-8"></a>

**W1.8. Does index trend or market regime gate EP trades?**
*Taught + Your call.* Not in the masterclass. It has no index, breadth or trend filter (W1.1). Its one market reference runs the other way. Ixigo [?] held up while "markets… had slightly started correcting", and that "built up the conviction, rather than the context of the gap-up" (MC P6-R36 ~2:49:52). DD adds a caution. Trent's Feb 2023 gap "did nothing" because in Feb–March 2023 "even the market was not very good". A weak market can pressure liquidity unless the catalyst is strong enough, and the stock may need "a market push and a sentiment push" (DD P1-R12). Chirag lowers his gap cut-off to ~2% on a negative open (DD P2-R36). Neither speaker vetoes trades on the index. Your call; *Default (test)* permission levels are in Q162–Q172.

<a id="w1-9"></a>

**W1.9. Do macro events or the current tape enter the season read?**
*Taught + Inferred.* Only as illustration. Anurag: "for the last few months, your Trump tariff was the biggest macro overhang"; RBI policy and "whatever GST effect came in between" mattered far less, and when that confusion lifts, the effect is larger than any other (MC ~2:21:47). He uses it as an analogy for confusion → clarity in a company (MC P5-R46), not as a trading filter. In DD (recorded around May 2026), he noted the market "cooling off after a very euphoric month of April", with most winners then, and for "the next 20 days", coming from earnings follow-throughs (DD ~0:07:02). Inferred: the tape decides where the winners come from, not whether you trade EPs.

<a id="w1-10"></a>

**W1.10. How do themes and sector sequencing feed a bias?**
*Taught.*
- **Sector read:** BFSI/banks worked early in the 2025 season (MC P5-R10).
- **Sequence:** if 2–3 PSU banks have already run and the next one reports a good result and gaps, "you can take a leap of faith and buy at the open" (Vishwa [?]; Anurag: "Correct"; MC P5-R16).
- **Early data:** prop desks bought M&M and Tata Motors on monthly auto volumes, "not even waiting for the results" (Anurag, MC ~2:03:51).

How much confirmation you need is "trader-specific", and an open entry "can never work without a bias" (MC P5-R14, P5-R15). DD: Anurag keeps a bias toward the season's working theme but drops it for a better EP. A theme already trending may be priced in by the result (DD P3-R39, DD P3-R40). In cement, dairy and sugar, check peers the same day (Dodla → Parag Milk, Hatsun; DD P3-R41). Chirag: a stock in a running theme usually isn't neglected (DD P3-R42). How a theme bias reorders the morning tiles → W7.12.

<a id="w1-11"></a>

**W1.11. Light days vs peak days: what changes?**
*Taught.* The process stays the same (MC P7-R1); the load changes. **Light:** 13 Oct had two gap-ups and one stock in focus, "a very easy day, a very light day", used as "a trial day" to practise time-optimised bidding (MC P4-R40 ~1:34:20–1:43:35). **Peak:** in the season's last ~5 days there were "gap-ups galore everywhere", 7–8 tiled, and prioritising "the right stock" became essential (MC ~1:44:37). On "the 14th", 266 results fed ~15–20 gap-ups (MC P6 ~2:54:22). Even with 100+ results the priority list was "maximum 8 to 10"; 2–3 of 8 tiles die in 2–4 minutes, leaving 3–4 (MC P7-R23). Late in the season, earlier EPs' pullbacks and open positions add work (MC ~3:21:24). Seasons differ too: 2025 had "only about 8–10 gap-ups", while April 2023 meant tracking ~12 at once and a third screen (MC ~3:27:01; → W7.3). Funnel → S7. DD: accept missed trades on heavy days (DD P3-R38).

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Load the selected policy, current market context and outstanding exposure; unknown required permission → watch-only.
- Use the season calendar as context. The illustrated October–November window and 4–5 winners are source observations, not automatic entry permission (W1.4).
- For the proposed S1 measure, use the last ten fully matured Day-5 outcomes; pending events are neither wins nor failures (W1.5).
- Record successes, denominator, sector concentration and availability time; do not use the speakers' ~80% failure claim as a measured baseline.
- Opening anticipation requires its own specified/tested variant and S8–S10 checks. A season count cannot authorise it alone.
- Set the day's risk permission and capacity before ranking names. Refresh when the declared review event occurs.
- Light session → replay drills; busy session → same gates, fewer candidates if attention or execution capacity is full.

### Conflicts at this stage
- **When the season is validated.** Vishwa justified a leap of faith on 13 Oct from "four or five" worked (MC P5-R4); Anurag said at the same moment that validation isn't available that early (MC P5-R8). Not in inconsistencies.md; treat 4–5 as a count to reach, not one assumed by mid-October.
- **Market weakness.** MC has no market gate, and strength in a falling market builds conviction (MC P6-R36). DD says a weak market can stall an EP (DD P1-R12). These are complementary, not contradictory; no KB convention.
- **Theme bias vs neglect.** Vishwa takes a PSU-bank theme as a bias (MC P5-R16). In DD, Chirag says a stock in a running theme usually isn't neglected (DD P3-R42), and Anurag warns a trending theme may be priced in (DD P3-R40). This is a cross-video tension, not listed in either inconsistencies file.
- **Winners per period.** MC says 6–8 Persistent-like winners a quarter use the whole margin (MC P6-R21). DD has 2–4 big winners → 20%+ "every quarter", yet 3–6 trades "make your year" out of 30–40 a year (DD P5-R19, DD P5-R20). That is internally loose, since 2–4 a quarter is 8–16 a year, and it is not in the DD inconsistencies file.
- **Peak-day counts.** 266 results / 15–20 gap-ups (Part 6) vs 100+ results / 8–10 (Part 7) (MC inconsistencies #4). "The 14th" names two different days (#13).

### Not answered by the sources
- **What "worked" means** for the 4–5 count, and over what window. Not taught. *Default (test):* W1.5's separately proposed Day-5 definition over the last ten matured gaps; pending outcomes are excluded until available. Q187 uses the same success definition but a different sample size and bands.
- **An index or breadth gate.** Not taught by either video. *Your call;* *Default (test)* regimes and permission levels in Q162–Q172.
- **Season windows for other quarters.** Only Oct–Nov is given. *Default (test):* quarter start to the deadline (S0 "Not answered").
- **Thresholds for a "light" or "peak" day.** Not taught. *Default (test):* ≤3 qualifying gaps = light (use for drills); ≥8 = peak (run the S7 funnel and cap new entries at the margin limit).
- **How long a sector "works".** Not taught. *Default (test):* treat a sector as working while ≥2 of its last 3 qualifying gaps worked; drop it after two failures in a row.

---

<a id="s2"></a>

## S2. Evening before: process flow B (fundamental → technical → focus list → priority list)

**When:** After the close on the session before Day 0, once post-market results are out ("on the prior day"; the technical check "at the end of the day"). For a Monday, it covers Friday-evening and Saturday results. No clock time is taught, and late-night filings can arrive after the review.
**Taught by:** Chirag (MC Part 1 [~0:21:02](https://www.youtube.com/watch?v=okLjHxgiDqE&t=1262s)–0:30:09; Part 2 [~0:30:24](https://www.youtube.com/watch?v=okLjHxgiDqE&t=1824s)); Anurag, for the results list (MC Part 4 [~1:32:17](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5537s)); Anurag, Avinash, Anish [?] and Chirag on Persistent, "the 14th evening" (MC Part 5 [~2:13:36](https://www.youtube.com/watch?v=okLjHxgiDqE&t=8016s)–2:30:49); Vishwa, Niranjan, Anish and Anurag on bias (MC Part 5 [~1:56:43](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7003s)–2:11:35).
**Inputs:** Results declared since the previous close: the shared results sheet (symbol, result date, market cap, circuit filter, CMP, timing flag, sales/EPS/OPM). Screener quarterly results and PDFs. End-of-day daily charts with moving averages. The watchlist of earlier EPs. The S1 season and theme state.
**Output:** A provisional evening priority list with evidence, context, entry/management hypotheses, missing inputs and a review watermark. Refresh with later filings and the published auction result.
**Advance if / Reject if:** Apply the chosen variant's universe and context filters. Verify market cap, band and liquidity separately. One-off/seasonal effects require a comparable earnings read; unknown required evidence remains watch-only. Historical thresholds below are attributed examples.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Chirag prefers to do the work the evening before: read the day's results, cut stretched charts at the close, and rank what's left, promoting stocks that act strong even on an ordinary result. The masterclass gives the four steps, the results-sheet filter and one worked evening (Persistent), but no ranking rule, no name count and no time budget. The 9:08 gap list still decides; a prepared name that doesn't gap is not a Day-0 trade.

<a id="w2-1"></a>

**W2.1. What is process flow B, step by step, and why does Chirag prefer it?**
*Taught.* Four steps (MC P1-R36 ~0:26:06–0:27:07):
1. On the prior day, look at the earnings and the earnings quality.
2. "Look for technical context beforehand, at the end of the day." If a stock "is stretched, or isn't fit for our EP, there's no use looking at it"; what remains is the **focus list** (MC P1-R37).
3. Create a **priority list**.
4. Look for stocks showing a change in behaviour, and give them priority (MC P1-R38).

Why: the gap-first morning gives "6–7 minutes" and "4, 6, 8, 10 stocks". "If you can look on the prior day, that is a good situation": you can spot breakthrough earnings and build the next day's priority list (MC P1-R32–R34 ~0:24:04). (see Q289, Q292)

<a id="w2-2"></a>

**W2.2. Where does the list of results declared after the close come from, including Saturday results for Monday?**
*Taught + India fact.* From the shared, mostly automated results sheet that Anurag posted, where "all your earnings we've dumped" each day (MC ~0:28:07). Its manual post-market vs pre/during-market flag tells you which rows can gap tomorrow. For a Monday, take Friday's post-market results plus Saturday's: Anurag's 13 Oct list was Friday 10 Oct plus two results from Saturday 11 Oct (MC P4-R20 ~1:32:17–1:33:18). India fact: a meeting that ends after market hours may file up to three hours later, so some results land after your evening review, even after midnight (Q950). NSE's Financial Results and Corporate Announcements pages carry the filings (Q954). The sheet's columns and the morning re-run → W3.2, W3.3.

<a id="w2-3"></a>

**W2.3. How is the results list cut to tradable names?**
*Taught + India fact.* Before reading any result, sort the sheet by market cap, circuit filter and CMP (MC P1-R41 ~0:29:09). Chirag's calls: "we won't trade ₹263 crore stocks"; "the 400 one is also quite small" (oddly on a 20% circuit); no small names like "RV" [?]; "major stocks — like Ather [?] — we can trade". A ₹1,000 cr filter then "probably" removes the 5%-circuit names and leaves a list "small and concentrated" instead of 2,300 stocks (MC P1-R42, P1-R43). India fact: market cap can't stand in for the band; read each stock's actual band (Q963). The floor debate (₹1,600 cr "very small") and the morning re-run → W3.4, W3.5. (see Q923)

<a id="w2-4"></a>

**W2.4. What is the quick evening read of a result, and what counts as "lucrative"?**
*Taught.* On the screener (likely Screener.in), open Quarterly Results and search the stock (MC P1-R25). A search can return look-alikes: "Anand Rathi" brought up both Anand Rathi Share and Anand Rathi Wealth (~0:22:03). Open the results PDF only when something looks off: the top line isn't growing, only the bottom line grows, margin expansion drives it, or margins aren't growing either. Read the consolidated statement, or the standalone one if the business is standalone only (MC P1-R26, P1-R27). Reject one-time gains and tax rebates (MC P1-R28). Rules of thumb: revenue ~20% (caption "202%") with profit ~40% is "a very good situation"; at 25% revenue growth, check operating profit/EBITDA isn't falling (MC P1-R29, P1-R30). "Lucrative" is never defined; the nearest term is "breakthrough earnings" (MC P1-R34). Full criteria → S6.

<a id="w2-5"></a>

**W2.5. How much weight does the evening earnings read carry?**
*Taught.* Some confidence, not a gate. Chirag gives no hard cut-offs; Bonde's 30% EPS filter made "you miss many good trades" (MC P2-R3 ~0:34:29). "Even if you don't look at earnings at all and trade only on technicals, you can still trade it". Looking at earnings "gives you some amount of confidence" (MC P2-R15). "The most important factor, which acts as an EP qualifier, is the technical aspect" (MC P2-R43 ~0:47:46). In the morning, "this doesn't mean you need a lot of confirmation" (MC P1-R32). DD goes further: Chirag calls the catalyst "the least important factor" (DD P1-R4) and says he no longer looks at earnings (DD P2-R47).

<a id="w2-6"></a>

**W2.6. How is the focus list built from end-of-day technical context?**
*Taught.* With step 2 of flow B: read each daily chart at the close and drop anything "stretched" or not "fit for our EP" (MC P1-R37). Chirag's Part 3 tests decide "fit":
- avoid strong uptrends and strong downtrends (MC P3-R2, P3-R3);
- prefer neglected stocks, mild uptrends and large bases (MC P3-R6);
- a mild change over the ~20 trading days before results is good, but a steep move in the last ~4–7 days rules out the gap (MC P3-R26, P3-R32).

"There's no point taking the stocks that we don't want to take as an EP. There's no point even looking at them, because you have limited time" (MC P3-R5 ~0:52:26). Criteria detail → S5. Not stated: how many names survive.

<a id="w2-7"></a>

**W2.7. How is the focus list turned into a priority list?**
*Taught + Default (test).* Chirag says to create a priority list (MC P1-R36), with earnings and behaviour change among the inputs (MC P1-R34, P1-R38). Anurag's discussion admits prioritisation is unsolved (MC P4-R40 ~1:44:37). There is no taught scoring formula.

Default (test): use the common ordering in operating guide §4: variant eligibility, documented technical context, executable capacity, then applicable catalyst quality and gap tie-breakers. Evening ranks are provisional and cannot use tomorrow's gap. Keep uncertain names watch-only where a required input is missing; do not promote them because spare tiles exist. A proposed eight-tile attention limit is not an eight-trade target (MC P7-R31; see Q294, Q990).

<a id="w2-8"></a>

**W2.8. What does "a stock showing a change in behaviour" mean as step 4?**
*Taught + Inferred.* Chirag: "stocks showing a change in behaviour — showing strength despite not having a lucrative result… the stocks that appear to be doing well on the technical aspect will be given priority" (MC P1-R38 ~0:27:07). The reason: "we don't have enough time to understand the entire business", and an EP can come from very bad expectations that improved, junk (रद्दी) stocks whose fundamentals are about to improve, or tailwinds (MC P1-R39, P1-R40). Inferred link: Part 3's "characteristic change" over the ~20 trading days before results, where mild is good and is read as insider action (MC P3-R26, P3-R27, P3-R31). DD: Chirag's third EP element is a gap or price-behaviour change (DD P1-R1). (see Q938)

<a id="w2-9"></a>

**W2.9. What happens to results declared during market hours, and to earlier EPs?**
*Taught + Inferred.* Neither goes on tomorrow's Day-0 list. A during-market EP usually can't be traded in market hours that day; it comes back as an EP follow-through or failure reset (MC P1-R6 ~0:06:50). The sheet's hand-filled timing flag separates these rows (MC ~0:28:07). Inferred: move them to the earlier-EP watch. That watch is checked "as of the 15th morning and the 14th evening": Waaree [RTL], Anand Rathi and SD Finance [?] on previous-day charts, "none of these are set up for pullbacks right now. Too early" (MC P5-R36 ~2:13:36). Results from the 7th–12th were tracked the same way (MC P4-R24). → W3.6 and S13. (see Q922)

<a id="w2-10"></a>

**W2.10. What should be prepared for each priority name before the open?**
*Taught + Default (test).* Anurag's pre-gap questions: is it neglected, is it viable, how is the gap context, is it extended, and "what do you want to see after the gap-up?" (MC P4-R25 ~1:35:26). For Persistent: "Is this neglected enough to buy?" and "Is the technical context decent?" (MC P5-R37). Anish: decide before the trade whether it is a day trade or a carry, and "the list has to be prepared accordingly" (MC P5-R25, P5-R26). A participant pre-set a condition for Persistent: consider it only if it gaps above all moving averages, including the 200 (~2:15:38). Default (test): one card per name, with context verdict, acceptable gap band (3–10%), objective (S8), stop type (S10) and flat-maths size (MC P4-R33) (see Q293).

<a id="w2-11"></a>

**W2.11. What was the evening-before context for Persistent, and what did the group conclude?**
*Taught.* The replay was set "as of the 15th morning and the 14th evening" (MC ~2:13:36). On the daily chart:
- **Avinash:** a V-shape, but price had come back to the MAs, so "tradeable". **Anurag:** "not looking extended… more choppy in nature". A participant added that it had closed above the MAs: "it can break… decent in context" (MC P5-R38).
- **Neglected enough?** Yes (MC P5-R37).
- **Participant (Anish?):** neglected but "a lot of noise": no direction through the Jan–June 2025 consolidation, a decent area near 4 Sept then "slammed" twice, and a ~10–15 Sept analyst-presentation gap that faded. He'd act only on a gap above all MAs, including the 200, or after a retest (MC P5-R42).
- **Anurag:** noise is good, "the EP will give you direction". A gap-up negates the 23 July earnings gap-down block, and a gap in a heavily tracked large cap is a stronger surprise (MC P5-R39, P5-R41, P5-R44).
- **Chirag:** Stage 3 "limbo", supply already out, "waiting for a new catalyst". **Anurag:** limbo beats a downtrend (MC P5-R45).

**Conclusion:** decent context, so trade it if it triggers. It opened ~3–4% up with a red first bar (→ S9). Thyrocare also looked good, and one illiquid name was skipped: "today there are only two" (MC P5-R56–R59). Which "14th" this is: MC inconsistencies #13. (see Q831–Q834)

<a id="w2-12"></a>

**W2.12. Should a stock bias be formed the evening before?**
*Taught + Your call.* The speakers differ:
- **Anurag:** "I never had a stock bias". His conviction builds "after it has had, say, three or four days" (MC P5-R30 ~2:10:35). Without a bias, wait for confirmation (MC P5-R15); velocity management is then efficient (MC P5-R21).
- **Niranjan:** he held Waaree RTL only because of a bias formed before the trade, from its previous EPs, a choppy daily structure and a prior two-day up-move (MC P5-R17–R19).
- **Vishwa:** his bias comes from good results, the gap context, a working season and a theme (MC P5-R1, P5-R4, P5-R16).
- **Prop traders** facing 8–10 gaps "have a stock bias" (MC P5-R11).

Anurag also says "you will always start off with some or the other bias" (MC ~2:34:58), and in DD he keeps a theme bias (DD P3-R39). Your call. If you form one, form it in the evening, in writing, with its source. It is what permits an open entry and keeping the original stop. Bias → objective → W8.3; stock bias vs the morning "first bias" → W7.4.

<a id="w2-13"></a>

**W2.13. How many names, and how much time, does the evening routine take?**
*Taught + Default (test).* Not taught for the evening. The anchors are morning and peak-day figures: the gap-first morning gives 4–10 stocks in 6–7 minutes (MC P1-R32, P1-R33); a peak day's priority list was at most 8–10 (MC P7-R23); 6–8 tiles is enough (MC P7-R31); and the 13th had 266 results (MC ~2:54:22). Chirag's DD remark "if you take an hour out of your day, you'll do very well" is about gap trading in general (DD ~0:58:28). Default (test): after the filters, read up to ~30 results at ~2 minutes each (~60 minutes), keep ≤15 on the focus list and ≤8 on the priority list, and log the actual time for a season.

<a id="w2-14"></a>

**W2.14. How do process flows A and B fit together on one day?**
*Taught + Inferred.* Chirag: "We can look at stocks both ways. We can look at them in the live market as well, and we can also create a priority list on the prior day" (MC ~0:30:24). Flow A is the 3%+ gap at 9:08, with 7 minutes, then the screener (MC P1-R35); Part 3 inserts the technical check before the results (MC P3-R4). Inferred: B's priority list is a hypothesis that the 9:08 gap list confirms or drops. A catches what B couldn't see: late-night filings, news gaps and unprepared names. DD warns against clinging to a pre-built focus list; build it from what the market moves (DD P2-R30, DD P2-R31). Chirag in DD now trades gaps on price alone, which in effect is flow A only (DD P2-R47). → S4.

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Pull filings since the last completed review, including weekend and late releases; record publication, receipt and revision times.
- Check identity, current eligibility, band and liquidity separately; cap alone cannot identify a circuit band.
- Read comparable revenue, operating profit and EPS plus the actual filing where required; investigate one-offs and seasonal/base effects (S6).
- Classify pre-event technical context using data available by the review time (S5).
- Rank with the single proposed ordering in operating guide §4; evening ranks remain provisional.
- Record entry variant, intended holding branch, missing inputs and the next review event; no forced trade to fill the tile quota.
- Keep during-session events and prior EP pullbacks on their own watchlists; include late filings in the next review, not only at 09:08.
- Refresh S3/S4 against the actual auction and current state before any order.

### Conflicts at this stage
- **A pre-built list vs what the market gives.** MC flow B builds an evening focus list and priority list (MC P1-R36). In DD, Anurag says a fixed focus list is "a bucket out of the ocean" and the list should come from scanning the market (DD P2-R30, DD P2-R31). Cross-video, not in either inconsistencies file. Use B as a hypothesis and let the 9:08 list override it.
- **Stock bias.** Anurag "never had a stock bias" (MC P5-R30), yet "you will always start off with some or the other bias" (MC ~2:34:58), and he keeps a theme bias in DD (DD P3-R39). Niranjan and Vishwa trade on a pre-formed bias (MC P5-R17, MC P5-R4). Not in inconsistencies.md; the KB treats it as trader-specific (MC P5-R14).
- **Earnings read vs earnings ignored.** MC flow B starts with earnings quality (MC P1-R36). Chirag in DD no longer looks at earnings (DD P2-R47). Both say technicals qualify the EP (MC P2-R43).
- **Market-cap floor.** ₹1,000 cr (MC P1-R42, MC P4-R22), yet Part 6 calls a ₹1,600 cr stock "very small" (MC inconsistencies #16). DD adds a ₹2 lakh cr ceiling and ≥₹5 cr turnover (DD P2-R37).
- **"The 14th"** is both the Persistent evening and the peak day (MC inconsistencies #13); Persistent's results date is outside knowledge (#18).

### Not answered by the sources
- **A ranking rule** for the priority list. Not taught; admitted unsolved (MC ~1:44:37). *Default (test)* in W2.7.
- **Clock time and duration** of the evening routine, and the size of the focus list. Not taught. *Default (test)* in W2.13.
- **What "lucrative" or "breakthrough" means in numbers.** Not defined. *Default (test):* record the S6 earnings chain as context, including basis, sign and seasonality; do not turn MC P2-R6's illustration into a mandatory threshold.
- **Results that arrive after the review** (late-night filings). Not addressed. *Default (test):* record a review watermark and refresh every filing received afterwards during S3 and S4; the 22:00 example is a review time, not a data-exclusion rule.
- **MA periods** behind "closed above the moving averages" and "above the 200". Only the 200 is named. *Your call;* see S5.

---

<a id="s3"></a>

## S3. Pre-open routine (before the gap list settles)

**When:** From the prior review through the applicable pre-open session; refresh until the published auction result. Historical examples use about 09:07, not a universal completion time.
**Taught by:** Anurag (MC Part 4 [~1:32:17](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5537s)–1:35:22, the 13 Oct morning; Part 5 [~2:13:36](https://www.youtube.com/watch?v=okLjHxgiDqE&t=8016s), earlier EPs); Chirag (Part 1 [~0:28:07](https://www.youtube.com/watch?v=okLjHxgiDqE&t=1687s)–0:30:09, the results sheet and its filters); Vishwa (Part 5 [~1:56:43](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7003s)–2:04:52, the pre-market order). DD adds Chirag's pre-filtered universe (DD P2-R37, ~0:53:17).
**Inputs:** The shared results sheet (Symbol, Result Date, Market Cap, Circuit Filter, CMP, a manual post-market / pre- or during-market flag, Sales, EPS, OPM). The evening priority list from S2. The watchlist of earlier EPs. Open positions.
**Output:** Refreshed candidates, prior-event watchlists, reconciled account/order state and missing-data flags. An auction-entry proposal must separately pass S8–S10 before submission.
**Advance if / Reject if:** Pass identity, current eligibility, required evidence, data freshness and account-state checks. Keep during-session events separately classified. Unknown required inputs prevent an order; no pre-open bypass of stop, size or portfolio checks.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

The pre-open work is clerical and quick. Take every result declared since the last close from the results sheet. Strike out 5%-band and small companies, using a ~₹1,000 cr floor. Note which earlier EPs might be setting up a pullback. No gap is known yet, and no Day-0 entry is planned here, except by a trader like Vishwa who pre-places a 9:15 order on a bias. On 13 Oct this left five names, then two gap-ups, then one stock in focus.

<a id="w3-1"></a>

**W3.1. What does Anurag do before the open, and in what order?**
*Taught.* As he demonstrated it for Monday 13 Oct (MC P4 ~1:32:17–1:35:22):
1. Open the results sheet "as of" that day. The highlighted rows are the results declared since the previous close (P4-R20).
2. Filter out stocks in the 5% circuit (P4-R21).
3. Filter out very small companies, with "like a ₹1,000 crore kind of a market-cap filter" (P4-R22).
4. Note what remains: Elecon, Waaree Renewable and three garbled names.
5. At "9:00 or 9:01 [?]… depending on the portal", see which of them actually gapped. Two did.
6. Drop the illiquid one (Affordable), which leaves one stock in focus (P4-R23).
7. Also check results from "the 7th and the 12th" that may be setting up a pullback or a re-entry (P4-R24).

Steps 5 and 6 belong to S4. (see Q289, Q951)

<a id="w3-2"></a>

**W3.2. Which results go on the morning sheet?**
*Taught + India fact.* Every result declared after the previous session's close. For a Monday that means Friday's post-market results plus Saturday's. On 13 Oct 2025 the highlighted rows were Friday 10 Oct results, and "on the 11th these two results came". Anurag checked on air that 11 Oct was a Saturday (MC P4-R20 ~1:32:17–1:33:18). The sheet's post-market vs pre/during-market flag is filled in by hand (P1 ~0:28:07). That flag matters: a during-market result usually can't be traded as a Day-0 gap and comes back later as a follow-through or failure reset (P1-R6). India fact: a meeting that ends after the close may disclose its results up to three hours later, so results can land after midnight; log when you received each one (see Q950, Q951, Q922).

<a id="w3-3"></a>

**W3.3. What is on the results sheet, and how is it used?**
*Taught.* It is a shared document, posted by Anurag, where "all your earnings we've dumped" day by day (MC P1 ~0:28:07). Its columns are Symbol, Result Date, Market Cap, Circuit Filter, Current Market Price, the manual post-market / pre- or during-market flag, and Sales, with EPS above and Operating Profit Margin below. Most of it is now automated. Filter or sort it by market cap, circuit filter and CMP (P1-R41). If your own list causes problems, copy the filtered list from here. It stays "small and concentrated", so you don't look at ~2,300 stocks (P1-R43). The exact layout is only on screen. (see Q922, Q923)

<a id="w3-4"></a>

**W3.4. Which filters run before the gaps are known, and why does the market-cap filter also remove 5%-circuit names?**
*Taught + India fact.* Two filters run on the sheet: drop 5%-circuit stocks, and drop very small companies at roughly ₹1,000 cr (MC P4-R21, P4-R22). Chirag folds them into one. "All stocks below ₹1,000 crore market cap probably have a 5% circuit", so with a ₹1,000 cr filter "all the stocks with a 5% circuit — we'll throw them all out" (P1-R42 ~0:29:09). He hedged it himself: a ₹400 cr stock on his sheet showed a 20% circuit ("How is this one showing a 20% circuit?"). India fact: each stock's band and surveillance status come from the exchange, and market cap can't substitute for reading them (india-market-reference; see Q228, Q232, Q963). Illiquid names are not filtered here. On 13 Oct, Affordable was dropped after the gap list (S4).

<a id="w3-5"></a>

**W3.5. Where exactly is the market-cap floor: ₹1,000 cr, or higher?**
*Taught + Your call.* The stated filter is ~₹1,000 cr (MC P1-R42, P4-R22). Below it, Chirag won't trade a ₹263 cr stock and calls ₹400 cr "quite small", but "major stocks like Ather [?]" can be traded (P1-R41). Yet on the 14th Anurag called a stock with "only a 1,600 [cr?] market cap" "very small… simply sunk", and his verdict on it is garbled (MC P6 ~3:07:44; inconsistencies #16). DD adds Chirag's full universe: ₹1,000 cr to ₹2 lakh cr, no 5% band, and turnover of at least ₹5 cr, which he may raise to ₹10 cr because the names he trades usually turn over ₹60–80 cr (DD P2-R37). Your call: keep ₹1,000 cr as the hard floor. Treat ₹1,000–2,000 cr names as "small" that must also pass the liquidity check in S4 (see Q271, Q925).

<a id="w3-6"></a>

**W3.6. Why check earlier EPs before the open, and what are you looking for?**
*Taught.* Day-0 gaps aren't the only business. Anurag adds results from the previous several days ("between the 7th and the 12th" for the 13th), declared pre-market or within market hours, "that would have been setting up either for a pullback or a re-entry" (MC P4-R24 ~1:34:20). During-market results can't usually be traded as a Day-0 gap, so they come back as follow-through or failure-reset setups (P1-R6). The check is done "as of the 15th morning and the 14th evening": Waaree, Anand Rathi and SD Finance [?] on their previous-day charts. "None of these are set up for pullbacks right now. Too early" (P5-R36 ~2:13:36). What counts as a set-up pullback is S13. On a busy day these names and your existing positions also take time (P7-R24). (see Q302)

<a id="w3-7"></a>

**W3.7. Who places pre-market (anticipation) orders, and under what conditions?**
*Taught.* Vishwa does; Anurag doesn't. Vishwa puts in "a market order" before the open, "a pre-market order", so it fills on the first 9:15 candle. Anurag calls it "the earliest point of anticipation entry" (MC P5-R1 ~1:56:43–1:57:44). Vishwa's conditions stack: the gap-up context, a good fundamental context (for Waaree RTL, also the relisting), and above all EPs working this season, "when we see that four or five have worked before" (P5-R4). A theme can supply it: if 2–3 PSU banks have already run, and the next one gaps on a good result, buy at the open (P5-R16). Anurag: "It can never work without a bias. If you don't have a bias, why would you not wait for the confirmation?" (P5-R15). If the first bar is negative, exit at the ~2% stop (P5-R2). The entry itself is S9. (see Q305)

<a id="w3-8"></a>

**W3.8. Should each name get a "9:15 or not" decision before the open, and what does a wrong one cost?**
*Taught.* Yes. After Vishwa's question Anurag made it standing practice: "we'll take this one context and check it every time at the 9:15 bar" (MC P5-R5 ~1:58:45). Size: Vishwa offered "a 2% stop loss, or [?] … a half position with a 4% stop loss", then settled on "a half position at 4%" (P5-R3). The Hindi "और" can mean "and" or "or". The failure case is Thyrocare, a ~15.6–16% gap that rejected hard. Vishwa: "I would have exited at a 2% loss" (P6-R14 ~2:36:00–2:37:03). Early in a season the "four or five have worked" test can't be met, because validation shows up around mid-season (P5-R8; → S1). With 8–10 gap-ups you can't buy them all at the open, so a stock bias chooses (P5-R11).

<a id="w3-9"></a>

**W3.9. Which pre-open mechanics shape the routine?**
*India fact + Taught + Inferred.* The masterclass uses 9:08 as a screening convention, not a verified calendar for every session. Chirag reads gaps "at 9:08, when the gaps data settles", which leaves 7 minutes (MC P1-R24). NSE's current pre-open:
- 9:00–9:05: market and limit orders can be entered, modified or cancelled.
- 9:05 onward: limit orders only. Since 7 September 2026, order entry closes at a random moment between 9:08 and 9:10.
- Then matching, and a buffer before continuous trading at 9:15. Stop-loss orders are excluded from pre-open.

Until entry closes, every price is indicative. So Anurag's 9:00–9:01 read on 13 Oct shows only the first orders. Inferred: Vishwa's market-order version now has to be in by 9:05, and an after-market order is not proof of a 9:15 fill. (see Q959–Q962; india-market-reference)

<a id="w3-10"></a>

**W3.10. Which tools are used?**
*Taught + Inferred.*
- **Results sheet:** the shared document Anurag posted in the chat (MC P1 ~0:28:07).
- **Stock screener sorted by gap:** likely TradingView's; the gap data "settles in your TradingView" (P1-R22, P1-R24).
- **"Screener", for Quarterly Results and result PDFs:** likely Screener.in (P1-R25).
- **A "portal"** for the 9:00/9:01 read, never named (P4 ~1:34:20).
- **Not morning tools:** Chartink [?] appears only for building the database's during-market list (P1-R21), and AmiBroker only for the database scanner (P1-R9).

DD adds two habits. Chirag sorts a pre-filtered "Total Universe" list, not a portfolio, because stocks already in a portfolio won't be added again and a gapper can be missed (DD P2-R42). Anurag trades from a laptop plus a second screen in a fixed tiled layout, never from a phone (DD P3-R32).

<a id="w3-11"></a>

**W3.11. What must be ready before 9:00 so the 9:08–9:15 window is enough?**
*Taught + Default (test).* Taught pieces:
- The evening priority list, which is better than finding names in the morning (MC P1-R34; → S2).
- Size worked out in advance with "flat mathematics", because there isn't time to calculate size and enter a bid within a minute (P4-R33; → S10).
- Earlier EPs viewed on their previous-day charts (P5-R36).
- A tile layout ready for 6–8 charts (P7-R31; → S7).

Default (test): one line per filtered name, holding band %, market cap, 20-day median turnover, the result flag (post/during) and the evening grade. Keep a separate list of open positions with their live stop orders (see Q293, Q298).

<a id="w3-12"></a>

**W3.12. How many names does the routine leave, on a light day and on a peak day?**
*Taught.* Two worked examples:
- **13 Oct, "a very easy day, a very light day":** Friday and Saturday results, after the filters, gave five names. Two gapped, and one was illiquid, so one stock (Waaree RTL) was in focus (MC P4 ~1:34:20). They began the replay on the 13th, not the 6th or 7th, because early in the season there were "hardly about two to five results" a day (~1:32:17).
- **The 14th, a peak day:** 266 results the day before, "roughly about 110" after filtering (the audio is garbled here), then 15–20 gap-ups at the screen (P6 ~2:54:22).

Anurag used the light day as "a trial day" (~1:34:20), set up "on an easy day, as the precursor for the next days" (P4-R40 ~1:43:35). (see Q847)

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Refresh filings and receipt times since the last review, including Sunday, holidays and late-night releases.
- Classify post-close, pre-open and during-session events. Keep the original event timing when tracking a later gap or follow-through.
- Verify the security's venue, series, band, tick, surveillance and broker/account eligibility; unknown required status → watch-only.
- Reconcile open positions, working orders, protection, cash and reservations before new candidates.
- Check earlier EPs for continuation and reset structures separately; a Day-0-low breach is not a universal deletion from reset research.
- Prepare tiles, policy and sizing inputs. Any auction entry takes its own S8–S10 route before submission; a 4–5-winner count is insufficient.
- Use the dated session profile. An indicative price is not a final opening print; await the published auction result for confirmation entries.
- Hand refreshed candidates and missing-data flags to S4; do not assume an AMO was accepted or filled.

### Conflicts at this stage
- **Market-cap floor:** ₹1,000 cr (MC P1-R42, P4-R22) vs a ₹1,600 cr [?] stock called "very small" (MC P6 ~3:07:44). This is inconsistencies #16. The stated filter stays ₹1,000 cr.
- **One filter or two:** Chirag says the ₹1,000 cr filter removes the 5%-circuit names (MC P1-R42), but his own sheet showed a ₹400 cr stock on a 20% circuit. Anurag runs both filters separately (MC P4-R21, P4-R22). Not in inconsistencies.md. India fact: read the band.
- **When the morning list is read:** 9:00/9:01 "depending on the portal" (MC P4 ~1:34:20) vs 9:08 (MC P1-R24) vs 9:07 (MC P6-R44). This is inconsistencies #2; see S4.
- **Pre-market orders:** Vishwa buys at 9:15 on stacked context (MC P5-R1, P5-R4), while Anurag says it "can never work without a bias" (MC P5-R15) and himself waits for structure. In the deep dive Anurag calls a 9:15 order "in sync with the institution" (DD P1-R15). See Q305; resolved at S9.
- **Which "14th":** the earlier-EP check is "the 15th morning and the 14th evening", the day after 13 Oct (MC P5 ~2:13:36). The peak day in Parts 6–7 is also "the 14th", month unstated. This is inconsistencies #13.

### Not answered by the sources
- **Results-sheet layout, feed and automation:** shown only on screen. Not taught. Your call: any sheet works if it carries market cap, band, result timestamp and a post/during flag.
- **A liquidity number before the gap:** the masterclass gives none. Default (test): pre-filter on a 20-day median turnover of ₹5 cr (the deep-dive floor), and tag ₹5–10 cr names for review at S4.
- **How far back to keep earlier EPs:** only "the 7th–12th" for the 13th is shown. Default (test): keep a dated later-entry watchlist, with a separately chosen expiry. A close below the gap-day low can reject a continuation but must be evaluated under the failure-reset definition before deleting it (S13).
- **Surveillance status (ASM, GSM, ESM, trade-for-trade):** never discussed. Default (test): refresh band and surveillance status before 9:00, and skip GSM and trade-for-trade names (see Q968, Q970).
- **Pre-market orders before the season is validated:** not taught. Your call. Default (test): opening anticipation requires a separately specified variant; if the proposed season flag is used, apply W1.5 consistently and include only matured outcomes. A close above the open is not the same metric.

---

<a id="s4"></a>

## S4. The 9:08 screen: process flow A (gap → technical → result)

**When:** The historical scan starts around 09:07/09:08. Operationally make a provisional pass and refresh when the auction result is published; order-entry closure alone is not the final print.
**Taught by:** Chirag (MC Part 1 [~0:19:26](https://www.youtube.com/watch?v=okLjHxgiDqE&t=1166s)–0:25:04; Part 3 [~0:51:24](https://www.youtube.com/watch?v=okLjHxgiDqE&t=3084s)–0:52:26, [~1:11:52](https://www.youtube.com/watch?v=okLjHxgiDqE&t=4312s), ~1:14:56–1:15:58); Anurag (Part 4 [~1:34:20](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5660s); Part 6 [~2:54:22](https://www.youtube.com/watch?v=okLjHxgiDqE&t=10462s)–3:09:47, the 9:07 screen of the 14th). DD: Chirag's 9:08 sort (DD P2-R35–R48, ~0:52:15–0:58:28).
**Inputs:** The gap list, sorted high to low from the whole filtered universe. The filtered results sheet and earlier-EP list from S3. The evening priority list from S2.
**Output:** A short list of workable gaps (normal day ~4–10; the 14th: 8–9), each marked keep, keep without priority, or remove, ready to tile in S7. No entries and no stops.
**Advance if / Reject if:** Apply the selected variant's gap band to the correct official/comparable prices, plus current eligibility and executable liquidity. Keep optional unknown context explicit; missing required evidence is watch-only. Send deferred setups to S13 without overriding a gate for an evening-list name.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

The 9:08 screen is a fast, coarse pass, not an analysis. Sort every gapper high to low and keep ~3–10%. Strike out the illiquid names that crowd the bottom of the list. Then ask one question per name: "if this gaps up, is it neglected or not", plus whether it is in an uptrend. Check the technical context before the result, and read the result only if time is left. The window was 7 minutes under the old pre-open; under current NSE rules it can be ~5.

<a id="w4-1"></a>

**W4.1. At what time is the gap list read, and how much time does that leave?**
*Taught + India fact.* Three times are given:
- **Chirag:** "at 9:08, when the gaps data settles in your TradingView. From then on you have 7 minutes" (MC P1-R24 ~0:21:02). The decision itself takes "6–7 minutes" (P1-R32).
- **Anurag on 13 Oct:** "9:00 or 9:01 [?]… depending on the portal" (P4 ~1:34:20).
- **Anurag on the 14th:** "at 9:07", or "exactly at 9:01 [?], if you are at a… portal" (P6-R44 ~3:00:32).

All three are pre-open times (inconsistencies #2). India fact: since 7 September 2026, NSE closes pre-open order entry at a random moment between 9:08 and 9:10. So a 9:08 price may still be indicative, and the window can shrink to ~5 minutes. DD: Chirag still says "come to the terminal at 9:08", and that "7 minutes is enough" once it is procedural memory (DD P2-R48). (see Q959, Q960)

<a id="w4-2"></a>

**W4.2. How is the gap list sorted, and how many names are read?**
*Taught.* Sort the screener by gap, high to low, and add every gap above 3% to a watchlist. Live, no database is needed (MC P1-R22 ~0:19:26). Anurag reads "the top 10 or 15 as of that time" (P6-R44). Going gap-first leaves "4, 6, 8, 10 stocks to look at; not more than that" (P1-R33 ~0:24:04). Illiquid names "come at the end… so the whole list stays filled with them" (P6-R46 ~3:07:44), so the useful names sit near the top. DD adds: sort the whole "Total Universe", not a portfolio or watchlist. A stock already in a portfolio won't be added again, so a gapper can be missed (DD P2-R42 ~0:55:22).

<a id="w4-3"></a>

**W4.3. What gap qualifies?**
*Taught.* 3% is the line, held loosely. Chirag: "usually we look at 3%-plus; we can look at smaller too, but 3%-plus is good" (MC P1-R35 ~0:25:04). And: "in some cases we can go to 2.5% too. Nothing is a hard-coded rule" (P3-R48 ~1:15:58). Only the study database uses a strict 3% (P1-R7). DD adds a market adjustment. On a negative-opening market, or with few candidates, go down to ~2%, because "in a negative market, 2% is equivalent to 3% on a good day". With many candidates, go higher. "But generally 3% is the rule" (DD P2-R36 ~0:52:15). (see Q924)

<a id="w4-4"></a>

**W4.4. What is the upper end of the working band?**
*Taught.* About 10%. Chirag: "avoid above-10% gaps", corrected at once to "less preferred" (MC P3-R50 ~1:15:58). Anurag: "if they're 10 to 12% above, I might not focus on those kinds of stocks… a criterion of, let's say, between 3% and, let's say, 10%" (P6-R45 ~3:00:32–3:01:35). A stock that opened at the 20% circuit "will also show, but you're not taking that now". Case: Thyrocare gapped ~15.6–16%. Avinash: "not much point in tracking it". It printed a huge rejection and its entry never triggered (P6-R1, P6-R11 ~2:30:51). (see Q966)

<a id="w4-5"></a>

**W4.5. Within the band, which gaps are read first?**
*Taught + Inferred.* The speakers differ (inconsistencies #3). Chirag's slide: "3%+, but the preference will be set in highest-to-lowest order". He adds: "from the largest to the smallest — we generally keep the stocks in this order and look at them" (MC P3-R49 ~1:14:56–1:15:58). Anurag only states the 3–10% band and says nothing about order inside it (P6-R45). Neither rule says what to trade; that is admitted unsolved (→ S7). Inferred: Chirag's order is the reading order. Read the 3–10% names top-down, and let the context check set priority.

<a id="w4-6"></a>

**W4.6. In what order are the checks run, and why did Chirag move the technical step before the result?**
*Taught.* Process flow A began with two steps: (1) find the gap, 3%+, with 7 minutes from 9:08; (2) "go to the screener, identify, and check the results" (MC P1-R35 ~0:25:04). In Part 3 Chirag wrote "a new Step 2": "Check the technical context first". The result check became Step 3. He adds it "if you're running short of time" (P3-R4 ~0:51:24–0:52:26). His reason: "There's no point taking the stocks that we don't want to take as an EP. There's no point even looking at them, because you have limited time" (P3-R5). His recap: "Look for 3% gap first; we're prioritising through its technical context… then, if you want, you can look at the results, if you have time left" (P3-R39 ~1:11:52).

<a id="w4-7"></a>

**W4.7. What questions does the screen ask, and how fast?**
*Taught + Inferred.* One or two per name:
- **Neglect:** "if this gaps up, is it neglected or not. That's it" (MC P6 ~3:04:37).
- **Trend:** "Neglect, and whether it is in an uptrend or not" (~2:59:30). Chirag's technical step avoids strong uptrends and strong downtrends (P3-R2, P3-R3).
- **Liquidity:** names that are "very small" or "not very liquid" go (P6-R46).

The pace is fast: "Just give me an aye or nay on the name… I'll go fast" (~2:55:23, ~3:03:37). Inferred: Chirag's 4–10 names in 6–7 minutes means under a minute each (P1-R32, P1-R33). The full context check is S5. DD: Chirag shortlists on "a reason for the stock to gap up — news, earnings or something", plus neglect (DD P2-R39).

<a id="w4-8"></a>

**W4.8. May the screen set entries or stops?**
*Taught.* No. Vivek [?] was looking at entry and overhead supply, and another participant said "no for me" on a name. Anurag reset them: "You're not timing an entry; you're not looking for the stop loss right now. You're just seeing, at 9:07, whether… the gap-up is workable right now or not, and how you change your management according to it… This is just the initial screen" (MC P6-R47 ~3:04:37, ~3:06:44). So the screen may note how management would differ, as with Muthoot vs Ashapura (P6-R50). Entry and stop wait for the first bars (S9, S10). Size can still be worked out in advance with "flat mathematics" (P4-R33; → S10).

<a id="w4-9"></a>

**W4.9. What happens to doubtful names?**
*Taught.* Keep them, but don't prioritise them. After the Ashapura base-depth debate, Anurag said: "even if you have it right, let's keep it in the bias, in the tile, and then not prioritise it" (MC P6-R48 ~3:00:32). One participant "can't visualise" a gap. Anurag: "this gap-up has already happened. That's why it came into the 9:07 list… for now let's keep it in the list, the screen" (P6-R49 ~3:07:44). A participant adds that removal comes later, on "the quality of the gap-up", if the gap is small or fizzles (~3:09:47, partly garbled). Rubicon [?], possibly an IPO with "no previous-quarter result", was kept "for right now" (P6-R59). Dead tiles are dropped in S7.

<a id="w4-10"></a>

**W4.10. How is liquidity judged at the screen?**
*Taught + Default (test).* By eye, with no number. On the 14th, names went as "a very small stock", "not very liquid", "quite illiquid", "Dollar can also be [il]liquid", "these three… are very illiquid" and "SRM [?]… [il]liquid" (MC P6 ~2:55:23–3:08:45). A base-forming name was dropped despite its base: "for me this could be one, if this stock's size were right… because of the illiquidity" (P6-R46). On 13 Oct, Affordable went as "not very liquid" (P4-R23). The masterclass never gives a turnover threshold. DD: Chirag's universe needs turnover of at least ₹5 cr, maybe ₹10 cr, and he filters on turnover, not share volume (DD P2-R37, P3-R10). Default (test): pre-filter at a ₹5 cr median daily turnover, and flag ₹5–10 cr names (see Q271).

<a id="w4-11"></a>

**W4.11. What if there is no time for the result check?**
*Taught.* Skip it. The result is Step 3, read "if you have time left" (MC P3-R39). Even when you read it, "this doesn't mean you need a lot of confirmation" (P1-R32). Go to the screener's Quarterly Results. Open the PDF only if the top line isn't growing, only the bottom line grows, margins drive it, or anything looks suspicious (P1-R25, P1-R26). Chirag: technicals are the most important EP qualifier, and an EP can be traded on technicals alone (P2-R43, P2-R15). Jitin and Vivek put it the other way for Day 0: "just good results, and that's all, and the gap-up is what matters more" (P6-R54). DD: Chirag now trades many gaps "as gap days" without looking at earnings (DD P2-R47). How to read a result is S6.

<a id="w4-12"></a>

**W4.12. How is the gap measured?**
*Taught + India fact.* From the previous close. In the Waaree RTL replay Anurag asked: "Can you measure the gap-up once? How much of a gap-up is it? Let's take the close from here." Shubham: "roughly about 4 to 5%" (MC P4-R27 ~1:36:28). India fact: the 9:00–9:10 figures are indicative equilibrium prices that move as orders arrive. The auction's equilibrium price becomes the open. If only market orders sit on both sides, they match at the previous close, so the gap reads 0%. Recompute the gap from the actual open before tiling (see Q960, Q962, Q296).

<a id="w4-13"></a>

**W4.13. What about gaps that weren't on the evening list?**
*Taught.* Take them. Live, the list is "all the gaps above 3%" from the screener, not a prepared list (MC P1-R22). Watchlists differ by person: "Ashapura came into my list; it may not have come into others' lists" (P7-R2 ~3:10:06). The evening priority list is the better preparation (P1-R34), but the morning sort decides what is in play. DD: Anurag warns against a fixed focus list of 15–20: "we take a bucket out of the ocean and think we hold the ocean in that bucket". The focus list "should actually come from what the market is giving us" (DD P2-R30, P2-R31 ~0:48:07–0:49:10). (see Q292)

<a id="w4-14"></a>

**W4.14. What about gaps driven by news, not results?**
*Taught + Inferred.* The masterclass routine is built for results gaps. The database tags a gap "Yes" only when it matches a results date (MC P1-R16). Chirag on Cochin Shipyard's news-based breakout: "it is an EP, but it won't qualify in your gap-up [list], because it's news-based" (P3-R19 ~1:01:37). DD goes further. Shortlist on "a reason for the stock to gap up — news, earnings or something" (DD P2-R39). After 2–3 quarters, trade plain gap days: "Whether that force is earnings or news — what difference does it make to me?" (DD P2-R46, P2-R47 ~0:57:26–0:58:28). Inferred: a news gap on the 9:08 list gets the same screen, and checking the news replaces the result step.

<a id="w4-15"></a>

**W4.15. Does a rejection at the screen mean the stock is gone?**
*Taught.* Only for Day 0. A stock with value but a sharp ~5-day run-up into the gap: don't buy it as a gap-up; buy it later as an EP follow-through or a failure reset (MC P4-R17 ~1:31:07). A gap that runs into the 200 MA and sticks there can be traded "in the follow-through, later" (P6-R58; Amber [?], April '23). During-market results also come back later (P1-R6). Anurag adds that a run-up stock can still work on a "surprise over the surprise", or turn into an EP pullback (P4-R14, P4-R15). Such names go to the follow-through list (→ S13). Illiquid and tiny names are simply dropped.

<a id="w4-16"></a>

**W4.16. How many names survive on a normal day and on a peak day?**
*Taught.* The counts vary (inconsistencies #4):
- **13 Oct, "a very light day":** two gap-ups at 9:00/9:01 and one in focus (MC P4 ~1:34:20).
- **The 15th:** "only two" gap-ups, Persistent and Thyrocare (P5 ~2:29:52).
- **The 14th, a peak day:** 266 results the day before, "roughly about 110" after filtering (garbled), "15 to 20 gap-ups", and "roughly about eight to nine stocks" after the screen, tiled eight-way (P6-R60 ~2:54:22–3:09:47).
- **Part 7, the same day:** "100-plus results" and a priority list of "maximum 8 to 10". This season "you had only about 8–10 gap-ups" (P7-R23, ~3:27:01).
- **Chirag:** gap-first leaves 4–10 names (P1-R33).

DD: expect 5–6 gap-ups at 9:15 (DD P2-R32). (see Q847)

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Sort the eligible universe by indicative gap, then refresh using the official auction result or first continuous print if no auction price exists.
- Apply the selected variant's gap band consistently. The MC 3–10% working band, 2–2.5% exceptions and >10% experiments remain separate policies.
- Check executable liquidity for intended quantity, then technical context; tiny or stale prints cannot qualify a usable gap.
- Verify required catalyst evidence. Optional detailed earnings analysis may be deferred; an unverified catalyst cannot be labelled a verified earnings EP.
- Record each keep, skip, unknown and later-entry route with its decision time.
- A steep run-up or unresolved overhead obstacle follows the chosen variant's rule; send deferred names to S13.
- Define no order at this stage. S9 specifies the trigger and S10 validates price, stop, quantity and resources before submission.
- Use the same ranker as S2/S7; return only as many tiles as attention and execution capacity permit.

### Conflicts at this stage
- **When the list is read:** 9:08 (MC P1-R24) vs 9:00/9:01 (MC P4 ~1:34:20) vs 9:07 or 9:01 (MC P6-R44). This is inconsistencies #2. All are pre-open times; under the current NSE schedule the last order can come as late as ~9:10 (Q960).
- **Gap ranking:** largest first, with >10% only "less preferred" (MC P3-R49, P3-R50), vs keep 3–10% and don't track the 16% Thyrocare (MC P6-R45, P6-R1). This is inconsistencies #3. Working convention: the 3–10% band, read top-down.
- **Counts on a peak day:** 15–20 gap-ups → 8–9 (MC P6) vs "100-plus results", at most 8–10 (MC P7-R23). This is inconsistencies #4.
- **Gap floor:** 2.5% "in some cases" (MC P3-R48) vs ~2% on a negative open (DD P2-R36). DD differs; not in inconsistencies.md.
- **Step order:** flow A without a technical step (MC P1-R35) vs with one inserted before the result (MC P3-R4). An update by the same speaker, not a conflict; use MC P3-R4.
- **What Day 0 needs:** Jitin and Vivek want only good results and the gap (MC P6-R54). A participant wants context checks: prior insider buying, sell-offs, spikes (MC P6-R55–R57). Anurag asks only "neglect, and whether it is in an uptrend or not" (MC P6 ~2:59:30).
- **Minor:** in DD Chirag speaks of "the six minutes that you get from 9:08 to 9:15" but also "7 minutes is enough" (DD P2-R48), and MC says 7 (MC P1-R24). A slip of speech; not in inconsistencies.md.

### Not answered by the sources
- **A liquidity threshold:** the masterclass gives none. Default (test): a 20-day median turnover of ≥₹5 cr (the deep-dive floor). Log slippage on names of ₹5–10 cr before trusting them.
- **When to read under the new random close:** not taught. Default (test): a provisional pass at 9:05, then a final sort when the auction result is published, not merely when order entry ends (Q960). Log how many names cross the 3% line between the two reads.
- **What to do when the open differs from the indication:** not taught. Default (test): recompute from the actual open. apply the selected variant's gap limits to the official open. Outside them, skip that entry or evaluate an explicitly separate variant; evening-list membership does not override the gate (Q296).
- **Gaps above 10%:** "less preferred" vs not focused on, with no rule. Your call. Default (test): no Day-0 entry above 10%; keep such names on the follow-through list.
- **News-gap checks:** how to verify a non-results catalyst in the 9:08 window is never shown. Default (test): require an exchange filing or announcement time-stamped since the previous close. Without one, treat the gap as a plain gap day.
- **Which screener or portal, and its pre-open feed:** shown only on screen. Your call. Verify that your vendor's pre-open gap matches the exchange's indicative price.

---

<a id="s5"></a>

## S5. Check module: technical context

**When:** Invoked twice. From S2, the evening before, on each name that passed the results read, with time to look at the weekly and daily charts and build the focus list. From S4, at ~9:07–9:15 IST on Day 0, as Step 2 of process flow A (gap → technical context → result), inside the ~7-minute window, where it is only a screen.
**Taught by:** Chirag (MC Part 3 [~0:51:24](https://www.youtube.com/watch?v=okLjHxgiDqE&t=3084s)–1:12:52; Part 4 [~1:17:55](https://www.youtube.com/watch?v=okLjHxgiDqE&t=4675s)–1:31:07; Part 5 ~2:20:46); Anurag (Part 4 [~1:23:00](https://www.youtube.com/watch?v=okLjHxgiDqE&t=4980s)–1:28:04; Part 5 [~1:59:47](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7187s)–2:21:47; Part 6 [~2:56:25](https://www.youtube.com/watch?v=okLjHxgiDqE&t=10585s)–3:08:45; Part 7 ~3:13:10); participants Jibin, Anish, Akshay, Mayank, Jitin and Vivek. The deep dive adds Chirag's 9:08 structure read ([DD ~0:55:22](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=3322s)).
**Inputs:** the daily chart (weekly for the stage) up to the last close before the gap, with the key EMAs and the 200 MA; NSE history and, where it exists, earlier BSE history; the results date, to place the ~20-trading-day window; the stock's earlier result gaps; in S4 mode, the gap % at 9:07/9:08 and the stock's ADR.
**Output:** one context tag per name: *Day-0 eligible* (ranked preferred, normal, or "in the tile, and then not prioritise it"), *skip Day 0 and watch for a follow-through* (→ S13), or *drop*. Plus a management note for S7–S11: how the stock approaches its ATH (with force or with laxity) and whether it is extended.
**Advance if / Reject if:** Apply the selected technical-context definitions and entry variant. Preserve source-specific neglect, run-up and overhead-supply judgements as evidence; unknown required classification is watch-only. Deferred Day-0 candidates may be evaluated under a separately specified S13 variant.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Technical context is the EP qualifier: it decides whether a gap deserves your time, and it comes before the result. The core test is neglect, read from momentum rather than price level, plus no steep pressure in the days just before the event. Everything else (ATH, void, EMAs, base depth) only ranks the name. Chirag and Anurag disagree on how much a gap erases the earlier chart, so this module records both readings instead of picking one.

<a id="w5-1"></a>

**W5.1. What does this check decide, and which questions does it ask of each gap?**
*Taught + Inferred.* It decides whether a stock deserves your time as an EP at all: "Technical context acts as an EP qualifier" (Chirag, MC P3-R1 ~0:51:24). There is no point even looking at stocks you would never take, because "you have limited time" (MC P3-R5). Anurag's full list, on Waaree RTL: is it actually neglected; is it viable [?]; how is the context of the gap; is it extended for you; what do you want to see after the gap (MC P4-R25 ~1:35:26). On Persistent: "Is this neglected enough to buy?" and "Is the technical context decent?" (MC P5-R37 ~2:14:36). At 9:07 it shrinks to "if this gaps up, is it neglected or not. That's it", with no entry timing and no stop (MC P6-R47 ~3:04:37–3:06:44; → W4.7, W4.8). Doubtful names stay "in the tile" without priority (MC P6-R48; → W4.9). Inferred: use the full list in the evening (S2) and the short one at 9:07 (S4). (see Q848, Q160)

<a id="w5-2"></a>

**W5.2. Which trends are avoided, and why?**
*Taught.* "Avoid strong trends", of both kinds (Chirag, MC P3-R2, P3-R3 ~0:51:24). In a very strong uptrend "an EP won't come", there is "no point looking for an EP in it", and good earnings there are "already priced in" (MC P2-R44 ~0:48:46). A strong downtrend carries "a lot of overhead supply". Very big downtrends are avoided, "if it's steep over the last 10 days, 15 days" (MC P3-R22 ~1:03:40). A short base inside a very strong uptrend is also avoided, while in a mild uptrend "anything will work, even short" (MC P3-R21). DD adds Chirag's 9:08 reads: a purely declining stock "doesn't perform [as] well", a stock that has run up without "a huge consolidation" is doubtful, and a gap that isn't the start of momentum is rejected (DD P2-R43, P2-R44, P2-R40 ~0:53:17–0:56:23). (see Q146, Q882)

<a id="w5-3"></a>

**W5.3. Which long-term contexts are preferred, and where do they sit in the stage cycle?**
*Taught.* Three: neglected stocks, mild uptrends and large base formations, his "long-term preferred location in price cycle" (Chirag, MC P3-R6 ~0:52:26, ~0:57:31). On the slide, a mild uptrend is "Stage 1 and Stage 2 mixed" and a large base "will happen in a Stage 2 uptrend" (~0:53:27). His model chart: already in Stage 2, "made a very large base", "no major Stage 4", now breaking through its ATH: "This is something that we will love" (MC P3-R8). Neglect has two kinds: a stock that "never participated in a Stage 2 advance in its life cycle", or one now in Stage 1 or Stage 3; "both of these will work" (MC P3-R14, P3-R15 ~0:57:31). Stage 3 "limbo" is in W5.7. (see Q145, Q980)

<a id="w5-4"></a>

**W5.4. What is neglect, and how is it read?**
*Taught.* Neglect is "the lack of enthusiasm in the stock", the "emotion towards the stock", not "where in the chart" it sits (Anish, confirmed by Anurag; MC P4-R11 ~1:28:04–1:29:04). Anurag: it "never comes from whether it is at a 52-week low or a 52-week high or an ATH. It comes from … momentum … It can be at any level" (MC P4-R10 ~1:25:02–1:26:02). A change in emotion can start anywhere, e.g. a stock at a 52-week low that has begun to rise (MC P4-R12). Jibin's summary: neglect is "either a price or a time correction", i.e. Stage 4 → Stage 1, or Stage 2 → an extended Stage 3 with no Stage 4. Anurag: "either-or … not necessarily an 'and'" (MC P4-R19 ~1:31:07–1:32:08). DD adds Chirag's test: a consolidating price isn't enough; it should be a stock "no one is really watching" (DD P1-R6 ~0:21:01). (see Q129, Q979)

<a id="w5-5"></a>

**W5.5. Can a stock be neglected at an all-time high?**
*Taught.* Yes. Chirag: "you can have a neglected stock even at an ATH, and I'll say those are some of the very best stocks to trade". It "has come to Stage 3 and it's just dangling there", having made a high and stayed "for the last six months, one year, maybe three months" (MC P4-R1, P4-R2 ~1:19:56). His analogy: Shah Rukh Khan rose from neglect with "no previous cycle"; Amitabh Bachchan was already a star, went near bankrupt, and Kaun Banega Crorepati "acted as an EP". "You can make a lot of money trading Amitabh Bachchan too." Tell apart a stock "flattish and basing off towards an ATH" from one "continuously making new ATHs" (MC P4-R3), and don't keep ATH as "a blind [criterion]" (MC P4-R4). Anurag: "Stage 3 is also at ATH till it actually breaks down" (MC P4-R9 ~1:25:02). (see Q131)

<a id="w5-6"></a>

**W5.6. What makes a stock not neglected: hype, popularity, a running theme, a run since June?**
*Taught (conflict).*
- *Hype that keeps failing.* "Waaree was never a neglected stock … like Suryakumar Yadav going out to bat and getting out at zero." Everyone was rooting for it, yet it failed, so "something very wrong with the stock". People kept punching orders on "a little bit of tightness" and imagined cup-and-handles and VCPs. "That is something you should be very scared of" (Chirag, MC P4-R18 ~1:29:04–1:30:06). "Waaree" here is probably Waaree Energies (MC inconsistency #6).
- *Popular, in-the-news stocks.* DD adds that EPs in them "don't work very well", even when the structure looks neglected (Avanti Feeds, Netweb [?]; DD P1-R7), and a stock in a running theme is rarely neglected (DD P3-R42).
- *A run since June.* Akshay said no to Ashapura: a run-up from June, mining doing well, the catalyst already known, the gap "an emotional reaction" (MC P6-R52 ~2:57:25). Anurag: "Are you defining neglect just because it's gone up since June?" and asked whether the gap negates that view (MC P6-R51). (see Q139, Q850; → W13.13)

<a id="w5-7"></a>

**W5.7. Why is Stage 3 among the best contexts, and what is "limbo"?**
*Taught.* "Stage 3 stocks have a very bad reputation. But Stage 3 is one of the most … fantastic contexts for EP formation" (Chirag, MC P3-R16 ~0:58:32). Stage 2 has "discounted whatever value-based behaviour there was", the stock "is supposed to go into Stage 4", and then a new earnings surprise, or "further future earnings visibility", revives value that looked used up. On Persistent he called it "limbo": good earnings built supply in Stage 2, much of it "has gone out" in Stage 3, and as "a somewhat constant-growth stock" it doesn't fall into Stage 4 "because some people are still holding", so it waits "for a new catalyst" (MC P5-R45 ~2:20:46). Anurag: "Is limbo a better context than downtrending?" Chirag: "Agree." Mayank: "Stage 3 is more of a point of confusion"; negative clarity brings Stage 4 (MC P5-R55 ~2:28:52). (see Q834, Q980)

<a id="w5-8"></a>

**W5.8. How do earlier results and earlier EP attempts change the context?**
*Taught (conflict).* Good earnings "always [come] in clusters" ("never one cockroach", after Minervini). Stocks in an "earnings burst" phase "can usually post good earnings for 4–6 quarters", so an exhausted trend can restart on "even better earnings or even better news" (MC P3-R17 ~0:59:34). After "two or three earlier earnings" where the stock attempted an EP and failed, it often makes "a very good run" on the "second, third, fourth attempt" (MC P3-R18 ~1:01:37). DD repeats it with "Aggregate" [?]: failed gaps in Feb 2025 and at the next result set up a July 2025 entry "purely on [price] action" (DD P2-R16, P2-R17 ~0:37:08). A previous result move that was itself an EP adds to the context (Thyrocare, MC P5-R57 ~2:28:52). Niranjan likes a stock "responding to EPs" with a linear structure and a pullback (MC P5-R58). Against this, a hyped stock that keeps failing is a warning (MC P4-R18; W5.6). (see Q140; → W13.12)

<a id="w5-9"></a>

**W5.9. Is a large base Stage 2 or Stage 3, and does it matter?**
*Taught (conflict) + Inferred.* The parts differ (MC inconsistency #5). Part 3's slide: "Large base formation will happen in a Stage 2 uptrend" (~0:53:27). Part 4: "Every base is a Stage 3 — understand it that way", because big bases ("the 6-month ones, the year-long bases, the 4-month ones, the 5-month ones") form when the perception of value "is on pause for a while or has been exhausted", and like Newton's law it needs an outside force to restart (MC P4-R7 ~1:21:57). So "big bases are lesser continuation setups": a large base "also acts as an EP", and "if it is clearing the ATH, it will go far higher" (MC P4-R8 ~1:23:00). Anurag quoted it as "every base, it can be at Stage 3" (~1:28:04). Inferred: the label doesn't change the action, since both readings prefer the large base and expect a fresh catalyst. Tag the base itself, and log both stage labels if you test. (see Q157, Q980)

<a id="w5-10"></a>

**W5.10. How long and how deep should the base be?**
*Taught (conflict).* "Bases are the best — especially … large base formations; even shorter ones also" (Chirag, MC P3-R7 ~0:52:26). Short bases "will also work", as in NDTV, which they traded in 2022, but the aim is "not getting too caught up in very short bases"; they "form in an uptrend" and are less preferred (MC P3-R20 ~1:02:39–1:03:40). No minimum length or depth is given. On depth, Mayank argued an EP near the bottom of a ~25% deep base (Thyrocare) is "more likely to fail" than one in the upper part of a ~16% base whose bottom has formed, because supply from the base's start may play out (MC P6-R53 ~2:58:28). Anurag asked whether the gap negates "all of these detailings", then settled it: "keep it in the bias, in the tile, and then not prioritise it" (~3:00:32). DD adds a floor: at least "a 15-day kind of consolidation", or consolidation → move → consolidation (Thermax, "Samma" [?]; DD P2-R43, P2-R45 ~0:56:23). (see Q148, Q851)

<a id="w5-11"></a>

**W5.11. Why is a mild uptrend "one of the finest contexts", and what approach shape is wanted?**
*Taught (conflict).* In "KS" [?], an old chart, the stock rose in "a very nice, clean uptrend, but … a mild uptrend", "not stretched from any corner" (Chirag, MC P3-R9 ~0:54:29–0:55:29). Its resistance areas were "quite old", so it cleared them fast. A mild uptrend "keeps the stock slightly stepped up", so the EP breaks out "from a fairly elevated situation" and "on the very first day itself" clears all overhead supply to "new high ground" (~0:56:29). He wants the approach "not V-shaped" but "a bit flattish" (MC P3-R12). He passed over Oberoi Realty as an example: "a bit dead". A participant: "a mild uptrend can work" because the EP "steepens the character", a 30° uptrend going to 45° (MC P6-R57 ~3:02:36–3:03:37). Softer view on Persistent: a V-shaped recovery back to the MAs, closing above them, "not looking extended" and "more choppy", still counts as decent context (Avinash and Anurag, MC P5-R38 ~2:14:36). (see Q149)

<a id="w5-12"></a>

**W5.12. What does the ~20-trading-day window before results check?**
*Taught (conflict).* From "approximately 20 days before the result announcement … roughly 20 trading days", look for "some characteristic change" (Chirag, MC P3-R26 ~1:05:42). A mild upswing there "is a very good sign" and gives a good context to break out; "if it's very steep, then the chances of your EP setup failing go up" (MC P3-R27, P3-R28 ~1:06:43). "There shouldn't be too much pressure on the stock in any form" (MC P3-R30). Chirag reads the change as "insider action": "Insider action is not bad. Insider action is often good as a sign" (MC P3-R31 ~1:07:46). A participant disagrees: if insiders have already bought, "only retail buying will be left" and the gap "will result in a sell-off" (MC P6-R55 ~3:02:36). Neither side offers evidence of actual insider trades, so log only what you can measure. (see Q135, Q141)

<a id="w5-13"></a>

**W5.13. What run-up just before the gap rules out buying it on Day 0, and what do you do instead?**
*Taught (conflict).* Chirag: avoid stocks with a steep move in "your recent last 5–7 days", restated as "the last 5 days, the last 4 days", up or down (MC P3-R32 ~1:07:46–1:08:47). In Part 4: "a five-day, or four-five-day, uptrend or downtrend matters a lot if it is severe, meaning sharp" (MC P4-R16 ~1:30:06). Anurag's example had "about six to seven days of up-move" (MC P4-R13 ~1:26:02). The windows differ (MC inconsistency #17). Why: such stocks "are already highlighted" (MC P3-R23). A ~5-day run "doesn't negate the value, but it surely negates the chances of your gap succeeding. You won't buy it as a gap-up" (MC P4-R17 ~1:31:07). Buy it later as an EP follow-through or failure reset, because "nobody can stop a value unlock" (MC P3-R24, P3-R32; → W13.2). DD adds: a 20–30% run before results plus an upper circuit gives "a very immediate over-extension" (DD P3-R45 ~1:29:57). (see Q134, Q150, Q894)

<a id="w5-14"></a>

**W5.14. When can a gap after a run-up still work (Anurag's exception)?**
*Taught (conflict) + Inferred.* Anurag's case: a new IPO stock (probably Waaree Energies [?]) had a big post-IPO move, then "broadly consolidating", then gapped on results on 23 April after "about six to seven days of up-move". Asked if it was neglected on the gap day, Anish said "Not" (MC P4-R13 ~1:26:02–1:27:03). If the run has diluted the result, the gap can still sustain in two ways (MC P4-R14, P4-R15 ~1:27:03–1:28:04):
- the result beats even what the run anticipated: "I was expecting a result of 80 … by moving, it came to 100 … now the result comes in at 130. … That in itself is a surprise over the surprise";
- if it is "very extended", "my management changes". OFSS, extended "on a short-term frame" after an up-move, the gap and two follow-through days, "can be giving you an ideal EP pullback" (→ W13.4).

Chirag's rule stands alongside: don't buy that gap (MC P4-R17). Inferred: at the check, a run-up name is tagged "skip Day 0" unless you can state in advance what result would be a surprise over the surprise. (see Q910; → W13.2)

<a id="w5-15"></a>

**W5.15. What steep decline rules a stock out, and what do you wait for?**
*Taught.* Avoid very big downtrends, especially "if it's steep over the last 10 days, 15 days" (Chirag, MC P3-R22 ~1:03:40). "If it's very steep in a big downtrend, then too your EP gap-ups won't succeed, as we had seen in Netweb's case"; avoid setups with "a very steep decline in the recent few days". "If it becomes flattish, then we can trade it" (MC P3-R29 ~1:06:43). A participant adds: avoid a stock coming off "an intense sell-off", because "all the fearful people" become overhead supply (MC P6-R56 ~3:02:36). Limbo beats a downtrend (MC P5-R45). Two points are left open. Chirag deferred a downtrend "large magnitude-wise but … sideways in the last few months / few weeks" ("that one I'll take up later", ~1:03:40–1:04:41) and never came back to it. And while defining neglect he dictated "something which is in very severe downtrends", then said "I'm coming to downtrends" (~0:57:31). (see Q143)

<a id="w5-16"></a>

**W5.16. How do ATH, void and overhead supply rank a stock, and why does the approach to the ATH matter more?**
*Taught.* Chirag's "last criterion": "Prefer [stocks] that can hit ATH upon breakout", i.e. low overhead supply; if not, "prefer void between present price action and the older resistance levels" (MC P3-R33, P3-R34 ~1:08:47–1:09:48). "The more this distance, the better", and the cleaner the breakout (MC P3-R13). These only rank: "It's not that we have to drop the stock on this account" (MC P3-R35), and "it will work even with overhead supply" (MC P3-R11 ~0:55:29). BSE shows the payoff: "almost at all-time high, so immediately a single candle cleaned out every resistance area" (~1:00:36). Anurag: "the ATH is not as relevant as the approach to the ATH — or whether it is lagging" (MC P4-R9 ~1:24:01). Is it approaching "with force, or … with laxity" (~2:59:30)? Muthoot, in "an actual uptrend", and Ashapura were both at the ATH, but "my management will differ" (MC P6-R50 ~3:08:45). (see Q152, Q155)

<a id="w5-17"></a>

**W5.17. Does the gap erase the earlier chart: noise, slams, old support and resistance?**
*Taught (conflict).* Anurag says largely yes. On Persistent, a participant (Anish?) saw "a lot of noise" in the January–June 2025 consolidation: no direction, news "getting confirmed, getting unconfirmed", "no structural formation". Anurag: "That's a good context for an EP … because the EP will give you direction" (MC P5-R39 ~2:15:38–2:16:40). An event brings liquidity to illiquid stocks and linearity to non-linear ones, because "until the moment there's news, everyone has their own news" (MC P5-R40). Of the 23 July earnings candle that slammed it: "that entire block is now negated if there is a gap-up" (MC P5-R41 ~2:18:42). On Waaree RTL's high-volume candles of 15–17 July: "I didn't even think of it". Price memory is holders' memory (his ₹1,250 holder), and on a gap the flow comes from new buyers and sellers (MC P5-R6, P5-R7 ~1:59:47–2:00:48). The participant still wanted a retest (MC P5-R42); Chirag ranks by supply and void (W5.16). DD adds Anurag: the pre-result pattern becomes irrelevant (DD P4-R36). (see Q151, Q158, Q833)

<a id="w5-18"></a>

**W5.18. What role do moving averages play?**
*Taught.* Chirag's slide: "Prefer stock to be above key MAs" ("I use EMAs, so I'll write key EMAs"), "and should clear them immediately upon break"; "Avoid stocks approaching EMA from a distance" (MC P3-R36–R38 ~1:10:51). No EMA periods are given. The only named level is the 200 MA. A participant on the 14th: if a stock gaps "into the moving average" and gets stuck, "it won't break the 200 in one go", so there is "no sense in buying"; buy only if "there is room up to the 200", or trade the follow-through later. His example was Amber [?] in April 2023, which "took a lot of time to reset" (MC P6-R58 ~3:04:37–3:05:38). On Persistent, a participant (Anish?) would consider it only if it gapped "above all the moving averages", the 200 included, as Anurag checked (~2:15:38). (see Q482–Q485; → W13.3)

<a id="w5-19"></a>

**W5.19. How is "extended" judged?**
*Taught (conflict).* No ADR or MA-distance cut-off is given. The tests used:
- evening: drop a stock that is "stretched" (Chirag, MC P1-R37 ~0:26:06); want stocks "newly starting" (MC P2-R45);
- live: skip when "the prior move, [and the move] in the first candle itself, is quite high compared to the ADR", so the stop would be too wide; even a pullback needs to consolidate "for a long period of time" first (participant, MC P7-R10, P7-R11 ~3:13:10);
- after the gap: OFSS, extended after two follow-through days, becomes an EP-pullback candidate (MC P4-R15).

Muthoot shows the risk. On the 14th it "looked stretched", yet Anurag kept it as "an actual uptrend" (~3:08:45). Then it was "already extended for us" (~3:13:10). Then he admitted "a mini bias … Otherwise, even in Muthoot an entry was forming" (~3:18:22; MC inconsistency #11). (see Q486, Q852)

<a id="w5-20"></a>

**W5.20. How do listing history and IPO bases count?**
*Taught (conflict).* New stocks that never went into Stage 2 are "the biggest neglected stocks"; "keep a close eye" on them (Chirag, MC P3-R14 ~1:01:37). "XG" [?], a new listing, cleared its resistance "in one go" and hit a new high at once. Waaree RTL shows the trap of partial data. Shubham called it "an IPO base … the initial base since the IPO"; Chirag added that it was BSE-listed, so the earlier fall "is not visible to us, but it is actually there in BSE. So that fall doesn't get negated" (MC P4-R26 ~1:35:26–1:36:28). Vishwa called it "the context of the relisting" (~1:57:44). The three labels differ (MC inconsistency #15). In Part 3 the chart first loaded the BSE data rather than the NSE one (~0:54:29). Read the older exchange's history too. A recent IPO with no previous-quarter result can stay on the list (Rubicon, MC P6-R59; → W6.15). (see Q816, Q488)

<a id="w5-21"></a>

**W5.21. Which revival cases show a neglected or exhausted stock coming back?**
*Taught.*
- *BSE:* an uptrend exhausted; it "lost 60% of its value"; then, he thinks, options contracts drove a news-based EP; it exhausted again; then "the NSE listing news" (he first wavered towards SEBI derivative tweaks) restarted it. Being near the ATH, "a single candle cleaned out every resistance area". "Right now you'll say it's Stage 2, but … you would have felt that the trend had exhausted" (Chirag, ~0:59:34–1:00:36).
- *Cochin Shipyard:* "nothing was happening"; it broke out with the shipbuilding sector, and "because Mazagon Dock's earnings were good, that actually brought this stock back to life". It is news-based, so it "won't qualify in your gap-up [list]"; whether it gapped is unclear (MC P3-R19 ~1:01:37–1:02:39).
- *KS [?]:* "almost exhausted", then "quite good" earnings restarted Stage 2 (~0:59:34).
- *Anish's "booster":* BSE or Cochin with known momentum, then a government announcement of ₹10 lakh crore of shipping-industry work (~1:17:55).

DD tells a different shipyard episode: Cochin's earnings were "very bad", Mazagon's "very good", and the sector revived (DD P3-R44 ~1:26:51). (see Q131)

<a id="w5-22"></a>

**W5.22. How much context does the Day-0 trade need?**
*Taught (conflict).* The participants split on the 14th (MC ~3:01:35–3:03:37):
- *Jitin:* context "is going to matter more for Day 1 onwards. For Day 0 … just good results … and the gap-up is what matters more" (MC P6-R54).
- *Vivek:* "the EP is covering a lot of it"; the factors are "known to the players", so money entering the gap is "new demand"; the one extra check is "the pre-EP behaviour over the last few days". "We are looking at the forest and not the trees."
- *Mayank:* base depth may help "probabilistically" (MC P6-R53).
- *A participant:* context still matters; avoid prior insider buying, intense sell-offs and spikes; "a mild uptrend can work" (MC P6-R55–R57).

Anurag: if the gap negates the detail, what remains is "neglect, and whether it is in an uptrend or not" (~2:59:30), and debated names stay "in the tile" without priority (MC P6-R48 ~3:00:32). (see Q851, Q160)

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Use prior completed bars for pre-event context; record data time, lookback and corporate-action adjustment.
- Classify neglect/base, mild trend and steep recent run-up/downtrend using the selected definitions; source adjectives alone are not executable thresholds.
- Apply the chosen Day-0 variant's exclusions; retain deferred candidates for later S13 evaluation.
- Treat ATH, overhead room, MA position and base depth as recorded context unless policy explicitly makes them gates.
- Keep the strong-run-up exception as a separately tested variant; do not invent an exception after price runs.
- Record daily versus intraday MA timeframe and type. The pyramid discussion around the daily 10 MA is distinct from the 1-minute trail.
- Use operating guide §4 for ranking; remove duplicate binary scores and do not let an unknown feature become zero.
- Preserve debated cases and skip reasons for review, including Muthoot-type misses.

### Conflicts at this stage
- **Stage of a base:** Part 3 puts large bases inside Stage 2 (~0:53:27); Part 4 says "every base is a Stage 3" (MC P4-R7; inconsistency #5). No KB convention; tag the base, not the stage (W5.9).
- **Run-up windows:** 20 trading days (change of behaviour), 10–15 days (steep decline), and 4–5, 5, 5–7 or 6–7 days (run-up) (inconsistency #17). Chirag skips the gap after a sharp run; Anurag allows a "surprise over the surprise" or an EP pullback (MC P4-R14, P4-R17).
- **Earlier structure:** Chirag ranks by overhead supply, void and ATH (MC P3-R11, P3-R33–R35); Anurag says the gap negates old blocks and support/resistance memory (MC P5-R6, P5-R41). Not in inconsistencies.md.
- **Approach shape:** Chirag wants flattish, "not V-shaped" (MC P3-R12); Anurag and Avinash accept Persistent's V back above the MAs (MC P5-R38). Not in inconsistencies.md.
- **Insider action:** Chirag calls it a good sign (MC P3-R31); a participant says insider buying already done turns the gap into a sell-off (MC P6-R55). Not in inconsistencies.md.
- **Day-0 context:** Jitin and Vivek want little; Mayank and a participant want more; Akshay and Anurag split on Ashapura (MC P6-R51–R57). Anurag's working rule: keep it in the tile, don't prioritise (MC P6-R48).
- **Muthoot:** "actual uptrend" (~3:08:45), "already extended" (~3:13:10), then "mini bias" (~3:18:22) (inconsistency #11).
- **Waaree RTL listing:** IPO base (Shubham), BSE-listed earlier (Chirag), relisting (Vishwa) (inconsistency #15). The Suryakumar analogy has two targets (inconsistency #6).
- **Neglect in the deep dive:** Chirag calls neglect the most important element (DD P1-R3); Anurag says the US neglect screen doesn't fit India, since Trent reacted without neglect (DD P2-R5, P2-R7).
- **Shipyards:** the masterclass has Mazagon's good earnings reviving Cochin (~1:02:39); the deep dive has Cochin's bad and Mazagon's good results reviving the sector (DD P3-R44). Probably different episodes; the charts would settle it.

### Not answered by the sources
- **EMA periods.** "Key EMAs" are never named (~1:10:51). *Default (test):* daily 10, 20 and 50 EMAs plus the 200 SMA, computed on data up to the prior close (see Q482).
- **Numbers for "mild", "strong", "steep" and "flattish".** Not taught. *Default (test):* steep run = last-5-session return ≥10%, or more than the previous 15 sessions combined; strong uptrend = 60-session return >40% or a close >20% above the 50-DMA; steep decline = a fall of >15% in 10–15 sessions (see Q146, Q150).
- **Extension cut-off against ADR.** Not given (MC P7-R10). *Default (test):* (open ÷ daily 20 EMA − 1) ÷ ADR% (20-day average of high ÷ low − 1) above 4 = extended; log every skip and review Muthoot-type misses (see Q486).
- **A large downtrend that has gone sideways.** Deferred at ~1:03:40 and never answered. *Default (test):* treat it as a base only after ≥15 sessions with no new low and a flat 20-DMA (the floor from DD P2-R43; see Q143).
- **Minimum base length and depth.** Only examples: 4–12 months for big bases (MC P4-R7) and ≥~15 days (DD P2-R43). *Default (test):* log length and depth for every event; don't filter on depth until Mayank's hypothesis is tested.
- **How to combine the checks into one rank.** No ranking rule is taught; prioritisation is admitted to be unsolved (~1:44:37). *Default (test):* use operating guide §4's common ordering. Preserve component observations and unknowns; do not run a second binary-score ranker alongside S2/S7.
- **Liquidity and "volume readiness".** In the Part 3 chapter title but not taught there. → S3 filters.

---

<a id="s6"></a>

## S6. Check module: fundamental read

**When:** Invoked twice. From S2, the evening before, as Step 1 of process flow B ("earnings and earnings quality"), with time to open the results PDF and read the longer history. From S4, at ~9:07–9:15 IST on Day 0, as Step 3 of process flow A, after the technical check and only "if you have time left".
**Taught by:** Chirag (MC Part 1 [~0:22:03](https://www.youtube.com/watch?v=okLjHxgiDqE&t=1323s)–0:27:07; Part 2 [~0:30:24](https://www.youtube.com/watch?v=okLjHxgiDqE&t=1824s)–0:50:46; Part 4 [~1:20:56](https://www.youtube.com/watch?v=okLjHxgiDqE&t=4856s)–1:21:57); Anurag with participants (Part 5 [~2:19:44](https://www.youtube.com/watch?v=okLjHxgiDqE&t=8384s)–2:27:52). The deep dive adds Anurag's quarter-by-quarter test ([DD ~0:28:02](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=1682s)–0:37:08) and Chirag's view that the catalyst matters least.
**Inputs:** the latest quarterly result and at least ~10 earlier quarters from the screener's Quarterly Results (revenue, operating profit or EBITDA, PAT, EPS); the results PDF, consolidated, when something looks off; the P/E and the sector's usual P/E; the business's seasonal pattern; its sector or theme; its listing date; management commentary.
**Output:** a fundamental tag per name, used to rank and to form a bias: *preferred* (ideal chain, turnaround or low-base breakthrough, ATH EPS, confusion → clarity, a preferred theme, a recent listing), *neutral* (an ordinary or "not lucrative" result), or *suspect* (one-off-driven, window-dressed, a seasonal jump), each with a one-line reason. The tag never qualifies an EP on its own.
**Advance if / Reject if:** Use the selected variant's catalyst-evidence requirement. MC permits optional detailed fundamental reading while teaching quality preferences; a price-only variant is separate. Missing required filing evidence → watch-only. A suspect earnings reconciliation requires investigation; illustrative growth cut-offs do not establish eligibility.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Read the result as a chain, revenue → operating profit → EPS, in percentages, and ask why any broken sequence broke. Prefer turnarounds, low-base breakthroughs, ATH EPS and confusion → clarity stories. Treat P/E extremes, seasonality, themes and listing age as reasons to investigate, not verdicts. The read sets preference and bias only: Chirag uses no cut-offs and says the technical context qualifies the EP.

<a id="w6-1"></a>

**W6.1. Do fundamentals qualify an EP?**
*Taught.* No. "The most important factor, which acts as an EP qualifier, is the technical aspect"; the fundamental list only sets "preferences" (Chirag, MC P2-R43 ~0:47:46). "Even if you don't look at earnings at all and trade only on technicals, you can still trade it"; earnings give "some amount of … confidence" (MC P2-R15 ~0:34:29). In the morning the read gets little time: "this doesn't mean you need a lot of confirmation … In 6–7 minutes you have to take a decision" (MC P1-R32 ~0:24:04), and "there's no time to understand the whole business" (MC P1-R40). DD goes further: Chirag calls the catalyst "the least important factor" and trades gaps "day in and day out" (DD P1-R4, P2-R47). Weighting in each mode: → W2.5, W4.11. (see Q883)

<a id="w6-2"></a>

**W6.2. What is the earnings chain, and what numbers make a good sequence?**
*Taught.* Read revenue → operating profit → EPS. He first wrote "operating profit margin", then changed it to "operating profit" (Chirag, MC P2-R5 ~0:30:24). "Prefer stocks with strong top-line growth" (MC P2-R4). His example: 25% revenue growth → "30, 32, 35%" operating-profit growth → 40–50% EPS growth, "a very good sequence" (MC P2-R6 ~0:30:24–0:31:24). The rule behind it: "however much your sales are growing, your operating profit should grow a little more than that, and your EPS should also grow in proportion to it. It means good work was done at all three levels" (~0:33:27). Part 1's quick version: revenue up ~20% (caption "202%", probably 20–22%) with profit up 40% is "a very good situation"; with 25% revenue growth, check that operating profit or EBITDA "isn't going down" (MC P1-R29, P1-R30 ~0:23:04). PAT "should be driven by that top-line growth" (MC P1-R31). (see Q928)

<a id="w6-3"></a>

**W6.3. How is a broken sequence read (Cases A, B and C)?**
*Taught.*
- *Case A:* revenue +25%, operating profit +20%, EPS +40%. Expenses rose and the margin fell, yet "something like a tax rebate, something like an exceptional gain, or something else" lifts the bottom line. "We will not like these stocks" (MC P2-R7 ~0:31:24). He said "top line is 20%" but meant operating profit.
- *Case B:* revenue flat, operating profit and EPS up: "some cut in your business expenses". He gives no verdict; treat it as "investigate" (MC P2-R9 ~0:32:27).
- *Case C:* no revenue and no operating-profit growth, EPS up: "purely driven by non-business-related factors. We'll avoid that in every situation" (MC P2-R8).

For any other sequence, "try to figure it out": see "exactly what is increasing in the expenses". "You don't need to be much of an accountant for this" (MC P2-R10 ~0:33:27). When results look exceptional, e.g. a little top-line growth and a lot of EPS growth, "always focus on quality of earnings" (MC P2-R11). (see Q929)

<a id="w6-4"></a>

**W6.4. How are one-offs, other income and window dressing spotted, and when is the PDF opened?**
*Taught + Inferred.* Open the results PDF only on suspicion: the top line isn't growing, only the bottom line grows, margin expansion drives the bottom line, or the margin isn't growing either. Read the consolidated statement, or standalone if the business is standalone only (Chirag, MC P1-R26, P1-R27 ~0:22:03; procedure → W2.4). Check that growth isn't "a one-time gain, or a tax rebate" (MC P1-R28 ~0:23:04). If operating profit or EBITDA falls while PAT rises, some factor "between operating profit and PAT … that isn't related to the business" is lifting PAT (MC P1-R30). "Other income" is never named; inferred, it is one such factor. The market dislikes "junk [रद्दी] earnings" that "look good on the surface; window-dressed earnings" (MC P1-R31). If a window-dressed stock gaps up next day, "assume that in most situations" it "will not give you a good outcome" (MC P2-R13 ~0:33:27), because numbers drive a narrative "only when something is giving you sustainable earnings" (MC P2-R12). (see Q927, Q930, Q942)

<a id="w6-5"></a>

**W6.5. Are there hard numeric cut-offs?**
*Taught.* No. "I don't want to give objective criteria", because people then say "I need to see 30% sales growth" and look at nothing else (Chirag, MC P2-R3 ~0:30:24). "Earlier we used to use these kinds of filters, because Bonde … had said this — 30% EPS growth", and with them "you miss many good trades" (~0:34:29). Bigger stocks such as Persistent Systems or Mastek [?] may not "show 100% EPS growth, because they are large stocks" (MC P2-R14 ~0:33:27–0:34:29). DD agrees from Anurag's side: the US rule ("QoQ or YoY [growth] should go up by 30%, [and the stock] should be neglected") does "not apply to the Indian markets", because the tracked universe is small and "the perception and expectation of earnings are a lot more dominant than the actual reported earnings" (DD P2-R5, P2-R6 ~0:30:05–0:31:09). (see Q928, Q896)

*Inferred — operational application:* retain raw levels and a common reporting basis before computing growth. Zero or negative prior profits require sign-transition labels; seasonal results need comparable quarters. Share-count changes can separate EPS from profit growth. Sector-specific metrics are needed for financial businesses. QoQ/YoY growth is not earnings surprise; missing contemporaneous expectations remain unknown (operating guide §3).

<a id="w6-6"></a>

**W6.6. Which counts more, QoQ or YoY growth?**
*Taught (conflict).* Look at both, but "preferably we will look at the QoQ — it matters a lot, because we are looking for a breakthrough"; YoY "is less [important]" (Chirag, MC P2-R32 ~0:42:39–0:43:40). On Waaree RTL, Anurag's read was "good QoQ and YoY growth" (~1:36:28). On Persistent he insisted on "result to result": "even if you take the base, you'll at least compare the previous quarter with the current quarter" (MC P5-R43 ~2:19:44). DD agrees: each later result is tested "not with the result on a YoY level but on a QoQ level, because that is what they are looking at in every result" (DD P2-R2 ~0:29:05). The exception is seasonal businesses, where Chirag says you "must not … just look at quarter-on-quarter" (~0:43:40–0:44:42; W6.7). (see Q082)

<a id="w6-7"></a>

**W6.7. How is a seasonal jump caught?**
*Taught.* Chirag's examples are Mirza International (a shoe company), fertilizer stocks, and shoe, clothing and AC companies, whose "sales rise in certain seasons" (MC P2-R33 ~0:43:40). "You must not get fooled just by looking at the earnings": look at the previous quarter's earnings and "take a bit of earnings context from further back". Every fertilizer stock has "a very big dip in the June quarter" after March, so a jump from June to October must not be read as high growth "without using your brain". Check: "is there a jump from June to October every time?" If so, it is seasonal, and "in seasonal stocks, jumps of this kind don't mean anything" (MC P2-R34 ~0:44:42). He calls that June → October jump "YoY", but it is sequential. "October" presumably means the September-quarter results reported then (the notes' reading). (see Q934, Q094)

<a id="w6-8"></a>

**W6.8. Why are turnarounds and low bases preferred, and when is the EP window?**
*Taught.* A turnaround is a loss-making company coming into profit (Chirag, MC P2-R16 ~0:34:29). "The numbers don't matter, the percentage does": headlines of "1000% earnings growth" come from a low base (MC P2-R17). His Paytm case uses "very hypothetical numbers": losses of ₹4,000 cr → ₹400 cr → ₹40 cr, then a ₹4 cr profit, then ₹40 cr the next quarter, "10X earnings growth" (~0:35:31–0:36:31). Even at a ₹40 cr loss the market anticipates the profit: "Never make the mistake of considering yourself smarter than the market" (MC P2-R18). Scale matters: Paytm "is not a business that will give you a ₹2 crore loss and a ₹4 crore profit". Look for the EP "in anticipation", at the turn, and "for one or two quarters" after, "the biggest, most explosive earnings" (MC P2-R19 ~0:36:31). Breakthrough earnings in a stock that "was dead", and low bases such as EPS running at "₹1, ₹1.5", are the same hunt (MC P2-R27, P2-R28 ~0:40:35–0:41:37). (see Q931, Q091)

<a id="w6-9"></a>

**W6.9. What counts as ATH EPS, and what setup goes with it?**
*Taught.* Focus on "all-time-high earnings … the highest you've had so far" (Chirag, MC P2-R29 ~0:41:37). Don't be literal: if a quarter "10 quarters ago" was higher, "it is still breakthrough earnings. Don't focus on the exact words … focus on the implication" (MC P2-R30 ~0:42:39). The preferred case combines "ATH kind of earnings", "not fluke earnings", a stock "around its all-time high as well" (it is unclear whether he means price or EPS), "Stage 1 has been completed", and "its first Stage 2 attempt": "Those are the stocks that we will prefer in our trading" (MC P2-R31). The chart half of this is judged in S5 (→ W5.3, W5.16). (see Q932, Q090)

<a id="w6-10"></a>

**W6.10. What is a double EP, and why does it rank below a base?**
*Taught.* Chirag's hypothetical on Panama Petro, which he says "was not at an ATH": EPS ran at ₹1–₹2, then hit ₹3, the stock having "completely sunk, 80–90% off", and an EP formed. If the next quarter brings ₹8, "even if it is at an ATH … even in an uptrend … it can still be a double EP": the first EP formed a perception of value, and the second "increased manifold" (MC P4-R5 ~1:20:56–1:21:57). "Even that case can work. But that is a rare-probability setup, because this happens in very few stocks", e.g. "Mastek in 2020". "So … more than such setups, we prefer those setups which are a consolidation, a Stage 3" (MC P4-R6). It fits his "earnings burst" of 4–6 good quarters (MC P3-R17; → W5.8). (see Q933)

<a id="w6-11"></a>

**W6.11. Why not chase great earnings in a strong uptrend?**
*Taught (conflict).* The trap is seeing only "I'm getting good earnings" and not where the stock is. "I agree that your value is unlocking, but that value unlock is already priced in", because the stock is in "a strong, powerful uptrend". Either "a little bit [is] left", or "the earnings [story] has almost been exhausted" (Chirag, MC P2-R44 ~0:47:46–0:48:46). "Your objective should be to look at stocks that are newly starting" (MC P2-R45). DD adds Anurag's caution that a theme already trending into results may be priced in by result day (DD P3-R40). It also gives his counter-case: for Trent after Feb 2023 "there was never any neglect", yet it reacted to each result, and persistent-momentum stocks that pass each quarterly test are "the best opportunities that you get in the Indian markets" (DD P2-R7, P2-R8 ~0:30:05–0:32:14). (see Q132, Q137; → W5.2)

<a id="w6-12"></a>

**W6.12. What does an extreme P/E tell you, and what do you check?**
*Taught.* "A triple-digit P/E can't come without a reason." Either the business is so sustainable that it lasts (DMart: "a bit of low float" and a triple-digit P/E), or the market is pricing in a turnaround or "very high earnings growth in the future" (Chirag, MC P2-R20 ~0:36:31–0:37:33). Sort the screener by P/E descending and read from the top (MC P2-R21). "It is not expensive. It is indicating something" (MC P2-R22). Anything "below 5 P/E … or above 100–200 P/E" is abnormal and a place "to hunt"; he had just seen a stock at 0.6 P/E: "this is a story again" (MC P2-R23 ~0:38:34). TNPL: paper stocks sit at 10–15; TNPL was at "five, six"; a Tamil Nadu water crisis had shut its mill, no earnings came, and the P/E "shot up and reached 24", so it "is often not a value buy" (MC P2-R25 ~0:39:34). OpenAI: ~$100 bn on ~$1 bn estimated revenue, now ~$500 bn (he said "500 crore"), revenue going 1 → 5 → 25 bn. "We must not blanket-remove anything" (MC P2-R24). (see Q935)

<a id="w6-13"></a>

**W6.13. Which themes and sectors are preferred, and which are a common mistake?**
*Taught.* Prefer "futuristic or trending companies, meaning the things that people are liking" (Chirag, MC P2-R35 ~0:44:42). Big themes come in futuristic and cyclical companies, plus businesses "where you have policy support": "those are preferred situations" (MC P2-R38 ~0:46:45). Real themes emerge from government policy, distress resolution or new technology; "you shouldn't look for a theme in every small thing", e.g. a cement company (MC P2-R37). IT and technology businesses with earnings growth generally do well (MC P2-R39). Chemicals do well after capex, when they feed a futuristic industry ("for the EV battery you need chemicals"), or with a supply-demand mismatch (MC P2-R40). Solar got strong support in the 2024 Budget (MC P2-R41). The mistake is expecting big moves from sleepy sectors like insurance "as long as nothing new is happening": "We often make this mistake" (MC P2-R42 ~0:47:46). DD adds that a tech EP is "far better" than a cement one, whose earnings jump comes from capacity and "may be … temporary" (DD P3-R43), and that a running theme is rarely neglected (DD P3-R42). (see Q936, Q124)

<a id="w6-14"></a>

**W6.14. Does a new business area or a margin change count?**
*Taught + Inferred.* Yes, as a preference. AI companies mostly don't list in India ("a very negative campaign" on their P/E), so they "stay in VC circles". Instead, prefer a company from "a legacy, traditional business" going "for the first time" into "some new business area" (Chirag, MC P2-R36 ~0:45:43). A chemical maker going into a business "where your margins may rise [?]" also counts; the words are uncertain (MC P2-R40). Margin direction matters inside the chain: operating profit should grow a little faster than revenue (MC P2-R6); a falling margin with EPS lifted by a one-off is Case A (MC P2-R7); a rising margin on flat revenue is Case B, read as expense cuts to investigate (MC P2-R9). Margin expansion driving the bottom line is a reason to open the PDF (MC P1-R26). Inferred: margin gains from a new business are the kind he prefers; gains from cost cuts alone need checking.

<a id="w6-15"></a>

**W6.15. How recent should the listing be, and what if there is no prior quarter?**
*Taught.* Chirag prefers EPs in "new IPOs", i.e. stocks "listed in the last two bull-market cycles … roughly 5 years" (MC P2-R46 ~0:48:46). It isn't a strict date: "today is the 23rd", but don't count from 23 November 2020. IPOs of 2020 to '25 can all be taken, and "this doesn't mean that it is exclusive" (MC P2-R47 ~0:49:46). William O'Neil's 10 years is "a bit too long". His 2021–22 movers came from the previous cycle: Dixon, BSE [?], Mazagon Dock [?], Cochin Shipyard, IRCTC, IEX; Alkyl Amines was "probably already listed earlier". He gave listing years from memory (Dixon 2017, IRCTC 2018, DMart 2018). The part notes add a fact-check that is not from the video: DMart listed in 2017, IRCTC in 2019 and Mazagon Dock in 2020 (MC inconsistency #18). Verify before citing. A recent IPO with "no previous-quarter result" (Rubicon) was kept "for right now" (MC P6-R59 ~3:08:45). (see Q937, Q488; → W5.20)

<a id="w6-16"></a>

**W6.16. Confusion → clarity or negative → turnaround: which is the better story?**
*Taught.* Anurag: "when clarity comes out of confusion, that may be better than going from a negative doubt to clarity". It gives "more conviction to put big money in" than "one or two triggers and an overhang" (MC P5-R46 ~2:21:47). Confusion has two sources: whether projected growth will come, and "some unmaterialised [?] risk" (for Persistent and IT: outsourcing, H-1B, growth prospects) (MC P5-R47 ~2:22:48). "The delta of the news that you need … is also smaller" (MC P5-R48). Suzlon, "a very dead company, in a lot of distress for the last decade", went through a "huge, mammoth" balance-sheet restructure. Negative → turnaround is "a lot more infrequent. But when it happens, it will give a very big move" (MC P5-R49 ~2:23:50). Most EPs that worked had "a doubt about the growth prospects … cleared by management commentary", not "a gone company" posting a good result (MC P5-R50). A participant (Anish?): "if a very rotten company gives a very good result, you won't trust it so quickly" (MC P5-R51). (see Q940)

<a id="w6-17"></a>

**W6.17. What else in the news and commentary should be weighed?**
*Taught.* From a participant (Anish?) in Part 5, with Anurag's replies:
- "News can be plugged in any time", not only at results every three months, and "there are always people who induce news into the market for their own benefit" (MC P5-R52 ~2:25:50).
- Order wins are capped by capacity. With capacity of "only two planes a day", "100 orders, … a lakh orders" don't scale (HAL, Boeing, Airbus) (MC P5-R53 ~2:26:51).
- Management sometimes talks a good quarter down (Goodluck [?]; HBL Engineering said twice the results wouldn't repeat). Anurag: valid, but "practically, it happens very rarely" (MC P5-R54 ~2:27:52).
- The market changes when management explains the story, "like an art movie" (Paytm, Zomato after Blinkit, Ola Electric, HBL Engineering's Kavach news).

Anurag adds that a gap in a heavily tracked large cap (Infosys, TCS) is "a stronger indication of surprise" than one in a smaller company (MC P5-R44 ~2:19:44). (see Q939, Q941)

<a id="w6-18"></a>

**W6.18. What does "lucrative" mean, and how do market cap and absolute profit size enter the read?**
*Taught + Inferred.* "Lucrative" is never defined, and the word itself is read from garbled captions [?] (~0:27:07). Process flow B's Step 4 gives priority to stocks "showing strength despite not having a lucrative result" (MC P1-R38; → W2.8). Inferred: a lucrative result is one strong enough to stand on its own. Size enters in three ways. Growth is judged in percent, not rupees (MC P2-R17). Large companies aren't held to extreme growth, since they can't show 100% EPS growth (MC P2-R14). And a gap in a large cap is a stronger surprise signal (MC P5-R44). Ixigo [?] last quarter shows a weak result can still work: "the results were not great", yet the context was good, it hit an upper circuit on the gap day, and it held up in a correcting market (~2:49:52). The ₹1,000 cr market-cap floor is a universe filter (→ W3.4, W3.5). (see Q938)

<a id="w6-19"></a>

**W6.19. What does the deep dive add on reading results?**
*Taught.* Anurag treats each later result as a "test of fire" on a QoQ basis: has what was said in earlier results been delivered, is it on track, and does your projection for the next few quarters still hold (DD P2-R1–R3 ~0:28:02–0:29:05)? Once results confirm the thesis, the stock "has already entered a decision-making loop" and reactions become immediate (DD P2-R4). An earnings EP usually buys momentum for one quarter; carrying further needs "some significant structural change", which is very rare (DD P2-R9 ~0:33:15). Track the few real drivers; for Trent, a retailer, they are store expansion, volume growth and margin (DD P2-R10). Theme or policy moves react slowly but end "much more potent" (DD P2-R13). Chirag: the first earnings reaction sets up the second, and he took a July 2025 entry "purely on [price] action" on a result that was "just an ordinary one" (DD P2-R16, P2-R17 ~0:36:02–0:37:08). In commoditised sectors, check peers the same day (Dodla → Parag Milk, Hatsun; DD P3-R41). (see Q895–Q897)

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Verify filing identity, period, receipt time, units and consolidated/standalone basis before comparing results.
- Record raw revenue, operating profit, PAT and EPS; reconcile exceptional items, tax effects and share-count changes.
- For positive comparable bases, compute QoQ and YoY; use sign-transition labels for zero/negative bases, not misleading growth percentages.
- Check like-quarter seasonality and sector-appropriate metrics; the industrial earnings chain does not fit every financial business.
- Separate reported growth from surprise versus contemporaneous expectations; missing expectations remain unknown.
- Tag preferred, neutral, suspect or unknown with evidence. A source's allegation of window dressing is not a verified finding about an issuer.
- Detailed fundamentals may be optional in a selected price-only variant; required earnings-catalyst evidence cannot be skipped for lack of time.
- Feed the tag into the common ranker; illustrative growth percentages, P/E and IPO age are not automatic execution gates.

### Conflicts at this stage
- **QoQ vs seasonality:** Chirag weights QoQ (MC P2-R32) but warns that in seasonal stocks you "must not … just look at quarter-on-quarter", then calls the June → October jump "YoY" (~0:43:40–0:44:42). Not in inconsistencies.md. Working rule: compare like quarters in seasonal sectors (see Q082).
- **Two rules of thumb:** Part 1 has revenue ~20% (caption "202%") with profit 40% (MC P1-R29); Part 2 has 25% → 30–35% → 40–50% (MC P2-R6). They are variants, and both are soft.
- **How much fundamentals matter:** in the masterclass Chirag sets preferences while technicals qualify (MC P2-R43). In the deep dive he calls the catalyst "the least important factor" and trades gaps without earnings (DD P1-R4, P2-R47), while Anurag says "not all news is equal" and tests each result QoQ (DD P1-R11, P2-R1).
- **Strong uptrend plus earnings:** Chirag avoids it (MC P2-R44). Anurag's Trent reacted without neglect, and he calls persistent-momentum stocks India's best opportunities (DD P2-R7, P2-R8).
- **Cement and Netweb:** the masterclass sees no wealth-creation theme in cement (MC P2-R37). In the deep dive Chirag concedes "an EP has come in" a cement stock ("Simro" [?]) but rates a Netweb EP "far better" (DD P3-R43), while elsewhere using Netweb as a popular stock whose EP failed (DD P1-R7; DD inconsistency #3).
- **Listing years:** Chirag's years are from memory; the notes' outside fact-check disputes DMart, IRCTC and Mazagon Dock (MC inconsistency #18).
- **Mastek [?]:** a large company that can't post 100% EPS growth in Part 2 (garbled name), and the 2020 double-EP example in Part 4.

### Not answered by the sources
- **Numeric thresholds.** Withheld by design (MC P2-R3). *Default (test):* log revenue, operating-profit and EPS growth, QoQ and YoY, for every gap; tag "ideal" when EPS growth ≥ operating-profit growth ≥ revenue growth ≥ 15%; evaluate the tag on a separate chronological period using net attempt/event outcomes and portfolio results; a Day-5 price return is not trade R unless an entry, stop and cost convention are specified.
- **How much other income or exceptional profit is too much.** Not taught. *Default (test):* for positive comparable profit before tax, test a 25% materiality flag after reconciling statement line items without double-counting. When PBT is zero/negative or classifications differ, mark the ratio undefined and review absolute amounts; this is not proof of manipulation (see Q099).
- **How many quarters to read.** Only "further back" and the ~10-quarter ATH lookback (MC P2-R30). *Default (test):* 8 quarters in the evening (12 for seasonal or cyclical businesses), 5 in the morning (see Q094).
- **What the market expected.** No consensus method is taught; DD says perception and expectation dominate (DD P2-R6). *Default (test):* log the 20-session pre-result return and analyst coverage as context; neither measures consensus surprise. Store timestamped consensus or guidance where available and leave the surprise field unknown otherwise (see Q084).
- **What "window-dressed" means in numbers.** Only "look good on the surface". *Default (test):* the Case A or Case C pattern, or EPS growth more than twice operating-profit growth while the operating margin falls.
- **Which themes are current.** *Your call:* keep a dated list of 3–5 themes per season, and record which sectors' EPs are working (MC P5-R10).
- **How much the fundamental tag weighs in the rank.** *Your call:* the sources make it at most a tie-breaker behind the technical context; start by using it only to order names that S5 has already passed.

---

<a id="s7"></a>

## S7. Prioritise, tile, and form the first bias

**When:** ~9:08–9:20 IST on Day 0: from the end of the screen through the first five or so 1-minute bars, up to "the 9:20 context".
**Taught by:** Anurag (MC Part 4 [~1:35:26](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5726s), the checklist, and [~1:43:35](https://www.youtube.com/watch?v=okLjHxgiDqE&t=6215s)–1:44:37, the prioritisation problem; Part 5 ~2:13:36, the checklist; Part 6 [~2:30:51](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9051s)–2:32:55, the dead tile, and ~2:54:22–3:09:47, tiling the 14th; Part 7 [~3:10:06](https://www.youtube.com/watch?v=okLjHxgiDqE&t=11406s)–3:27:01, the six-tile replay, margin, RVOL and tiles). Vishwa and Niranjan on bias (Part 5 ~1:56:43–2:06:34).
**Inputs:** The screened list from S4 (keep, or keep without priority). The first 1-minute bars. Open positions and available margin. Any stock, theme or season bias formed before the open.
**Output:** 6–8 live 1-minute tiles. A first bias naming the 2–4 names you actually want, re-ranked bar by bar, with dead tiles dropped. The chosen names go to S8 (objective) and S9 (trigger).
**Advance if / Reject if:** Advance only when the selected entry variant, current data, S8 management plan and S10 capacity checks can be satisfied. Remove a dead tile from attention only after reconciling any working order. Personal examples of 3–4 bids are not account limits; a stop at cost does not make exposure risk-free.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Nobody in the masterclass has a ranking rule; prioritisation is admitted to be unsolved. What is taught is a working routine. Tile 6–8 one-minute charts and run Anurag's short checklist. Form a "first bias" early and re-rank as each bar prints. Drop dead tiles after ~3 minutes, and let margin cap you at 3–4 bids. Even on the peak day this left 3–4 real decisions, judged on what was visible at 9:20.

<a id="w7-1"></a>

**W7.1. What checklist does Anurag run on each gap?**
*Taught.* Three versions, all short:
- **Waaree RTL, before the open:** "is this actually neglected — do you actually see this as viable [?]? How is the context of the gap-up?… is this extended for you? What do you now want to see after the gap-up?" (MC P4-R25 ~1:35:26).
- **Persistent:** "is this neglected enough to buy? Is the technical context decent?", with "it's not looking extended" (P5-R37 ~2:14:36).
- **The 14th, one name at a time:** the context of the gap-up, "how the gap-up is happening", and "what we followed on Day 1 and Day 2" (P6-R43 ~2:55:23). Inferred: Day 1 and Day 2 here most likely mean the earlier replay days, not days after a gap [?].

"Viable" is heard as "बायबल". The answers feed S5 (context) and S8 (what you want to see after the gap).

<a id="w7-2"></a>

**W7.2. Is there a ranking rule for choosing among several good gaps?**
*Taught.* No. Anurag, on days with gap-ups "galore": "That's what becomes essential: how you're prioritising the right stock". A participant (possibly Anish [?]): if six or seven gap up, "which two or three will you select within that limited time… Even I personally have that problem. So I'm still going through that" (MC P4 ~1:44:37; P4-R40). Anurag: "we'll take that one by one", and no rule follows. Only pieces are taught:
- prioritise on technical context (P3-R39);
- review gaps from the largest to the smallest (P3-R49);
- give priority to stocks showing strength without a lucrative result (P1-R38);
- a large-cap gap is a stronger sign of surprise (P5-R44);
- facing 8–10 gaps, prop traders "have a stock bias" (P5-R11).

A Default (test) is under "Not answered". (see Q294)

<a id="w7-3"></a>

**W7.3. How many tiles, and how are they arranged?**
*Taught.* A grid, not one scrip at a time. Asked whether he really watches tiles, Anurag said: "This is exactly what I do. So normally there are eight tiles. I have two screens here, so I can tile up to 16." Beyond that, tiling "becomes too difficult on the eye", so "up to six to eight tiles is good enough" (MC P7-R31 ~3:26:01–3:27:01). He bought a third screen purely for EP days, after tracking ~12 stocks at a time in the April '23 season (P7-R32). The tiles are 1-minute charts, which he uses "only for EPs" (P7-R28). In the replays: 2 tiles on the 15th, an eight-way tile set up on the 14th, then six tiles replayed (P6-R60; inconsistencies #19). "Tiling" means this chart grid, not scaling into a position. DD adds: a laptop plus a second screen in a fixed layout, never a phone (DD P3-R32).

<a id="w7-4"></a>

**W7.4. What is the "first bias", and how does it differ from a stock bias?**
*Taught + Inferred.* "Get your first bias" means deciding early "which stocks do you actually want to get into?" (MC P7-R6 ~3:11:06–3:12:07). Inferred: it is an intraday ranking formed in the first bars. A stock bias is formed before the open, from earlier EPs, the company, a theme or the season (P5-R16, P5-R18). The difference matters. GIC and Muthoot gave entries that needed a bid "the moment the 9:16 [?] candle got over", and Anurag "would have missed this too, unless I had a stock bias here" (P7-R4). Without one, take the easier entries; for him those were BDL or Ashapura. He says he "never had a stock bias" and builds conviction later (P5-R30). Labels made before the open shape the list too: "Muthoot for you was extended… Ashapura came into my list" (P7-R2).

<a id="w7-5"></a>

**W7.5. How is the ranking updated bar by bar?**
*Taught.* Go through the tiles "one by one" each bar and ask "Any opportunity here?" (MC P7-R1 ~3:10:06). The signals used on the 14th:
- **Red first bars:** "you are just tracking". Vivek's idea was a failed breakdown (P7-R3). Anurag later starts "looking at entries in the negative bars".
- **A break above the first minute's high:** makes a name "better", as with GIC (P7-R8 ~3:12:07).
- **Tight consolidation:** "This is consolidating very well right now. So here either the bid will come, or you are getting ready for a bid" (P7-R9).
- **An inside-candle build-up:** stays on the watchlist (Jubilant) (P7-R5).
- **No pivot yet:** wait. "Till now a pivot has not come here" (~3:13:10).
- **"Like the perfect opening range breakout":** an entry candidate (BDL, ~3:14:10).

The trigger itself is S9.

<a id="w7-6"></a>

**W7.6. When is a tile dropped?**
*Taught.* When it goes dead. Thyrocare, a ~15.6–16% gap, was "completely out of action". Anurag: "I can now track it for the next three [?] minutes. If I don't see a recovery, I can just remove it from my tile. So it gets off my priority list" (MC P6-R4 ~2:32:55). "Three" is heard as "फ्री" and may be "few". On a busy day: "If you had made eight tiles of it, two or three would already have gone out in your first two to four minutes" (P7-R23 ~3:20:24). Jubilant went from an inside candle to "not looking good", and nobody entered (~3:17:20). Dropping a tile drops it for Day 0 only; later setups are S13. (see Q302)

<a id="w7-7"></a>

**W7.7. How does margin constrain the day?**
*Taught.* Hard. "You will have, say, only three to four bids that you can put in a day, under margin restrictions… I am already full on margin, okay? Even if I want to put four, I can't put four" (MC P7-R7 ~3:12:07). On the 14th Anurag took only Ashapura and BDL (~3:15:11). GIC triggered and "became better", but "because BDL is there, the third position was not taken". And: "if I had margin for the third stock, GIC would have entered" (~3:17:20–3:18:22). The rule: "because we only have positions for two stocks, we are still staying with them" (P7-R17). Over a season, six to eight Persistent-like stocks taken with size will use up "your whole margin" (P6-R21). Inferred: once margin is full, the other tiles are for watching and for later setups only. (see Q859)

<a id="w7-8"></a>

**W7.8. What do you do with positions already at cost?**
*Taught.* Anurag describes shifting chart attention away from them. "The moment this has now become risk-free… your attention is not going to go on it, because your stop loss is at cost" (MC P7-R22 ~3:21:24). That frees attention for the other tiles. The rider: on a real day, pullbacks forming in older EPs and existing positions "would also have become a part of your time" (P7-R24). And "most of your action got over within the first hour". He describes the remaining risk as a late pullback to cost (P7-R25); that description assumes the stop executes near its level. When to move a stop to cost is S11: BDL was stopped out at cost because the stop was raised too early (P7-R19; inconsistencies #9).

*Inferred — operational qualification:* these are the speaker's attention-management words, not an execution guarantee. A stop at entry can slip, fail to execute, expire or be crossed by a gap. Reduce chart attention only under reliable monitoring; keep order/protection alerts, marked exposure, cash reservations and stress checks active (agent contract §§5–6).

<a id="w7-9"></a>

**W7.9. Is RVOL used to rank the tiles?**
*Taught.* No. Niranjan asked whether first-minute RVOL could choose among four or five structurally good candidates. Anurag: "in an EP the RVOL is always going to be high… Did it affect any of your decision-making? No. I never approach it that way" (MC P7-R27 ~3:22:47). The day's volume is "nowhere comparable" to the earlier average, and the first half hour carries "the bulk of the volumes". Asked to compare RVOL across Ashapura, BDL and GIC: "Practically, I don't think that has ever helped me" (~3:23:57). DD agrees, more bluntly. Chirag says not to use RVOL in EP decisions: "RVOL is absolute rubbish". Every results-day stock trades above average, so don't rank by multiples like 2x vs 20x (DD P3-R3, P3-R11). A minute earlier he allowed "you can look at relative volume" (DD inconsistencies #9). (see Q861, Q906)

<a id="w7-10"></a>

**W7.10. Why judge decisions in the 9:20 context?**
*Taught + Inferred.* Because hindsight rewrites them. Had margin allowed, GIC "would have been taken at the entry of the second candle, or even at the fifth candle you would have taken it, and it would be dangling like now". Anurag: "But practically, see this: when you are actually at 9:20…" A participant: "So the decision based on the 9:20 context." Anurag: "Exactly" (MC P7-R18 ~3:18:22). Entries and initial stops are set "in real time, within the 5 minutes" (P7-R13). Muthoot shows the cost of a label made beforehand: "we had a mini bias within our mind that it is already an extended stock… Otherwise, even in Muthoot an entry was forming" (~3:18:22). Inferred: log what each tile showed at ~9:20, and judge the choice on that, not on the close.

<a id="w7-11"></a>

**W7.11. How does an "extended" label affect a tile?**
*Taught.* It takes the tile out, sometimes wrongly. A participant refused Muthoot. "The prior move, [and the move] in the first candle itself, is quite high compared to the ADR", so the stop would be too wide. Even on a pullback he wouldn't take it, "unless it consolidates for a long period of time" (MC P7-R10, P7-R11 ~3:13:10). In Part 6 Anurag had kept Muthoot as "an actual uptrend". Its approach to the ATH differs from Ashapura's, so "my management will differ" (P6-R50 ~3:08:45). In hindsight he called the skip a "mini bias" (inconsistencies #11). No ADR cut-off is given. (see Q852)

<a id="w7-12"></a>

**W7.12. How does a theme or season bias change priority?**
*Taught.* It decides what gets bought first, and how early.
- **Vishwa:** buys at 9:15 when 4–5 EPs have already worked this season and the fundamentals and gap context are good. A theme also works, such as 2–3 PSU banks already run (MC P5-R4, P5-R16).
- **Anurag:** early in a season "you don't know"; later, sectors show, as when BFSI "was a very, very easy catch early in the season" (P5-R8, P5-R10). With 8–10 gap-ups, prop traders "can't go for all 8 to 10, so you have a stock bias" (P5-R11).
- **Niranjan:** his stock bias came from the stock's earlier EPs, its choppy daily structure, and a two-day up-move before the gap (P5-R18, P5-R19).
- **Anurag himself:** no stock bias. He ranks on the bars and builds conviction over the three or four days after the gap (P5-R30, P7-R35).

<a id="w7-13"></a>

**W7.13. Peak day, "the 14th": what was on the screen, how did the funnel run, and what happened to each name?**
*Taught.* The funnel: 266 results on the 13th, then "roughly about 110" after filtering (garbled), then 15–20 gap-ups, then 8–9 names after the 9:07 screen, tiled eight-way (MC P6 ~2:54:22–3:09:47). Six tiles were replayed: GIC Re, Muthoot, BDL, Ashapura, a Jubilant company [?] and "G Power"/GPIL [?] (P7 ~3:10:06; inconsistencies #19).
- **First bar:** apparently three tiles opened red [?]. Track them; don't act (P7-R3).
- **Early entries:** GIC and Muthoot needed a bid right after the 9:16 [?] candle. Anurag "would have missed this too".
- **Triggers:** "Three entries till now": GIC, Ashapura, BDL. Margin allowed two: Ashapura (~₹664, a 2% stop of "₹12–13") and BDL (a ₹30 stop).
- **Ashapura:** "literally gone to the moon". Anish would move his stop to cost only above ₹710. "Ashapura just survived".
- **BDL:** its stop went to cost and it was stopped out. "The entry has failed, but your stock has not actually failed" (P7-R19).
- **GIC:** not taken; it would be "dangling".
- **Muthoot:** skipped as extended, a "mini bias".
- **Jubilant and GPIL:** Jubilant was "not looking good". Nobody was in GPIL; "the GPIL is okay".

"Even on the tightest day, the decision-making is not as hectic" (P7-R23). (see Q847–Q862)

<a id="w7-14"></a>

**W7.14. How many names do you really end up focusing on?**
*Taught.* Three to four, on any day. Even with "100-plus results", the priority list "was maximum 8 to 10". With eight tiles, two or three drop out in the first 2–4 minutes. "You end up focusing on maximum three to four stocks, which is what you would do on a normal day also" (MC P7-R23 ~3:20:24). In practice, margin cut it to two positions on the 14th (P7-R7). Part 4 frames the same skill as choosing the best 2–3 by gap-up and price action out of 6–8 tiled gap-ups (P4-R40). DD gives the same arithmetic: five or six gap-ups at 9:15, "maximum two or three will come", and keep looking from 9:30 (DD P2-R32, P2-R33). (see Q297)

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Tile candidates within attention capacity; distinguish a completed opening bar from a still-forming bar.
- Update context and execution feasibility using only currently available information; use operating guide §4 for ties.
- Select no more candidates than available cash, risk, liquidity and monitoring capacity allow. Three or four bids was a personal example.
- A dead tile may leave active attention; cancel/reconcile any pending entry before assuming no exposure.
- Existing positions and working orders retain reservations until reconciled; simultaneous triggers require an atomic resource decision.
- Stops at cost still need protection, exposure and incident monitoring. They do not release all risk capacity.
- MC does not rank on RVOL; continue checking liquidity and feed quality.
- Snapshot each actual decision time. A 09:20 review cannot justify an earlier 09:16 order with later bars.

### Conflicts at this stage
- **Tiles on the peak day:** an eight-way tile (MC P6-R60) vs six tiles replayed (MC P7 ~3:10:06). This is inconsistencies #19; see Q853.
- **Peak-day counts:** 15–20 gap-ups → 8–9 (MC P6) vs "100-plus results", at most 8–10 (MC P7-R23). This is inconsistencies #4.
- **Muthoot:** kept as "an actual uptrend" (MC P6-R50) vs "already extended for us" (MC P7 ~3:13:10) vs "mini bias" (~3:18:22). This is inconsistencies #11.
- **Stop at cost and attention:** MC P7-R22 treats a position at cost as finished, but BDL shows that cost too early fails (MC P7-R19), while MC P6-R20 wants no capital at risk by ~11:00. This is inconsistencies #9; resolved at S11.
- **Stock bias:** Anurag trades without one and builds conviction later (MC P5-R30), yet says the earliest entries are missed without one (MC P7-R4). Not in inconsistencies.md. Read it as: with no bias formed beforehand, accept missing the earliest entries.
- **Bids per day:** ~3–4 (MC P7-R7), but only two taken on the 14th (already full on margin), vs taking 2–3 of 5–6 gap-ups in the first five minutes (DD P2-R32). Consistent once margin is counted; not in inconsistencies.md.

### Not answered by the sources
- **A ranking rule:** not taught; admitted unsolved. Default (test): use operating guide §4's common ranker after the first bar is available; stop width determines feasibility and size, not assumed edge. Evaluate ranks on a chronological portfolio replay (see Q294, Q304).
- **When the first bias must be formed:** no time is given. Default (test): by the close of the 9:17 bar. Name no more tiles than you have bids.
- **What "dead" means:** "completely out of action" has no metric. Default (test): drop a tile that trades below its first-bar low and makes no new high for 3 completed 1-minute bars.
- **What margin means in bids:** the sources say ~3–4 bids, but not at what size. Your call: for a rough display only, bids = available cash ÷ planned position value; actual admission must also pass reservations, event/portfolio risk and liquidity constraints. At the taught 25% position (0.5% risk with a 2% stop), four positions use 100% of capital.
- **Two triggers at once:** not taught. Default (test): apply the common ranker, then reserve resources atomically. If both cannot fit, log the capacity skip and do not submit both (Q299).
- **Screen layout:** Your call. Keep it fixed day to day, as the deep dive advises.

---

<a id="s8"></a>

## S8. Choose the objective before entry

**When:** Before each Day-0 order. For a name you already hold a bias on, decide it the evening before, when the list is prepared (S2). For the rest, decide on the tile before the bid goes in (~9:15–9:20 IST).
**Taught by:** Anurag with Shubham, Niranjan [?], Akshat [?], Anish and Vishwa (MC Part 5 [~2:05:30](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7530s)–2:12:36); Shubham (Part 4 [~1:55:56](https://www.youtube.com/watch?v=okLjHxgiDqE&t=6956s)); Anurag (Part 6 [~2:39:06](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9546s)–2:46:37; Part 7 [~3:27:01](https://www.youtube.com/watch?v=okLjHxgiDqE&t=12421s)–3:30:05).
**Inputs:** whether you hold a bias formed before the trade, and its source (how the stock behaved on past EPs, its daily structure, the result, a running theme); your constraints (time at the screen, a prop or client mandate, margin left); the stock's approach to its ATH and its extension (S5); whether EPs are working this season (S1).
**Output:** one written objective per candidate (velocity, hybrid or magnitude) with its full package: stop style, trailing rule, partials rule and carry rule. S9–S12 execute it.
**Advance if / Reject if:** Advance only with a specified entry/management version and mandate values before the order. Missing bias does not automatically select velocity; missing execution or risk policy means watch-only. Carry eligibility is recorded before entry and rechecked at S12.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Decide before the bid whether this is a velocity trade (no bias in the examples: trail promptly towards cost, while execution and gap risk remain) or a hybrid or magnitude hold (a named bias in the examples: keep the chosen stop and consider a hold under a specified policy). The objective sets the stop, the trail and the carry, so it can't be chosen after the fact. The two named failures are trailing velocity-tight and then holding, and carrying a day trade because it failed. Whichever you choose, most trades end at a small loss or breakeven, and each style has its "poison".

<a id="w8-1"></a>

**W8.1. What do "velocity", "hybrid" and "magnitude" mean as these traders use them?**
*Taught + Inferred.* They are never defined; read them from use (MC overview, Gaps; see Q983).
- **Velocity:** a management style as much as a goal. Shubham's Waaree RTL trade had a ~2% stop, then a fast trail on 1-minute bars up to cost: "not all of these moves will work in my favour… I take many such trades" (MC P5-R22 ~2:07:35). Anurag: "more comfortable risking profits rather than risking capital" (P5-R23).
- **Magnitude:** riding a large move. No partial profits (Shubham, P4-R54), "not trailing your stop loss as aggressively" (P6-R22), and carrying: "If I'm playing it as a magnitude, I would of course have carried it" (Anurag, P6-R26).
- **Hybrid:** somewhere between the two. It is carried like magnitude (P6-R26), but its stop, trail and partials are never stated.

DD puts the same split in other words: "manage like a day trader, but hold it like a positional trader" (DD P5-R39).

<a id="w8-2"></a>

**W8.2. Why must the objective be fixed before entry?**
*Taught.* Because the right execution depends on it. Anurag: "the execution differs depending on what your objective was before you took the trade" (MC P5-R20 ~2:07:35). The same Waaree RTL bars were right to trail for Shubham, who had no bias, and right to hold for Niranjan [?], who had one (P5-R17, P5-R21). Anish: "The whole decision has to be taken when the trade is taken. The list has to be prepared accordingly" (P5-R26 ~2:09:35). Deciding later invites the two failures the sources name: trailing velocity-tight, then holding as a hybrid (P6-R27), and carrying a day trade only because it failed (P5-R25). When Niranjan later said that holding overnight versus exiting the same day "purely depends on the objective", Anurag answered "Correct" (P7-R33 ~3:27:01).

<a id="w8-3"></a>

**W8.3. What decides the objective: is it bias or no bias?**
*Taught.* Mainly whether you hold a bias formed before the trade.
- **No bias → velocity.** "This is just another EP trade for you, without a bias. You're just playing on price action." Velocity is "an efficient way of doing it, provided that you don't have a bias" (Anurag, MC P5-R21 ~2:06:34).
- **Bias → hold.** Niranjan [?] held Waaree RTL "only because I had a strong bias". He had studied how it behaved on previous EPs, its daily structure ("choppy by nature", so "I was not anticipating a continuous movement"), and a two-day up-move that left it "kind of extended" (P5-R17–R19). Vishwa's bias came from good results and a decent gap context. Anurag: "Whatever the reason may be, right or wrong, they have a conviction on the stock" (~2:07:35).
- **A theme** can supply the bias, e.g. a PSU bank gapping on a good result after 2–3 others have run (P5-R16).

Anurag's own pre-set rules are in W8.9.

<a id="w8-4"></a>

**W8.4. What does each objective imply for the stop, partials, trailing and overnight carry?**
*Taught + Inferred.* As far as the sources go:
- **Velocity:** stop 2% or tighter (MC P4-R37). Trail on 1-minute bars: below the swing low, below the breakout bar, then cost (P4-R49, P4-R51, P4-R52; P6-R15, P6-R16). Aim for no capital at risk by about 11:00 (P6-R20). Partials are not discussed. There is no carry rule, but the trail usually ends the trade on Day 0. Waaree RTL was scratched at cost, and with DCB's re-entry at ₹144–145, Shubham-style management "in both cases, very likely" stopped out (~2:44:55).
- **Magnitude:** no partial profits (P4-R54). Keep the original stop (P5-R24), or a deep one at the gap low (₹1,178 in Waaree RTL, P5-R35). Trail less aggressively (P6-R22). Carry overnight (P6-R26).
- **Hybrid:** carry overnight (P6-R26). Its stop, trail and partials are not stated.

Day-0 trailing is in S11 and the carry decision in S12.

<a id="w8-5"></a>

**W8.5. Can you switch objectives in the middle of a trade?**
*Taught.* No, not in the two ways the sources name.
- **Trailing like velocity, then holding like hybrid:** "the way some of us have been playing it, like a velocity trade and then holding it like a hybrid, we would have been stopped out" (Anurag, MC P6-R27 ~2:45:56).
- **Carrying a failed day trade:** Anish "cannot decide on the fly… 'It didn't work, so I'll carry it'" (P5-R25 ~2:08:35).

What is allowed is conviction growing while you still hold under the original plan. Anurag builds his after 3–4 days, from the follow-through on the spoken "Day 2 to Day 5", where the gap day counts as Day 1 (P5-R30, P7-R35). Shubham's own fix was to decide differently before the entry: "if I had to trade it differently, I would probably not have raised my stop loss" (P5-R24).

<a id="w8-6"></a>

**W8.6. How does Anish decide "either I'm day-trading it, or I'm taking it forward" before entry, and why?**
*Taught + Inferred.* By classifying every trade upfront. On a prop desk he is "not allowed" many day-trade attempts (MC ~2:08:35). So "I'll have to categorise it: either I'm day-trading it, or I'm taking it forward" (P5-R25). A carry here means accepting the whole stop if it fails: Anurag's question was whether he'd "have carried it forward and taken the whole stop loss". "The whole decision has to be taken when the trade is taken. The list has to be prepared accordingly" (P5-R26). With clients, "we have to make sure of what goes to the client and what stays with us. So every decision has to be very clear" (P5-R27). The same discipline limits attempts: "missed is missed" (P5-R28; → W9.10). Anurag called it "a very critical differentiation". Inferred: the classification belongs on the evening priority list (S2), not on the tile at 9:16.

<a id="w8-7"></a>

**W8.7. Which constraints besides bias set the objective?**
*Taught.* Four are named:
- **Time at the screen.** Shubham can manage "at an intraday or minute level". Group members with a fundamental bias who "cannot be on the screen full-time" (Raghu, Ganesh, Gaurav) must execute "very, very much" differently (MC P5-R29 ~2:09:35).
- **Mandate.** On Waaree RTL's spoken "Day 3" reversal, Anish [?] would exit "as a trader", but "as a fund manager I don't have the option… I'll wait for my stop loss" (P5-R34 ~2:12:36). Anurag's remark about SEBI-registered managers is cut off.
- **Margin.** About 3–4 bids a day; when margin is full, "we are still staying with" the positions held (P7-R7, P7-R17).
- **The stock's approach to its ATH.** For Ashapura versus Muthoot, "my management will differ" (P6-R50; → W8.10).

DD adds: choose by what you need at your stage of trading life. If you need churn and regular profits, prefer absolute-momentum stocks (DD P2-R18).

<a id="w8-8"></a>

**W8.8. Was Shubham's objective magnitude or hybrid, and was managing it velocity-style a mismatch?**
*Taught (conflict).* He gave both answers, in different parts (MC inconsistency #7). In the Part 4 review: "my objective is a magnitude trade. So I wouldn't take a partial profit either" (MC P4-R54 ~1:55:56). In Part 5 Anurag recalled it as "somewhere between a magnitude and a hybrid", and Shubham said "Most likely hybrid", with "velocity style" management (~2:06:34). Anurag asked whether that was a mismatch and answered it himself: velocity is "an efficient way of doing it, provided that you don't have a bias" (P5-R21). The overview files Shubham as velocity with a flat 2% stop (P4-R37, P5-R22). Rule for an agent: record the stated objective and the management style as separate fields. The mismatch that matters is holding as hybrid after a velocity trail (P6-R27; see Q827).

<a id="w8-9"></a>

**W8.9. How did Anurag set objectives before, and how does he set them now?**
*Taught.* He moved from a pre-set objective to conviction built after the gap. "My evolution firstly started with a pre[-set] objective". A very good EP-type gap, very good results or a personal bias got "a bit more room", "specifically for IPOs, or something which is more news-based and theme-based" (MC P7-R34 ~3:28:03). Now "a lot more of my conviction comes from Day 2 to Day 5" and from "how the follow-through to Day 1 is" (P7-R35). The gap day is Day 1 here, so in KB terms that is Days 1–4 (see Q975). He never held a stock bias: "It may be a flaw, or it may be a strength… or it may be neither". He takes conviction "after it has had, say, three or four days" (P5-R30 ~2:10:35). Akshat [?]: his own conviction is "not only on Day 0". Anurag still takes the Day-0 entry (→ W9.15; see Q905).

<a id="w8-10"></a>

**W8.10. Does the stock's own context change the objective?**
*Taught.* It changes the management, which the sources tie to the objective.
- **Approach to the ATH.** "Between this and Ashapura, even if we consider both to be at an ATH, the approach to the ATH is very different… my management will differ" (Anurag on Muthoot, MC P6-R50 ~3:08:45).
- **Extension.** If a stock is very extended into or after the gap, "my management changes to an extent" (P4-R15).
- **A known catalyst after a run-up.** Akshay on Ashapura, which had run up since June: "In case I'm doing a magnitude or hybrid kind of trade, I believe it will be difficult for me to hold it" (P6-R52). Anurag questioned his reading of neglect (P6-R51).
- **Size of company.** A gap in a heavily tracked large cap is "a stronger indication of surprise" (P5-R44).

None of these is turned into a rule for which objective to pick.

<a id="w8-11"></a>

**W8.11. What is each style's "poison"?**
*Taught.* "Despite the strategy that you use, there will be some or the other poison that you are going to swallow, some or the other regret" (Anurag, MC P6-R28 ~2:45:56).
- **Tight stops (velocity):** "getting shaken out of winners". DCB Bank, "the stock of the season", stopped most people out on the gap day. Tight stops catch "only half of the stocks which actually worked", which "would be sufficient enough for your portfolio" (P6-R23 ~2:43:54).
- **Wide stops or holding (magnitude):** "holding on to losses which are not moving for a very long time".

"That is the poison that we end up choosing." Both approaches create "some or the other [anguish?]". DD says the same in Chirag's words: every optimisation has its "devil", and a fast breakeven means more shake-outs (DD P4-R17).

<a id="w8-12"></a>

**W8.12. What outcome distribution do the speakers describe?**
*Taught (conflict).* Mostly small losses and scratches, with a few large winners. Anurag calls EP "a low-win-rate and, many a time, high-expectancy kind of strategy… most of the trades will end up either at a minor loss or at breakeven" (MC P6-R18 ~2:41:10). "If the trade has to work, it works well" (~2:42:10). Six to eight Persistent-like winners a quarter, taken with size, use the whole margin (P6-R21). DD gives his counts per 100 EP trades: about 30–40 losers, only 10–15 of them a full −1R; 40–50% at or near breakeven; 10–15% big winners. Two to four big winners a season give 20%+ a quarter, and 3–6 trades end up "making your year" (DD P5-R18–R20). Base rate: ~80% of earnings gap-ups fail (DD P4-R31). The labels conflict: MC calls EP low-win-rate, yet says tight stops give "a very high win rate" (MC ~2:43:54). DD's "win-rate hack" claims 70–80% because breakevens count as wins (DD P4-R32, P4-R35; see Q903).

*Inferred — evidence limit:* these are personal descriptions without a reconciled dataset, horizon, costs or consistent win/scratch definition. They are not established base rates or expected account returns. Record net win/scratch/loss counts and test expectancy independently; the differing labels may partly reflect scratch classification, but this is not a proven reconciliation.

<a id="w8-13"></a>

**W8.13. Does the outcome tell you which objective was right?**
*Taught.* No. After Persistent worked, Anurag asked "which objective would have been better?" and answered with the contrast (MC ~2:39:06). Waaree RTL and Persistent got "a very similar kind of execution process": a tight entry "within the first 10 to 15 minutes", and the stop to cost "very fast". Waaree RTL stopped out at cost within about two hours, then moved up on the spoken "Day 2" and gave a re-entry. Persistent "never even troubled you, even for 1 minute" (P6-R17 ~2:40:09). "Waaree, for everyone, was a Suryakumar Yadav hitting a zero." The mistake many EP traders make: "they judge the process based on the outcome". Review the objective against what you knew before the entry (→ S14; see Q841).

<a id="w8-14"></a>

**W8.14. Is conviction just ego?**
*Taught + Inferred.* Not always. A participant had sent Anurag "AI blogs" asking whether conviction comes from a bigger sample of trades, "or is that just ego masquerading as conviction?" A line attributed to Damodaran [?]: "There is nothing called conviction. It is all disguised ego" (MC ~2:34:58). Anurag: "There are different ways you can build up conviction. It is not always ego. You will always start off with some or the other bias." What looks like ego to an outsider "is a well-enough decision in most cases" (P6-R13). A participant added that experience in a similar setup, or in the same stock, also builds conviction. Anurag: "It becomes more like hand-eye coordination… procedural memory." Inferred: write down the source of your conviction before entry. If you can't, treat the trade as one without a bias (W8.3).

<a id="w8-15"></a>

**W8.15. What is "half-ass conviction", and why does it break systems?**
*Taught + Inferred.* It is holding a position partly on conviction and partly on a plan built for no conviction. Anurag: "If you have conviction, then have full conviction: either put it in completely, [or don't]… Half-ass conviction is where a lot of trading systems actually break" (MC P5-R33 ~2:11:35). He makes the same point about stops: "magnitude-wise… conviction-wise: the bigger problem is the middle path" (P6-R8 ~2:33:56). Waaree RTL shows the cost. A breakout entry with its stop at the low was taken out by the spoken "Day 3" reversal "unless you raised your stop loss on Day 2" (P5-R32). Inferred: specify a coherent management package before entry. The sources do not define hybrid partials or establish a binary rule mapping bias to size or carry. A conviction statement cannot override the selected stop, exposure cap or S12 carry checks.

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Record entry variant and management version before submission: initial stop, trailing condition/timeframe, partials, carry and final exit.
- A named bias is evidence to record; it does not itself authorise a wider stop, larger size or overnight carry.
- Keep fast-cost, reclaimed-pullback and wider-hold management as separate experiments; do not combine them opportunistically.
- Hybrid partials are unspecified in MC. Select them explicitly; the no-partials example belongs to Shubham's magnitude trade.
- Mark day-trade-only versus carry-eligible before entry. Carry eligibility still requires the S12 checks.
- Match monitoring needs to the trader/account's available attention and broker capabilities.
- Missing package or mandate value → watch-only; no default conversion to velocity.
- New conviction can inform a separately evaluated add or attempt; it cannot rewrite the original risk plan.

### Conflicts at this stage
- **Shubham's objective:** "magnitude" (MC P4-R54 ~1:55:56) vs "most likely hybrid" (MC ~2:06:34) (MC inconsistency #7). KB convention: store the objective and the management style separately.
- **Velocity under a hold label:** not a mismatch if you have no bias (MC P5-R21) vs a mismatch if you then hold it (MC P6-R27). They fit together: the problem is the hold, not the trail.
- **When conviction forms:** before entry, from a bias (Niranjan [?], Vishwa; MC P5-R17, MC P5-R16) vs after the gap, on the spoken Days 2–5 (Anurag, Akshat [?]; MC P5-R30, MC P7-R35). Anurag's own earlier practice was a pre-set objective (MC P7-R34).
- **Carrying Waaree RTL:** Anurag would have carried it as a magnitude trade (MC ~2:44:55) vs the gap-low stop at ₹1,178 being hit on the spoken "Day 3" (MC P5-R35) (MC inconsistency #10).
- **Trader vs fund manager on a reversal:** Anish [?] has no discretionary exit as a fund manager (MC P5-R34) vs Anurag's cut-off "it's not that… they won't be allowed to even exit" (MC ~2:12:36). Unresolved.
- **Win rate:** "low-win-rate" (MC P6-R18) vs "a very high win rate" with tight stops (MC ~2:43:54) vs DD's 70–80% hack (DD P4-R32) and DD's 30–40 losers per 100 trades (DD P5-R18) (DD inconsistency #5). Counting breakevens differently may explain part of the difference; the samples and definitions are not reconciled.
- **Conviction vs ego:** "It is all disguised ego" (attributed to Damodaran [?]) vs "It is not always ego" (Anurag, MC P6-R13).
- **Stop to cost by ~11:00** (MC P6-R20) vs BDL failing because its stop went to cost too early (MC P7-R19) (MC inconsistency #9). → S11.

### Not answered by the sources
- **Operational definitions of velocity, hybrid and magnitude.** Not taught. *Default (test)* packages, fixed before entry and tested separately:
  - velocity: choose one explicit fast-trail experiment; a stop at cost does not permit carry. If carry is an allowed branch before entry, it must pass S12;
  - hybrid: the original stop through the Day-0 close, then raise it only under a reclaimed pullback (MC P7-R20);
  - magnitude: define the chosen initial stop, trailing/time exit and partials rule explicitly. Preserve Shubham's no-partials approach as one variant; risk incidents still require the contract's response.
- **How to choose between hybrid and magnitude.** Not taught. *Your call.* Start with one hold package until you have 20+ carried trades to compare.
- **How to record a bias objectively.** Not taught. *Default (test):* one line naming its source (past EP reaction, theme run, result quality, daily structure). An empty line records no stated bias; it does not select a management policy automatically.
- **Partial profits in a hybrid.** Never stated. Only magnitude explicitly takes no partials (MC P4-R54). *Your call.*
- **How many trades of each objective to hold at once.** Not taught. *Default (test):* no more open capital risk in hold trades than in two velocity entries (1% of capital at 0.5% each).

---

<a id="s9"></a>

## S9. Day-0 entry trigger

**When:** Day 0. At 9:15 IST for an anticipation entry; by default in minutes 2–4 after the open (in Waaree RTL the bid went in between 9:16 and 9:17). The examples' entries all came within the first ~5–15 minutes.
**Taught by:** Anurag with Shubham, Priyanshu, Anish and Jibin (MC Part 4 [~1:36:28](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5788s)–1:48:48); Vishwa (Part 5 [~1:56:43](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7003s)–2:04:52); Avinash, Mayank and Vishwa (Part 6 [~2:30:51](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9051s)–2:37:03); Anurag, Vivek and Akshat (Part 7 [~3:10:06](https://www.youtube.com/watch?v=okLjHxgiDqE&t=11406s)–3:15:11, ~3:24:59, ~3:29:04–3:30:05).
**Inputs:** Current timestamped charts and quotes, selected S8 entry/management version, conditional-trigger or signal definition, maximum fill and expiry, and current account resources for S10 validation.
**Output:** A timestamped entry signal or conditional-trigger specification, with maximum fill, invalidation, expiry and cancellation conditions. S10 must validate and reserve resources before submission; a signal is not an order or fill.
**Advance if / Reject if:** Advance only on the selected variant's observable trigger and valid input times. Skip an attempt outside its gap, extension, stop, price or expiry limits. No order is submitted until S10 passes; anticipation and intrabar variants cannot use a completed bar from the future.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Enter on the 1-minute chart at the first-bar high, with a trigger order placed the moment the setup bar shows. After a strong green first bar, wait for a pause near the highs in minutes 2–4. After a red first bar, set the trigger at its high straight away. Buy at 9:15 only with a bias and in a season where EPs are already working, and accept a 2% loss if the first bar fails. Skip oversized gaps, big rejection bars and extended openers; if the stock runs without you, it is missed.

<a id="w9-1"></a>

**W9.1. Which chart timeframe is used for the entry, and why only for EPs?**
*Taught.* The 1-minute chart, for the Day-0 entry only. Anurag: "this is something we do in EP, where we go literally onto a one-minute time frame, because it is so dynamic" (MC P4-R28 ~1:38:30). Asked by Niranjan whether that holds only for EPs: "Only for EPs. Only for EPs" (P7-R28 ~3:24:59). It buys precision. On 5-minute bars Waaree RTL's entry would have come later (~1:48:48). The price is noise afterwards: "many a time 1 minute can also be noise", so don't negate a trade on one bar (P4-R45; → S11). Reviews go to 5-minute and higher frames (P7-R26). DD gives the reason it is EP-only: tick and trade density is high only in an EP's opening minutes, and 5-, 10- or 15-minute bars give up much of the first five minutes (DD P3-R26, P3-R28). If the confirmation comes inside the first minute, "you can get in at 30 seconds also… The time frame is immaterial" (DD P4-R40).

<a id="w9-2"></a>

**W9.2. After a strong green first bar, what pattern do you wait for?**
*Taught.* A small pause near the highs: "a couple of maybe small bars" in minutes 2–4 (Shubham, Priyanshu; MC P4-R29 ~1:37:29–1:38:30). Waaree RTL's first bar was "strong" and had "extended a bit already since the open". Shubham would "prefer buying it", but not there: "it can run away as well". Priyanshu: "If it had run away straight, I'd hardly have taken it." Anurag summed it up: "everyone right now is very happy with the first-minute bar, and now they're looking at the second-to-fourth minute for a kind of a consolidation." On the peak day he said of GIC: "This is consolidating very well right now… So here either the bid will come, or you are getting ready for a bid" (P7-R9 ~3:13:10). An inside-candle build-up keeps a name on the watchlist (Jubilant, P7-R5). How many bars, how deep and how tight the pause must be is not defined (see Not answered).

<a id="w9-3"></a>

**W9.3. Where does the bid go, and when is it placed?**
*Taught.* At the first-bar high, placed the moment the setup bar is visible. Priyanshu: "a buy above the high: my limit order, maybe around the first bar's high" (MC P4-R30 ~1:39:31). Anurag adds three rules:
- "The moment a negative bar comes in… start tracking it a lot more keenly: how the next bar is actually reacting to the negative bar" (P4-R32).
- Keep the order at the first-bar high whether the next bar is similar or breaks down first. Even after a breakdown, that is "the best-case entry you would have gotten, for confirmation" (P4-R31).
- Optimise for time: put the bid in "the moment you've seen this bar", not after working out the size (P4-R34 ~1:43:35).

A break above the first minute's high is what made GIC "better" on the peak day (P7-R8). The same anchor serves a red first bar (→ W9.5). The bid is a trigger above the price, not a resting buy (→ W9.11).

*Inferred — execution boundary:* this is chart-entry teaching. Before submitting even a resting buy trigger, run S10 at the maximum permitted fill and reserve resources. Record whether the setup uses a completed bar or intrabar information; a completed first bar cannot justify a fill before that bar closes. Trigger, acknowledgement and confirmed fill are separate states (operating guide §2).

<a id="w9-4"></a>

**W9.4. How did the Waaree RTL entry unfold, with prices and clock times?**
*Taught.* The replay was 13 Oct, and Waaree RTL was the day's only tradable gap, ~4–5% measured from the previous close (MC P4-R27 ~1:36:28).
- **9:15:** a strong first 1-minute bar, green (Vishwa, ~1:56:43). No one in the replay bought it; all looked to minutes 2–4 (P4-R29).
- **9:16:** "a negative bar". Priyanshu planned a buy at the first-bar high (P4-R30).
- **Between 9:16 and 9:17:** the bid went in at ₹1,230, "the moment you've seen this bar" (P4-R34 ~1:43:35). Anurag read "the high is 1231, the low is 1212" on screen; which bar those levels belong to needs the chart (see Q818).
- **Replay clock heard as "99" (9:19 [?]):** Anurag asked whether you could size and bid inside one minute. Answer: "flat mathematics" (P4-R33; → W10.9).
- **Entry marked at ₹1,231** (~1:40:33). Then "still not triggered… Now it's triggered", after "a good contraction" and "the perfect bar, which actually validated your entry" (~1:45:40).

The fill time is not stated. Shubham's stop was a flat 2%, about ₹25 (→ W10.1). Anish would have missed the trade had it fallen straight to ~1140 (~1:43:35). Priyanshu's own trade came later, "on the breakout" (~1:37:29).

<a id="w9-5"></a>

**W9.5. What changes when the first bar is red?**
*Taught.* The red bar is itself the setup bar, so there is no waiting for minutes 2–4. Persistent (the 15th) opened ~3–4% up with a "big negative bar" spanning ~1.5%. Avinash placed the entry "at the day high" (the first-bar high) with "the day low as the stop loss", "right at the first minute itself", because "the first minute is a red bar" (MC P6-R2 ~2:30:51). Anurag: "the typical negative-bar kind of breakout setup." Mayank: "most of us even took this trade". It triggered and "never even troubled you, even for 1 minute" (~2:40:09). On the peak day Vivek saw "three negative bars" [?] and would only track them for "a failed breakdown" (P7-R3). Anurag, after the easy entries, starts "looking at entries in the negative bars" (~3:11:06). DD: a slightly red first bar is Anurag's best open, and the red bar is only an anchor for gauging demand (DD P4-R38, P5-R24; see Q836).

<a id="w9-6"></a>

**W9.6. When is an anticipation entry at 9:15 allowed, and how is it placed?**
*Taught.* Vishwa's "leap of faith" is a market order placed before the open, so you are "bought immediately" on the first 9:15 candle (MC P5-R1 ~1:56:43). Anurag: "the earliest point of anticipation entry" (~1:57:44). Vishwa stacks the conditions: the gap-up context, good results and "all the fundamental review", the relisting (Waaree RTL), and the "major context" that EPs are working this season, "when we see that four or five have worked before" (P5-R4). Otherwise seasons give "gap and trap, gap and trap". Anurag adds the bias rule: "It can never work without a bias. If you don't have a bias, why would you not wait for the confirmation?" (P5-R15). A theme can supply it: 2–3 PSU banks have run, and the next one gaps on a good result (P5-R16). From then on Anurag asks at every setup whether you'd enter at 9:15 (P5-R5). Pre-open order rules → W9.11.

<a id="w9-7"></a>

**W9.7. What does the anticipation entry risk, and how did it play out?**
*Taught.* If the stock breaks down or the first bar is negative, "just keep that 2% stop loss and exit". The alternative is "a half position with a 4% stop loss" (Vishwa, MC P5-R2, P5-R3 ~1:57:44). Anurag: "high-risk, high-reward"; if the stock works, "the only way you can get stopped out is if it completely crashes at that same time" (P5-R12). Day 0 can fail even in later winners: DCB's "very shitty Day-1 move", and Waaree RTL's "Day 1 did not really work for your entry" (P5-R13; Day 1 = the gap day here). Thyrocare is the live case: it gapped ~15.6–16% and broke down, so a 9:15 buyer "would have exited at a 2% loss" (Vishwa, P6-R14 ~2:37:03). Early in a season there is no validation yet (P5-R8). Who does it: Vishwa, and prop desks, which bought M&M and Tata Motors on monthly auto numbers without waiting (~2:03:51; see Q828, Q840).

<a id="w9-8"></a>

**W9.8. How much confirmation should you demand before bidding?**
*Taught.* It depends on your bias. "It becomes trader-specific: what level of confirmation do you need before you put in the bid?" (MC P5-R14 ~2:03:51). On Waaree RTL: Vishwa wanted none, Shubham "waited even one minute", and Priyanshu bought later on a breakout. With no bias, wait for confirmation (P5-R15). A bias lets you act early. GIC and Muthoot gave entries that needed a bid "the moment the 9:16 [?] candle got over", and Anurag: "I would have missed this too, unless I had a stock bias here" (P7-R4 ~3:11:06). "If you have a bias, then obviously that bias takes your decision" (P6-R12). DD adds Chirag's warning: between 9:15 and 9:18 [?], "the more confirmation points we find [look for], the more difficulty there will be". With a bias or momentum in your favour, "you just look for something to place an order — nothing else" (DD P5-R25, P5-R26).

<a id="w9-9"></a>

**W9.9. Which Day-0 entries are not taken?**
*Taught.*
- **Oversized gaps.** Thyrocare at ~15.6–16%: "not much point in tracking it" (Avinash, MC P6-R1 ~2:30:51). Keep ~3–10%. A stock that opens at the 20% circuit shows on the list, "but you're not taking that now" (P6-R45).
- **Huge rejection bars.** Thyrocare's low-cheat or above-the-green-bar entry: "the rejection here is too big" (P6-R11).
- **Extended against the ADR.** Muthoot: "the prior move, [and the move] in the first candle itself, is quite high compared to the ADR", so the stop is too wide. Skip even a pullback "unless it consolidates for a long period of time" (participant, P7-R10, P7-R11).
- **Runaways** with no pause (P4-R29; → W9.10).
- **Dead tiles.** If a name goes "completely out of action", watch ~3 minutes, then remove it from the tile (P6-R4).
- **Illiquid names** (P5-R56).

Caveat: Anurag later called the Muthoot skip a "mini bias": "even in Muthoot an entry was forming" (~3:18:22; MC inconsistency #11).

<a id="w9-10"></a>

**W9.10. "Missed is missed": what if the stock runs away without you?**
*Taught (conflict).* Let it go for the day. Anish: "When I talk to Anurag I say, 'Missed is missed.' Earlier I used to be like, 'I'll go anywhere in the day and take it.' Now… if I don't get it at the right time, ignore it for the day" (MC P5-R28 ~2:09:35). He ties it to fewer attempts on a prop desk with client money. Shubham and Priyanshu accept that a strong opener "can run away" (P4-R29). Missing early entries is normal without a bias (P7-R4). What remains is the EP "family" of later entries: follow-through, EP pullback, failure reset and re-entry (→ S13). DD differs. Anurag: "Just because I've missed the five, ten and fifteen minutes doesn't mean I missed the next six hours", so keep looking from 9:30 (DD P2-R33). Expect to miss five or six straight green 1-minute bars after the open (DD P5-R2). Priyanshu's own Waaree RTL trade was a later breakout (MC ~1:37:29; see Q317, Q336).

<a id="w9-11"></a>

**W9.11. Which order type carries the trigger, and what do exchange rules allow?**
*Taught + Inferred + India fact.* The speakers say "bid", "limit order… around the first bar's high" (MC P4-R30, P4-R31) and "placing it at the day high" (P6-R2). The notes call the last one a buy-stop. The intent is to buy only when the price rises through the level. Inferred: a plain buy limit placed above the current price is marketable and fills at once, below your level. A trigger needs a stop-type order (trigger plus limit) or a broker's conditional order (see Q449). India fact: NSE's regular pre-open excludes stop-loss orders, so a trigger order can't sit in the auction. Order types and conditional triggers differ by broker; Kite, for example, documents orders and GTT separately ([IN-SESSION](../answers/india-market-reference.md#sessions), [IN-BROKER](../answers/india-market-reference.md#broker-adapters)). Vishwa's open entry is a pre-open order. Market orders are accepted only from 9:00 to 9:05, and all matched orders fill at one equilibrium price (see Q959, Q962). Check your broker's current documentation.

<a id="w9-12"></a>

**W9.12. Should the order be placed in advance?**
*Taught + India fact.* Yes, where you can anticipate the trigger. Anurag on Jibin: "wherever he is putting his limit orders, [it's] I think in anticipation of where it's going to trigger". Jibin: "All of them, of course, didn't work out that well" (MC P4-R35 ~1:40:33). The time argument: at 9:17 you can't "calculate your position size and enter the bid within that 1 minute". Hence flat mathematics (P4-R33; → W10.9), and a bid placed "the moment you've seen this bar" (P4-R34). DD adds the number: a manual entry at 9:16–9:17 takes about 15–30 seconds, so typing it at 9:16 means missing it. Place the order in advance at the trigger level (DD P4-R41, P5-R1). India fact: stop-loss orders are not accepted in NSE's regular pre-open, so a trigger order is for the continuous session ([IN-SESSION](../answers/india-market-reference.md#sessions)).

<a id="w9-13"></a>

**W9.13. How volatile are the first 5–10 minutes, and how does that shape the trigger?**
*Taught.* Very. Waaree RTL "was very volatile in the first five to 10 minutes", and the 1-minute chart was used only "to get in at a precise entry" (MC P4-R28 ~1:48:48). Time-optimised bidding pays off "in those 5 to 10 minutes" (P4-R34). In the peak-day replay, entries and stops are done "in real time, within the 5 minutes" (P7-R13). With 8 tiles, "two or three would already have gone out in your first two to four minutes" (P7-R23). Persistent and Waaree RTL were both entered "within the first 10 to 15 minutes" (P6-R17). The first half hour carries "the bulk of the volumes" (~3:23:57). Day-0 stop-outs come "within the first hour", and enthusiasm fades after ~11:00 (P6-R19, P6-R20). So the order must be ready before the setup bar closes, and the size must already be worked out. DD: buy with the institutions in the first 1–5 minutes; many EPs resolve in 5–15 minutes (DD P3-R12, P4-R14).

<a id="w9-14"></a>

**W9.14. What were the peak-day entries: BDL's "perfect ORB" and Ashapura's "aggressive entry"?**
*Taught (conflict).* On the peak day ("the 14th", month unstated), BDL was "like the perfect opening range breakout that has happened till now", and Priyanshu or Aditya had taken it (MC ~3:14:10). With GIC [?] and Ashapura there were "three entries till now", but Anurag took only Ashapura and BDL because his margin was full (P7-R7, ~3:15:11). The stops were Ashapura at ~₹664 with "a 2% stop loss, ₹12–13", and BDL with "a ₹30 stop loss" (P7-R14). Of a participant's Ashapura entry Anurag said: "This is actually a very aggressive entry… but a good run, if you are aware" (P7-R12). BDL's stop went to cost and it stopped out "at cost, or else below cost". Ashapura "just survived" (~3:20:24–3:21:24). Chirag's lesson, as Anurag repeats it: "the entry has failed, but your stock has not actually failed" (P7-R19; → S13). Open point: a ₹30 stop described as the same as 2% implies BDL near ₹1,500, which doesn't fit the ₹320 → ₹314 example (MC inconsistency #14).

<a id="w9-15"></a>

**W9.15. Why take the Day-0 entry at all, if conviction comes later?**
*Taught.* Niranjan asked whether, with conviction coming later, you can ever hold a magnitude portion from Day 0. Anurag: "No, but Day 0 gets you in at a very early stage" (MC ~3:29:04). He lists what it gives:
- **The earliest entry:** "this is the point where you and the institutions are in sync. This is the earliest point of a Stage 2… You can't have a better entry than this" (P7-R37 ~3:30:05).
- **Two buffers:** "I am able to pyramid a lot more at a lower cost", and to hold through "the many pullbacks" (P7-R38).
- **Liquidity:** "a very liquid day… you can't have a better day than this to build size" (P7-R39).

On his marked chart, a strong first entry let him hold when a second pyramid pulled back to his cost (P7-R40). DD adds "the bottom of the pole" and liquidity as the real limit on size (DD P1-R16, P1-R17; see Q895).

<a id="w9-16"></a>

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

---

<a id="s10"></a>

## S10. Initial stop and position size

**When:** Plan the stop and quantity before order submission, including conditional entries. Reconcile and protect confirmed fills promptly under the broker method and specified incident timeout; the historical “within five minutes” is not an allowed protection delay.
**Taught by:** Anurag, Shubham and Anish (MC Part 4 [~1:40:33](https://www.youtube.com/watch?v=okLjHxgiDqE&t=6033s)–1:44:37); Anurag, Avinash and Priyanshu (Part 6 [~2:31:53](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9113s)–2:33:56, ~2:39:06); Anurag (Part 7 [~3:15:11](https://www.youtube.com/watch?v=okLjHxgiDqE&t=11711s)), answering Niranjan (Part 7 [~3:24:59](https://www.youtube.com/watch?v=okLjHxgiDqE&t=12299s)–3:26:01).
**Inputs:** Selected entry/stop variant, maximum permitted fill, invalidation, valid ticks, adverse execution allowance, cost model, mandate budgets, cash/positions/working orders, liquidity and stress capacity.
**Output:** Validated invalidation, maximum fill, constrained quantity and atomic cash/risk reservation; then an order intent, reconciled fills and confirmed valid protection. S11 manages only the verified exposure.
**Advance if / Reject if:** Advance only when the selected stop variant and every cash, cost, liquidity, event and portfolio constraint passes. Missing required values → watch-only. For a structural-stop variant, a stop beyond its permitted width means wait or skip; a flat stop or wider-stop entry is a separately selected variant, not an improvised fallback.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

The stop is 2% or tighter, and its width is set by how tight the entry is. It goes at a bar low, at the day low if that is close enough, or at a flat 2%. Very high-priced stocks get rupee stops, and no buffer is added. Size is the risk budget divided by the stop (0.5% risk: 25% at 2%, 12.5% at 4%), worked out in advance. Avoid the "middle" stop: be tight with big size, or deep with small size by design.

<a id="w10-1"></a>

**W10.1. Where does the initial stop go?**
*Taught (conflict).* The options named, by case:
- **Flat 2% below entry:** Shubham's default, "roughly about ₹25" on ₹1,231 (MC P4-R37 ~1:44:37); "a 2% stop loss, ₹12–13" on Ashapura's ~₹664 (P7-R14 ~3:15:11).
- **The third bar's low (~2%)** in Waaree RTL, "where… the post-pullback demand is coming in"; it fails if "a strong supply" comes in (P4-R38).
- **The day low:** ~4% in Waaree RTL, too wide (P4-R36); ~1.5% in Persistent, where the group used it (P6-R3).
- **The second bar's low:** Priyanshu on Persistent (P6-R3).
- **The gap low** as a trader's deep stop: ₹1,178 in Waaree RTL (Vishwa, P5-R35).
- **A rupee stop** for very high-priced stocks (→ W10.7).

What ties them together: whichever level gives 2% or less (P7-R29). DD differs on the day low: never use it, because it sits 4–6% away; anchor on the breakout-bar low instead (DD P5-R6, P5-R9; see Q820, Q837).

<a id="w10-2"></a>

**W10.2. How tight should the stop be?**
*Taught.* 2% or less. Niranjan asked whether Anurag uses a fixed 2% when the first 1-minute bar spans more than 2%. Anurag: "2%, or if I can take it lower. We actually started with 4 or 5%. Gradually it started going down, because our entries became tighter… So a tight stop loss is more a function of a tight entry" (MC P7-R29 ~3:24:59). On Persistent: "even a 1.5% stop loss was sufficient, because the stock did not need a 2% stop loss" (~3:26:01). In the replay, "even if you had kept even a 1% kind of stop loss, you would not have been taken out" (~2:39:06), and a participant took it with "1.25 or 1.5" (~2:33:56). On a large cap, 2% "would at times have been an overkill" (P6-R6). DD agrees: Anurag's stops are "at most 1.5 to 2%", and Chirag uses ~1.5% (DD P5-R5, P4-R24).

<a id="w10-3"></a>

**W10.3. What if the first 1-minute bar is wider than 2%, as on a high-ADR stock?**
*Taught + Inferred.* Don't widen the stop to fit the bar. That was Niranjan's exact case, and Anurag's answer stayed "2%, or if I can take it lower" (MC P7-R29 ~3:24:59). Inferred from the sources: the wide first bar is then not your anchor. The choices are:
- wait for a tighter structure, such as Waaree RTL's pause in minutes 2–4 and its third-bar low (P4-R29, P4-R38);
- use a flat 2% stop off the entry, accepting that it isn't at a chart level (Shubham, P4-R37);
- skip, if the first-candle move is large against the ADR (P7-R10).

Anish's answer to the same uncertainty was half size on the wide stop (→ W9.16, W10.11). What the sources rule out is a stop between those choices (→ W10.5).

<a id="w10-4"></a>

**W10.4. When is the day low the right stop?**
*Taught (conflict) + Inferred.* When it falls inside the bracket. Persistent's red first bar spanned ~1.5%, so the day low gave a 1.5% stop, and the group preferred it to the second-bar low: "the day low would have been better" (MC P6-R3 ~2:31:53). Waaree RTL's day low was ~4% away: "your size will become very small in that" (P4-R36 ~1:41:34). Anurag also rejects going a little below the day low for safety: "if this is going to run, will it even then cut the day low and come up? That may still take out your 2% stop loss" (P6-R9). DD differs: Anurag never uses the LOD, which is 4–6% away and "will completely destroy the math"; a healthy pullback shouldn't go that deep (DD P5-R6, P5-R8). Inferred comparison: MC's narrow day-low entry and DD's rejection of day-low stops are distinct variants. The narrow day-low example does not prove DD adopted an exception. Choose and test one explicit anchor rule.

<a id="w10-5"></a>

**W10.5. What is the stop "bracket", and why is there no "middle" stop?**
*Taught + Inferred.* A participant asked whether Anurag keeps one fixed figure, as he himself did with "a flat… 5% risk and a 2% stop loss". Anurag: "I keep a bracket in my mind" (MC P6-R5 ~2:32:55). That means 2% or tighter, fitted to the stock, not one number. The thing to avoid is "the middle stop loss, where it is neither protecting you for a deeper pullback, nor is it giving you a tight entry for a big size" (P6-R8 ~2:33:56). He ties it to the objective discussion: "magnitude-wise… conviction-wise: the bigger problem is the middle path." Size then follows the choice: "you scale your position also accordingly" (P6-R10). Inferred: choose one end, either tight with a big size, or deep with a small size, such as the ₹1,178 gap low at ~12% of capital (W10.10).

<a id="w10-6"></a>

**W10.6. Do you add a buffer on a low-ADR stock?**
*Taught.* No. Niranjan: on a low-ADR stock the first candle won't span 2%, so do you pad the stop out? Anurag: "No, I will keep it the tightest possible… Because if a Persistent, an Ashapura, has to work, right, it will work… So 1.5% [or] 2% really does not differ for me, then" (MC P7-R30 ~3:26:01). The reasoning matches DD: the best EPs "are immediate winners" and rarely trade much below your cost (DD P5-R10). A tighter stop buys a bigger size (MC P6-R10). The price is more shake-outs, which the sources accept (→ W8.11).

<a id="w10-7"></a>

**W10.7. When are rupee stops used?**
*Taught (conflict) + Inferred.* For very high-priced stocks. Anurag: "this quarter your Power India… and even the 3M that you took… those are stocks of ₹30 [read as ₹30,000-priced]… where we go to rupee-based stop losses" (MC P6-R7 ~2:32:55). Neither stop level is given, and "two ways" is unclear. In the peak-day replay a rupee stop also appears on BDL: "a ₹30 stop loss", described as the same as Ashapura's 2% (P7-R14). That implies a price near ₹1,500 (MC inconsistency #14). Inferred: at ₹30,000 one share is 3% of a ₹10 lakh account, so the stop and the quantity are naturally set in rupees and whole shares. DD differs: Chirag uses a fixed rupee stop of about 1.5% on every stock, for speed (₹10 on ₹600–700, ~₹4.5 on ₹300), and sizes as rupee risk ÷ rupee stop (DD P4-R24, P4-R25; see Q846).

<a id="w10-8"></a>

**W10.8. How much is risked per trade, and how is the size worked out?**
*Taught (conflict) + Inferred.* 0.5% of the portfolio in the masterclass example, with position % = risk % ÷ stop %. Anurag on Waaree RTL: "if you take, say, a 0.5% kind of a risk, and you take a 4% kind of a stop loss, your size will reduce to roughly about 12 to 13%". A 2% stop gives "a reasonable amount of size", the 25% that recurs later (MC P4-R36 ~1:41:34). The captions say "5%", and only 0.5% fits the arithmetic (MC inconsistency #8). A participant's "flat… 5% risk and a 2% stop loss" (~2:32:55) is probably the same mishearing. A tighter stop gives a bigger size: on Persistent you "could easily have built anywhere between 20 to 35%" (~2:39:06). Inferred table at 0.5% risk: 4% → 12.5%; 2% → 25%; 1.5% → 33%; 1% → 50% (see W10.16 for a cap). Anurag's own risk percentage is never stated (see Q418, Q420).

<a id="w10-9"></a>

**W10.9. What is "flat mathematics"?**
*Taught + Inferred.* Working out the size in advance from a fixed stop, so that no arithmetic happens inside the trigger minute. Anurag asked: at 9:17, "would you have so much time to actually calculate your position size and enter the bid within that 1 minute?" Shubham [?]: "Not exactly. So I just do, like, flat mathematics" (MC P4-R33 ~1:39:31). Inferred: with a flat 2% stop and 0.5% risk, every position is ~25% of capital, so quantity = 25% of capital ÷ price. DD adds Chirag's version: a fixed ~1.5% rupee stop for speed, and mental maths in place of an exact quantity calculation, e.g. ₹10,000 ÷ ₹10 = 1,000 shares (DD P4-R24, P4-R25, P3-R25). The table to prepare is in Not answered below.

<a id="w10-10"></a>

**W10.10. What does this look like in rupees on a ₹10 lakh account?**
*Inferred.* Risk = 0.5% × ₹10,00,000 = ₹5,000. Quantity = ₹5,000 ÷ the rupee stop, rounded down.
- **Waaree RTL, flat 2%:** entry ₹1,231, stop ₹1,206 (₹25) → 200 shares, ₹2,46,200 (24.6% of capital).
- **Waaree RTL, gap-low stop:** ₹1,178 (₹53, 4.3%) → 94 shares, ₹1,15,714 (11.6%), risk ₹4,982.
- **Ashapura, 2%:** ~₹664, stop ₹651 (₹13) → 384 shares, ₹2,54,976 (25.5%), risk ₹4,992.
- **A Persistent-type 1.5% stop** → 33% of capital (₹3.33 lakh). At 1% → 50% (₹5 lakh), above the cap proposed in W10.16. Persistent's price isn't given in the sources.
- **A ~₹30,000 stock with a ₹450 rupee stop (1.5%)** → 11 shares, ₹3.3 lakh (33%), risk ₹4,950 (see Q846).

These are frictionless illustrations before caps. They ignore slippage and charges (Q419); the Ashapura and high-priced examples also exceed the proposed 25% cap. Actual quantity must satisfy all constraints, not just the risk division; see operating guide §5 for a cost-aware example.

<a id="w10-11"></a>

**W10.11. How do a scale-in and a half position change the risk?**
*Taught (conflict) + Inferred.* Half size on a double-width stop leaves the planned risk unchanged. Anish's first lot is ~12.5%, sized off the ~4% day-low stop. Anurag: "your initial size is 12½%; your actual risk is not 0.5%, it is 0.25%" (heard as "5%" and "25"), i.e. 12.5% × the ~2% where the trade was really invalidated (MC P4-R39 ~1:42:35). Anish answered "Is that so? No, no", and Anurag later summarised the first lot's stop as the day low (~1:47:43). Inferred: with that stop at the day low, the first lot's planned risk is 12.5% × 4% = 0.5%. It is 0.25% only if you exit at the 2% invalidation (see Q428). The second 12.5% carries its own risk to the breakout low, a level that needs the chart (→ W11.14). Vishwa's "half position with a 4% stop loss" also risks 0.5%, the same as full size at 2% (P5-R3).

<a id="w10-12"></a>

**W10.12. Does a hybrid or magnitude objective change the stop and the size?**
*Taught + Inferred.* Yes. With a bias you may keep the original stop instead of trailing to cost (Shubham; Anurag: "you could very well have kept it there", MC P5-R24 ~2:08:35). A trader's deep stop for a held Waaree RTL was the gap low, ₹1,178. It is a bet "that the pullback that comes won't be deep enough and won't be sharp enough, and the MAs will catch up", and it was still hit on the spoken "Day 3" (P5-R35 ~2:12:36). Carrying on Anish's desk means accepting "the whole stop loss" (~2:08:35). Inferred: a deep stop at 0.5% risk means roughly half the size (W10.10), and the "middle stop" warning applies: deep with small size, or tight with big size, never in between (P6-R8). A velocity trade uses the tight end of the bracket at full size (P4-R37).

<a id="w10-13"></a>

**W10.13. How precise should the stop-order trigger be?**
*Taught + India fact.* Not hyper-precise. The masterclass case is Aditya's "1219.15" [?] on Waaree RTL's trailed stop. Anurag: "Why do you need to keep it so precise?" A level like 122x can be hit while 1219 isn't, and "people get shaken out a lot in this" (MC P4-R50 ~1:51:50–1:52:52; → W11.8). The same lesson applies to the initial stop: put it at a level the stock shouldn't revisit if the trade is working, not at the exact paisa. India fact: the tick size comes from the security's tier for the date. If the date-specific tick were ₹0.10, 1219.15 would be invalid; that conditional calculation cannot establish what was said in a 2025 replay. Keep both caption interpretations uncertain until the historical tick and audio/chart are checked (see Q974).

<a id="w10-14"></a>

**W10.14. When is the stop order placed, and what protection does it give?**
*Taught + India fact + Inferred.* Stops are set "in real time, within the 5 minutes" of the entries (MC P7-R13 ~3:15:11). DD gives the mechanics. With ICICI, Anurag places the stop order only after the buy fills, because placing both together blocks margin twice. A broker that attaches a flat % stop after the fill (Zerodha, per Aishwarya [?]) lets you enter it directly (DD P5-R3, P5-R4). India fact: NSE's regular pre-open excludes stop-loss orders. Stops do not carry into the closing auction session as ordinary protection; at NSE that session currently covers cash stocks with derivatives, 15:15–15:35, with revised timings scheduled from 7 December 2026 ([IN-SESSION](../answers/india-market-reference.md#sessions)). Exchange stop orders and broker conditional triggers (e.g. Kite's GTT) are different mechanisms ([IN-BROKER](../answers/india-market-reference.md#broker-adapters); see Q401, Q402). Inferred: until the stop is acknowledged, the position is unprotected.

*Inferred — operational application:* use a verified broker capability matrix rather than the speakers' platform anecdotes. On partial fills, protect confirmed residual quantity and reconcile remaining entry/protection. On timeout, query order/trade state before retrying. Do not duplicate the entry or full-size stop. A triggered stop-limit may remain unfilled; an acknowledged conditional trigger does not guarantee an exit (agent contract §6).

<a id="w10-15"></a>

**W10.15. What is the gap risk on a position you carry?**
*India fact + Inferred.* A carried stop does not guarantee the opening exit price (see Q961). Stop-loss orders can't sit in the pre-open, so an overnight gap below your stop is not guaranteed an exit at that stop. An auction exit requires a separate supported order; an ordinary stop can act only in a permitted session and may still fail to fill ([IN-SESSION](../answers/india-market-reference.md#sessions)). Inferred arithmetic: a 25% position that opens 10% below the entry loses 2.5% of capital, five times the 0.5% plan. A 6% gap down on the same position costs 1.5%. The sources don't discuss this. Their carry stops are the original stop and the gap low (MC P5-R24, P5-R35), and most Day-0 trades shown had been trailed to cost before the close (P6-R20). The carry decision itself is in S12.

<a id="w10-16"></a>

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

---

<a id="s11"></a>

## S11. Day-0 in-trade management

**When:** From the fill to the close of the gap day (Day 0). In the Waaree RTL replay the bid went in between 9:16 and 9:17 IST; most management decisions are over by about 11:00.
**Taught by:** Anurag with Shubham, Anish and Aditya (MC Part 4 [~1:44:37](https://www.youtube.com/watch?v=okLjHxgiDqE&t=6277s)–1:56:41); Akshat, Niranjan, Shubham and Anurag (Part 5 [~2:05:32](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7532s)–2:09:35); Avinash and Anurag (Part 6 [~2:37:03](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9423s)–2:43:54); Anurag and Anish (Part 7 [~3:15:11](https://www.youtube.com/watch?v=okLjHxgiDqE&t=11711s)–3:22:27 and [~3:29:04](https://www.youtube.com/watch?v=okLjHxgiDqE&t=12544s)–3:30:05). The deep dive adds Anurag's and Chirag's trailing rules.
**Inputs:** each filled position (entry price, quantity, initial stop and R from S10); the objective tagged before entry (velocity, hybrid or magnitude, from S8); the live 1-minute chart (first bar, trigger and breakout bars, latest 1-min swing low, the 1-min 10 MA); the previous close and the stock's price band; margin in use; the other live tiles.
**Output:** Reconciled exposure, fills, protection and exit intents, each with reason and time; adds have fresh S8–S10 checks. Still-open positions face S12 checks before the applicable session cut-off.
**Advance if / Reject if:** Apply the predeclared management and incident rules. A stop crossing creates an exit condition, not proof of a fill. Carry eligibility requires S12; new adds/re-entries must fit remaining event and portfolio budgets.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Once filled, the trade is managed by the objective set before entry, not by feel. With no stock bias, the velocity style trails tight on the 1-minute chart (under the swing low, then under the breakout bar, then cost-plus) aiming for a stop near cost by about 11:00, which does not eliminate capital risk; it scratches many trades, like Waaree RTL, and keeps the ones that never come back, like Persistent. Part 7 adds the refinement Anurag endorses: raise the stop only after a pullback is reclaimed and trail just under it, which is what BDL lacked, though this pulls against the 11:00 rule. Some biased hold examples retain the original stop; Shubham's magnitude example omits partials, while hybrid partials remain unspecified. (Day numbering: the speakers call the gap day "Day 1" in these replays; here it is Day 0.)

<a id="w11-1"></a>

**W11.1. Once filled, what are the risk steps, in order?**
*Taught.* Anurag lists three, once "our risk is on in the trade" (MC P4-R46 ~1:48:48–1:49:48):
1. Watch for "the selling pattern".
2. "If in between you have to make an adjustment", decide how to adjust the stop.
3. As Anish said, decide "how do you have to pyramid", and how you manage "risk within the pyramid".

His rider: this is "a very minute time frame" that "may be subject to a lot of noise", so decide how much rejection you need before acting (P4-R45). Steps 1 and 2 are W11.2–W11.11 below; step 3 is W11.13–W11.14. (see Q822)

<a id="w11-2"></a>

**W11.2. What is the stop protecting, and when is raising it "too early"?**
*Taught.* Raise the stop only at "an optimum point where your thesis of buying here is failing" (MC P4-R41 ~1:45:40). The thesis has two legs: context (good results, a good gap context) and price action ("a good contraction", then "the perfect bar, which actually validated your entry") (P4-R42). On the bars right after the Waaree RTL fill, Shubham said "Not here", "Too early, as of now", "Still no". Anish adds a floor: don't move to cost while price is so close that "if one drop comes, it will blow straight through… it's too close to the stop loss now" (P7-R15 ~3:16:16). DD adds Anurag's yardstick: a healthy pullback after entry "should not be as deep as the LOD" (DD P5-R8 ~1:54:30). (see Q822, Q499)

<a id="w11-3"></a>

**W11.3. What counts as a selling pattern, and what is only 1-minute noise?**
*Taught + Default (test).* "Selling pattern" is never defined. What is taught:
- The 1-min chart is only for a precise entry in a stock "very volatile in the first five to 10 minutes"; "many a time, 1 minute can also be noise" (MC P4-R28, P4-R45 ~1:48:48).
- A small breakdown bar after entry calls for being "a bit cautious, in terms of if I need to take an early exit", not for an exit (P4-R47 ~1:49:48).
- How much to tighten "depends on how big the reversal is, and the context" (P4-R48).
- DD adds: if a post-entry pullback fails, "the stop-out chance is very high"; losing the breakout or trail level after a move up "invalidates the whole EP theory" (DD P5-R11, P5-R15 ~1:55:32–1:56:37).

Default (test): count as selling only a 1-min close below the breakout bar's low, or a lower high followed by a break of the pullback low. A single red bar that holds the breakout bar's low is noise.

<a id="w11-4"></a>

**W11.4. In the velocity style, what is the trailing sequence, and what triggers each step?**
*Taught.* Shubham's sequence on Waaree RTL, which Anurag says "most of us would have played" (MC P6 ~2:39:06):
1. A green bar breaks the recent high (1243): stop to just below "the recent swing, the one-minute swing" low (P4-R49 ~1:49:48–1:51:50).
2. About 1R [?] in profit: stop to just below the low of the breakout bar, though that is "slightly below your cost" (P4-R51 ~1:52:52–1:53:53).
3. "It's extended a bit" and "might show a pullback now": stop to cost-plus (P4-R52 ~1:53:53).

From then on, "you're risking only your profits… None of your capital is on the line" (~1:54:54). Each step is set off by a price event, not by the clock. The cost-plus amount is never stated. (see Q545, Q551)

<a id="w11-5"></a>

**W11.5. How did Avinash trail Persistent, and how did it work out?**
*Taught.* Avinash bought above Persistent's red first bar with a 1.5% stop (MC P6-R2, ~2:37:03). Two steps:
1. Stop below the breakout bar, "still not at cost", because "it can give a pullback near the moving average, the 1-minute 10 or so" (P6-R15).
2. Breakeven "after the high of the red bar that comes next after the breakout bar gets crossed" (P6-R16 ~2:38:04).

Anurag: "you're playing it the same way Shubham was playing it." Result: Persistent "never even troubled you, even for 1 minute"; even a 1% stop would have survived, and a 20–35% [?] position could have been built (~2:39:06–2:40:09). The same process scratched Waaree RTL, so don't judge it by the outcome (P6-R17; → W8.13). Expect most such trades to end at "a minor loss or at breakeven" (P6-R18; outcome mix → W8.12). Whether the "10" is simple or exponential is not stated. (see Q839, Q841)

<a id="w11-6"></a>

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

<a id="w11-7"></a>

**W11.7. Was the breakout-bar step triggered at "1R" or after "one hour"?**
*Taught + Inferred.* The captions say "one hour" (MC P4 ~1:52:52). The notes read it as 1R [?], and the exchange supports that: Anurag asked "Can you measure how much it has gone from the—", Shubham asked "From where shall I take it — the entry?", then said "it has exceeded 1…". So it is a distance from entry, not a clock time (P4-R51; open questions, Part 4). If R is the ₹25 stop, 1R is about ₹1,256 (Inferred). DD supports R-based steps: Chirag moves the stop to cost or cost-plus once an EP trade "moves 1R in your favour" (DD P4-R16 ~1:39:38). Keep "1R [?]" on any rule built on this step. (see Q826)

<a id="w11-8"></a>

**W11.8. How precise should the trigger of a trailed stop order be?**
*Taught + Default (test).* Not hyper-precise. For the ₹1,219 stop, Aditya would enter "1219.15" [?] (or trigger 1219, limit 1215), because "sometimes it touches a little and goes back up", and with a big position "even a little bit makes a difference" (MC P4-R50 ~1:51:50). Anurag: "Why do you need to keep it so precise?" A level like 122x can be hit while 1219 isn't. Aditya: "22 will get hit but 19 won't get hit… I guess I'll have to keep it loose then." Anurag ("People get shaken out a lot in this") promised to "come back to this" and never did (MC overview, Gaps). Default (test): specify tick-valid trigger and limit prices from the chosen invalidation and broker support, with execution allowance included in sizing. Record triggered-but-unfilled stops. The ambiguous example does not establish a universal 0.5–1% limit offset. (see Q825)

<a id="w11-9"></a>

**W11.9. When should the stop go to cost: by about 11:00, or only after a pullback is reclaimed?**
*Taught (sources conflict) + Default (test).* Both positions are Anurag's (MC inconsistencies #9):
- Time-based: the Day-0 stop-out "is always going to happen within the first hour"; "after 11 o'clock most of the enthusiasm is off", and by then "you need to be in a position where… you have no capital at risk" (MC P6-R19, P6-R20 ~2:41:10).
- Structure-based: BDL failed "only because we raised our stop loss too tight". Better to "wait for the pullback, and let that pullback get reclaimed" (P7-R19, P7-R20 ~3:19:24), as Anish did by waiting for Ashapura to cross ₹710 (P7-R16).

DD differs again: Anurag's "win-rate hack" goes to cost-plus "as fast as possible" (DD P4-R32); Chirag moves at 1R, chosen from data within 1R–3R (DD P4-R16, P4-R20). Default (test): compare separate fast-cost and reclaimed-pullback policies on identical entries. Specify the chosen rule and any time override before entry; the earlier proposal combining a reclaim with an 11:00/1R override is an additional unvalidated variant. Compare net returns, drawdown and missed winners, not scratch count alone. (see Q500, Q858)

<a id="w11-10"></a>

**W11.10. What is the refined trail after a reclaim, and how did Ashapura play out on Day 0?**
*Taught.* Raise the stop only after the stock has pulled back and reclaimed the pullback, then trail it just under that pullback, not to cost (MC P7-R16, P7-R20). "The moment that pullback gets reclaimed, that is the strongest indication that the demand is sustaining" (P7-R21). Worked example: "if at 320 your stop loss was moved to the 314 region, it would have stayed there", after it "regained 320" (~3:19:24–3:20:24; the stock is heard as "DEPL", probably BDL). Ashapura on the 14th: entry ~₹664 [?], "a very aggressive entry… but a good run, if you are aware" (P7-R12); a 2% stop, "₹12–13" (P7-R14). Anish would go to cost "only if it now crosses 710" (P7-R15 ~3:16:16). Anurag: "this has literally gone to the moon" (probably Ashapura [?]); on the higher timeframe, "Ashapura just survived. And see where the actual reclaim of it happened" (~3:21:24). (see Q857)

<a id="w11-11"></a>

**W11.11. What happened to BDL, and what is the lesson?**
*Taught.* BDL looked "like the perfect opening range breakout" (MC P7 ~3:14:10). It was one of the two positions margin allowed, with "like a ₹30 stop loss" (P7-R14 ~3:15:11). The stop was then raised: "BDL had come to cost", and it stopped out "at cost, or else below cost… just around that" (~3:17:20, ~3:20:24). Quoting Chirag: "the entry has failed, but your stock has not actually failed… We failed here only because we raised our stop loss too tight" (P7-R19 ~3:19:24). Higher-timeframe verdict: "BDL fails" (~3:21:24). Lesson: wait for a reclaimed pullback before raising (W11.10); treat an over-tight stop-out as a re-entry case (→ W13.9). Open point: a ₹30 stop that is "the same" as 2% implies a ~₹1,500 stock, which doesn't fit the ₹320 → ₹314 example if "DEPL" is BDL (MC inconsistencies #14). (see Q858)

<a id="w11-12"></a>

**W11.12. What timing facts shape Day-0 management?**
*Taught.*
- The first 5–10 minutes are very volatile, which is why entries use the 1-min chart (MC P4-R28 ~1:48:48).
- Waaree RTL and Persistent were both entered "very tight within the first 10 to 15 minutes" (P6-R17 ~2:40:09).
- Day-0 stop-outs come "within the first hour"; "after 11 o'clock most of the enthusiasm is off" (P6-R19, P6-R20 ~2:41:10).
- "Most of your action got over within the first hour"; once the stops are up, the only risk is "a late pullback and you getting stopped out at cost" (P7-R25 ~3:22:27).
- Waaree RTL's cost stop was hit "within, say, the next two hours" (~2:40:09).

DD adds: feedback arrives "by 9:45–10:00", which is why fast stop-raising suits EPs (DD P4-R34 ~1:48:04). (see Q497)

<a id="w11-13"></a>

**W11.13. When and where do you pyramid on Day 0, and how much room must be left?**
*Taught + Inferred + India fact.* Anurag's Day-0 add point is a bounce from "a decent pullback" near the highs, which gives "a revalidation of the demand that came in in the first five minutes" (MC P4-R43 ~1:46:41). The room check: Waaree RTL was "8 to 9% up" from the previous close, with "about 11 to 12% more buffer left for the day… That is enough buffer to pyramid" (P4-R44). A strong Day-0 entry lets Anurag "pyramid a lot more at a lower cost" (P7-R38 ~3:29:04). The "shakeout on a 10" add is a later, daily-chart add (→ W12.12). DD adds: the break of an intraday flag after the first move is a pyramid point, one Anurag missed in a replay (DD P5-R12 ~1:55:32). Inferred: 8–9% plus 11–12% assumes a ~20% band. India fact: read the security's actual upper limit from exchange data before counting room. (see Q965, Q513)

<a id="w11-14"></a>

**W11.14. How did Anish scale in, and what stop did each tranche carry?**
*Taught + Inferred.* Anish (prop desk) sizes the first entry off the wide day-low stop (~4%), so about 12.5%, then adds to his "actual position size", 25%, at the pyramid point, "where I know that the initial gap has been confirmed" (MC P4-R39 ~1:42:35, ~1:47:43). Each tranche keeps its own stop. Anurag's summary: "your first entry came in here with a day-low stop loss; the second entry came in here with a breakout-low stop loss" (Anish: "the second candle's range"; the level is heard as "125 125" [?], so it needs the chart). Anurag noted the first tranche's real risk is 0.25%, not 0.5%; Anish half-disputed it. His verdict: "Alternative trading. I don't do it, but nice." Inferred: after the add, the worst case is both tranches hitting their own stops, which can exceed the 0.5% budget unless the first stop is raised. (see Q821, Q517)

<a id="w11-15"></a>

**W11.15. How do you manage several Day-0 positions at once?**
*Taught.*
- Margin allows only "three to four bids… in a day"; on the 14th Anurag was "already full on margin" and took only Ashapura and BDL (MC P7-R7 ~3:12:07, ~3:15:11).
- Stay with what you hold: "because we only have positions for two stocks, we are still staying with them". GIC, the third candidate, wasn't taken; it "would be dangling" (P7-R17 ~3:18:22). Judge that choice on "the 9:20 context" (P7-R18).
- Anurag calls a stop-at-cost position "risk-free" and says "your attention is not going to go on it"; those words are source teaching, not a guarantee of execution (P7-R22 ~3:21:24).
- On a real day, pullbacks in older EPs and existing positions also take attention (P7-R24).
- Six to eight Persistent-like winners a quarter, taken with size, use the whole margin (P6-R21 ~2:41:10).

(see Q859, Q860)

<a id="w11-16"></a>

**W11.16. What does "risking profits rather than risking capital" mean in practice?**
*Taught.* With no stock bias, Anurag and Shubham "don't want to risk capital, because we don't have a reason to"; they are "more comfortable risking profits rather than risking capital" (MC P5-R23 ~2:08:35). In practice the stop goes to cost-plus once the trade has run, so a reversal costs only open profit: "now you're risking only your profits… None of your capital is on the line" (P4-R52 ~1:54:54). Shubham's reason: "not all of these moves will work in my favour", so he keeps "the ones that… don't come back to the point where I entered. And I take many such trades" (P5-R22). The cost, per Akshat: without the move to cost, "as of the end of the day he would still be in the trade" (~2:05:32). DD extends it to scaling up: small capital risk, "very large profit risk"; "manage like a day trader, but hold it like a positional trader" (DD P5-R38, P5-R39 ~2:16:37). (see Q827)

*Inferred — operational qualification:* the capital-versus-profit distinction assumes exit near the stop. Both open gains and original capital remain exposed to gaps, slippage and failed execution; current-equity giveback is a separate risk metric. Stop-at-cost positions retain exposure and incident monitoring (agent contract §§5–6).

<a id="w11-17"></a>

**W11.17. If you came in with a bias, or a hybrid or magnitude objective, what changes on Day 0?**
*Taught.* Keep the original stop instead of trailing to cost. Shubham, on review: "If I had to trade it differently, I would probably not have raised my stop loss." Anurag: "you could very well have kept it there" (MC P5-R24 ~2:08:35). Niranjan [?] held Waaree RTL through the day only "because I had a strong bias" from its earlier EPs, its "choppy by nature" daily structure and its "two-day prior move also, an up-move" (P5-R17–R19 ~2:05:32–2:06:34). The mismatch to avoid is trailing velocity-tight and then holding as a hybrid (P6-R27). Choosing the objective, and what each implies, is W8.3–W8.4. (see Q830)

<a id="w11-18"></a>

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

---

<a id="s12"></a>

## S12. Carry decision, Days 1–5, and exits

**When:** Before the applicable Day-0 session/broker cut-off, then at each defined management event. Daily-close signals become actionable only after receipt; holds may extend beyond Day 5 under a specified policy.
**Taught by:** Shubham (MC Part 4 [~1:55:56](https://www.youtube.com/watch?v=okLjHxgiDqE&t=6956s)); Anish, Anurag, Akshat, Niranjan and Vishwa (Part 5 [~2:08:35](https://www.youtube.com/watch?v=okLjHxgiDqE&t=7715s)–2:12:36); Anurag, Mayank and participants (Part 6 [~2:42:10](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9730s)–2:52:55); Anurag with Niranjan (Part 7 [~3:27:01](https://www.youtube.com/watch?v=okLjHxgiDqE&t=12421s)–3:30:05). The deep dive adds hedging, trimming and the holding horizon.
**Inputs:** Current positions, protection/order state, predeclared carry branch, timestamped price/range features, completed daily bars when available, funding and joint portfolio stress scenarios.
**Output:** A documented carry decision or exit intent, reconciled fills and residual exposure; later daily hold/add/exit decisions follow the chosen management version. No unexecuted signal is recorded as a completed exit.
**Advance if / Reject if:** Carry only if permitted before entry and current setup, funding, stress capacity and next-session protection checks pass. Day-trade-only positions follow the planned exit deadline; stop-at-cost or a named bias alone is insufficient. Adds return through S8–S10.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Carry eligibility is planned before entry and checked again before the session cut-off. The sources describe wider holds and fast trails, but do not specify a universal hybrid package. Shubham's magnitude example omits partials. Anurag builds conviction over the next three or four sessions from buyers paying up, holders not selling and strength against a weak market; his ideal path is a Day-1 cool-off and then strong Days 2–4. The masterclass teaches no profit targets: exits are stops, and the case record is mixed (DCB rewarded a carry, Waaree RTL's gap-low stop was hit two or three sessions after the gap (spoken "Day 3"; see W12.7), Ashapura nearly hit its stop before reversing). Day numbering: the speakers mostly call the gap day "Day 1" in these passages; every day below is converted to Day 0 = gap day.

<a id="w12-1"></a>

**W12.1. What decides whether a Day-0 position is carried overnight?**
*Taught.* The objective set before entry, not how Day 0 went. Holding for the next day "purely depends on the objective of your trade" (Niranjan; Anurag: "Correct", MC P7-R33 ~3:27:01). Anurag carries "if I'm biased as a fund manager, or as a magnitude player, or a hybrid player" (P6-R26 ~2:45:56). Anish classifies every trade as a day trade or a carry before entry, and never carries a failed day trade "on the fly [?]" (P5-R25, P5-R26 ~2:08:35; → W8.6). The trap is the mix: playing it "like a velocity trade and then holding it like a hybrid, we would have been stopped out" (P6-R27). A velocity trade still open at the close isn't addressed; W11.18 proposes a default. (see Q529)

<a id="w12-2"></a>

**W12.2. With what stop is a carried position held, and are partials taken?**
*Taught.* The examples retain the original stop or select a deeper stop before entry; Shubham's magnitude example omits partials. Hybrid partials are unspecified. Anurag to Anish: "Would you have carried it forward and taken the whole stop loss?" (MC ~2:08:35). On Waaree RTL he told Shubham "you could very well have kept it there" (P5-R24). A trader's deep stop is the gap-day low (Waaree RTL: ₹1,178, Vishwa), a bet that "the pullback that comes won't be deep enough and won't be sharp enough, and the MAs will catch up" (P5-R35 ~2:12:36). With a magnitude objective, "I wouldn't take a partial profit either" (Shubham, P4-R54 ~1:55:56). Don't trail a carry velocity-tight (P6-R27). DD calls its partial sale a hedge (W12.14); record the actual quantity reduction and realised P&L regardless of that label. Whether daily-level stops trigger intraday or on a close is never said. (see Q545, Q552)

<a id="w12-3"></a>

**W12.3. What at the Day-0 close supports a carry, and what argues against it?**
*Taught + Default (test).* For: a stock that "has not really declined after the initial gap-up. That in itself is a good sign" (DCB, MC P6-R25 ~2:44:55). Waaree RTL on 5-minute bars "was not really a weak action. It was just not as strong as the gap-up", so Anurag "would have carried" it as magnitude (~2:44:55). On the daily, being at the ATH and "clearing the highs" helps (P4-R53). Against: "no actual demand push" after the gap day, though that shows only in the next sessions (P6-R31). No close-location rule is taught; Mayank's close of "at least… 50% or above" was a question, not a rule (~2:46:40). Default (test): carry a hybrid or magnitude position only if it closes in the upper half of the day's range and above the breakout bar's low; after 50 carries, compare outcomes by close location (see Q530, Q531).

*Inferred — timing correction:* for a decision before continuous trading ends, use the latest available price and range as explicitly provisional features, not the unavailable final close. If the chosen rule needs the official close, decide only when it is received and simulate the next executable opportunity. Carry eligibility also requires funding, joint stress capacity and a next-session protection plan.

<a id="w12-4"></a>

**W12.4. What is the ideal path after Day 0, and what does a weak one look like?**
*Taught.* Anurag's ideal (MC P6-R32 ~2:47:43), converted from his "this was your first day; the second day is a cool-off… Day 3, 4, 5": the gap day (Day 0), a cool-off on Day 1, then "very strong actions" on Days 2, 3 and 4. "Someone who is putting money in on Day 3, 4, 5 [Days 2–4] has a lot more conviction than the guy who has put in money on Day 1 [Day 0]." A healthy chart has "two good bars" with "absolutely no sign of… selling or exhaustion", only "a very small profit booking" (P6-R30). A weak one has "no actual demand push" after the gap day: remove that day and there is "no demand thrust", stagnation rather than supply absorption (P6-R31). Two flags can differ; judge by "the demand which has come in after that" (P6-R34; flag tests → W13.5). (see Q844)

<a id="w12-5"></a>

**W12.5. When does conviction form, and what changes once you have it?**
*Taught.* For Anurag, over the three or four sessions after the gap. He "never had a stock bias"; he takes conviction "after it has had, say, three or four days, and from how I see it react after the gap-up" (MC P5-R30 ~2:10:35). Akshat: "not only on Day 0". In Part 7: "a lot more of my conviction comes from Day 2 to Day 5" (he calls the gap day Day 1 there, so Days 1–4 here), from "how the follow-through to Day 1 is" (P7-R35 ~3:28:03); "not always on Day 1. It's actually the follow-through" (P6-R35). He used to pre-set the objective instead (P7-R34; → W8.9). Once it comes: "If you are already in conviction here, the management would differ", and "if you have conviction, then have full conviction… Half-ass conviction is where a lot of trading systems actually break" (P5-R33 ~2:11:35; → W8.15). (see Q905, Q862)

<a id="w12-6"></a>

**W12.6. Which signals build conviction during Days 1–5?**
*Taught.* Buyers paying up, holders refusing to sell, and strength against the market. Anurag's last-quarter example, Ixigo [?]: a good context, results "not great", an upper circuit on the gap day, then "starting to get extended" (MC ~2:49:52). When "markets… had slightly started correcting", "see how the stock is reacting to it": that, not the gap context or the upper circuit, "built up the conviction" (P6-R36). Its two sources: "people have put in more money at a much higher price", and "the guys who are already at a profit of, say, 15 to 20% have decided not to sell" (P6-R37). "The conviction… needs to come from both sides" (~2:50:52). Two more events: a post-EP flag that reverses up before hitting the stop (P7-R36), and a highest close on "one of the highest volumes" after a reversal (P5-R31). The same tests screen new entries (→ W13.5). (see Q507)

<a id="w12-7"></a>

**W12.7. How did Waaree RTL behave after Day 0, and how did each stop fare?**
*Taught + Inferred.* Anurag's daily read (MC ~2:10:35–2:11:35), converted on the basis that in this replay he calls the gap day "Day 1" ("pure Day 1", P4 ~1:55:56; "Day 1 did not really work for your entry", P5 ~2:03:51):
- **Days 0–1** (his Days 1–2): the buyers made progress. Part 6: it "moved up, say, on Day 2 [Day 1]… and it gave you a re-entry" (~2:40:09).
- **Day 2** (his Day 3): "a complete reversal"; what the buyers achieved "was completely negated". Vishwa's gap-low stop, ₹1,178, "would have been hit" (P5-R35 ~2:12:36). A breakout entry with its stop at the low "would probably have stopped out anyway… unless you raised your stop loss on Day 2 [Day 1]" (P5-R32).
- **Day 3** (his Day 4): "one of the highest volumes, and the highest close". "The conviction to be built, for me, was here… a personal view" (P5-R31).

On the reversal day Anish [?] would exit as a trader, but "as a fund manager I don't have the option" (P5-R34). The conversion is uncertain: seconds earlier Akshat says his conviction is "not only on Day 0" (~2:10:35), which would make Anurag's count literal (Day 0 = gap day), so the reversal would be Day 3 and the highest close Day 4. Treat the reversal as Day 2 or Day 3 [?] until the chart is checked (MC inconsistency #1). Conflict: Anurag "would have carried" it as magnitude (~2:44:55), yet the taught reversal reaches ₹1,178 on Day 2 or Day 3 [?] in KB numbering; actual stop execution is not established (MC inconsistencies #10). (see Q829)

<a id="w12-8"></a>

**W12.8. What does DCB Bank teach about carrying?**
*Taught.* Carry a gap that doesn't fade, if your objective allows it (the overview's summary of P6-R25 and P6-R26). DCB gapped on 20 October and became "the stock of the season", yet its gap day was "a very shitty Day-1 move" (MC ~2:42:53; P5-R13 ~2:03:51; his Day 1 is Day 0 here). Most people triggered and were stopped out, and even the re-entry at 144–145, with the stop raised to ~143 or above cost at 148, "very likely" stopped out (P6-R24 ~2:44:55; details → W13.10). It "only recovers after Day 2" (as spoken; from Day 2 here [?]). DCB "has not really declined after the initial gap-up. That in itself is a good sign"; "If I'm playing it as a magnitude, I would of course have carried it" (P6-R25, P6-R26). The price of tight stops: "you will get shaken out of big winners" (P6-R23; poison → W8.11). (see Q842, Q843)

<a id="w12-9"></a>

**W12.9. How did Ashapura behave after Day 0, and what did it show?**
*Taught + Inferred.* Ashapura "just survived" Day 0 on the 14th (MC ~3:21:24; W11.10). On the daily (~3:28:03), where Anurag calls the gap day "Day 1": that day "is actually not a very great move"; it "started… kind of flagging in the next three days" (Days 1–3 here); "If it had not reversed on the fourth day, this would have hit our stop loss" (P7-R36). "When this day came up… this is what built up my conviction." "The fourth day" is Day 3 here if he counts the gap day as Day 1, or Day 4 if he means the day after the three flag days [?]; which stop it nearly hit isn't said. Lesson: conviction came from the follow-through, "more tilted towards how the post-EP-day action is, rather than how the Day 0 action is" (P7-R35 ~3:29:04). (see Q857, Q862)

<a id="w12-10"></a>

**W12.10. If conviction comes only later, why take and hold the Day-0 entry at all?**
*Taught.* Niranjan asked whether that means you can never hold a portion "on a magnitude basis" from the first day (MC ~3:29:04). Anurag: "No, but Day 0 gets you in at a very early stage [?]." A Day-0 entry "gives me two buffers": "I am able to pyramid a lot more at a lower cost. And I am able to hold back [through] the many pullbacks that will happen in the stock" (P7-R38). On his marked chart (red and orange step lines), when "a second pyramid… starts pulling back slightly to my cost", "what actually made me hold this is that I had a very strong entry here" (P7-R40 ~3:30:05). Day 0 is "the earliest point of a Stage 2", in sync with the institutions, and "a very liquid day" to "build size" (P7-R37, P7-R39). DD adds that a 9:15 Day-0 order buys "the bottom of the pole", with "multiple pyramiding opportunities" (DD P1-R15, P1-R16). (see Q895)

<a id="w12-11"></a>

**W12.11. After 2–3 big daily bars, what should a holder expect and do?**
*Taught + Inferred.* Expect a pause. "The moment you have two or three big bars… you have now started getting into an extension category. Now here, either a pullback will come or there will be a cool-off" (MC P6-R29 ~2:46:40). Nothing says a holder should sell on that alone: the ideal path itself contains a cool-off (P6-R32), and Ashapura flagged for three days before reversing (P7-R36). Inferred: hold with the planned stop, and don't add until the pullback or cool-off resolves (W12.12). For a new buyer, the same extension rules out the next-day opening-range breakout and the "desperate" entry (→ W13.7, W13.8). DD adds that temporary extension is a normal trait of an EP (DD P4-R13), and maps the Day-1 scenarios after an upper-circuit gap (W12.14). (see Q844)

<a id="w12-12"></a>

**W12.12. Can you add during Days 1–5, and where?**
*Taught + Inferred.* Yes, on pullbacks that hold. Anurag: "if you now have to pyramid on a pullback… down onto a 10… this gives you a shakeout on a 10" (MC P6-R33 ~2:48:45). This is a multi-day add: the "10" is a daily 10 MA, inferred from context (he is comparing multi-day flags, a higher-quality one against 3M India's), and its type (EMA or SMA) isn't stated. It is not the 1-min 10 MA of Avinash's Day-0 trail (P6-R15). A participant found that the name "that slips a little and goes to the 10, that is giving us better entries… rather than the immediate criteria" (P6-R42 ~2:52:55). The 3M add on a "slight break above the red bar, or a green bar" is W13.6 (P6-R38). A strong Day-0 entry is what lets later adds be held (P7-R40; W12.10). Each add carries its own stop (P4-R39); the combined risk is never worked out (Default (test) in S11). (see Q513, Q516)

<a id="w12-13"></a>

**W12.13. Are there profit targets or a final exit rule?**
*Taught + Default (test).* No. The masterclass gives no targets and no exit rule beyond stops; objectives follow bias and conviction (MC overview, Gaps; P5-R20). The only longer-hold hint: stocks that work later are caught only if "you have a magnitude kind of outlook and you are not trailing your stop loss as aggressively" (P6-R22 ~2:42:10; teaser at ~0:02:03); the second "situation" is never stated (→ W13.11). Velocity, hybrid and magnitude are never defined (→ W8.1). The blogs differ: Qullamaggie's breakout section sells a third to half after 3–5 days and trails a 10- or 20-day average, but his EP section leaves MA exits open (Q-SETUPS2021-R5, Q-SETUPS2021-R8); Stockbee's 2010 replies use four exit portions targeting 20%+ (SB-EP2010-R6). Default (test): test a daily-close trail from Day 2 using a specified 10-day MA type and a pullback low known at the decision time. Receive the completed close before creating an exit intent for the next executable opportunity; retain the separately specified protective stop. Do not backfill an execution at the observed close or loosen an existing stop. Thirty trades are a diagnostic study, not validation. (see Q545, Q551, Q552)

<a id="w12-14"></a>

**W12.14. What does DD add on partial sales, hedges and trimming?**
*Taught.* DD differs from "no partials" in one case. After an upper-circuit Day 0 with size on, Anurag maps four Day-1 scenarios (gap-up and higher; gap-up then breakdown; flat open; gap-down) rather than sit "inefficient" (DD P3-R45, P3-R46, P3-R47). On a Day-1 breakdown he sells part as a hedge and keeps a 50%–2/3 core: "This is still a magnitude trade for me. I am not changing my objective" (DD P3-R48, P3-R49 ~1:31:01). The hedge is a short, trailed fast, with its stop placed when you sell, and bought back with a resting order near the sale price (DD P4-R2, P4-R5, P4-R9). Why: a 12.5% open gain on a 1.5% stop is ~8.5R, and at entry "you would never have taken a 7R–8R trade risk" (DD P4-R8 ~1:36:29). He also trims for margin: Bandhan cut by a third to pyramid Thermax (DD P2-R21, P5-R27). (see Q904, Q506)

*Inferred — implementation boundary:* distinguish a reduction of an existing long from a separate short overlay. Record net exposure, order product and settlement obligations; the speaker's hedge label does not establish an executable long-cash workflow or authorise a short position.

<a id="w12-15"></a>

**W12.15. What does DD add on how long an EP is held?**
*Taught.* DD measures the hold in quarters. An earnings EP "creates momentum for a particular quarter" and is tested again at the next result; carrying beyond that needs "some significant structural change", which is rare (DD P2-R9 ~0:33:15). Each later result is a fresh test (DD P2-R1). Stocks that keep passing give "a big size in a big move", the best Indian opportunities (DD P2-R8). Anurag's edge is the 10–15% of trades that go big among mostly breakeven ones; two to four a season put him "up by about 20% plus every quarter", and 3–6 of the 30–40 yearly EP trades make the year (DD P5-R18, P5-R19, P5-R20). When capital is stuck in a stalled holding while new EPs fire, decide by your objective; "there are 99 other charts which were in consolidation and sank" (DD P2-R18, P2-R19). (see Q905)

<a id="w12-16"></a>

**W12.16. Which market mechanics bear on carrying through the close and the next open?**
*India fact + Inferred + Default (test).* Under NSE's current Phase-1 description, cash stocks with derivatives have a closing auction session (CAS) from 15:15 to 15:35, while non-CAS stocks trade continuously to 15:30, and stops do not carry into CAS as ordinary protection ([IN-SESSION](../answers/india-market-reference.md#sessions)). Revised CAS timings apply from 7 December 2026, not to older trades. Stop-loss orders are excluded from the pre-open, so a carried stop cannot act there, and the stock can open beyond it (Inferred). So decide the carry for a CAS stock before 15:15. Default (test): define mandate-approved portfolio scenarios covering correlated gaps, circuit locks and delayed exits, measured from current marks as well as entry. Twice a tight intraday stop is not an adequate universal stress scenario. Recheck funding, reservations and protection validity for the applicable sessions (operating guide §6) (see Q536, Q543).

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Before the applicable continuous-session/broker cut-off, check the predeclared day-trade-only or carry-eligible branch.
- Carry requires valid setup, funded exposure, portfolio stress capacity and a known next-session protection plan; bias and stop-at-cost are insufficient.
- Use a timestamped provisional close-location check for a pre-close decision; never observe the final close and assume a fill at that same close.
- Treat Day-1 cool-off and Days-2–4 strength as source expectations, not promises. Execute the chosen invalidation/time/exit rule.
- Keep daily MA exits distinct from the 1-minute trail; record MA type, timeframe and availability time.
- Adds and re-entries require fresh S8–S10 checks with the same remaining event budget.
- An exit signal is not a fill. Reconcile residual exposure and keep incident monitoring active through halts or circuit locks.
- Record ambiguous case dates as ambiguous; do not turn Waaree's spoken day counts into verified historical timestamps.

### Conflicts at this stage
- **Day numbering** (MC inconsistencies #1): the speakers call the gap day "Day 1" in the Waaree RTL, DCB, ideal-path and Ashapura passages; they are converted here on the basis given in W12.7. S13 (W13.14) keeps the spoken counts. Waaree's reversal remains Day 2 or Day 3 [?], as W12.7 explains; no unique conversion is established.
- **Carrying Waaree RTL** (MC inconsistencies #10): Anurag "would have carried" it as magnitude (~2:44:55), yet the ₹1,178 gap-low stop was hit on the spoken "Day 3" (Day 2 or Day 3 in KB numbering [?]; MC P5-R35). Both stand; the described low reaches stops at or above ₹1,178; the chart/order record is needed to establish an actual exit (Inferred).
- **Bias and carry:** Anurag says he has no stock bias and that velocity is efficient without one (MC P5-R21, P5-R30), yet he would have carried Waaree RTL and DCB as magnitude (P6-R26). This sits inside #10.
- **No partials vs a hedge:** MC says no partial profits in a magnitude trade (MC P4-R54). DD differs: sell part as a hedge on an extended Day-1 breakdown, keep a 50%–2/3 core, and "I am not changing my objective" (DD P3-R48, P3-R49).
- **Which "10" for the pyramid** (overview error): The original overview row conflated two MAs; it has been corrected in this review. The 1-min 10 MA belongs to Avinash's Day-0 trail (MC P6-R15 ~2:37:03); the "shakeout on a 10" pyramid (P6-R33 ~2:48:45) sits in a daily, multi-day flag discussion, so it is a daily 10 MA (inferred from context). Don't rely on the overview row.
- **Trader vs fund manager:** as a trader, exit on the reversal day; as a fund manager, "I don't have the option" (MC P5-R34, Anish [?]). Anurag's cut-off reply ("it's not that… they won't be allowed to even exit") seems to point the other way [?].

### Not answered by the sources
- **Profit targets, a daily trailing reference, and whether daily stops act intraday or on the close.** Not taught. Default (test): W12.13.
- **A time stop for a carry that stalls.** Not taught. Default (test): if there is no new closing high by Day 5 and the stop is not above cost, exit or cut to a core (see Q505, Q557).
- **A close-location rule for the carry.** Default (test): W12.3.
- **How hybrid and magnitude holds differ in length.** Never defined. Your call: for example, reassess a hybrid at the Day-5 close and hold a magnitude trade until its daily trail is hit.
- **How management changes with the approach to the ATH.** Anurag says his management of Muthoot and Ashapura "will differ" but not how (MC P6-R50; → W8.10). Your call.
- **Weekend and holiday carries.** Default (test): test dated holiday/weekend scenarios against the selected portfolio stress cap; fixed two-thirds/half multipliers have no source or validated basis here (see Q535).
- **The fund manager's constraint.** The SEBI sentence is cut off (~2:12:36); not recoverable from the sources.
- **Ashapura's near-miss.** Which stop, and whether the reversal was Day 3 or Day 4, needs the chart.

---

<a id="s13"></a>

## S13. Follow-through, EP pullbacks, failure resets, re-entry

**When:** From the close of Day 0 through the next ~1–20 sessions (the bases), and up to the next result for failure resets. It is checked every morning in the pre-open routine (→ S3), and intraday on Day 0 after a stop-out (re-entry).
**Taught by:** Chirag (MC Part 3 [~1:04:41](https://www.youtube.com/watch?v=okLjHxgiDqE&t=3881s)–1:15:58; Part 4 [~1:29:04](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5344s)–1:31:07; Part 1 [~0:06:50](https://www.youtube.com/watch?v=okLjHxgiDqE&t=410s)); Anurag (Part 4 [~1:26:02](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5162s)–1:28:04, OFSS; Part 6 [~2:40:09](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9609s)–2:53:57; Part 7 [~3:19:24](https://www.youtube.com/watch?v=okLjHxgiDqE&t=11964s)); participants (Mayank, and unnamed speakers on 3M India, DCB Bank and Amber). DD: Chirag [~0:36:02](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=2162s); Anurag ~0:22:05–0:25:40.
**Inputs:** the event row (Day-0 date, gap %, Day-0 high and low, result timing); why Day 0 was skipped or how the Day-0 attempt ended; the daily chart since Day 0 (big bars, cool-off, base or flag, the 10 and 200 MAs); the market's direction during the base; positions held and free margin; attempts already used on this catalyst.
**Output:** A timestamped continuation, pullback, failure-reset or re-entry candidate with evidence and shared event-budget state; return through S8–S10 for a fresh attempt, or record wait/skip/expiry.
**Advance if / Reject if:** Require the chosen family variant's structure, trigger, invalidation, age and data requirements plus remaining event/portfolio capacity. A continuation failure does not automatically delete reset research. Current holdings remain managed when a new event arrives.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

An EP is a family of setups, not one trade. When the Day-0 gap is unsuitable (a steep run-up in the last ~4–7 days, a result during market hours, a gap into the 200 MA) or a Day-0 attempt is stopped out, the stock stays on the list for a follow-through, a failure reset, an EP pullback or a re-entry. Judge each by the demand that comes after the EP, not by the pattern's name. Don't buy extension after 2–3 big bars, and treat each family entry as a new attempt with its own trigger and stop. Day numbering: Anurag calls the gap day "Day 1" at P4 ~1:28 and P6 ~2:47 (MC inconsistency #1); this stage converts to Day 0 = gap day, except where the count is ambiguous (Waaree RTL, Ashapura), where the spoken numbers are kept in quotes.

<a id="w13-1"></a>

**W13.1. Which setups make up an EP's "family", and why keep watching a stock after its Day-0 trade fails?**
*Taught + Inferred.* Chirag: an EP "has a whole family, in which… you get a lot of different setups that you can trade one after another… if the first setup you got didn't work, then in the second setup or the third setup you can always get a trade… Even if your first day fails" (MC P3-R25 ~1:05:42). His post-EP list has two kinds (P3-R42 ~1:12:52):

- follow-through setups: base-and-break of "roughly from 1 to 20 days", undercut base-and-break, and short explosive flags (P3-R43, P3-R44);
- failure reset setups: mild (an undercut, then an immediate breakout) and strong (a "late surge" [?]) (P3-R45–R47).

Anurag adds the EP pullback after an extended start (OFSS, P4-R15) and the re-entry after a stop-out (P6-R24, P7-R19). Inferred: all of these belong to one event. Each is a separate attempt with its own trigger, stop and size (→ S10). (see Q353, Q369)

<a id="w13-2"></a>

**W13.2. A steep run-up precedes the gap. Do you buy Day 0 or wait for the follow-through?**
*Taught (conflict).* Chirag waits. A steep upswing or downswing just before the EP means the stock is "already highlighted": "the gap won't hold — but the EP will come, so you can always trade it as an EP follow-through" (MC P3-R23, P3-R24 ~1:04:41). His window is "the last 5–7 days", then "the last 5 days, the last 4 days"; for those, "always EP follow-through, because nobody can stop a value unlock" (P3-R32 ~1:08:47). A sharp ~5-day run-up "doesn't negate the value, but it surely negates the chances of your gap succeeding" (P4-R17 ~1:31:07). Anurag, on a recent IPO's 23 April gap after "six to seven days of up-move" (probably Waaree Energies [?]), allows two ways out: a "surprise over the surprise" (expected 80, run-up priced 100, result 130), or, if very extended, an EP pullback (P4-R13–R15 ~1:26:02–1:28:04). A mild change over the ~20 trading days before the result is a good sign, not a reason to wait (P3-R27). (see Q894, Q910)

<a id="w13-3"></a>

**W13.3. Which other situations send the trade to the follow-through instead of Day 0?**
*Taught + Inferred.* Three more:

- **A result during market hours.** "You aren't able to trade them during market hours anyway", so you trade them "only through EP follow-through setups or EP failure reset setups" (Chirag, MC P1-R6 ~0:06:50). His study filter (+4% or +6% on the result day) misses reactions that start a day or two later (P1-R19).
- **A gap into the 200 MA.** A participant: "it won't break the 200 in one go". Amber [?] in April '23 "gets stuck in the moving average, and then it took a lot of time to reset… we can trade it in the follow-through, later" (P6-R58 ~3:04:37–3:05:38).
- **News-based EPs that never reach the gap list,** like Cochin Shipyard after Mazagon Dock's earnings (P3-R19 ~1:01:37). Inferred: you find these late, so a follow-through is often the first tradable setup.

Chirag: what the post-market database teaches carries over to these setups (P1-R8 ~0:07:52).

<a id="w13-4"></a>

**W13.4. Day 0 and the next days have left the stock extended (OFSS). What is an EP pullback, and what are you waiting for?**
*Taught + Inferred + Default (test).* Anurag on OFSS: "a very strong gap-up on Day 1" (Day 0 here), then "Day 2 or a Day 3? Follow-through" (Days 1–2); "now it is extended on a short-term frame. So this can be giving you an ideal EP pullback"; "my management changes" (MC P4-R15 ~1:27:03–1:28:04). He never defines the pullback. Nearest taught signals:

- after 2–3 big bars, "either a pullback will come or there will be a cool-off" (P6-R29);
- the name "that slips a little and goes to the 10" gave better entries "rather than the immediate criteria" (participant, P6-R42);
- a pullback "down onto a 10" is "a shakeout on a 10", a pyramid point (P6-R33);
- a clearly extended stock must "consolidate for a long period of time" first (participant, P7-R11).

Inferred: wait until a dip to the rising 10 or a tight sideways stretch works off the extension. Default (test): after receiving a daily close above the prior day's high following a pullback to a specified daily 10 MA that held the Day-0 low, evaluate the next executable entry through S8–S10. Use a defined structural stop, and wait/skip if its width exceeds the selected limit (see Q360, Q361).

<a id="w13-5"></a>

**W13.5. How do you judge a post-EP flag before buying its break?**
*Taught.* By the demand after it, not the name. Anurag: you "may technically call both a flag. But the flag characters are very different. The demand which has come in after that is very different" (MC P6-R34 ~2:48:45). His tests:

- **Healthy:** "two good bars", "absolutely no sign of… selling or exhaustion", only "a very small profit booking" (P6-R30).
- **Weak:** after the gap day "no actual demand push… Is this supply absorption, or is this just stagnation… If you remove this day… no demand thrust" (P6-R31); probably the 3M chart [inferred].
- **Relative strength:** Ixigo [?] held up when "markets… had slightly started correcting" (P6-R36).
- **Both sides:** buyers "put in more money at a much higher price", and holders "at a profit of, say, 15 to 20% have decided not to sell" (P6-R37).

A participant: a "very small" consolidation is a problem (MC P6-R39). DD: volume coming in while price fails to rise is a danger sign (Chirag, DD P3-R13). (see Q355, Q845)

<a id="w13-6"></a>

**W13.6. What is the 3M follow-up entry, and where does its stop go?**
*Taught + Default (test).* A participant on 3M India (~2:50:52): "that one white bar… the small one" shows "people aren't selling, kind of. I mean, whatever got spoiled got spoiled later." The trigger is "that slight break above the red bar, or a green bar came after that", which gives "a follow-up or pyramid entry". Same logic as Ixigo [?]: "people are not selling, and the stock is looking good for a re-entry" (MC P6-R38). "Small" is read from "छूटा" [?]. No stop was given. Taught stop logic: 2% or tighter, set by the entry (P7-R29); rupee stops for ~₹30,000 stocks like 3M India and Power India (P6-R7); no "middle" stop (P6-R8). Default (test): stop under the nearer of the white bar's and the red bar's lows, capped at 2%; log first entries and pyramids separately (Q367). The 3M bars need the chart.

<a id="w13-7"></a>

**W13.7. After two or three big bars, is the next day's opening-range breakout an entry?**
*Taught.* Usually not yet. Mayank asked: if a good EP closed "at least, let's say, 50% or above" on the gap day (garbled; probably of its range) and you missed it, can you buy the next day's opening-range breakout (his "Day 2")? Anurag: "So many do so", but "the moment you have two or three big bars… you have now started getting into an extension category. Now here, either a pullback will come or there will be a cool-off" (MC P6-R29 ~2:46:40). His ideal path: the gap day, a cool-off day, then three days of "very strong actions"; money put in "on Day 3, 4, 5 has a lot more conviction than the guy who has put in money on Day 1" (P6-R32 ~2:47:43; Days 2–4 here). So the entry comes out of the cool-off (→ S12). DD adds that Chirag's fixed-rupee stop, delinked from the chart, opens "Day-2" entries (DD P4-R27), and a chart can be "fine for a Day-2 entry, but not for Day 1" (DD P2-R41). (see Q844, Q360)

<a id="w13-8"></a>

**W13.8. What is the "desperate entry" mistake in an extended stock?**
*Taught.* Buying because a stock feels ready while it is still extended. A participant on DCB Bank: "after the two big bars there are two small bars; after that, see the third day… sometimes you feel that it is setting up… Here it's still quite extended… And here people will become desperate and take the trade" (MC P6-R40 ~2:51:54–2:52:55). Anurag: "Hmm, right." The error is timing, not the stock: DCB was "the stock of the season" (~2:42:53). The fix is the pullback or cool-off (P6-R29); the same participant found that the name "that slips a little and goes to the 10" gave better entries (P6-R42). On the peak day another participant refused Muthoot as extended against its ADR: "Even if it gives a pullback… unless it consolidates for a long period of time" (P7-R10, P7-R11). Anurag later called that skip a "mini bias": "even in Muthoot an entry was forming" (~3:18:22; MC inconsistency #11). (see Q852)

<a id="w13-9"></a>

**W13.9. You were stopped out and the stock goes up. Do you re-enter?**
*Taught.* Yes, if the stock is intact. On BDL's 5-minute chart Anurag says: "If after stopping out here it comes up, now this becomes the re-entry part of it. This is exactly what Chirag was saying, right: that the entry has failed, but your stock has not actually failed… We failed here only because we raised our stop loss too tight" (MC P7-R19 ~3:19:24). Waaree RTL was the same: stopped at cost within "the next two hours", then "it moved up, say, on Day 2… and it gave you a re-entry" (~2:40:09). Re-enter at "your next logical entry point" (P6-R24). Then manage it differently: "wait for the pullback, and let that pullback get reclaimed… that is the strongest indication that the demand is sustaining". "If at 320 your stop loss was moved to the 314 region, it would have stayed there" (P7-R20, P7-R21). A ₹30 BDL stop doesn't fit a ₹320 price if "DEPL" is BDL, so the levels need the chart (MC inconsistency #14). DD adds: re-buy with a fresh stop and drop "the ego of a value investor" ("If I sold it at 350, I won't buy it at 450") (DD P2-R22, P2-R23). (see Q858, Q383)

<a id="w13-10"></a>

**W13.10. DCB Bank: why did even the re-entry fail, and what management would have kept you in?**
*Taught.* DCB gapped on 20 October, replayed on 5-minute bars. "Most of the people would have triggered an entry", then "most of the people would have been stopped out", and "unless you re-entered… you would never have got into the stock" on the gap day. Even at "your next logical entry point… you would still have got out at cost"; it "only recovers after Day 2" (as spoken) (MC P6-R22, P6-R24 ~2:42:53–2:43:54). Shubham-style: entry at 144–145; at 148 the stop goes to ~143 or above cost, and "in both cases, very likely, he would have been stopped out". Yet DCB "has not really declined after the initial gap-up. That in itself is a good sign" (P6-R25). "If I'm playing it as a magnitude, I would of course have carried it", and the same for Waaree. What fails is playing it "like a velocity trade and then holding it like a hybrid" (P6-R26, P6-R27 ~2:44:55). So a re-entry needs its objective set first (→ S8, S12). The re-entry bars need the chart. (see Q842, Q843)

<a id="w13-11"></a>

**W13.11. What about stocks that work later? What is the "second way" to catch them?**
*Taught (gap) + Inferred.* Anurag: many stocks "have not worked on Day 1 but have worked subsequently, later, or later in the day", and you "can only catch [them] in two situations. Either you have a magnitude kind of outlook and you are not trailing your stop loss as aggressively…" (MC P6-R22 ~2:42:10). **The second situation is never stated**; the teaser clip cuts at the same point (P1-R50). The DCB replay that follows points to re-entries and carrying (notes' inference; P6-R24, P6-R26). DD adds why late moves happen:

- informed buyers let "the initial emotional response fizzle out" (Chirag, DD P1-R10);
- analyst teams and committees take time, so "delayed EPs" and "pullback EPs" [?] form (Anurag, DD P1-R13);
- a very strong EP "is not only going to create one burst [?]" (Anurag, DD P1-R14);
- theme moves start slow and end more potent; earnings EPs rarely delay unless very under- or over-tracked (DD P2-R13, P2-R14).

Inferred second way: keep the stock on the family list and re-enter on its next structure (W13.9).

<a id="w13-12"></a>

**W13.12. Should a stock whose earlier EP attempts failed be dropped?**
*Taught.* Not if it is neglected. Chirag: "when you have a series of two or three earlier earnings where the stock attempted an EP but didn't succeed… On the second, third, fourth attempt it makes a very good run" (MC P3-R18 ~1:01:37). DD adds his example (stock unclear; captions "aggregate" [?]): the February 2025 reaction "fizzled out, failed"; the next result's "slight gap-up" also failed; the July 2025 result was "just an ordinary one", yet he entered "purely on [price] action", and "the follow-through is actually what strengthens the conviction". "What actually set up the context for this EP was, to a large extent, why the previous one failed" (DD P2-R16, P2-R17 ~0:36:02–0:37:08). An earnings EP buys about one quarter of momentum, and each later result is a fresh test (DD P2-R1, P2-R9). So a failed neglected name returns at its next result as a new Day 0. The exception is the hyped stock (W13.13). (see Q884, Q377)

<a id="w13-13"></a>

**W13.13. A hyped stock keeps failing. Do you keep re-attempting it?**
*Taught + Inferred.* No. Chirag on Waaree (probably Waaree Energies, the hyped IPO [?]): "Waaree was never a neglected stock in any way… like Suryakumar Yadav going out to bat and getting out at zero." "All the retailers wanted it to succeed, but it is not succeeding — that means there is something wrong with the stock." People were "endlessly attempting" it, "just seeing a little bit of tightness in the technicals… punching orders and taking stop losses", and imagining patterns: "this has become a cup and handle", "that has become a VCP". "That is something you should be very scared of" (MC P4-R18 ~1:29:04–1:30:06). It also had a sharp run-up into its 23 April gap (P4-R13). Inferred: what separates this from W13.12 is perception. Repeated failure in a neglected stock builds the context for the next EP; repeated failure in a crowd favourite is a warning. DD agrees that EPs in popular, in-the-news stocks "don't work very well" (DD P1-R7). (see Q384)

<a id="w13-14"></a>

**W13.14. Waaree RTL, Ashapura and BDL: what do the masterclass's own cases look like as family setups?**
*Taught + Inferred.* As spoken (the day counts are ambiguous, so they are kept):

- **Waaree RTL:** scratched at cost on the gap day. The first two days made progress; "Day 3 was a complete reversal" that hit the ₹1,178 gap-low stop; "Day 4" gave "one of the highest volumes, and the highest close", where Anurag would build conviction (MC P5-R31, P5-R35 ~2:11:35–2:12:36).
- **Ashapura:** "Day 1 is actually not a very great move", then "flagging in the next three days. If it had not reversed on the fourth day, this would have hit our stop loss" (P7-R36 ~3:28:03).
- **BDL:** stopped at cost, then "now this becomes the re-entry part of it" (P7-R19 ~3:19:24).

Inferred mapping: Waaree's "Day 3–4" is a mild failure reset, an undercut then an immediate breakout (P3-R46). Ashapura's flag and reversal is a follow-through flag. BDL is an intraday re-entry. Each would be a separate attempt with its own stop. (see Q829, Q862)

<a id="w13-15"></a>

**W13.15. How do follow-through candidates compete with fresh Day-0 gaps for attention and margin?**
*Taught + Default (test).* The morning routine already checks results from "between the 7th and the 12th" that may be "setting up either for a pullback or a re-entry" (MC P4-R24 ~1:34:20). On the 15th, Waaree, Anand Rathi and SD Finance [?] were not set up: "Too early" (P5-R36 ~2:13:36) (→ S3). On a real day, "whatever pullbacks are forming for you would also have become a part of your time", as do existing positions (P7-R24). With margin for ~3–4 bids a day, "we are still staying with" the positions held (P7-R7, P7-R17). Day 0 gives the earliest price and the most liquidity (P7-R37, P7-R39); later money carries more conviction (P6-R32). DD: persistent-momentum stocks are India's best opportunities (DD P2-R8). Default (test): fresh Day-0 entries own the first 15 minutes; family entries use the margin left after 9:30, ranked by stop distance and by how many attempts the catalyst has used. (see Q366)

<a id="w13-16"></a>

**W13.16. How many attempts may one catalyst get, and when does a stock leave the family list?**
*Default (test).* The sources endorse re-entry after entry failure (MC P7-R19), warn against repeatedly failing hyped stocks (MC P4-R18), and revisit earnings momentum at the next result (DD P2-R9). They do not define an attempt count or aggregate loss budget.

A research proposal is at most three attempts per catalyst, constrained by a separately fixed **rupee** event-loss budget. Specify that budget, whether adds count, and whether realised gains replenish allowance before testing. Every attempt retains its own original R0; “2R per catalyst” is ambiguous when sizes or stop widths change. Charge prior losses, costs and pending risk before approving another attempt.

Keep continuation expiry separate from reset eligibility: a gap-low breach may reject a continuation while creating a reset candidate. At a new result, review the old event and create a linked new event; do not discard protection or management of an existing holding. See Q381, Q384 and agent contract §§2, 5.

<a id="w13-17"></a>

**W13.17. What does the deep dive add on follow-through and failure resets?**
*Taught.* Beyond W13.7, W13.9, W13.11 and W13.12, the deep dive adds:

- An EP will often "get temporarily extended. That's also a characteristic of an EP" (Anurag, DD P4-R13).
- With a held core after an upper-circuit Day 0, map four next-day scenarios; on a breakdown, hedge-sell part and buy back with a resting order near the sale price. Wait for a perfect buyback (10 DMA, flag, tight bar), miss it "by 10 minutes or 30 minutes", and you lose "your whole position" (DD P3-R47–R50, P4-R9). Chirag took "sell and buy imperfect[ly]" from Anurag (DD P4-R12).
- An intraday flag break after the first move is a pyramid point that 5-minute traders would buy (DD P5-R12).
- Track EP-day stocks all day: some open below the previous close and run after consolidating (Aishwarya [?], DD P2-R34). "Just because I've missed the five, ten and fifteen minutes doesn't mean I missed the next six hours" (Anurag, DD P2-R33).

The deep dive gives no new numbers for bases, flags or resets. (see Q870, Q871)

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Keep continuation/pullback and failure-reset candidates in distinct states linked to the original catalyst.
- Apply each variant's base, reclaim, trigger and stop rules; a Day-0-low breach may disqualify a continuation while creating reset research.
- Do not buy a pattern name alone. Require the defined demand/structure evidence using bars known at the decision time.
- A close-based signal becomes actionable only after that close is available; simulate the next executable fill.
- Re-entry is a fresh attempt through S8–S10, with original event losses and reservations retained.
- Enforce a fixed rupee event budget and an explicit attempt/add limit; different attempt R0 values cannot simply be summed as interchangeable R.
- Use the common ranker and capacity constraints for family setups and new gaps; any time-priority rule must be specified beforehand.
- A new result opens a new event/review, not an instruction to delete or abandon management of an existing holding.

### Conflicts at this stage
- **Run-up before the gap.** Chirag: skip the gap and buy the follow-through (MC P3-R23, P4-R17). Anurag: a "surprise over the surprise" can still work, or it becomes an EP pullback (MC P4-R14, P4-R15). The overview lists both; no convention.
- **When to move a re-entry's stop to cost.** No capital at risk by ~11:00 (MC P6-R20) vs BDL failing because its stop went to cost too early (MC P7-R19, P7-R20). MC inconsistency #9.
- **Which entry is better.** A participant: names that slip to the 10 give better entries, and Anurag says Day 3–5 money (Days 2–4 here) has more conviction (MC P6-R42, P6-R32). Anurag also: Day 0 is "the earliest point of a Stage 2… You can't have a better entry than this" (MC P7-R37). Not in `inconsistencies.md`; read it as price (Day 0) vs evidence (later).
- **Repeated failure.** Two or three failed EP attempts often precede a big run (MC P3-R18), but a hyped stock that keeps failing should scare you (MC P4-R18). Resolution (Inferred): neglect vs high perception.
- **When informed money arrives.** DD Chirag: informed buyers wait for the day-one emotion to fade (DD P1-R10). Anurag: the Day-0 order is "in sync with the institution" (DD P1-R15, MC P7-R37). DD inconsistency #7.
- **Later entries on the same day.** MC Anish: "missed is missed… ignore it for the day" (MC P5-R28). DD Anurag: missing the first 5–15 minutes isn't missing the day, and Aishwarya [?] tracks EP stocks all day (DD P2-R33, P2-R34). Not in either `inconsistencies.md`; they may mean different stocks.
- **The BDL stop.** ₹30 described as 2% implies ~₹1,500, which doesn't fit the ₹320 → ₹314 example if "DEPL" is BDL. MC inconsistency #14.
- **Where the undercut base-and-break belongs.** Chirag lists it under follow-through and again under mild failure (MC P3-R43, P3-R46). Treat it as one setup with two routes in.
- **"The 10".** The original overview conflated P6-R33 with the 1-minute trail; this review corrects it. At ~2:48:45 Anurag is on the daily chart (Days 3–5), so "the 10" there is most likely a daily 10-period MA [inferred]; its type isn't stated. Not in `inconsistencies.md`.
- **Day numbering.** P4 and P6 call the gap day "Day 1" (MC inconsistency #1); the DD's "Day-2 entry" counts from the day after the gap (DD inconsistency #1).

### Not answered by the sources
- **Base and flag limits.** Only "roughly from 1 to 20" days is given; Chirag says "I don't really want to give criteria" (MC P3-R44). No depth, range, contraction or volume rule. Default (test): flag ≤10% deep, base ≤15%, closes above the Day-0 low (see Q357, Q359).
- **Reset timing.** No window for an "immediate" breakout or a "late surge". Default (test): reclaim within 2 sessions = mild; late surge only after ≥3 closes below the Day-0 low (see Q370, Q372, Q378).
- **Triggers and stops** for follow-throughs and resets, beyond the 3M follow-up entry. Default (test): one tick above the structure's high; for the structural variant, use the defined structure low and skip/wait if its width exceeds the policy maximum. Test a fixed-percentage stop as a separate variant; do not silently place a structural invalidation inside the structure (see Q363, Q380).
- **The EP pullback's definition** (depth, MA, how long to wait). Default (test) in W13.4.
- **The "second way"** to catch late movers (MC ~2:42:10).
- **Re-entry limits** and how long a catalyst stays live. Default (test) in W13.16.
- **"The 10"**: daily or intraday, simple or exponential. Your call; log which you use.
- **Chart-only facts:** DCB's entry and re-entry bars, which chart is 3M, Power India's levels, and BDL's prices.
- **Ranking** family entries against fresh Day-0 gaps. Default (test) in W13.15 (see Q366).

---

<a id="s14"></a>

## S14. Review, journaling, and practice

**When:** After the close each trading day (replay and higher-timeframe review), weekly, at the end of each results season (the quarterly deep dive), and on light days (practice).
**Taught by:** Anurag (MC Part 4 [~1:34:20](https://www.youtube.com/watch?v=okLjHxgiDqE&t=5660s), [~1:43:35](https://www.youtube.com/watch?v=okLjHxgiDqE&t=6215s), ~1:55:56; Part 6 [~2:40:09](https://www.youtube.com/watch?v=okLjHxgiDqE&t=9609s)–2:45:56; Part 7 [~3:18:22](https://www.youtube.com/watch?v=okLjHxgiDqE&t=11902s)–3:22:27); a participant (Part 6 [~2:52:55](https://www.youtube.com/watch?v=okLjHxgiDqE&t=10375s)); Chirag (Part 1 [~0:04:17](https://www.youtube.com/watch?v=okLjHxgiDqE&t=257s)–0:06:21; Part 2 [~0:35:31](https://www.youtube.com/watch?v=okLjHxgiDqE&t=2131s); Part 4 ~1:29:04). DD: Anurag [~0:42:55](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=2575s)–0:48:07, [~1:20:31](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=4831s)–1:24:06, ~1:58:51–2:00:49; Chirag [~1:41:44](https://www.youtube.com/watch?v=_ru5Z-DJkCA&t=6104s)–1:46:59, ~2:08:16–2:10:45.
**Inputs:** the day's 9:08 list and tiles; for each attempt, the objective set before entry, the fills, every stop move and the exit; skips with their reasons; the 1-minute, 5-minute and daily charts; the season's event database (S0); a running tally of outcomes by setup.
**Output:** a process score per attempt, kept apart from P&L; an "entry failed" or "stock failed" label (feeds the family list in S13); rule-change proposals backed by counts; the next practice drill; a season-on-season comparison for S0 and S1.
**Advance if / Reject if:** Use evidence to propose a versioned change; retain source examples and small-sample diagnostics separately from promotion. Require reproducible costs/fills, chronological independent evidence, portfolio constraints and the contract's readiness criteria before adoption.

*Source overview (Taught + Inferred); operational gates and cards follow the selected policy.*

Judge the process, not the outcome: the same execution scratched Waaree RTL and caught Persistent. Review each decision against what was visible then, re-look at it on a higher timeframe to see where the real reclaim was, and count where a setup failed, not just where it worked. Practise on light days with bar-by-bar replays, and change rules only on data, once a quarter at the deep dive.

<a id="w14-1"></a>

**W14.1. How do you judge a trade: by its process or its outcome?**
*Taught.* By process. Anurag: "many a time they judge the process based on the outcome." Waaree RTL and Persistent got "a very similar kind of execution process. We got in very tight within the first 10 to 15 minutes. We got our stop loss to cost very fast." Waaree was stopped out "within, say, the next two hours"; Persistent "has never even troubled you, even for 1 minute" (MC P6-R17 ~2:40:09). "Waaree, for everyone, was a Suryakumar Yadav hitting a zero" (Chirag aimed the same line at Waaree Energies; MC inconsistency #6). The base rate makes this necessary: "most of the trades will end up either at a minor loss or at breakeven" (P6-R18 ~2:41:10). DD adds: a rule's only effectiveness is "how much less wrong can it be", judged "only in hindsight, never in real time" (DD P2-R25). Chirag: "you can take 10,000 trades — it does not make any difference" (DD P5-R30). (see Q585, Q841)

<a id="w14-2"></a>

**W14.2. Which questions did the masterclass replays ask, so a review can reuse them?**
*Taught + Inferred.* Anurag's prompts, in the order of the trade:

- **Before the open:** whether it "is actually neglected"; "How is the context of the gap-up?… is this extended for you? What do you now want to see after the gap-up?" (MC P4-R25 ~1:35:26)
- **At the 9:07 screen:** "if this gaps up, is it neglected or not. That's it." (P6-R47 ~3:04:37)
- **At the open:** would you put an entry in immediately at 9:15? (P5-R5)
- **In the trade:** where is the thesis failing, and how much 1-minute rejection do you need before acting? (P4-R41, P4-R45)
- **After the day:** "Was there any way that we could have managed it better?" (~1:55:56); "which objective would have been better?" (~2:39:06)

Shubham and Jibin saw no change for Waaree RTL, because the objective was magnitude with no partials (P4-R54). Inferred: ask your own trades the same questions, answered with what you knew then. (see Q827, Q758)

<a id="w14-3"></a>

**W14.3. What does judging "the decision based on the 9:20 context" require of a review?**
*Taught.* Freeze what was visible at the decision. On the peak day GIC wasn't taken because BDL had used the margin; otherwise it "would have been taken at the entry of the second candle, or even at the fifth candle… and it would be dangling like now. But practically, see this: when you are actually at 9:20". Participant: "So the decision based on the 9:20 context." Anurag: "Exactly" (MC P7-R18 ~3:18:22). The same review caught a bias: "we had a mini bias within our mind that it is already an extended stock… Otherwise, even in Muthoot an entry was forming." DD adds two hindsight traps. The "Lock" [?] entry looks like buying the high of a huge green bar on the 1-minute chart, but live it was a red bar seen "in the first 30 seconds" (DD P5-R23 ~2:02:56). And a trail is questioned only because the stock fell; had it risen, the question would be why you trailed to cost "so early" (DD P5-R21). (see Q596, Q877)

<a id="w14-4"></a>

**W14.4. Why count where the setup failed, not only where it worked?**
*Taught.* A participant: "it's very easy for us to see what happened before a success. Sometimes we need to see in how many places a setup like that formed, and where we would have failed, if we are to make a very realistic assessment" (MC P6-R41 ~2:52:55). Anurag: "Right, okay." His count gave a finding at once: the name "that slips a little and goes to the 10" gave better entries "rather than the immediate criteria" (P6-R42). Chirag's database works the same way: every ≥3% post-market gap whose date matches a result, not just the runners (P1-R7, P1-R16). DD adds why: ~80% of earnings gap-ups fail (Anurag, DD P4-R31); "study the opposite", the failed EPs, before accepting any factor (Chirag, DD P3-R17, P3-R19); and for every Trent or BSoft, "there are 99 other charts which were in consolidation and sank" (DD P2-R19). (see Q755, Q886)

<a id="w14-5"></a>

**W14.5. Why review on a higher timeframe, and what are you looking for?**
*Taught + Inferred.* After the peak-day replay Anurag says: "if needed, I will just take it into a higher timeframe a bit, and let's see what happens. So BDL fails… Ashapura just survived. And see where the actual reclaim of it happened… the GPIL is okay" (MC P7-R26 ~3:21:24). The 5-minute view is also where he showed BDL's re-entry and the ₹320 → ₹314 trail (P7-R19, P7-R20 ~3:19:24), and where he judged Waaree RTL "not really a weak action" (~2:44:55). The 1-minute chart is for "a precise entry", and "many a time 1 minute can also be noise" (P4-R28, P4-R45). Inferred purposes:

1. find where the real pullback was reclaimed, i.e. where the stop belonged;
2. separate a failed entry from a failed stock (P7-R19);
3. check that management matched the objective set before entry.

DD warns the other way too: a 15-second chart can show a different pattern from the 1-minute (DD P5-R23).

<a id="w14-6"></a>

**W14.6. What should the journal ask: regret or process?**
*Taught.* Process. DD: Anurag, after trimming Bandhan Bank by a third to pyramid Thermax: "when I actually do my feedback reviews in my journal, my insight will be: this is not about why I did not take size in Bandhan… could I have identified a slowdown in the momentum in the last four days and prioritized my capital somewhere else?" (DD P2-R26 ~0:43:55). "I am dealing with an imperfect market, with imperfect decisions"; "the only choice I am making is how big of an idiot I am choosing to be" (DD P2-R24). Don't keep watching a stock you sold, hoping to be proved right; that is "trading my ego" (DD P2-R29). The masterclass has no journal segment. Its equivalent is the replay review (W14.2). (see Q868, Q586)

<a id="w14-7"></a>

**W14.7. What should be recorded for each event and each attempt so the database grows?**
*Inferred + Default (test).* Start from what the sources keep. Chirag's 2017–2022 research rows carried a serial number (SRN), Symbol + Date, the gap and the result-date match, and in the original version "the result, our ORB entries and so on" (MC P1-R10, P1-R13, ~0:17:23) (→ S0). Add, per event:

- result timing (post-market, pre-market or during market), gap % and first-bar colour;
- the masterclass's context labels: neglected, mild uptrend, large base or Stage 3; any run-up in the last 4–7 days; room to the 200 MA (P3-R6, P3-R32, P6-R58);
- the family outcome: Day 0, follow-through, failure reset, re-entry, each dated (→ S13).

Per attempt: the objective set before entry, bias yes or no, trigger, fill, stop type and width, size, each stop move with its reason, the exit, a 9:20 snapshot, and a skip reason if not taken (margin, attention, extended, illiquid). Label each loss "entry failed" or "stock failed" (P7-R19). (see Q593, Q594, Q603, Q605)

*Inferred — implementation fields:* also record policy/variant version, issuer/event/revision IDs, publication and receipt times, actual decision snapshots, missing inputs, all orders/partial fills/cancellations, costs, original R0, event budget, reserved resources and incident outcomes. Do not substitute a 09:20 screenshot for information available at 09:16.

<a id="w14-8"></a>

**W14.8. How should you practise, and why on light days?**
*Taught.* Use the easy days to build the routine for the busy ones. 13 Oct had one tradable gap, "a very easy day — a very light day", so Anurag ran it as "just a trial day… bar [by bar]… in a live replay" (MC ~1:34:20). He drilled the bid timing: "I'm going into very deep micro-management, but this helps in terms of your time management when you're in those 5 to 10 minutes": bid ₹1,230, placed between 9:16 and 9:17 (P4-R34 ~1:43:35). The reason: on active days "seven or eight" gap-ups are tiled, and "that is also where the hand–eye coordination helps… on an easy day, as the precursor for the next days" (P4-R40). He also drilled stop-order precision with Aditya (₹1,219 vs a 122x level), something "others may probably find… too much of a micro-management" (P4-R50 ~1:52:52). The format scales from one tile (Waaree RTL) to two (Persistent, Thyrocare) to six (the 14th) (P7-R1). (see Q758, Q819)

<a id="w14-9"></a>

**W14.9. Which execution drills does the deep dive add?**
*Taught.* DD: Anurag defines "fast" as hand–eye coordination, not chart speed (DD P3-R31). His drills:

- a laptop plus a second screen in a fixed tiled layout, never a mobile; a change is like a bat 20 g heavier (DD P3-R32, P3-R33);
- type the alphabet in reverse (Z→A), timed; newcomers stall around M (DD P3-R35);
- a ₹1–5 lakh account that won't affect your life, taking many EP trades regardless of P&L; a fearful executor takes small trades for a month (DD P3-R36, P3-R37);
- expect fluency after 2–3 quarters of screen time (DD P3-R34).

Chirag adds: trade plain gap days all year to keep the coordination (DD P2-R49). Anurag points to the masterclass peak-day simulation as the model: "100+ results… minute by minute… very smooth. Obviously, you'll miss trades" (DD ~1:22:40). His own 1-minute habit came from minute-by-minute backtesting: "9:16, what's happening?" (DD P3-R29). (see Q909, Q893)

<a id="w14-10"></a>

**W14.10. Thinking you're smarter than the market, and hindsight: how do these traps show up in review?**
*Taught + Inferred.* Chirag: "Never make the mistake of considering yourself smarter than the market, because the market is wrong very rarely… the market is always ahead of you" (MC P2-R18 ~0:35:31). He said it about turnarounds: the market prices a ₹40 crore loss as coming profit before it shows. Inferred review use: when price rejects your thesis (a good result whose gap won't hold) or has already priced it (a run-up into the result), log the market's read as information, not as the market being wrong. Hindsight is the mirror trap: success is "very easy for us to see" afterwards (participant, P6-R41), so judge each decision in its 9:20 context (P7-R18). Fix both by writing the reason down before the outcome and reviewing against it. (see Q596)

<a id="w14-11"></a>

**W14.11. Conviction or ego? And what is "half-ass conviction"?**
*Taught.* A participant had sent Anurag "AI blogs" asking whether conviction comes "from a bigger sample size" or is "ego masquerading as conviction". A Damodaran-attributed [?] line: "There is nothing called conviction. It is all disguised ego." Anurag: "It is not always ego. You will always start off with some or the other bias", and what looks like ego from outside "is a well-enough decision in most cases". A participant: experience "in a particular similar setup, or even in a similar stock" builds it; Anurag: "hand-eye coordination… procedural memory" (MC P6-R13 ~2:34:58–2:36:00). Still, "if you have a bias, then obviously that bias takes your decision" (P6-R12). On acting on it: "If you have conviction, then have full conviction… Half-ass conviction is where a lot of trading systems actually break" (P5-R33 ~2:11:35). Anurag builds his after the gap, over "three or four days" (P5-R30). (see Q584, Q905)

<a id="w14-12"></a>

**W14.12. What is each style's "poison", and how does it enter the review?**
*Taught + Inferred.* Anurag: "despite the strategy that you use, there will be some or the other poison that you are going to swallow, some or the other regret… either getting shaken out of winners, or holding on to losses which are not moving for a very long time" (MC P6-R28 ~2:45:56). With very tight stops "you will get shaken out of big winners", and the winners you keep "will be, say, only half of the stocks which actually worked", which is "sufficient enough for your portfolio" (P6-R23 ~2:43:54). Inferred review rule: judge the stop move against the preselected management variant. Raising before a reclaim violates a reclaim-based policy, but is not automatically an error in a separately specified fast-cost policy. Later gains alone cannot choose the rule (P7-R20). DD's matching idea is Chirag's "devil": choose the trade-off you can live with; fast breakeven means more shake-outs (DD P4-R17). Nakul: it "helps make peace with selecting the devil" (~2:00:49). (see Q843)

<a id="w14-13"></a>

**W14.13. When should a review change a rule?**
*Taught + Default (test).* Only on data. DD: Chirag: "wherever you encounter a mental barrier, always quantify it… 1R — if you feel it's too early, tell me how early it is. Show me on the data" (DD P4-R28 ~1:45:56). His breakeven-trail search: stay between 1R and 3R; test forward on the next 20–50 trades or backward; count how many breakeven stop-outs a 1.5R–3R trail would have saved; keep 1R if ~90% of trades work as well (DD P4-R20–R23). He adds a factor only with data that it cuts failed trades (DD P3-R19). The masterclass shows rules evolving the same way: stops "started with 4 or 5%" and came down "because our entries became tighter" (MC P7-R29), and Anurag's objectives moved from pre-set to follow-through-based (MC P7-R34, P7-R35). Default (test): use small samples to identify specification defects, then test one versioned change on chronological independent periods with realistic costs and portfolio contention. Log all trials and dependence by date/event/sector, plus sensitivity to missed large winners. Twenty or fifty trades alone cannot establish readiness; judge net expectancy and tail risk, not only fewer failed trades (agent contract §7). (see Q889, Q886)

<a id="w14-14"></a>

**W14.14. How would you score the masterclass's own replays in a process-first journal?**
*Taught + Inferred.* The outcomes as taught:

- **Waaree RTL:** filled ₹1,231 with a 2% stop, trailed to cost, out at cost (MC ~1:54:54).
- **Persistent:** buy-stop above the red first bar, ~1.25–1.5% stop, never back to cost; "anywhere between 20 to 35%" size possible (~2:33:56, ~2:39:06).
- **Thyrocare:** ~15.6–16% gap, skipped; a 9:15 buyer exits "at a 2% loss" (Vishwa, ~2:37:03).
- **DCB Bank:** entry and re-entry both out at cost (~2:43:54).
- **The 14th:** BDL out at cost ("BDL fails"); Ashapura "just survived"; GIC not taken, margin full; Muthoot skipped on a "mini bias"; "GPIL is okay" (~3:17:20–3:21:24).

Inferred scoring: Waaree and Persistent earn the same process score (P6-R17). DCB and BDL are management lessons, the stop raised before a reclaim (P7-R20). GIC is a correct capacity skip (P7-R17). Muthoot is a bias error. (see Q841, Q860)

<a id="w14-15"></a>

**W14.15. How often is the deep dive repeated, and what do you compare season to season?**
*Taught + Default (test).* Every results quarter: "next quarter again we will do the same exercise again, after January–February… we'll keep doing it" (Chirag, MC P1-R4 ~0:05:20–0:06:21), with a monthly version planned for momentum-burst trades. Its purpose: "review the quarter… which stocks ran, and how the stocks' follow-up behaviour was", and where "additional entries and exits" could have been (~0:05:20). Season facts the speakers compare: this season had "only about 8–10 gap-ups" to tile, against ~12 stocks at a time in April '23 (P7-R32); early-season validation is missing, and 60–65% of results come in the last ~10 days (P5-R8, P5-R9); banks worked early this season (P5-R10). Default (test): compare the count of qualified EPs, the % that held Day 0, the % that gave a follow-through, which sectors worked, and the date by which 4–5 EPs had worked (MC P5-R4). Set your outcome mix beside Anurag's DD figures: per 100 EP trades, 30–40 losers (10–15 full −1R), 40–50% breakeven, 10–15% big winners (DD P5-R18). (see Q764, Q911)

<a id="w14-16"></a>

**W14.16. What else does the deep dive add on psychology?**
*Taught.* DD points the masterclass doesn't make:

- "There is only one edge in the market, and that is called RR"; good technical analysts have "a 30% or 40% success rate"; stop-outs and drawdowns are normal (Chirag, DD P3-R21–R23).
- "Are you playing the trade or are you playing your PnL?" Choosing well-being is acceptable if it would distort your decisions (Anurag, DD P5-R28, P5-R29). Chirag: ideally trade the chart, but "it is perfectly fine to trade well-being as well" (DD P5-R31).
- "What you sell goes up after you sell" (the DD host, Aishwarya) is memory bias; painful outcomes dominate memory (DD P2-R28).
- "It's the person who has the edge; it's not the strategies" (Chirag, DD P2-R27).
- "Drawdown is a feature in your trading, not a bug"; cutting risk at every 10% down optimises for drawdowns (Anurag [?], DD P5-R32, P5-R34).
- Keep playing the 30–40 EP trades a year; 3–6 of them make the year (Anurag, DD P5-R20).

(see Q892, Q907, Q908)

### Stage card

*Default (test) + Inferred:* proposed operational checks under the [operating guide](operating-guide.md) and the selected policy; source examples above remain attributed teaching.

- Compare decisions with their recorded policy and actual decision-time information before inspecting the later outcome.
- Keep every candidate, skip, failed gate, unfilled order, attempt and add; record costs, slippage and incidents as well as P&L.
- Evaluate entry failure versus thesis failure without relabelling the original event using future price action.
- Compare management variants on the same candidates with consistent costs, fills and portfolio capacity.
- Report net expectancy, win/scratch/loss definitions, MAE/MFE, drawdown, capital time and event-level rupee losses.
- Treat 20–50 trades as a diagnostic study size; use chronological independent periods and sensitivity to rare winners before promotion.
- Version one experimental change at a time and log all trials, including discarded ones.
- Re-run the database and execution review each season; documented source fidelity and clean lint do not establish a trading edge.

### Conflicts at this stage
- **Who the Suryakumar line is about.** Chirag aims it at Waaree, probably Waaree Energies (MC ~1:29:04); Anurag reuses it for the Waaree RTL simulation (MC ~2:40:09). MC inconsistency #6.
- **Conviction vs ego.** A Damodaran-attributed [?] line: conviction is "disguised ego". Anurag: "not always ego" (MC P6-R13). The KB records both.
- **Win rate.** Anurag calls EP "low-win-rate" (MC P6-R18), then credits tight stops with "a very high win rate" (MC P6-R23); the notes read the second as fewer capital losses. DD: the win-rate hack claims 70–80%, while 30–40 losers per 100 implies 60–70% (DD inconsistency #5).
- **Muthoot.** "Actual uptrend" (P6 ~3:08:45), "already extended" (P7 ~3:10:06), then a "mini bias" (~3:18:22). MC inconsistency #11.
- **Drawdowns vs fear.** "Drawdown is a feature in your trading, not a bug" (Anurag [?], DD P5-R32), yet a fearful executor should shrink the account for a month (DD P3-R37). Different problems; no stated rule for which applies when.
- **Trader vs fund manager.** As a trader Anish [?] would exit a Day-3 reversal; as a fund manager he waits for the stop (MC P5-R34). Review standards depend on the mandate.

### Not answered by the sources
- **A journal template.** The masterclass has none; the DD only says reviews should be about process (DD P2-R26). Default (test): the fields in W14.7, with topic 37's IDs (see Q593).
- **Review cadence and sample sizes.** Only Chirag's 20–50 trades for a trail level (DD P4-R21). Default (test): daily higher-timeframe pass; weekly tally of rule breaks; 20 tagged trades may trigger a diagnostic review; promotion requires the broader evidence in W14.13 and agent contract §7.
- **Metrics.** No expectancy, R-multiple or MAE definitions in the masterclass; the DD gives only Anurag's distribution (DD P5-R18). Default (test): R per attempt, win/scratch/loss split, and MAE in R (see Q600).
- **Replay tooling.** The tool and settings used for the bar-by-bar replays aren't named. Your call.
- **Practice volume.** Beyond "2–3 quarters" (DD P3-R34) and Chirag's "an hour" a day (DD ~0:58:28), no number of replays is given. Default (test): 10 replays a week, failures included (see Q764).
- **Season-comparison metrics.** Not given. Default (test) in W14.15.
- **The second way** to catch late movers, and the "AI blogs" on conviction, are never shown.
