# S3 — Pre-open preparation

**Source:** [workflow S3](../../workflow/ep-workflow.md#s3); [editable source](../../workflow/build/stages/stage-03.md). **Status:** planned, not implemented.

**Feasibility:** Preparation can be mostly automated after adapters exist. Accurate ready/not-ready status requires fresh broker state and reference data. Unspecified source sheet automation and broker anecdotes cannot establish readiness.

**Inputs:** DS01, DS02, DS04, DS07, DS09, DS12, DS13 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP02, WP04, WP06, WP08, WP11 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D03](../10-decisions.md#d03), [D06](../10-decisions.md#d06), [D07](../10-decisions.md#d07), [D10](../10-decisions.md#d10), [D28](../10-decisions.md#d28), [D30](../10-decisions.md#d30). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T03, T05, T08, T09, T25, T34 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s03-c01"></a>

### S03-C01

**Workflow check:** Refresh filings and receipt times since the last review, including Sunday, holidays and late-night releases.

**Implementation:** Refresh filings beyond the last reviewed watermark, including Sunday/holiday and overnight releases; separately report unprocessed versus unreviewed backlogs.

<a id="s03-c02"></a>

### S03-C02

**Workflow check:** Classify post-close, pre-open and during-session events. Keep the original event timing when tracking a later gap or follow-through.

**Implementation:** Classify source timing using publication/receipt and the session profile; a next-day response never rewrites a during-session event into post-close news.

<a id="s03-c03"></a>

### S03-C03

**Workflow check:** Verify the security's venue, series, band, tick, surveillance and broker/account eligibility; unknown required status → watch-only.

**Implementation:** Validate venue, series, tick/lot, limits, surveillance and account restrictions. Missing required identity/status quarantines the listing and gives a reason/next-refresh action.

<a id="s03-c04"></a>

### S03-C04

**Workflow check:** Reconcile open positions, working orders, protection, cash and reservations before new candidates.

**Implementation:** Reconcile all existing positions, pending entries/exits, conditional triggers, valid protection, cash and reservations before admitting new risk. Import manual trades and unresolved prior-session incidents.

<a id="s03-c05"></a>

### S03-C05

**Workflow check:** Check earlier EPs for continuation and reset structures separately; a Day-0-low breach is not a universal deletion from reset research.

**Implementation:** Refresh family watches with new completed bars; continuation invalidation, reset eligibility and expiry are separate transitions. Preserve held-position management.

<a id="s03-c06"></a>

### S03-C06

**Workflow check:** Prepare tiles, policy and sizing inputs. Any auction entry takes its own S8–S10 route before submission; a 4–5-winner count is insufficient.

**Implementation:** Load selected policies, cached features and a stable tile workspace. Any proposed anticipation order calls S8–S10 independently; no pre-open UI shortcut submits it.

<a id="s03-c07"></a>

### S03-C07

**Workflow check:** Use the dated session profile. An indicative price is not a final opening print; await the published auction result for confirmation entries.

**Implementation:** Subscribe to session/auction status and label prices indicative until final evidence arrives. Validate broker AMO/auction state; accepted instructions are not fills.

<a id="s03-c08"></a>

### S03-C08

**Workflow check:** Hand refreshed candidates and missing-data flags to S4; do not assume an AMO was accepted or filled.

**Implementation:** Publish morning candidate revisions and a health/missingness summary to S4. If account reconciliation fails, discovery may continue visibly while new-order generation remains inhibited.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w3-1"></a>

### W3.1 — What does Anurag do before the open, and in what order?

**Answered.** Refresh, filter, inspect older EPs, then observe gaps. [Source answer](../../workflow/ep-workflow.md#w3-1).

**Implementation / still needed:** Run reference/account health first, refresh filings, classify candidates and schedule family review; no entry side effect here.

<a id="w3-2"></a>

### W3.2 — Which results go on the morning sheet?

**Partial.** After-close/weekend rows are required; timing flag was manual. [Source answer](../../workflow/ep-workflow.md#w3-2).

**Implementation / still needed:** Derive timing from actual publication/receipt and session profile; preserve uncertain/date-only records for review.

<a id="w3-3"></a>

### W3.3 — What is on the results sheet, and how is it used?

**Open.** Sheet columns are described but feed and schema are missing. [Source answer](../../workflow/ep-workflow.md#w3-3).

**Implementation / still needed:** Provide a results projection from normalized events/facts with watermark, quality and review status; export is not source of truth.

<a id="w3-4"></a>

### W3.4 — Which filters run before the gaps are known, and why does the market-cap filter also remove 5%-circuit names?

**Conflict.** Band and cap filters were conflated. [Source answer](../../workflow/ep-workflow.md#w3-4).

**Implementation / still needed:** Implement independent predicates over effective metadata; test small cap with wide band and large cap with restricted status.

<a id="w3-5"></a>

### W3.5 — Where exactly is the market-cap floor: ₹1,000 cr, or higher?

**Conflict.** Source floor/ceiling preferences vary. [Source answer](../../workflow/ep-workflow.md#w3-5).

**Implementation / still needed:** D02/D11 select universe thresholds before replay; liquidity capacity still binds even when market-cap criteria pass.

<a id="w3-6"></a>

### W3.6 — Why check earlier EPs before the open, and what are you looking for?

**Partial.** Earlier events are watched; precise horizon is absent. [Source answer](../../workflow/ep-workflow.md#w3-6).

**Implementation / still needed:** Use family queue with original catalyst, setup state, expiry and current exposure; choose continuation/reset definitions in D23.

<a id="w3-7"></a>

### W3.7 — Who places pre-market (anticipation) orders, and under what conditions?

**Partial.** Anticipation is source-specific and requires preformed context. [Source answer](../../workflow/ep-workflow.md#w3-7).

**Implementation / still needed:** Route only a separately specified V03 through S8–S10; verify auction capability and protection gap before enabling it.

<a id="w3-8"></a>

### W3.8 — Should each name get a "9:15 or not" decision before the open, and what does a wrong one cost?

**Partial.** Pre-open yes/no anticipation decision is taught, sizing ambiguous. [Source answer](../../workflow/ep-workflow.md#w3-8).

**Implementation / still needed:** Record explicit variant eligibility and rejection; compute quantity from actual chosen stop/scenarios rather than interpreting half-size narration.

<a id="w3-9"></a>

### W3.9 — Which pre-open mechanics shape the routine?

**Answered.** Pre-open constraints are documented in the dated market reference. [Source answer](../../workflow/ep-workflow.md#w3-9).

**Implementation / still needed:** Use effective session/capability profiles and observed finality; test market/limit restrictions and unsupported stop phases.

<a id="w3-10"></a>

### W3.10 — Which tools are used?

**Open.** Several portals/feed identities are inferred or unnamed. [Source answer](../../workflow/ep-workflow.md#w3-10).

**Implementation / still needed:** Choose adapters by data contracts and measured fidelity; preserve optional chart exports without relying on UI scraping for execution.

<a id="w3-11"></a>

### W3.11 — What must be ready before 9:00 so the 9:08–9:15 window is enough?

**Partial.** Tiles and sizing preparation are required before the opening rush. [Source answer](../../workflow/ep-workflow.md#w3-11).

**Implementation / still needed:** Precompute prior-session features; reconcile positions/protection/cash; ready status requires data and policy health, not only an open screen.

<a id="w3-12"></a>

### W3.12 — How many names does the routine leave, on a light day and on a peak day?

**Reference.** Light and peak counts are inconsistent examples. [Source answer](../../workflow/ep-workflow.md#w3-12).

**Implementation / still needed:** Capture actual funnel counts and backlog per session; use peak fixtures for load tests without assuming those counts are maxima.

