# S1 — Season and market permission

**Source:** [workflow S1](../../workflow/ep-workflow.md#s1); [editable source](../../workflow/build/stages/stage-01.md). **Status:** planned, not implemented.

**Feasibility:** Season metrics are straightforward once point-in-time labels exist. Their predictive value is unknown. Themes and market permission need an explicit formula/rubric rather than automated interpretation of source anecdotes.

**Inputs:** DS02, DS06, DS08, DS10, DS12 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP05, WP08, WP09 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D13](../10-decisions.md#d13), [D14](../10-decisions.md#d14), [D25](../10-decisions.md#d25), [D34](../10-decisions.md#d34). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T03, T13, T14, T18, T38 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s01-c01"></a>

### S01-C01

**Workflow check:** Load the selected policy, current market context and outstanding exposure; unknown required permission → watch-only.

**Implementation:** Load a complete research policy and current account snapshot. Resolve permission through one decision table; expose missing mandatory context and account uncertainty before ranking.

<a id="s01-c02"></a>

### S01-C02

**Workflow check:** Use the season calendar as context. The illustrated October–November window and 4–5 winners are source observations, not automatic entry permission (W1.4).

**Implementation:** Create season workload observations from scheduled and actual filings. Treat quarter windows as context and preserve issuer fiscal-year differences rather than fabricating release dates.

<a id="s01-c03"></a>

### S01-C03

**Workflow check:** For the proposed S1 measure, use the last ten fully matured Day-5 outcomes; pending events are neither wins nor failures (W1.5).

**Implementation:** Subscribe to matured outcome events and build the selected ten-event experimental window. Pending Day-5 rows do not enter either numerator or denominator; Q187 is a different feature version.

<a id="s01-c04"></a>

### S01-C04

**Workflow check:** Record successes, denominator, sector concentration and availability time; do not use the speakers' ~80% failure claim as a measured baseline.

**Implementation:** Publish successes, denominator, sector/issuer concentration, input IDs and available-at. Never initialize the counter from a speaker-reported success/failure rate.

<a id="s01-c05"></a>

### S01-C05

**Workflow check:** Opening anticipation requires its own specified/tested variant and S8–S10 checks. A season count cannot authorise it alone.

**Implementation:** Evaluate opening anticipation only under its own variant plus S8–S10. A successful season flag may be one input but cannot be the complete permission rule.

<a id="s01-c06"></a>

### S01-C06

**Workflow check:** Set the day's risk permission and capacity before ranking names. Refresh when the declared review event occurs.

**Implementation:** Emit a dated context/permission snapshot and next-review trigger. A downgrade inhibits specified new risk and requests declared management review, not an untested blanket liquidation.

<a id="s01-c07"></a>

### S01-C07

**Workflow check:** Light session → replay drills; busy session → same gates, fewer candidates if attention or execution capacity is full.

**Implementation:** Measure active candidate/position workload. On light days offer replay; on overloaded days reduce new candidate attention and log skips while retaining all exposure monitoring.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w1-1"></a>

### W1.1 — What does "overall context" mean in MC Part 1, and what exactly is checked?

**Answered.** MC overall context is not an index/breadth decision tree. [Source answer](../../workflow/ep-workflow.md#w1-1).

**Implementation / still needed:** Record fundamental/technical context; any regime gate is D14 research policy with its own evidence.

<a id="w1-2"></a>

### W1.2 — Why does the results season matter so much?

**Reference.** Season concentration and liquidity are source observations. [Source answer](../../workflow/ep-workflow.md#w1-2).

**Implementation / still needed:** Measure event counts and realized capacity by season; do not pre-authorize bigger size because the calendar says earnings season.

<a id="w1-3"></a>

### W1.3 — When is EP season, and how are results spread through it?

**Partial.** October–November workload is illustrated; other periods are not specified. [Source answer](../../workflow/ep-workflow.md#w1-3).

**Implementation / still needed:** Derive expected workload from issuer calendar and actual receipts; fiscal-year exceptions and special sessions remain data-driven.

<a id="w1-4"></a>

### W1.4 — How do you know the season is working, and what changes once it is?

**Partial.** Four or five successes inform a source anticipation example. [Source answer](../../workflow/ep-workflow.md#w1-4).

**Implementation / still needed:** Separate descriptive season evidence from anticipation permission; D13 must define denominator, horizon and action.

<a id="w1-5"></a>

### W1.5 — How do you count the “four or five” EPs that have worked?

**Partial.** Workflow proposes ten matured Day-5 outcomes; Q187 uses twenty. [Source answer](../../workflow/ep-workflow.md#w1-5).

**Implementation / still needed:** Implement named label/window versions and availability gates; deterministic ties and censored events require explicit rules.

<a id="w1-6"></a>

### W1.6 — What should you do early in a season, before you can know?

**Answered.** Early-season uncertainty means confirmation rather than assumed validation. [Source answer](../../workflow/ep-workflow.md#w1-6).

**Implementation / still needed:** Expose UNKNOWN context and selected variant permission; enable replay drills and family watch independently of anticipation.

<a id="w1-7"></a>

### W1.7 — How many good EPs should a quarter give, and how does that relate to margin?

**Reference.** Quarterly winners and margin figures are personal anecdotes. [Source answer](../../workflow/ep-workflow.md#w1-7).

**Implementation / still needed:** Measure portfolio funding and outcome distribution; no trade-count target or expected-return setting is inferred.

<a id="w1-8"></a>

### W1.8 — Does index trend or market regime gate EP trades?

**Open.** Neither video gives a universal index veto. [Source answer](../../workflow/ep-workflow.md#w1-8).

**Implementation / still needed:** D14 defines benchmark/breadth/volatility permission and precedence, or explicitly omits optional gates.

<a id="w1-9"></a>

### W1.9 — Do macro events or the current tape enter the season read?

**Reference.** Macro examples explain context, not executable filters. [Source answer](../../workflow/ep-workflow.md#w1-9).

**Implementation / still needed:** Store timestamped scenario notes; require observable conditions and a predeclared action before automating any macro rule.

<a id="w1-10"></a>

### W1.10 — How do themes and sector sequencing feed a bias?

**Partial.** Peer/theme evidence can inform bias but conflicts with neglect. [Source answer](../../workflow/ep-workflow.md#w1-10).

**Implementation / still needed:** Version issuer-theme links and evidence; aggregate correlated exposure; test theme preference separately from neglect gates.

<a id="w1-11"></a>

### W1.11 — Light days vs peak days: what changes?

**Answered.** Same process runs at different workload levels. [Source answer](../../workflow/ep-workflow.md#w1-11).

**Implementation / still needed:** Benchmark peak ingestion/ranking/review queues; cap attention without lowering data, policy or execution requirements.

