# S4 — Gap-first morning screen: flow A

**Source:** [workflow S4](../../workflow/ep-workflow.md#s4); [editable source](../../workflow/build/stages/stage-04.md). **Status:** planned, not implemented.

**Feasibility:** Full-universe price screening is feasible if the feed covers the chosen universe and exposes correct opening semantics. The human review window is finite; precomputed context and bounded review queues are necessary.

**Inputs:** DS01, DS02, DS04, DS06, DS07, DS08, DS09 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP04, WP05, WP06 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D06](../10-decisions.md#d06), [D09](../10-decisions.md#d09), [D11](../10-decisions.md#d11), [D24](../10-decisions.md#d24), [D26](../10-decisions.md#d26). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T06, T08, T09, T10, T12, T18, T21 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s04-c01"></a>

### S04-C01

**Workflow check:** Sort the eligible universe by indicative gap, then refresh using the official auction result or first continuous print if no auction price exists.

**Implementation:** Persist an eligible-universe indicative-gap snapshot, then rebuild on published auction result. Use an explicit first-continuous-print path for securities without an auction price; label it separately.

<a id="s04-c02"></a>

### S04-C02

**Workflow check:** Apply the selected variant's gap band consistently. The MC 3–10% working band, 2–2.5% exceptions and >10% experiments remain separate policies.

**Implementation:** Apply the single selected gap-band formula and price basis with exact equality rules. Keep alternative thresholds and oversized gaps as tagged research cohorts rather than changing rules to fill tiles.

<a id="s04-c03"></a>

### S04-C03

**Workflow check:** Check executable liquidity for intended quantity, then technical context; tiny or stale prints cannot qualify a usable gap.

**Implementation:** Check current quote quality and quantity-sensitive liquidity, then invoke cached S5 context. Stale/tiny prints cannot qualify a tradable opening opportunity.

<a id="s04-c04"></a>

### S04-C04

**Workflow check:** Verify required catalyst evidence. Optional detailed earnings analysis may be deferred; an unverified catalyst cannot be labelled a verified earnings EP.

**Implementation:** Authenticate required catalyst evidence from the event registry. Detailed fundamentals may be optional, but unknown earnings evidence cannot become verified earnings merely because time is short.

<a id="s04-c05"></a>

### S04-C05

**Workflow check:** Record each keep, skip, unknown and later-entry route with its decision time.

**Implementation:** Persist keep/reject/unknown/defer decisions with reason codes, snapshot and next-review event. Retain scan rows outside displayed top-N to measure selection and capacity bias.

<a id="s04-c06"></a>

### S04-C06

**Workflow check:** A steep run-up or unresolved overhead obstacle follows the chosen variant's rule; send deferred names to S13.

**Implementation:** Send structurally deferred candidates to S13 with original reason and event budget linkage; actual ineligibility remains enforced on every future attempt.

<a id="s04-c07"></a>

### S04-C07

**Workflow check:** Define no order at this stage. S9 specifies the trigger and S10 validates price, stop, quantity and resources before submission.

**Implementation:** Emit candidate states only. Entry geometry belongs to S9, and every order including a resting conditional must pass S10 afterward.

<a id="s04-c08"></a>

### S04-C08

**Workflow check:** Use the same ranker as S2/S7; return only as many tiles as attention and execution capacity permit.

**Implementation:** Publish the common-ranker view capped by configured attention capacity. Open positions and pending orders remain on separate always-monitored projections even if their tiles are hidden.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w4-1"></a>

### W4.1 — At what time is the gap list read, and how much time does that leave?

**Conflict.** Historic clock conventions do not prove final auction data. [Source answer](../../workflow/ep-workflow.md#w4-1).

**Implementation / still needed:** Schedule provisional review and react to published result; record actual remaining decision time and latency.

<a id="w4-2"></a>

### W4.2 — How is the gap list sorted, and how many names are read?

**Answered.** Sort the eligible universe, not a portfolio list. [Source answer](../../workflow/ep-workflow.md#w4-2).

**Implementation / still needed:** Persist full scan snapshot before top-N display; test existing holding and previously watched symbols still appear.

<a id="w4-3"></a>

### W4.3 — What gap qualifies?

**Conflict.** 3%, 2.5% and market-dependent 2% thresholds coexist. [Source answer](../../workflow/ep-workflow.md#w4-3).

**Implementation / still needed:** Compile one selected gap rule per experiment; no discretionary loosening because too few names qualify.

<a id="w4-4"></a>

### W4.4 — What is the upper end of the working band?

**Partial.** Approximately 10% upper preference is not a universal gate. [Source answer](../../workflow/ep-workflow.md#w4-4).

**Implementation / still needed:** D11 selects upper bound and equality convention; oversized gaps stay in separately tagged research/family watch.

<a id="w4-5"></a>

### W4.5 — Within the band, which gaps are read first?

**Partial.** Largest-first reading order is not a complete trade rank. [Source answer](../../workflow/ep-workflow.md#w4-5).

**Implementation / still needed:** Separate display sorting from common allocation rank; record both to evaluate attention effects.

<a id="w4-6"></a>

### W4.6 — In what order are the checks run, and why did Chirag move the technical step before the result?

**Answered.** Technical screening precedes optional detailed result reading in flow A. [Source answer](../../workflow/ep-workflow.md#w4-6).

**Implementation / still needed:** Invoke shared S5 then required S6 subset with cached evidence; no alternate formulas between evening and morning.

<a id="w4-7"></a>

### W4.7 — What questions does the screen ask, and how fast?

**Partial.** Neglect, trend and liquidity are quick qualitative questions. [Source answer](../../workflow/ep-workflow.md#w4-7).

**Implementation / still needed:** Display measurable components and reviewed labels; missing required context yields watch-only rather than optimistic classification.

<a id="w4-8"></a>

### W4.8 — May the screen set entries or stops?

**Answered.** Initial screen does not submit entries or stops. [Source answer](../../workflow/ep-workflow.md#w4-8).

**Implementation / still needed:** Candidate API is read/evaluate only; subsequent signal and account allocation APIs own order creation.

<a id="w4-9"></a>

### W4.9 — What happens to doubtful names?

**Partial.** Doubtful names can remain without priority. [Source answer](../../workflow/ep-workflow.md#w4-9).

**Implementation / still needed:** Distinguish optional uncertainty from required missingness; watch status cannot become READY because a tile is free.

<a id="w4-10"></a>

### W4.10 — How is liquidity judged at the screen?

**Open.** MC liquidity is visual; DD supplies turnover examples. [Source answer](../../workflow/ep-workflow.md#w4-10).

**Implementation / still needed:** Use D26 quantity/spread/depth/impact checks with prior-turnover context; calibrate thresholds and stressed exit capacity.

<a id="w4-11"></a>

### W4.11 — What if there is no time for the result check?

**Conflict.** Detailed earnings may be skipped in some variants. [Source answer](../../workflow/ep-workflow.md#w4-11).

**Implementation / still needed:** Enforce required catalyst authentication separately; price-only branch uses its own classification and population.

<a id="w4-12"></a>

### W4.12 — How is the gap measured?

**Answered.** Gap uses previous close; operational guide requires comparable prices. [Source answer](../../workflow/ep-workflow.md#w4-12).

**Implementation / still needed:** Store final open, reference close and adjustments; treat indicative and first-continuous fallback as distinct records.

<a id="w4-13"></a>

### W4.13 — What about gaps that weren't on the evening list?

**Answered.** Morning discovery can add names absent from evening preparation. [Source answer](../../workflow/ep-workflow.md#w4-13).

**Implementation / still needed:** Perform full eligible-universe delta scan; create new candidate with required checks, not inherited evening approval.

<a id="w4-14"></a>

### W4.14 — What about gaps driven by news, not results?

**Conflict.** News/plain gaps extend beyond MC results database. [Source answer](../../workflow/ep-workflow.md#w4-14).

**Implementation / still needed:** Classify direct/news/sympathy/unverified driver and route to declared variant; no fabricated earnings causality.

<a id="w4-15"></a>

### W4.15 — Does a rejection at the screen mean the stock is gone?

**Answered.** Day-0 rejection may defer a later setup. [Source answer](../../workflow/ep-workflow.md#w4-15).

**Implementation / still needed:** Persist reason and next-review condition; structural deferrals feed S13 while current ineligibility remains enforced.

<a id="w4-16"></a>

### W4.16 — How many names survive on a normal day and on a peak day?

**Reference.** Surviving-name counts are variable historical examples. [Source answer](../../workflow/ep-workflow.md#w4-16).

**Implementation / still needed:** Publish actual funnel and capacity-skip statistics; tiles are an attention limit, never a trade quota.

