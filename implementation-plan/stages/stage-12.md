# S12 — Carry, multi-day management and final exit

**Source:** [workflow S12](../../workflow/ep-workflow.md#s12); [editable source](../../workflow/build/stages/stage-12.md). **Status:** planned, not implemented.

**Feasibility:** Carry decisions are feasible only with a complete terminal-exit policy and correct funding/session semantics. Overnight liquidity is uncertain; lower-circuit or halt exposure may remain unresolved for multiple sessions.

**Inputs:** DS02, DS04, DS06, DS08, DS09, DS12, DS13 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP12, WP14 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D12](../10-decisions.md#d12), [D22](../10-decisions.md#d22), [D25](../10-decisions.md#d25), [D26](../10-decisions.md#d26), [D28](../10-decisions.md#d28), [D30](../10-decisions.md#d30). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T09, T28, T29, T30, T32, T33, T34, T35 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s12-c01"></a>

### S12-C01

**Workflow check:** Before the applicable continuous-session/broker cut-off, check the predeclared day-trade-only or carry-eligible branch.

**Implementation:** Evaluate predeclared day-trade/carry branch before applicable continuous/auction/broker cutoff. The exact deadline is security/date specific and includes order-processing allowance chosen in policy.

<a id="s12-c02"></a>

### S12-C02

**Workflow check:** Carry requires valid setup, funded exposure, portfolio stress capacity and a known next-session protection plan; bias and stop-at-cost are insufficient.

**Implementation:** Check surviving setup, actual funding/sellability, joint adverse scenarios and next-session protection mechanism. A bias or stop-at-cost does not supply missing capacity.

<a id="s12-c03"></a>

### S12-C03

**Workflow check:** Use a timestamped provisional close-location check for a pre-close decision; never observe the final close and assume a fill at that same close.

**Implementation:** Use an explicitly provisional price/range before cutoff, or wait for official close and act at the next executable opportunity. Persist which clock the rule requires.

<a id="s12-c04"></a>

### S12-C04

**Workflow check:** Treat Day-1 cool-off and Days-2–4 strength as source expectations, not promises. Execute the chosen invalidation/time/exit rule.

**Implementation:** Track observed post-event path and selected invalidation/time exit through Days 1–5 and beyond. Source ideal paths are review context, not guaranteed recovery.

<a id="s12-c05"></a>

### S12-C05

**Workflow check:** Keep daily MA exits distinct from the 1-minute trail; record MA type, timeframe and availability time.

**Implementation:** Separate daily indicator versions from minute trails and release them only after relevant data completion/receipt. Retain a specified protective stop alongside close-based exit logic.

<a id="s12-c06"></a>

### S12-C06

**Workflow check:** Adds and re-entries require fresh S8–S10 checks with the same remaining event budget.

**Implementation:** Route later adds/re-entries through S8–S10 with existing holdings, event budgets and current market/account state included.

<a id="s12-c07"></a>

### S12-C07

**Workflow check:** An exit signal is not a fill. Reconcile residual exposure and keep incident monitoring active through halts or circuit locks.

**Implementation:** Reconcile each exit through confirmed trades; keep residual protection/incident monitoring through partial fills, unavailable buyers, halts and phase transitions.

<a id="s12-c08"></a>

### S12-C08

**Workflow check:** Record ambiguous case dates as ambiguous; do not turn Waaree's spoken day counts into verified historical timestamps.

**Implementation:** Keep teaching-case day/price ambiguity in the journal. Actual position history follows verified event/session/fill timestamps and is never inferred from narrated day numbers.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w12-1"></a>

### W12.1 — What decides whether a Day-0 position is carried overnight?

**Answered.** Carry classification must precede the trade. [Source answer](../../workflow/ep-workflow.md#w12-1).

**Implementation / still needed:** Record eligibility before submission and recheck S12 conditions; failed day trade cannot self-convert into carry.

<a id="w12-2"></a>

### W12.2 — With what stop is a carried position held, and are partials taken?

**Partial.** Original/deep stops and no-partial example do not define all holds. [Source answer](../../workflow/ep-workflow.md#w12-2).

**Implementation / still needed:** Specify daily versus intraday invalidation, protection validity, partial rounding and residual stop; hybrid remains incomplete until chosen.

<a id="w12-3"></a>

### W12.3 — What at the Day-0 close supports a carry, and what argues against it?

**Partial.** Upper-half close is proposed and unavailable before final close. [Source answer](../../workflow/ep-workflow.md#w12-3).

**Implementation / still needed:** Choose provisional pre-cutoff measure or official-close/next-opportunity action; never combine final-close knowledge with same-close fill.

<a id="w12-4"></a>

### W12.4 — What is the ideal path after Day 0, and what does a weak one look like?

**Reference.** Ideal cool-off and strong later days are expectations. [Source answer](../../workflow/ep-workflow.md#w12-4).

**Implementation / still needed:** Track observed path features; act only on selected invalidation/time rules, not failure to resemble an anecdotal ideal.

<a id="w12-5"></a>

### W12.5 — When does conviction form, and what changes once you have it?

**Partial.** Conviction can build after three/four sessions. [Source answer](../../workflow/ep-workflow.md#w12-5).

**Implementation / still needed:** Record dated evidence; changes allowed only within predeclared branches or fresh add/attempt evaluation.

<a id="w12-6"></a>

### W12.6 — Which signals build conviction during Days 1–5?

**Partial.** Demand/relative strength observations inform conviction. [Source answer](../../workflow/ep-workflow.md#w12-6).

**Implementation / still needed:** Compute benchmark-relative behaviour and price/volume proxies; do not assert holders refused to sell from OHLC alone.

<a id="w12-7"></a>

### W12.7 — How did Waaree RTL behave after Day 0, and how did each stop fare?

**Conflict.** Waaree reversal day and actual stop execution are ambiguous. [Source answer](../../workflow/ep-workflow.md#w12-7).

**Implementation / still needed:** Keep alternative case interpretations until original chart/order evidence resolves them; no fabricated definitive Day-2 label.

<a id="w12-8"></a>

### W12.8 — What does DCB Bank teach about carrying?

**Reference.** DCB illustrates carry/stop trade-off. [Source answer](../../workflow/ep-workflow.md#w12-8).

**Implementation / still needed:** Compare fixed management versions on complete data; later winner does not validate an earlier funding or exit assumption.

<a id="w12-9"></a>

### W12.9 — How did Ashapura behave after Day 0, and what did it show?

**Reference.** Ashapura near-miss day and stop are uncertain. [Source answer](../../workflow/ep-workflow.md#w12-9).

**Implementation / still needed:** Preserve source case with unresolved fields; use independently reconstructed data for measured conviction/exit features.

<a id="w12-10"></a>

### W12.10 — If conviction comes only later, why take and hold the Day-0 entry at all?

**Reference.** Early entry can give room for later adds/pullbacks. [Source answer](../../workflow/ep-workflow.md#w12-10).

**Implementation / still needed:** Measure weighted costs and actual surviving inventory; early profits do not waive add or current-equity stress limits.

<a id="w12-11"></a>

### W12.11 — After 2–3 big daily bars, what should a holder expect and do?

**Partial.** Extension suggests pause; no automatic sell rule taught. [Source answer](../../workflow/ep-workflow.md#w12-11).

**Implementation / still needed:** Hold/manage under selected package; block adds until their own defined setup appears; no inferred profit target.

<a id="w12-12"></a>

### W12.12 — Can you add during Days 1–5, and where?

**Partial.** Multi-day pullback to 10 MA is an add example. [Source answer](../../workflow/ep-workflow.md#w12-12).

**Implementation / still needed:** Specify daily MA and causal reclaim; size add through S10 and maintain core/residual protection after partial exits.

<a id="w12-13"></a>

### W12.13 — Are there profit targets or a final exit rule?

**Open.** Masterclass lacks full profit target/terminal exit rules. [Source answer](../../workflow/ep-workflow.md#w12-13).

**Implementation / still needed:** D22 requires trailing, time and final-exit semantics; close-based exits execute next eligible opportunity with cost/fill modelling.

<a id="w12-14"></a>

### W12.14 — What does DD add on partial sales, hedges and trimming?

**Conflict.** DD calls partial long reduction a hedge and mentions shorts. [Source answer](../../workflow/ep-workflow.md#w12-14).

**Implementation / still needed:** Implement actual owned-share reduction/rebuy only within mandate; separate short overlay is outside first long-cash route.

<a id="w12-15"></a>

### W12.15 — What does DD add on how long an EP is held?

**Partial.** Quarterly review horizon is narrative, not a full holding policy. [Source answer](../../workflow/ep-workflow.md#w12-15).

**Implementation / still needed:** Link next results to fresh thesis/risk review; choose stalled-hold and capital-reallocation rules before replay.

<a id="w12-16"></a>

### W12.16 — Which market mechanics bear on carrying through the close and the next open?

**Answered.** Phase transitions, funding and gap risk affect carry. [Source answer](../../workflow/ep-workflow.md#w12-16).

**Implementation / still needed:** Load security/date/broker profile, validate next-session protection and run joint stress; future session rules do not apply early.

