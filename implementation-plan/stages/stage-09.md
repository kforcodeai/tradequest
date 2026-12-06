# S9 — Day-0 trigger specification

**Source:** [workflow S9](../../workflow/ep-workflow.md#s9); [editable source](../../workflow/build/stages/stage-09.md). **Status:** planned, not implemented.

**Feasibility:** Completed-bar triggers are implementable after exact geometry is selected. Intrabar and anticipation variants need stronger timing/data evidence and distinct execution tests. Neither OHLC nor chart narration proves a historical fill.

**Inputs:** DS02, DS07, DS08, DS09, DS12 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP07, WP08, WP11 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D11](../10-decisions.md#d11), [D18](../10-decisions.md#d18), [D19](../10-decisions.md#d19), [D24](../10-decisions.md#d24), [D28](../10-decisions.md#d28). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T08, T11, T20, T21, T22, T23, T25 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s09-c01"></a>

### S09-C01

**Workflow check:** Choose the trigger from the selected entry variant; record bar interval, completion rule, level and data receipt time.

**Implementation:** Instantiate the selected trigger state machine with bar interval, completion clock, anchor, tick offset, maximum fill, expiry and cancellation conditions. Emit setup readiness separately from a price crossing.

<a id="s09-c02"></a>

### S09-C02

**Workflow check:** For completed-bar confirmation, wait until the bar is available. An intrabar trigger is a separate experiment.

**Implementation:** For completed-bar logic, wait for interval completion and validated receipt. Keep intrabar observations in a separately enabled variant without borrowing the final bar.

<a id="s09-c03"></a>

### S09-C03

**Workflow check:** Green-bar pause and red-bar-high entries have different conditions; apply the chosen definition and stop anchor (W9.2, W9.6).

**Implementation:** Implement green-pause and red-anchor paths with explicit range/depth/count and doji/no-trade handling. Bind each path to its chosen stop model and reject unimplemented branches.

<a id="s09-c04"></a>

### S09-C04

**Workflow check:** Treat opening anticipation separately: it cannot rely on the eventual first-bar low or a later season label.

**Implementation:** For anticipation, use only information available before submission and a broker/session-supported order. The final first-bar low and future season outcomes cannot enter its risk calculation.

<a id="s09-c05"></a>

### S09-C05

**Workflow check:** Fix maximum acceptable fill, expiry and cancellation conditions; no chase after price exceeds the limit.

**Implementation:** Freeze acceptable fill range and expiry. If price runs away, reject/cancel the old intent; a later reclaim needs a new structure and new decision identity.

<a id="s09-c06"></a>

### S09-C06

**Workflow check:** Route trigger specification through S10 before submitting any order, including a resting buy trigger.

**Implementation:** Send every conditional/observed signal to S10 for current resource validation and reservation before submission. Precomputing a plan is not pre-authorizing an order.

<a id="s09-c07"></a>

### S09-C07

**Workflow check:** Confirm broker support and order semantics; an above-market buy limit is not a conditional breakout trigger.

**Implementation:** Map breakout intent to verified trigger semantics. A plain buy limit above market can fill immediately and must not be used as if it were a stop trigger.

<a id="s09-c08"></a>

### S09-C08

**Workflow check:** On timeout or a cancel/fill race, reconcile before retrying; protection follows confirmed residual quantity.

**Implementation:** Delegate timeout, cancel/fill race and partial-fill handling to the common execution coordinator. Signal code never retries a broker order or assumes a fill.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w9-1"></a>

### W9.1 — Which chart timeframe is used for the entry, and why only for EPs?

**Conflict.** One-minute entry is typical; DD also allows intrabar action. [Source answer](../../workflow/ep-workflow.md#w9-1).

**Implementation / still needed:** Implement completed-bar clock first; intrabar variant requires actual sub-minute observations and its own replay/execution evidence.

<a id="w9-2"></a>

### W9.2 — After a strong green first bar, what pattern do you wait for?

**Open.** Green first bar needs a pause; tightness and duration unspecified. [Source answer](../../workflow/ep-workflow.md#w9-2).

**Implementation / still needed:** D18 defines pause grammar, depth/range, doji treatment and expiry; test boundaries and runaway rejection.

<a id="w9-3"></a>

### W9.3 — Where does the bid go, and when is it placed?

**Partial.** First-bar high anchors the conditional entry. [Source answer](../../workflow/ep-workflow.md#w9-3).

**Implementation / still needed:** Freeze causal anchor and tick-valid trigger; S10 reserves before resting conditional submission; distinguish setup readiness from price crossing.

<a id="w9-4"></a>

### W9.4 — How did the Waaree RTL entry unfold, with prices and clock times?

**Reference.** Waaree entry price/time and bar ownership are partly ambiguous. [Source answer](../../workflow/ep-workflow.md#w9-4).

**Implementation / still needed:** Keep cited narration as teaching; reconstruct original bars/adjustments before asserting exact fill or golden test sequence.

<a id="w9-5"></a>

### W9.5 — What changes when the first bar is red?

**Partial.** Red first-bar high/day-low example differs from failed-breakdown tracking. [Source answer](../../workflow/ep-workflow.md#w9-5).

**Implementation / still needed:** Choose one completed-red-bar trigger/stop pair per variant; no fill using final bar before receipt.

<a id="w9-6"></a>

### W9.6 — When is an anticipation entry at 9:15 allowed, and how is it placed?

**Partial.** Anticipation uses preformed bias but is not fully specified. [Source answer](../../workflow/ep-workflow.md#w9-6).

**Implementation / still needed:** V03 needs auction/continuous route, max price, information cutoff, risk reservation and protection plan before activation.

<a id="w9-7"></a>

### W9.7 — What does the anticipation entry risk, and how did it play out?

**Conflict.** 2% stop versus half-size/4% examples do not bound actual loss. [Source answer](../../workflow/ep-workflow.md#w9-7).

**Implementation / still needed:** Compute actual risk/scenarios and valid quantity; simulate opening gaps and unavailable protection without guaranteed 2% exit.

<a id="w9-8"></a>

### W9.8 — How much confirmation should you demand before bidding?

**Open.** Confirmation level is trader-specific. [Source answer](../../workflow/ep-workflow.md#w9-8).

**Implementation / still needed:** Make it an immutable variant parameter or reviewed pre-entry choice; do not reduce confirmation because price already moved.

<a id="w9-9"></a>

### W9.9 — Which Day-0 entries are not taken?

**Partial.** Oversized gaps, rejection bars, extension and illiquidity are avoided. [Source answer](../../workflow/ep-workflow.md#w9-9).

**Implementation / still needed:** Specify each measurable veto and reason; candidate may remain for a distinct family setup without bypassing Day-0 gates.

<a id="w9-10"></a>

### W9.10 — "Missed is missed": what if the stock runs away without you?

**Conflict.** MC missed-for-day versus DD later-day opportunities differ. [Source answer](../../workflow/ep-workflow.md#w9-10).

**Implementation / still needed:** Use explicit time windows and new-structure requirements; expired signal never becomes a chase order.

<a id="w9-11"></a>

### W9.11 — Which order type carries the trigger, and what do exchange rules allow?

**Answered.** A marketable buy limit is not a breakout trigger. [Source answer](../../workflow/ep-workflow.md#w9-11).

**Implementation / still needed:** Map intended trigger to verified broker semantics/session support; simulate conditional, limit and auction orders separately.

<a id="w9-12"></a>

### W9.12 — Should the order be placed in advance?

**Partial.** Prepare order parameters early for speed. [Source answer](../../workflow/ep-workflow.md#w9-12).

**Implementation / still needed:** Precompute geometry/size estimates but revalidate freshness and account resources before any submission; setup must already be observable.

<a id="w9-13"></a>

### W9.13 — How volatile are the first 5–10 minutes, and how does that shape the trigger?

**Reference.** Opening volatility motivates preparation, not guaranteed timing. [Source answer](../../workflow/ep-workflow.md#w9-13).

**Implementation / still needed:** Benchmark capture-to-decision-to-dispatch latency; do not optimize away necessary completed-bar or risk gates.

<a id="w9-14"></a>

### W9.14 — What were the peak-day entries: BDL's "perfect ORB" and Ashapura's "aggressive entry"?

**Reference.** Peak entries and BDL stop scale are uncertain. [Source answer](../../workflow/ep-workflow.md#w9-14).

**Implementation / still needed:** Flag chart reconstruction work; synthetic tests use explicit internally consistent prices, not guessed source numbers.

<a id="w9-15"></a>

### W9.15 — Why take the Day-0 entry at all, if conviction comes later?

**Reference.** Early price and liquidity are proposed advantages. [Source answer](../../workflow/ep-workflow.md#w9-15).

**Implementation / still needed:** Measure fill quality, opportunity returns and capacity versus later entries; no assumption of institutional synchronization.

<a id="w9-16"></a>

### W9.16 — Can you scale into the entry?

**Partial.** Staged entries use different stops and ambiguous source risk math. [Source answer](../../workflow/ep-workflow.md#w9-16).

**Implementation / still needed:** Implement per-tranche intent/stop and combined event/account risk; half-size does not halve risk if stop distance doubles.

