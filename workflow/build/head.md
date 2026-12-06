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

| Stage | Questions |
|---|---|
STAGE_INDEX_PLACEHOLDER
