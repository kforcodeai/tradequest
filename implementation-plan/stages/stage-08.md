# S8 — Pre-entry objective and package

**Source:** [workflow S8](../../workflow/ep-workflow.md#s8); [editable source](../../workflow/build/stages/stage-08.md). **Status:** planned, not implemented.

**Feasibility:** Package compilation is deterministic once choices exist. The source names alone cannot be automated. Human package selection is viable if saved before order submission and invalidated when required evidence changes.

**Inputs:** DS10, DS12, DS14 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP07, WP08, WP12 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D03](../10-decisions.md#d03), [D11](../10-decisions.md#d11), [D12](../10-decisions.md#d12), [D20](../10-decisions.md#d20), [D22](../10-decisions.md#d22), [D25](../10-decisions.md#d25). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T18, T30, T32, T36, T40 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s08-c01"></a>

### S08-C01

**Workflow check:** Record entry variant and management version before submission: initial stop, trailing condition/timeframe, partials, carry and final exit.

**Implementation:** Require entry variant plus management version, initial stop model, trailing clock/conditions, partials, carry and final exit on each attempt proposal. Validate compatibility and all required parameters.

<a id="s08-c02"></a>

### S08-C02

**Workflow check:** A named bias is evidence to record; it does not itself authorise a wider stop, larger size or overnight carry.

**Implementation:** Record a dated bias statement with evidence and reviewer identity. Bias supplies context but cannot alter permitted size, stop or carry outside the selected package.

<a id="s08-c03"></a>

### S08-C03

**Workflow check:** Keep fast-cost, reclaimed-pullback and wider-hold management as separate experiments; do not combine them opportunistically.

**Implementation:** Expose fast-cost, reclaimed-pullback and wider-hold variants as separate complete selections. Prevent opportunistic switching after price movement.

<a id="s08-c04"></a>

### S08-C04

**Workflow check:** Hybrid partials are unspecified in MC. Select them explicitly; the no-partials example belongs to Shubham's magnitude trade.

**Implementation:** Make hybrid partial quantity/rounding and core rules explicit. Preserve Shubham no-partials as one source-specific option, not an inherited universal default.

<a id="s08-c05"></a>

### S08-C05

**Workflow check:** Mark day-trade-only versus carry-eligible before entry. Carry eligibility still requires the S12 checks.

**Implementation:** Freeze day-trade-only or carry-eligible before reservation. Carry-eligible is still conditional on S12 setup/funding/stress/protection at the cutoff.

<a id="s08-c06"></a>

### S08-C06

**Workflow check:** Match monitoring needs to the trader/account's available attention and broker capabilities.

**Implementation:** Validate monitoring requirements against operator availability and actual broker capabilities. An unsupported or unmonitorable package cannot reach order intent.

<a id="s08-c07"></a>

### S08-C07

**Workflow check:** Missing package or mandate value → watch-only; no default conversion to velocity.

**Implementation:** Return WATCH_ONLY with required missing fields when a package or mandate is incomplete. The absence of bias does not choose velocity automatically.

<a id="s08-c08"></a>

### S08-C08

**Workflow check:** New conviction can inform a separately evaluated add or attempt; it cannot rewrite the original risk plan.

**Implementation:** Allow later conviction to generate a fresh reviewed add/attempt proposal through S8–S10. Preserve original attempt version and event/account risk history.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w8-1"></a>

### W8.1 — What do "velocity", "hybrid" and "magnitude" mean as these traders use them?

**Open.** Velocity, hybrid and magnitude lack complete definitions. [Source answer](../../workflow/ep-workflow.md#w8-1).

**Implementation / still needed:** D12 requires stop, trail, partials, carry, final exit and incident branches; undefined packages fail compilation.

<a id="w8-2"></a>

### W8.2 — Why must the objective be fixed before entry?

**Answered.** Objective must precede entry. [Source answer](../../workflow/ep-workflow.md#w8-2).

**Implementation / still needed:** Persist immutable attempt plan and evidence before reservation; prevent post-fill package replacement without explicit incident action.

<a id="w8-3"></a>

### W8.3 — What decides the objective: is it bias or no bias?

**Conflict.** Bias/no-bias examples map to styles, not an account mandate. [Source answer](../../workflow/ep-workflow.md#w8-3).

**Implementation / still needed:** D20 records human selection; missing bias does not auto-select velocity or authorize a wider stop.

<a id="w8-4"></a>

### W8.4 — What does each objective imply for the stop, partials, trailing and overnight carry?

**Partial.** Some stop/trail/carry examples exist; partials and exits incomplete. [Source answer](../../workflow/ep-workflow.md#w8-4).

**Implementation / still needed:** Compile explicit management fields; validate compatibility with entry and session capabilities; no inherited hybrid no-partials assumption.

<a id="w8-5"></a>

### W8.5 — Can you switch objectives in the middle of a trade?

**Answered.** Do not change objectives to rescue a failed trade. [Source answer](../../workflow/ep-workflow.md#w8-5).

**Implementation / still needed:** Version-lock attempt plan; later conviction may propose a new add/attempt through S10, preserving original risk history.

<a id="w8-6"></a>

### W8.6 — How does Anish decide "either I'm day-trading it, or I'm taking it forward" before entry, and why?

**Partial.** Day-trade versus carry classification is required by one mandate. [Source answer](../../workflow/ep-workflow.md#w8-6).

**Implementation / still needed:** Record account-specific holding permission before entry; never infer prop/fund-manager constraints from a clipped discussion.

<a id="w8-7"></a>

### W8.7 — Which constraints besides bias set the objective?

**Partial.** Time, mandate, margin and context shape choices. [Source answer](../../workflow/ep-workflow.md#w8-7).

**Implementation / still needed:** D03/D20 require operator capacity and account permissions; unmonitorable package is rejected even if chart attractive.

<a id="w8-8"></a>

### W8.8 — Was Shubham's objective magnitude or hybrid, and was managing it velocity-style a mismatch?

**Conflict.** Shubham labels the same example magnitude and hybrid. [Source answer](../../workflow/ep-workflow.md#w8-8).

**Implementation / still needed:** Store stated objective separately from actual management sequence; do not train a classifier on the inconsistent label as ground truth.

<a id="w8-9"></a>

### W8.9 — How did Anurag set objectives before, and how does he set them now?

**Reference.** Anurag describes evolution to post-gap conviction. [Source answer](../../workflow/ep-workflow.md#w8-9).

**Implementation / still needed:** Represent pre-entry allowed branches and subsequent evidence; avoid unlimited discretionary changes to an existing attempt.

<a id="w8-10"></a>

### W8.10 — Does the stock's own context change the objective?

**Open.** Context changes management, but no mapping is taught. [Source answer](../../workflow/ep-workflow.md#w8-10).

**Implementation / still needed:** Define mapping explicitly or require timestamped human selection before entry; compare alternatives without hindsight selection.

<a id="w8-11"></a>

### W8.11 — What is each style's "poison"?

**Answered.** Tight and wide stops have different trade-offs. [Source answer](../../workflow/ep-workflow.md#w8-11).

**Implementation / still needed:** Measure shake-outs, capital time, drawdown and net outcomes on common entries; no style chosen from one winning example.

<a id="w8-12"></a>

### W8.12 — What outcome distribution do the speakers describe?

**Conflict.** Reported failure/win/return distributions lack reconciled samples. [Source answer](../../workflow/ep-workflow.md#w8-12).

**Implementation / still needed:** Keep source claims out of priors/readiness gates; define net win/scratch/loss and estimate independently.

<a id="w8-13"></a>

### W8.13 — Does the outcome tell you which objective was right?

**Answered.** Outcome alone does not decide whether the process was correct. [Source answer](../../workflow/ep-workflow.md#w8-13).

**Implementation / still needed:** Score policy adherence before viewing later P&L; counterfactual alternatives stay separate research runs.

<a id="w8-14"></a>

### W8.14 — Is conviction just ego?

**Reference.** Conviction may be experience or ego; no reliable automatic test. [Source answer](../../workflow/ep-workflow.md#w8-14).

**Implementation / still needed:** Record evidence, uncertainty and reviewer identity; do not infer operator fitness or extra risk allowance from language.

<a id="w8-15"></a>

### W8.15 — What is "half-ass conviction", and why does it break systems?

**Partial.** Coherent management is required; hybrid mechanics unspecified. [Source answer](../../workflow/ep-workflow.md#w8-15).

**Implementation / still needed:** Compiler rejects internally incompatible packages and missing branches; conviction cannot override S10/S12 limits.

