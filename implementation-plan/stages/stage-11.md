# S11 — Day-0 management and adds

**Source:** [workflow S11](../../workflow/ep-workflow.md#s11); [editable source](../../workflow/build/stages/stage-11.md). **Status:** planned, not implemented.

**Feasibility:** Rule-based management is feasible after state definitions. Stop replacement races and per-tranche exposure need careful broker verification. Claims of risk-free management are not an engineering invariant.

**Inputs:** DS02, DS08, DS09, DS12, DS13 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP11, WP12 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D12](../10-decisions.md#d12), [D21](../10-decisions.md#d21), [D25](../10-decisions.md#d25), [D28](../10-decisions.md#d28), [D29](../10-decisions.md#d29), [D30](../10-decisions.md#d30). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T26, T27, T28, T29, T30, T31, T36 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s11-c01"></a>

### S11-C01

**Workflow check:** Manage only confirmed exposure with valid protection; reconcile partial fills, rejected modifications and cancellations.

**Implementation:** Drive management from verified fills/exposure and working protection, including entry remainder and partial exits. Reconcile every rejected modification or unexpected order status.

<a id="s11-c02"></a>

### S11-C02

**Workflow check:** Apply the preselected trail, not whichever of 11:00, 1R or a reclaim looks best afterwards (W11.9).

**Implementation:** Apply only the attempt's selected trailing version. Implement causal reclaim, explicit R thresholds and any declared time override; no selection after seeing the later winner.

<a id="s11-c03"></a>

### S11-C03

**Workflow check:** A move to cost still carries costs, slippage, gaps and failed-exit risk; continue monitoring account exposure and order state.

**Implementation:** Maintain costs, marked giveback, gap/stress and protection monitoring after a stop reaches cost. A UI risk label never releases all account capacity.

<a id="s11-c04"></a>

### S11-C04

**Workflow check:** For a long, never loosen an existing stop merely to accommodate a change of objective; a new experiment requires separate evaluation.

**Implementation:** For long normal management enforce nondecreasing effective stop targets, subject to valid corporate-action adjustment. Changing objective cannot loosen protection; record any separately governed emergency action.

<a id="s11-c05"></a>

### S11-C05

**Workflow check:** An add returns through S8–S10, consumes remaining event/portfolio capacity and gets a documented stop. Do not raise the original stop solely to fit the add.

**Implementation:** Create each add as a fresh S8–S10 proposal with tranche stop, quantity and parent event. Recompute joint risk; reduce/skip if it fails without moving the core stop just to finance it.

<a id="s11-c06"></a>

### S11-C06

**Workflow check:** Use the defined partials rule. MC's no-partials example does not specify every hybrid trade.

**Implementation:** Execute the selected partial-sale rule with integer/lot rounding and correct remaining protection. If partials are unspecified the package remains incomplete, not discretionary.

<a id="s11-c07"></a>

### S11-C07

**Workflow check:** Preserve valid protection when inhibiting new risk; a kill switch must not blindly cancel the only exit protection.

**Implementation:** Use distinct inhibit-new-risk and exposure-reduction controls. A kill action must retain valid protective orders and reconcile competing sells before replacement.

<a id="s11-c08"></a>

### S11-C08

**Workflow check:** Before the session's applicable carry/exit cut-off, run S12; stop-at-cost alone does not permit carry.

**Implementation:** Schedule S12 before each security/broker cutoff, carrying current exposure and all working-order states. Day-0 management does not infer carry from cost-stop status.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w11-1"></a>

### W11.1 — Once filled, what are the risk steps, in order?

**Partial.** Selling, stop adjustment and pyramid risk are the management steps. [Source answer](../../workflow/ep-workflow.md#w11-1).

**Implementation / still needed:** Run verified-position state machine with selected package; fill/reconciliation events take priority over chart interpretation.

<a id="w11-2"></a>

### W11.2 — What is the stop protecting, and when is raising it "too early"?

**Open.** Optimum thesis-failure point is subjective. [Source answer](../../workflow/ep-workflow.md#w11-2).

**Implementation / still needed:** Define stop-change conditions and anchor availability; no risk reduction recorded until modification is verified.

<a id="w11-3"></a>

### W11.3 — What counts as a selling pattern, and what is only 1-minute noise?

**Open.** Selling pattern is undefined beyond examples. [Source answer](../../workflow/ep-workflow.md#w11-3).

**Implementation / still needed:** D21 chooses explicit close/break/reclaim grammar; single red bar does not automatically imply selling pressure or exit.

<a id="w11-4"></a>

### W11.4 — In the velocity style, what is the trailing sequence, and what triggers each step?

**Partial.** Swing-low→breakout-low→cost sequence lacks complete triggers. [Source answer](../../workflow/ep-workflow.md#w11-4).

**Implementation / still needed:** Specify causal pivot confirmation, R definition and cost-plus; register as one management version, not universal MC rule.

<a id="w11-5"></a>

### W11.5 — How did Avinash trail Persistent, and how did it work out?

**Partial.** Persistent trail uses a breakout bar and a one-minute 10 MA. [Source answer](../../workflow/ep-workflow.md#w11-5).

**Implementation / still needed:** Fix MA type/warm-up and red-bar-high crossing; keep daily 10-MA add separate; validate time availability.

<a id="w11-6"></a>

### W11.6 — How was Waaree RTL managed on Day 0, bar by bar, and how did it end?

**Reference.** Waaree sequence lacks exact exit and fill times. [Source answer](../../workflow/ep-workflow.md#w11-6).

**Implementation / still needed:** Archive source sequence and uncertainty; measured replay requires original bars/fills; do not book an exact zero-cost scratch.

<a id="w11-7"></a>

### W11.7 — Was the breakout-bar step triggered at "1R" or after "one hour"?

**Conflict.** Caption one hour may mean 1R. [Source answer](../../workflow/ep-workflow.md#w11-7).

**Implementation / still needed:** Retain uncertainty; choose an explicit testable threshold with its own provenance, not claimed verbatim source authority.

<a id="w11-8"></a>

### W11.8 — How precise should the trigger of a trailed stop order be?

**Open.** Trigger-limit precision/spacing was never resolved. [Source answer](../../workflow/ep-workflow.md#w11-8).

**Implementation / still needed:** D19/D28 define supported tick-valid stop orders and contingency; test triggered-unfilled behaviour rather than universal spacing.

<a id="w11-9"></a>

### W11.9 — When should the stop go to cost: by about 11:00, or only after a pullback is reclaimed?

**Conflict.** 11:00, fast cost and reclaimed-pullback rules differ. [Source answer](../../workflow/ep-workflow.md#w11-9).

**Implementation / still needed:** Separate management versions on identical entries; specify any override before testing and compare net tails/missed winners.

<a id="w11-10"></a>

### W11.10 — What is the refined trail after a reclaim, and how did Ashapura play out on Day 0?

**Partial.** Reclaim precedes trail but pullback boundaries unspecified. [Source answer](../../workflow/ep-workflow.md#w11-10).

**Implementation / still needed:** Implement causal pullback/reclaim state machine; target under observed pullback, monotonic stop, verified modification.

<a id="w11-11"></a>

### W11.11 — What happened to BDL, and what is the lesson?

**Reference.** BDL illustrates a tight trail failure with uncertain prices. [Source answer](../../workflow/ep-workflow.md#w11-11).

**Implementation / still needed:** Review against the actually selected package; preserve new re-entry candidate without declaring original policy wrong solely from later gains.

<a id="w11-12"></a>

### W11.12 — What timing facts shape Day-0 management?

**Reference.** Most action early is descriptive, not a monitoring cutoff. [Source answer](../../workflow/ep-workflow.md#w11-12).

**Implementation / still needed:** Continue protection/feed/account monitoring after 11:00; schedule explicit package time rules and session cutoffs.

<a id="w11-13"></a>

### W11.13 — When and where do you pyramid on Day 0, and how much room must be left?

**Partial.** Pullback add and upper-band room examples exist. [Source answer](../../workflow/ep-workflow.md#w11-13).

**Implementation / still needed:** Use actual effective limits and quantity capacity; add returns through S8–S10 with independent stop and combined stress.

<a id="w11-14"></a>

### W11.14 — How did Anish scale in, and what stop did each tranche carry?

**Conflict.** Tranche stops described but combined risk not reconciled. [Source answer](../../workflow/ep-workflow.md#w11-14).

**Implementation / still needed:** Maintain separate lot stops and shared event budget; reduce/skip add if total risk fails, without forcing core stop upward.

<a id="w11-15"></a>

### W11.15 — How do you manage several Day-0 positions at once?

**Answered.** Several positions compete for cash and attention. [Source answer](../../workflow/ep-workflow.md#w11-15).

**Implementation / still needed:** Account allocator and monitoring cover all positions/working orders; visible tiles cannot release reservations or protection duties.

<a id="w11-16"></a>

### W11.16 — What does "risking profits rather than risking capital" mean in practice?

**Conflict.** Source distinguishes profits/capital as if cost stop were risk-free. [Source answer](../../workflow/ep-workflow.md#w11-16).

**Implementation / still needed:** Report entry-based planned loss, current-mark giveback and gap stress separately; continue monitoring and cost accrual.

<a id="w11-17"></a>

### W11.17 — If you came in with a bias, or a hybrid or magnitude objective, what changes on Day 0?

**Partial.** Bias examples keep original stop; package controls actual action. [Source answer](../../workflow/ep-workflow.md#w11-17).

**Implementation / still needed:** Freeze wider-hold rule before entry; no retrospective change from fast trail to original wider stop.

<a id="w11-18"></a>

### W11.18 — Do you take partial profits on Day 0, and what is decided at the close?

**Open.** Hybrid partials and leftover velocity carry are unspecified. [Source answer](../../workflow/ep-workflow.md#w11-18).

**Implementation / still needed:** D12/D22 require partials and cutoff branch; carry only preauthorized and passing current funding/stress/protection.

