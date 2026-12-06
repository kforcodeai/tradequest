# S2 — Evening preparation: flow B

**Source:** [workflow S2](../../workflow/ep-workflow.md#s2); [editable source](../../workflow/build/stages/stage-02.md). **Status:** planned, not implemented.

**Feasibility:** Automated collection and numerical preparation are feasible; financial interpretation and chart context initially require reviewed tasks. Peak-day workload must be measured before promising thirty full result reviews per hour.

**Inputs:** DS01, DS03, DS04, DS05, DS06, DS09, DS10 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP03, WP05, WP06 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D04](../10-decisions.md#d04), [D15](../10-decisions.md#d15), [D17](../10-decisions.md#d17), [D20](../10-decisions.md#d20), [D24](../10-decisions.md#d24), [D32](../10-decisions.md#d32). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T01, T05, T12, T15, T16, T18 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s02-c01"></a>

### S02-C01

**Workflow check:** Pull filings since the last completed review, including weekend and late releases; record publication, receipt and revision times.

**Implementation:** Read the filing cursor since the previous completed review with overlap/deduplication, including weekends and midnight releases. Save a review watermark independent of provider polling watermark.

<a id="s02-c02"></a>

### S02-C02

**Workflow check:** Check identity, current eligibility, band and liquidity separately; cap alone cannot identify a circuit band.

**Implementation:** Resolve instrument and effective eligibility; evaluate market cap, band, surveillance and liquidity separately. Research records remain retained when account execution is excluded.

<a id="s02-c03"></a>

### S02-C03

**Workflow check:** Read comparable revenue, operating profit and EPS plus the actual filing where required; investigate one-offs and seasonal/base effects (S6).

**Implementation:** Invoke S6 on comparable financial statements and record evidence/units/scope; route material anomalies or missing required facts to human review without blocking unrelated issuers.

<a id="s02-c04"></a>

### S02-C04

**Workflow check:** Classify pre-event technical context using data available by the review time (S5).

**Implementation:** Invoke S5 on bars available at the evening cutoff. Store lookback endpoints and adjustment version; tomorrow's open/volume cannot be used.

<a id="s02-c05"></a>

### S02-C05

**Workflow check:** Rank with the single proposed ordering in operating guide §4; evening ranks remain provisional.

**Implementation:** Rank reviewed feasible candidates using the common ranker. Store the provisional ranking snapshot, unknown-feature handling and alternative ranks for later research.

<a id="s02-c06"></a>

### S02-C06

**Workflow check:** Record entry variant, intended holding branch, missing inputs and the next review event; no forced trade to fill the tile quota.

**Implementation:** Create one candidate plan with proposed entry/management versions, scenarios, bias evidence, missing inputs and refresh conditions. Cached size estimates are explicitly provisional.

<a id="s02-c07"></a>

### S02-C07

**Workflow check:** Keep during-session events and prior EP pullbacks on their own watchlists; include late filings in the next review, not only at 09:08.

**Implementation:** Route during-session releases and earlier catalysts into distinct family-watch states with their own age/expiry rules. Late arrivals produce new revisions rather than silently changing the evening list.

<a id="s02-c08"></a>

### S02-C08

**Workflow check:** Refresh S3/S4 against the actual auction and current state before any order.

**Implementation:** Publish the evening view to S3/S4; on official-open or material evidence change invalidate affected hypotheses and rerun required checks before any signal can reach execution.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w2-1"></a>

### W2.1 — What is process flow B, step by step, and why does Chirag prefer it?

**Answered.** Flow B reads earnings, technical context and builds priority. [Source answer](../../workflow/ep-workflow.md#w2-1).

**Implementation / still needed:** Orchestrate S6 then S5 on received filings; publish provisional candidate revisions with unresolved inputs and review watermark.

<a id="w2-2"></a>

### W2.2 — Where does the list of results declared after the close come from, including Saturday results for Monday?

**Partial.** Shared results sheet exists in teaching, not in this workspace. [Source answer](../../workflow/ep-workflow.md#w2-2).

**Implementation / still needed:** Replace its unknown automation with qualified DS04 ingestion; refresh weekends, overnight filings and corrections.

<a id="w2-3"></a>

### W2.3 — How is the results list cut to tradable names?

**Conflict.** Market cap is used as a proxy for price bands in teaching. [Source answer](../../workflow/ep-workflow.md#w2-3).

**Implementation / still needed:** Read market cap, actual bands, status and capacity independently; keep rejected names in research population.

<a id="w2-4"></a>

### W2.4 — What is the quick evening read of a result, and what counts as "lucrative"?

**Partial.** Quick growth chain and selective PDF review are taught. [Source answer](../../workflow/ep-workflow.md#w2-4).

**Implementation / still needed:** Extract original as-filed comparable facts with evidence; formalize quality rubric and review rules through D32.

<a id="w2-5"></a>

### W2.5 — How much weight does the evening earnings read carry?

**Conflict.** Earnings optionality differs between MC and DD approaches. [Source answer](../../workflow/ep-workflow.md#w2-5).

**Implementation / still needed:** Declare catalyst authentication and detailed financial analysis separately per variant; optional analysis cannot waive required evidence.

<a id="w2-6"></a>

### W2.6 — How is the focus list built from end-of-day technical context?

**Partial.** Neglect, mild trend and bases are preferred; stretched names rejected. [Source answer](../../workflow/ep-workflow.md#w2-6).

**Implementation / still needed:** Run causal S5 features plus human rubric first; define steepness/extension before automating gates.

<a id="w2-7"></a>

### W2.7 — How is the focus list turned into a priority list?

**Open.** Prioritization is explicitly unresolved; operating guide proposes one ranker. [Source answer](../../workflow/ep-workflow.md#w2-7).

**Implementation / still needed:** Implement versioned common ranker with unknown handling and snapshot trace; validate in portfolio replay, not isolated winners.

<a id="w2-8"></a>

### W2.8 — What does "a stock showing a change in behaviour" mean as step 4?

**Partial.** Behaviour change is described qualitatively. [Source answer](../../workflow/ep-workflow.md#w2-8).

**Implementation / still needed:** Record pre-event returns/turnover and reviewed observations; do not claim measured insider activity from a price pattern.

<a id="w2-9"></a>

### W2.9 — What happens to results declared during market hours, and to earlier EPs?

**Partial.** During-session results and old EPs feed later setup watches. [Source answer](../../workflow/ep-workflow.md#w2-9).

**Implementation / still needed:** Retain event timing; create separate family-watch state and expiry, preserving any open-position management.

<a id="w2-10"></a>

### W2.10 — What should be prepared for each priority name before the open?

**Partial.** Pre-open card includes objective and expected behaviour. [Source answer](../../workflow/ep-workflow.md#w2-10).

**Implementation / still needed:** Build candidate plan with variant, evidence, trigger scenarios, stop model and provisional quantities; recompute resources at S10.

<a id="w2-11"></a>

### W2.11 — What was the evening-before context for Persistent, and what did the group conclude?

**Reference.** Persistent case contains debated chart context and uncertain date. [Source answer](../../workflow/ep-workflow.md#w2-11).

**Implementation / still needed:** Store teaching case with ambiguity; reconstruct actual filing/history before treating it as a golden test or performance observation.

<a id="w2-12"></a>

### W2.12 — Should a stock bias be formed the evening before?

**Conflict.** Speakers differ on preformed stock bias. [Source answer](../../workflow/ep-workflow.md#w2-12).

**Implementation / still needed:** Make bias a dated evidence field and package choice, never an automatic permission for opening orders or wider risk.

<a id="w2-13"></a>

### W2.13 — How many names, and how much time, does the evening routine take?

**Open.** Evening time and name-count limits are proposed, not measured. [Source answer](../../workflow/ep-workflow.md#w2-13).

**Implementation / still needed:** Instrument review throughput and backlog; D03/D36 set attention budget; pending required reviews remain watch-only.

<a id="w2-14"></a>

### W2.14 — How do process flows A and B fit together on one day?

**Answered.** Evening preparation and morning gap discovery complement each other. [Source answer](../../workflow/ep-workflow.md#w2-14).

**Implementation / still needed:** Merge by event/listing into one candidate history; fresh universe discoveries can enter while evening hypotheses can fail.

