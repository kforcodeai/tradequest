# S7 — Live prioritization and attention

**Source:** [workflow S7](../../workflow/ep-workflow.md#s7); [editable source](../../workflow/build/stages/stage-07.md). **Status:** planned, not implemented.

**Feasibility:** A stable tile/work queue is feasible; ranking quality remains a research question. Attention capacity, feed lag and account contention should be measured on peak sessions rather than inferred from source tile counts.

**Inputs:** DS07, DS08, DS10, DS12 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP06, WP08 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D03](../10-decisions.md#d03), [D09](../10-decisions.md#d09), [D18](../10-decisions.md#d18), [D24](../10-decisions.md#d24), [D25](../10-decisions.md#d25). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T10, T11, T18, T24, T27, T29 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s07-c01"></a>

### S07-C01

**Workflow check:** Tile candidates within attention capacity; distinguish a completed opening bar from a still-forming bar.

**Implementation:** Render selected candidates in a stable grid with bar completion, data age, setup state and missingness badges. Distinguish still-forming price from completed-bar evidence.

<a id="s07-c02"></a>

### S07-C02

**Workflow check:** Update context and execution feasibility using only currently available information; use operating guide §4 for ties.

**Implementation:** Refresh context and standalone feasible quantity from a versioned snapshot; use common-ranker order and preserve changes at each actual decision time.

<a id="s07-c03"></a>

### S07-C03

**Workflow check:** Select no more candidates than available cash, risk, liquidity and monitoring capacity allow. Three or four bids was a personal example.

**Implementation:** Limit proposed new entries by cash/risk/liquidity and available monitoring, not by the source example of three or four bids. Keep capacity-skipped candidates for review.

<a id="s07-c04"></a>

### S07-C04

**Workflow check:** A dead tile may leave active attention; cancel/reconcile any pending entry before assuming no exposure.

**Implementation:** A dead/expired tile requests entry cancellation where applicable; reconcile before marking no exposure. Remove attention independently of event retention and held positions.

<a id="s07-c05"></a>

### S07-C05

**Workflow check:** Existing positions and working orders retain reservations until reconciled; simultaneous triggers require an atomic resource decision.

**Implementation:** Send simultaneous signals through serialized account allocation with deterministic tie/batch policy. Working orders retain cash/risk until conclusively resolved.

<a id="s07-c06"></a>

### S07-C06

**Workflow check:** Stops at cost still need protection, exposure and incident monitoring. They do not release all risk capacity.

**Implementation:** Keep protection/position/incident monitoring for stop-at-cost trades outside the limited tile list. Reduce visual attention only when monitoring remains functional.

<a id="s07-c07"></a>

### S07-C07

**Workflow check:** MC does not rank on RVOL; continue checking liquidity and feed quality.

**Implementation:** Respect the MC ranker without RVOL while still checking executable participation and feed health. Alternative volume variants require separate research configuration.

<a id="s07-c08"></a>

### S07-C08

**Workflow check:** Snapshot each actual decision time. A 09:20 review cannot justify an earlier 09:16 order with later bars.

**Implementation:** Persist snapshots at actual signal/action times plus optional 09:20 review snapshot. Review uses the earlier decision's inputs, never a later grid image.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w7-1"></a>

### W7.1 — What checklist does Anurag run on each gap?

**Partial.** Short checklist exists but viability/neglect are subjective. [Source answer](../../workflow/ep-workflow.md#w7-1).

**Implementation / still needed:** Render common candidate components and next expected trigger; reuse S5 definitions rather than a second subjective scoring system.

<a id="w7-2"></a>

### W7.2 — Is there a ranking rule for choosing among several good gaps?

**Open.** Sources explicitly do not solve ranking. [Source answer](../../workflow/ep-workflow.md#w7-2).

**Implementation / still needed:** Implement D24 common ranker and freeze alternative-ranker trials; measure portfolio outcomes and capacity skips.

<a id="w7-3"></a>

### W7.3 — How many tiles, and how are they arranged?

**Answered.** Six-to-eight one-minute tiles are an attention example. [Source answer](../../workflow/ep-workflow.md#w7-3).

**Implementation / still needed:** Provide stable configurable grid with freshness/state badges; monitoring all held/working exposure remains independent of visible tiles.

<a id="w7-4"></a>

### W7.4 — What is the "first bias", and how does it differ from a stock bias?

**Partial.** Intraday first bias differs from pre-event bias. [Source answer](../../workflow/ep-workflow.md#w7-4).

**Implementation / still needed:** Separate timestamped pre-event hypothesis and live rank revisions; later bias cannot justify an earlier order.

<a id="w7-5"></a>

### W7.5 — How is the ranking updated bar by bar?

**Partial.** Bar-by-bar signals alter attention. [Source answer](../../workflow/ep-workflow.md#w7-5).

**Implementation / still needed:** Update on completed available bars under selected variant; coalesce UI changes while preserving every actual decision snapshot.

<a id="w7-6"></a>

### W7.6 — When is a tile dropped?

**Partial.** Dead tile removal lacks exact definition. [Source answer](../../workflow/ep-workflow.md#w7-6).

**Implementation / still needed:** D18/D24 define dead/expiry rules; cancel and reconcile pending entries before implying no exposure; retain family watch where appropriate.

<a id="w7-7"></a>

### W7.7 — How does margin constrain the day?

**Answered.** Capacity constrains candidate selection; source counts are personal. [Source answer](../../workflow/ep-workflow.md#w7-7).

**Implementation / still needed:** Use actual reconciled cash/reservations/risk rather than a fixed number of bids; log unallocated opportunities.

<a id="w7-8"></a>

### W7.8 — What do you do with positions already at cost?

**Conflict.** Source reduces attention at cost; contract retains risk monitoring. [Source answer](../../workflow/ep-workflow.md#w7-8).

**Implementation / still needed:** Keep order validity, residual exposure, stress and incidents active even when chart attention decreases.

<a id="w7-9"></a>

### W7.9 — Is RVOL used to rank the tiles?

**Answered.** MC does not rank using RVOL. [Source answer](../../workflow/ep-workflow.md#w7-9).

**Implementation / still needed:** Omit RVOL from that ranker; liquidity/participation checks still required. Any volume-confirmed variant gets a separate experiment.

<a id="w7-10"></a>

### W7.10 — Why judge decisions in the 9:20 context?

**Answered.** Review must use information visible at the decision. [Source answer](../../workflow/ep-workflow.md#w7-10).

**Implementation / still needed:** Snapshot each decision at its own time; a 09:20 screenshot cannot substitute for 09:16 evidence.

<a id="w7-11"></a>

### W7.11 — How does an "extended" label affect a tile?

**Partial.** Extension rejection caused a disputed miss. [Source answer](../../workflow/ep-workflow.md#w7-11).

**Implementation / still needed:** Use declared extension metrics and preserve skipped opportunities; evaluate missed winners without retroactively changing the rule.

<a id="w7-12"></a>

### W7.12 — How does a theme or season bias change priority?

**Conflict.** Theme/season biases affect different traders differently. [Source answer](../../workflow/ep-workflow.md#w7-12).

**Implementation / still needed:** Record evidence and selected variant beforehand; enforce theme exposure and season availability independently of conviction.

<a id="w7-13"></a>

### W7.13 — Peak day, "the 14th": what was on the screen, how did the funnel run, and what happened to each name?

**Reference.** Peak replay has uncertain names/prices and differing tile counts. [Source answer](../../workflow/ep-workflow.md#w7-13).

**Implementation / still needed:** Build a source-only case record; reconstruct data before golden expectations; use synthetic capacity contention for deterministic tests.

<a id="w7-14"></a>

### W7.14 — How many names do you really end up focusing on?

**Reference.** Three-to-four focus names are descriptive. [Source answer](../../workflow/ep-workflow.md#w7-14).

**Implementation / still needed:** Measure attention and execution throughput; selected quantity/count follows account constraints, not a forced daily target.

