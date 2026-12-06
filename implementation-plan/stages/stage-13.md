# S13 — Family setups and re-entry

**Source:** [workflow S13](../../workflow/ep-workflow.md#s13); [editable source](../../workflow/build/stages/stage-13.md). **Status:** planned, not implemented.

**Feasibility:** The architecture supports all family branches, but most source pattern terms are underspecified. Implement one explicit continuation/pullback/reset grammar at a time and share allocation/protection infrastructure.

**Inputs:** DS01, DS02, DS04, DS06, DS08, DS12 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP07, WP08, WP13 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D17](../10-decisions.md#d17), [D18](../10-decisions.md#d18), [D19](../10-decisions.md#d19), [D23](../10-decisions.md#d23), [D24](../10-decisions.md#d24), [D30](../10-decisions.md#d30). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T19, T21, T23, T30, T31, T35, T36 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s13-c01"></a>

### S13-C01

**Workflow check:** Keep continuation/pullback and failure-reset candidates in distinct states linked to the original catalyst.

**Implementation:** Create separate continuation, pullback, reset and re-entry watches under the catalyst event. Preserve why Day 0 failed or was skipped plus all actual attempts and losses.

<a id="s13-c02"></a>

### S13-C02

**Workflow check:** Apply each variant's base, reclaim, trigger and stop rules; a Day-0-low breach may disqualify a continuation while creating reset research.

**Implementation:** Evaluate causal base duration/depth, pullback/reclaim, trigger and invalidation from the chosen family policy. A Day-0-low breach can reject continuation and open reset review rather than delete the event.

<a id="s13-c03"></a>

### S13-C03

**Workflow check:** Do not buy a pattern name alone. Require the defined demand/structure evidence using bars known at the decision time.

**Implementation:** Require the declared observable demand/structure components; pattern names and narratives alone cannot create executable readiness. Unknown required history stays watch-only.

<a id="s13-c04"></a>

### S13-C04

**Workflow check:** A close-based signal becomes actionable only after that close is available; simulate the next executable fill.

**Implementation:** For daily-close signals, save completion/receipt and generate a next-executable-opportunity entry with current gap/price/risk checks; no retrospective fill at the signal close.

<a id="s13-c05"></a>

### S13-C05

**Workflow check:** Re-entry is a fresh attempt through S8–S10, with original event losses and reservations retained.

**Implementation:** Create fresh attempt identity and invoke S8–S10 on every re-entry. Preserve remaining event allowance, working orders and all issuer/account exposure.

<a id="s13-c06"></a>

### S13-C06

**Workflow check:** Enforce a fixed rupee event budget and an explicit attempt/add limit; different attempt R0 values cannot simply be summed as interchangeable R.

**Implementation:** Enforce explicit event rupee budget, attempts/add counts and replenishment convention. Different original R denominators cannot be summed as interchangeable risk allowance.

<a id="s13-c07"></a>

### S13-C07

**Workflow check:** Use the common ranker and capacity constraints for family setups and new gaps; any time-priority rule must be specified beforehand.

**Implementation:** Allocate alongside new Day-0 candidates through the common ranker and account serialization. If time priority is selected, version it explicitly and measure skipped opportunities.

<a id="s13-c08"></a>

### S13-C08

**Workflow check:** A new result opens a new event/review, not an instruction to delete or abandon management of an existing holding.

**Implementation:** On new results, create a linked new catalyst/review and expire only the chosen old watch branches. Existing holdings/protection continue under their own management until reconciled closure.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w13-1"></a>

### W13.1 — Which setups make up an EP's "family", and why keep watching a stock after its Day-0 trade fails?

**Answered.** EP family permits later attempts under one catalyst. [Source answer](../../workflow/ep-workflow.md#w13-1).

**Implementation / still needed:** Separate family setup, attempt and tranche IDs; preserve parent event and remaining budget through every route.

<a id="w13-2"></a>

### W13.2 — A steep run-up precedes the gap. Do you buy Day 0 or wait for the follow-through?

**Conflict.** Run-up usually defers Day 0; surprise exception is disputed. [Source answer](../../workflow/ep-workflow.md#w13-2).

**Implementation / still needed:** Apply selected Day-0 gate and route deferred candidate to independently specified family setup; no hindsight exception.

<a id="w13-3"></a>

### W13.3 — Which other situations send the trade to the follow-through instead of Day 0?

**Partial.** Intraday results, overhead MAs and late news lead to later setups. [Source answer](../../workflow/ep-workflow.md#w13-3).

**Implementation / still needed:** Retain original timing and rejection reason; compute new structure on its own clock rather than reuse first-bar entry.

<a id="w13-4"></a>

### W13.4 — Day 0 and the next days have left the stock extended (OFSS). What is an EP pullback, and what are you waiting for?

**Open.** EP pullback needs depth, MA and confirmation definitions. [Source answer](../../workflow/ep-workflow.md#w13-4).

**Implementation / still needed:** D23 specifies observed pullback and reclaim; daily-close version creates next-executable signal, with real structural stop.

<a id="w13-5"></a>

### W13.5 — How do you judge a post-EP flag before buying its break?

**Partial.** Demand quality matters more than flag name. [Source answer](../../workflow/ep-workflow.md#w13-5).

**Implementation / still needed:** Define causal demand/relative-strength/contraction metrics or reviewed rubric; do not infer hidden buyer intent.

<a id="w13-6"></a>

### W13.6 — What is the 3M follow-up entry, and where does its stop go?

**Conflict.** 3M chart/stop absent; proposed capped structural stop is inconsistent. [Source answer](../../workflow/ep-workflow.md#w13-6).

**Implementation / still needed:** Use defined structure low and reject if too wide; separate fixed-stop trial; reconstruct chart before case-specific assertions.

<a id="w13-7"></a>

### W13.7 — After two or three big bars, is the next day's opening-range breakout an entry?

**Partial.** Next-day ORB after extension may be premature. [Source answer](../../workflow/ep-workflow.md#w13-7).

**Implementation / still needed:** Implement extension/cool-off gate per family variant; DD fixed-stop later-entry method stays separate.

<a id="w13-8"></a>

### W13.8 — What is the "desperate entry" mistake in an extended stock?

**Answered.** Do not enter simply from fear of missing an extended winner. [Source answer](../../workflow/ep-workflow.md#w13-8).

**Implementation / still needed:** Require new structure, bounded fill and remaining budget; journal discretionary urge as a note, never a trigger.

<a id="w13-9"></a>

### W13.9 — You were stopped out and the stock goes up. Do you re-enter?

**Partial.** Fresh logical entry after stop-out is allowed; exact trigger absent. [Source answer](../../workflow/ep-workflow.md#w13-9).

**Implementation / still needed:** Re-entry creates new attempt with declared reclaim/stop/management and retained realized event losses/costs.

<a id="w13-10"></a>

### W13.10 — DCB Bank: why did even the re-entry fail, and what management would have kept you in?

**Reference.** DCB re-entry can fail under fast trailing. [Source answer](../../workflow/ep-workflow.md#w13-10).

**Implementation / still needed:** Compare source packages with identical causal inputs; do not choose magnitude after observing a future winning move.

<a id="w13-11"></a>

### W13.11 — What about stocks that work later? What is the "second way" to catch them?

**Open.** Second way to catch late movers was never stated. [Source answer](../../workflow/ep-workflow.md#w13-11).

**Implementation / still needed:** Mark source gap; implement follow-up/re-entry only from separately specified supported rules, not invented attribution.

<a id="w13-12"></a>

### W13.12 — Should a stock whose earlier EP attempts failed be dropped?

**Partial.** Failed earlier events can precede a new successful result. [Source answer](../../workflow/ep-workflow.md#w13-12).

**Implementation / still needed:** Link distinct result catalysts and earlier outcomes; next event must be materially new, with issuer/account exposure still counted.

<a id="w13-13"></a>

### W13.13 — A hyped stock keeps failing. Do you keep re-attempting it?

**Partial.** Repeated hyped failures are a warning, not a precise veto. [Source answer](../../workflow/ep-workflow.md#w13-13).

**Implementation / still needed:** Use D15 popularity evidence and explicit attempt/loss caps; no unlimited attempts based on changing narrative labels.

<a id="w13-14"></a>

### W13.14 — Waaree RTL, Ashapura and BDL: what do the masterclass's own cases look like as family setups?

**Reference.** Family mappings of Waaree/Ashapura/BDL are inferred. [Source answer](../../workflow/ep-workflow.md#w13-14).

**Implementation / still needed:** Keep mapping provenance and day-count uncertainty; use actual chart evidence for calibrated reset/flag labels.

<a id="w13-15"></a>

### W13.15 — How do follow-through candidates compete with fresh Day-0 gaps for attention and margin?

**Conflict.** Local stop-distance/time ranking differs from common ranker. [Source answer](../../workflow/ep-workflow.md#w13-15).

**Implementation / still needed:** Operating-guide ranker governs; D24 separately tests time priority and records capital/attention contention across families.

<a id="w13-16"></a>

### W13.16 — How many attempts may one catalyst get, and when does a stock leave the family list?

**Open.** Attempt/add count, expiry and event loss budget are proposals. [Source answer](../../workflow/ep-workflow.md#w13-16).

**Implementation / still needed:** D30 specifies counts, gain-replenishment and fixed rupee allowance; continuation failure does not delete reset research or holdings.

<a id="w13-17"></a>

### W13.17 — What does the deep dive add on follow-through and failure resets?

**Partial.** DD adds later-day monitoring and trading around a core. [Source answer](../../workflow/ep-workflow.md#w13-17).

**Implementation / still needed:** Plan those as explicit variants with inventory/cash/cost transitions; original missed signal remains expired.

