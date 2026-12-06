# S10 — Stop, size, allocation and initial protection

**Source:** [workflow S10](../../workflow/ep-workflow.md#s10); [editable source](../../workflow/build/stages/stage-10.md). **Status:** planned, not implemented.

**Feasibility:** Deterministic risk computation is feasible. Reliable execution depends on broker semantics and account visibility; distributed exactly-once submission cannot be assumed. This is the highest operational-risk component.

**Inputs:** DS01, DS02, DS08, DS09, DS12, DS13 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP08, WP11, WP14 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D10](../10-decisions.md#d10), [D19](../10-decisions.md#d19), [D25](../10-decisions.md#d25), [D26](../10-decisions.md#d26), [D27](../10-decisions.md#d27), [D28](../10-decisions.md#d28), [D29](../10-decisions.md#d29), [D30](../10-decisions.md#d30). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T23, T24, T25, T26, T27, T28, T29, T30, T31 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s10-c01"></a>

### S10-C01

**Workflow check:** Read the selected stop variant and mandate budget; 0.5% risk and 2% stops are source examples, not implicit account settings.

**Implementation:** Load explicit mandate values and selected invalidation model. Required null parameters block order generation; numerical source examples never fill account settings.

<a id="s10-c02"></a>

### S10-C02

**Workflow check:** Choose a valid invalidation known at decision time. If a structural stop exceeds the variant limit, wait or skip; fixed-percentage stops are a separate variant.

**Implementation:** Resolve a causal structural or fixed-distance invalidation and valid tick geometry. If the structural width exceeds the variant limit, wait/skip rather than moving the stop inside the structure.

<a id="s10-c03"></a>

### S10-C03

**Workflow check:** Size at maximum permitted fill with adverse exit allowance and quantity-dependent costs (operating guide §5).

**Implementation:** Size at the maximum permitted fill with adverse exit allowance and effective quantity-dependent costs; use exact money units and reject nonfinite/zero/negative geometry.

<a id="s10-c04"></a>

### S10-C04

**Workflow check:** Take the largest valid whole-share quantity satisfying cash, attempt/event, issuer/theme, portfolio and liquidity constraints; round prices then recompute.

**Implementation:** Solve lot-aligned quantity against cash, attempt/event, issuer/theme, portfolio planned/stressed loss and executable exit capacity. Independently validate the final quantity after rounding.

<a id="s10-c05"></a>

### S10-C05

**Workflow check:** Reserve cash and risk atomically across positions and pending orders. A smaller stop does not waive notional or stress limits.

**Implementation:** Under account-level locking, recheck snapshot health and resource versions, then commit reservation, unique intent and outbox. External send occurs afterward under one fenced executor.

<a id="s10-c06"></a>

### S10-C06

**Workflow check:** After every fill, reconcile actual quantity, remaining entry and valid protection promptly; no five-minute grace period is implied.

**Implementation:** Consume confirmed trade fills, update exact residual/working remainder and reconcile protection immediately. Track fill-to-protection latency; no five-minute grace follows from the replay.

<a id="s10-c07"></a>

### S10-C07

**Workflow check:** Unknown order state or failed protection → inhibit new risk, retain valid protection and execute the incident procedure.

**Implementation:** Unknown order or failed protection enters the declared incident path: inhibit new risk, retain valid protection, reconcile and reduce verified residual through supported routes.

<a id="s10-c08"></a>

### S10-C08

**Workflow check:** Freeze original R0 and event-budget usage. Recheck stress and funding at S12 before any overnight carry.

**Implementation:** Freeze original attempt R0 using the declared partial-fill convention; preserve event losses/reservations. Emit account/position updates to S11 and require S12 funding/stress recheck before carry.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w10-1"></a>

### W10.1 — Where does the initial stop go?

**Conflict.** Flat, bar-low, day-low and gap-low stops coexist. [Source answer](../../workflow/ep-workflow.md#w10-1).

**Implementation / still needed:** Choose stop model with entry variant; compute only known anchors; never take whichever gives desired quantity after the fact.

<a id="w10-2"></a>

### W10.2 — How tight should the stop be?

**Partial.** 2%-or-less is a source bracket, not an account setting. [Source answer](../../workflow/ep-workflow.md#w10-2).

**Implementation / still needed:** D11/D25 define stop limits and risk independently; reject/wait if chosen structural model exceeds its permitted width.

<a id="w10-3"></a>

### W10.3 — What if the first 1-minute bar is wider than 2%, as on a high-ADR stock?

**Conflict.** Wide bar may mean wait, fixed stop, smaller size or skip. [Source answer](../../workflow/ep-workflow.md#w10-3).

**Implementation / still needed:** These are separate permitted branches/variants; no moving structural invalidation inside the bar to manufacture compliance.

<a id="w10-4"></a>

### W10.4 — When is the day low the right stop?

**Conflict.** MC accepts narrow day-low stop; DD rejects day-low approach. [Source answer](../../workflow/ep-workflow.md#w10-4).

**Implementation / still needed:** Keep distinct playbooks and source attribution; freeze session low at decision, not eventual daily low.

<a id="w10-5"></a>

### W10.5 — What is the stop "bracket", and why is there no "middle" stop?

**Partial.** No-middle-stop principle lacks a mechanical bracket. [Source answer](../../workflow/ep-workflow.md#w10-5).

**Implementation / still needed:** Require exact stop selection and maximum risk; classify ambiguous geometry as unspecified rather than use subjective conviction.

<a id="w10-6"></a>

### W10.6 — Do you add a buffer on a low-ADR stock?

**Answered.** Source uses tight low-ADR stops without extra buffer. [Source answer](../../workflow/ep-workflow.md#w10-6).

**Implementation / still needed:** Translate chosen stop into valid ticks; verify spread/cost/capacity; no inference that tiny price risk permits unlimited notional.

<a id="w10-7"></a>

### W10.7 — When are rupee stops used?

**Partial.** Rupee stops are used with inconsistent scope. [Source answer](../../workflow/ep-workflow.md#w10-7).

**Implementation / still needed:** Represent all stops in price ticks plus percentage; whole-share feasibility and account caps handle high-priced shares.

<a id="w10-8"></a>

### W10.8 — How much is risked per trade, and how is the size worked out?

**Partial.** 0.5%/stop arithmetic is illustrative; account risk unstated. [Source answer](../../workflow/ep-workflow.md#w10-8).

**Implementation / still needed:** Leave mandate fractions null until D25; size with max fill, exit allowance and effective nonlinear charges.

<a id="w10-9"></a>

### W10.9 — What is "flat mathematics"?

**Answered.** Preparation avoids mental arithmetic during entry. [Source answer](../../workflow/ep-workflow.md#w10-9).

**Implementation / still needed:** Cache provisional sizing tables for UI; authoritative allocation recomputes current cash/risk/quotes before reservation.

<a id="w10-10"></a>

### W10.10 — What does this look like in rupees on a ₹10 lakh account?

**Reference.** Worked rupee examples omit friction and some caps. [Source answer](../../workflow/ep-workflow.md#w10-10).

**Implementation / still needed:** Use as arithmetic teaching, plus cost-aware fixtures; prove final quantity satisfies every constraint after tick rounding.

<a id="w10-11"></a>

### W10.11 — How do a scale-in and a half position change the risk?

**Conflict.** Half-size/double-stop and first-tranche risk were disputed. [Source answer](../../workflow/ep-workflow.md#w10-11).

**Implementation / still needed:** Calculate each tranche explicitly in rupees; preserve combined event risk and cost, not ambiguous spoken percentages.

<a id="w10-12"></a>

### W10.12 — Does a hybrid or magnitude objective change the stop and the size?

**Partial.** Holding objective can use different stop and size. [Source answer](../../workflow/ep-workflow.md#w10-12).

**Implementation / still needed:** Package selects stop before entry; apply identical account/stress constraints and record carry eligibility independently.

<a id="w10-13"></a>

### W10.13 — How precise should the stop-order trigger be?

**Partial.** Exact narrated stop price is uncertain; valid tick is mandatory. [Source answer](../../workflow/ep-workflow.md#w10-13).

**Implementation / still needed:** Use dated security tick and broker trigger-limit rules; preserve historical price ambiguity rather than asserting an invalid old tick.

<a id="w10-14"></a>

### W10.14 — When is the stop order placed, and what protection does it give?

**Partial.** Stops follow fills; source broker anecdotes lack current proof. [Source answer](../../workflow/ep-workflow.md#w10-14).

**Implementation / still needed:** D28 verifies capability; protect each confirmed partial residual and reconcile pending stop/order states without duplicating sells.

<a id="w10-15"></a>

### W10.15 — What is the gap risk on a position you carry?

**Answered.** Carried stop does not bound opening loss. [Source answer](../../workflow/ep-workflow.md#w10-15).

**Implementation / still needed:** Model joint overnight and multi-session unavailable-exit scenarios from marks and entry; no fixed maximum loss from one circuit band.

<a id="w10-16"></a>

### W10.16 — Is there a maximum position size, and how does margin limit it?

**Open.** No universal size cap or meaning of margin is taught. [Source answer](../../workflow/ep-workflow.md#w10-16).

**Implementation / still needed:** D25 supplies explicit funded notional, issuer/theme, planned and stressed limits; bid count is display only.

