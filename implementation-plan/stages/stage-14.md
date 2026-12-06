# S14 — Journal, review and research improvement

**Source:** [workflow S14](../../workflow/ep-workflow.md#s14); [editable source](../../workflow/build/stages/stage-14.md). **Status:** planned, not implemented.

**Feasibility:** Automated journaling and reproducible reports are feasible if the ledger is complete. Profitability and promotion remain empirical questions. Ambiguous source examples cannot substitute for measured account history.

**Inputs:** DS01, DS02, DS04, DS06, DS08, DS12, DS13, DS14 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP09, WP10, WP15 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D31](../10-decisions.md#d31), [D33](../10-decisions.md#d33), [D34](../10-decisions.md#d34), [D35](../10-decisions.md#d35), [D39](../10-decisions.md#d39), [D40](../10-decisions.md#d40). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T31, T36, T37, T38, T39, T40 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s14-c01"></a>

### S14-C01

**Workflow check:** Compare decisions with their recorded policy and actual decision-time information before inspecting the later outcome.

**Implementation:** Reconstruct decisions from frozen inputs and policy before showing subsequent outcomes. Score observed adherence separately from P&L and retain unknown/unauditable cases.

<a id="s14-c02"></a>

### S14-C02

**Workflow check:** Keep every candidate, skip, failed gate, unfilled order, attempt and add; record costs, slippage and incidents as well as P&L.

**Implementation:** Journal every discovery, gate failure, attention/capital skip, unfilled order, attempt, add, cost and incident. Connect events, decisions, reservations, fills and reviewer annotations through stable IDs.

<a id="s14-c03"></a>

### S14-C03

**Workflow check:** Evaluate entry failure versus thesis failure without relabelling the original event using future price action.

**Implementation:** Evaluate failed entry versus failed thesis under the selected definitions; append a later family classification without rewriting original catalyst or eligibility history.

<a id="s14-c04"></a>

### S14-C04

**Workflow check:** Compare management variants on the same candidates with consistent costs, fills and portfolio capacity.

**Implementation:** Run management/ranker comparisons on the same eligible population with identical availability/cost/fill assumptions and full portfolio resource contention.

<a id="s14-c05"></a>

### S14-C05

**Workflow check:** Report net expectancy, win/scratch/loss definitions, MAE/MFE, drawdown, capital time and event-level rupee losses.

**Implementation:** Report net expectancy, scratch definition, MAE/MFE, account drawdown/time underwater, capital time and event rupee losses, plus data/fill coverage and unresolved positions.

<a id="s14-c06"></a>

### S14-C06

**Workflow check:** Treat 20–50 trades as a diagnostic study size; use chronological independent periods and sensitivity to rare winners before promotion.

**Implementation:** Use small samples to diagnose defects; assess chronological independent periods, clusters and sensitivity to missing major winners before proposing promotion.

<a id="s14-c07"></a>

### S14-C07

**Workflow check:** Version one experimental change at a time and log all trials, including discarded ones.

**Implementation:** Register every experimental change/trial with data/code/policy hashes, decision owner and evidence. New versions are prospective and cannot mutate active attempt plans.

<a id="s14-c08"></a>

### S14-C08

**Workflow check:** Re-run the database and execution review each season; documented source fidelity and clean lint do not establish a trading edge.

**Implementation:** Publish daily reconciliation, weekly process/incident review and season research manifests back to S0/S1. Source lint/quote checks remain documentation checks, not economic validation.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w14-1"></a>

### W14.1 — How do you judge a trade: by its process or its outcome?

**Answered.** Process adherence and outcome are separate. [Source answer](../../workflow/ep-workflow.md#w14-1).

**Implementation / still needed:** Compute compliance from frozen inputs/policy first, then economics; preserve correct losing trades and incorrect profitable trades.

<a id="w14-2"></a>

### W14.2 — Which questions did the masterclass replays ask, so a review can reuse them?

**Partial.** Replay prompts exist without a formal journal template. [Source answer](../../workflow/ep-workflow.md#w14-2).

**Implementation / still needed:** Turn prompts into structured review fields with evidence links and reviewer timestamps; subjective counterfactuals separate from actual decisions.

<a id="w14-3"></a>

### W14.3 — What does judging "the decision based on the 9:20 context" require of a review?

**Answered.** Decision-time context must be frozen. [Source answer](../../workflow/ep-workflow.md#w14-3).

**Implementation / still needed:** Store immutable snapshots for every actual action, not only 09:20; allow replay clock to reveal information sequentially.

<a id="w14-4"></a>

### W14.4 — Why count where the setup failed, not only where it worked?

**Answered.** Study failures and all formed setups. [Source answer](../../workflow/ep-workflow.md#w14-4).

**Implementation / still needed:** Use all-discovered cohort with rejects/unfilleds; report exclusions and sample selection before estimating performance.

<a id="w14-5"></a>

### W14.5 — Why review on a higher timeframe, and what are you looking for?

**Answered.** Higher-timeframe review helps interpret noise and reclaim. [Source answer](../../workflow/ep-workflow.md#w14-5).

**Implementation / still needed:** Generate causal 1/5-minute/daily views with shared adjustment basis; later review features cannot alter earlier decisions.

<a id="w14-6"></a>

### W14.6 — What should the journal ask: regret or process?

**Answered.** Journal asks process/capital-allocation questions rather than regret. [Source answer](../../workflow/ep-workflow.md#w14-6).

**Implementation / still needed:** Capture allocation constraints and alternative opportunities at the time; evaluate opportunity cost in a portfolio simulation.

<a id="w14-7"></a>

### W14.7 — What should be recorded for each event and each attempt so the database grows?

**Partial.** Event/attempt fields are proposed and contract adds operational lineage. [Source answer](../../workflow/ep-workflow.md#w14-7).

**Implementation / still needed:** Implement linked event, attempt, tranche, decision, fill, reservation, cost and incident tables with reproducible case exports.

<a id="w14-8"></a>

### W14.8 — How should you practise, and why on light days?

**Answered.** Blind replay on light days builds execution skill. [Source answer](../../workflow/ep-workflow.md#w14-8).

**Implementation / still needed:** Use simulator isolated from account credentials; hide future bars and log recognition, sizing, cancellation and recovery latency.

<a id="w14-9"></a>

### W14.9 — Which execution drills does the deep dive add?

**Reference.** Physical drills and small-account suggestions are personal advice. [Source answer](../../workflow/ep-workflow.md#w14-9).

**Implementation / still needed:** Offer replay drills and measure operator task performance; no live capital allocation or readiness inferred from practice volume.

<a id="w14-10"></a>

### W14.10 — Thinking you're smarter than the market, and hindsight: how do these traps show up in review?

**Reference.** Price feedback and hindsight warnings motivate disciplined review. [Source answer](../../workflow/ep-workflow.md#w14-10).

**Implementation / still needed:** Record hypothesis/invalidation before outcome; review against observed evidence instead of declaring market expectations known.

<a id="w14-11"></a>

### W14.11 — Conviction or ego? And what is "half-ass conviction"?

**Reference.** Conviction/ego distinction is not a measurable source rule. [Source answer](../../workflow/ep-workflow.md#w14-11).

**Implementation / still needed:** Record explicit evidence and overrides; no language-model psychometric decision or budget escalation.

<a id="w14-12"></a>

### W14.12 — What is each style's "poison", and how does it enter the review?

**Answered.** Trade-offs are judged against the preselected policy. [Source answer](../../workflow/ep-workflow.md#w14-12).

**Implementation / still needed:** Compare net tails, shake-outs and capital time; early trail is a violation only if that package forbids it.

<a id="w14-13"></a>

### W14.13 — When should a review change a rule?

**Partial.** Rule changes need data; small diagnostic samples do not prove readiness. [Source answer](../../workflow/ep-workflow.md#w14-13).

**Implementation / still needed:** Register all trials, chronological splits, costs and tail/winner sensitivity; promotion uses D35 evidence gates.

<a id="w14-14"></a>

### W14.14 — How would you score the masterclass's own replays in a process-first journal?

**Conflict.** Illustrative process scores risk retrospective judgement and uncertain fills. [Source answer](../../workflow/ep-workflow.md#w14-14).

**Implementation / still needed:** Score only reconstructable decisions against their chosen policy; unresolved examples stay teaching cases, not verified performance.

<a id="w14-15"></a>

### W14.15 — How often is the deep dive repeated, and what do you compare season to season?

**Partial.** Quarterly deep dive cadence exists; exact metrics are proposals. [Source answer](../../workflow/ep-workflow.md#w14-15).

**Implementation / still needed:** Generate season cohort/coverage, net outcomes, matured participation and capacity reports; keep source distributions separate.

<a id="w14-16"></a>

### W14.16 — What else does the deep dive add on psychology?

**Reference.** Psychology and edge claims are unverified teaching statements. [Source answer](../../workflow/ep-workflow.md#w14-16).

**Implementation / still needed:** Use review prompts and mandate-defined drawdown/fitness actions; anecdotes cannot override account controls or evidence requirements.

