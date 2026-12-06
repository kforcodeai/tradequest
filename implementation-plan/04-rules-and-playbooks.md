# Rules, decisions and complete playbooks

## Compile policy; do not execute retrieved prose

The contract's provenance and validation axes remain separate. A source-described rule may be unverified; a proposed formula may be fully specified but not profitable. Each executable rule needs `rule_id`, source W/Q/claim links, variant, formula, input dependencies, unknown action, result/reason, effective version and acceptance cases.

The compiler merges one strategy version with one account policy and a verified capability/session profile. It rejects missing required values, incompatible entry/stop pairs, undefined partials, missing exit/incident branches, circular feature dependencies and unbounded order validity. The existing [29-parameter register](../answers/policy-parameters.json) remains unchanged. [Policy mapping](registers/policy-map.json) assigns every field a closure owner and decision.

## Decision precedence

1. Identity, applicable market rules, allowed product/session and actual account/broker capability.
2. Data validity, current account reconciliation and incident state.
3. Mandate budgets, permitted monitoring and selected strategy applicability.
4. Candidate/trigger/invalidation requirements of the named playbook.
5. Feasible quantity and atomic allocation.
6. Ranking preferences among the feasible alternatives.

`DATA_UNKNOWN` is not a strategy rejection. `SKIP_ATTEMPT` does not mean delete the catalyst. `READY` is not an order. No narrative confidence score can bypass a failed higher-priority condition. Required features depend on the selected playbook: earnings authentication can be required even when detailed growth ranking is optional.

## Variant catalogue

| Variant | What is specified already | What must be decided before replay/execution | Delivery |
|---|---|---|---|
| V01 MC completed-bar Day-0 confirmation | First continuous minute as anchor; green pause versus red-bar-high paths; S10 before order | Exact green/red/doji rule, pause length/depth, anchor, trigger crossing, order semantics, stop selection, expiry and max fill | Separate later comparator; post-reaction V04 is current priority |
| V02 MC day-low confirmation | Use session low known at decision; width and quantity constraints | Snapshot/freeze low, stop width, red-bar setup, later-low invalidation and cancellation | Separate comparator; no eventual day-low leakage |
| V03 MC opening anticipation | Preformed context and distinct early entry | Auction versus continuous entry, price bound, adverse gap scenarios, unsupported-stop interval, phase transitions, season condition | Later milestone; broker/data feasibility can veto |
| V04 follow-through/base/flag | Parent event, initial reaction, later structure and trigger; new Hindi/Stockbee sources call this delayed EP | Freeze source-informed base/entry/stop/expiry and complete management; do not require quiet initial response | Current first delayed research priority; [Indian adaptation](delayed-ep/10-indian-market-adaptation.md) |
| V05 pullback-to-daily-MA | Work off extension; distinct daily versus minute clock | MA definition, touch/reclaim, close-based versus intraday signal, next executable fill | Separate family playbook |
| V06 failure reset / re-entry | Failed entry can leave catalyst intact; fresh attempt | Undercut level, immediate/late timing, reclaim, expiry, attempt/add count and event loss allowance | Separate continuation and reset state machines |
| V07 DD price-only gap | Wider population; earnings analysis not universal | Universe/gap/context/trigger/stop/management as a complete DD package | Separate dataset/report from verified earnings EPs |
| V08 source comparison extensions | Qullamaggie/Stockbee retain dated methods | Entire compatible scanner/entry/exit specification; foreign-to-India adaptations and missing source rules | Optional experiments; no silent addition to MC |
| V09 quiet earnings reaction | Event-first discovery without initial gap requirement; quiet response then a daily-confirmed base | Earlier `DEP-DR-BASE-1` and `DEP-DAILY-HOLD-1` retain their exact proposed numeric rules; validation/data/account choices open | Separate comparator; does not represent the newly supplied sources' entire delayed-EP meaning |

V01 and V02 may share code; they retain separate IDs whenever stop/trigger semantics differ. A no-auction stock uses a declared opening-reference path or is excluded; a price seen in a regular quote is insufficient evidence of auction completion.

## Complete management packages

Define independent `M_FAST`, `M_RECLAIM`, `M_WIDE` and, only when specified, `M_HYBRID` versions. Each contains initial stop linkage, trailing state machine, partial quantity/rounding rules, carry permission, time stop, final exit, add policy and incident response. “Velocity” and “conviction” are descriptive aliases.

- **Fast trail:** explicit event thresholds and stop targets; choose whether a clock override exists. A 1R trigger must name price-R or portfolio rupee-R. Cost-plus includes costs and adverse exit allowance by definition, without promising a zero-loss fill.
- **Reclaim trail:** define pullback start, low and confirmation using only observed bars. If swing detection needs right-hand bars, its signal becomes available only when those bars arrive. Stop change cannot be backdated to the pivot.
- **Wider hold:** explicit initial structural/fixed stop, protective-order lifecycle, daily management and terminal/time exit. Retaining a stop does not waive current-equity stress.
- **Hybrid:** choose partials, core size and carry/exit rules directly. The absence of a source partials rule is an open requirement, not evidence for no partials.

Reject a package that has only “hold until conviction changes.” Existing positions keep the version with which they opened; emergency changes need a separately logged risk-reduction action. New research versions apply prospectively, not retrospectively to winning examples.

## Turn subjective terms into testable observations

| Term | First implementation | Candidate deterministic features to investigate | Definition decision |
|---|---|---|---|
| Neglect | Reviewer labels plus frozen chart/evidence and unknown option | Prior returns, turnover changes, base duration, news/coverage count if entitled | D15; no universal threshold is taught |
| Mild/strong/steep | Explicit rubric and component values | 5/10/15/20/60-session return, normalized slope, MA distance | D16; windows and cut-offs selected before outcomes |
| Base/flag | Draw reviewed start/end/high/low at as-of time | Rolling range/contraction, no-new-low duration, breakout boundary | D17/D23; no future bars to choose a prettier base |
| Supply/void | Reviewed historical pivot levels with age | Distance to causal pivots/ATH/MA in % and ADR units | D17; actual order-book supply is different |
| Green pause/red reclaim | Finite-state parser with explicit completed-bar policy | Bar colour, range, overlap, anchor high, pause depth and duration | D18/D19; doji, missing bars and no-print minutes defined |
| Selling pattern | Named close/level breach or lower-high/reclaim failure | Breakout-low breach, lower high, pullback-low break | D21; avoid inferred seller intent |
| Conviction | Dated human evidence statement | Relative performance, post-event demand proxies | D20/D22; evidence never changes budget implicitly |

Start with 100 blinded candidate windows as a **proposed annotation-design sample**, including failures and uncertain cases. Two independent reviewers label a subset if staff are available; adjudicate disagreement before optimizing a classifier. This is a measurement exercise, not evidence of strategy profitability. No requirement to deploy an LLM chart classifier follows from the plan.

## Ranking and simultaneous signals

Use operating-guide §4 as the initial ranking experiment: variant gates → documented context grade → quantity-sensitive capacity → applicable catalyst quality → gap within selected band → stable ID. Missing optional values receive an explicit unknown placement or a partial ordering, not a fake zero. Compare alternatives only in versioned research runs.

Capacity depends on quantity, while selection influences available cash. Resolve this by computing a standalone feasible upper-bound quantity per candidate, ranking on that frozen snapshot, then allocating sequentially in deterministic rank order under account lock. Recompute remaining feasibility before each reservation; reject if its minimum executable quantity cannot fit. Record rank snapshot, preliminary size and allocated size. A family-versus-Day-0 time preference is a separate declared D24 policy.

Do not wait indefinitely to collect a hypothetical better simultaneous signal. Specify the batching window/priority clock in replay and observed operation; research should compare immediate arrival order with a bounded batch. Out-of-order arrival is resolved by availability time and deterministic tie-breaking, not by using future exchange timestamps.

## Example state machine for V01 (proposed)

```text
WAIT_AUCTION -> WAIT_FIRST_BAR
WAIT_FIRST_BAR -> RED_ANCHOR_READY | GREEN_PAUSE_WATCH | NO_SETUP
GREEN_PAUSE_WATCH -> PAUSE_CONFIRMED | EXPIRED | INVALIDATED
RED_ANCHOR_READY / PAUSE_CONFIRMED -> TRIGGER_SPECIFIED
TRIGGER_SPECIFIED -> S10_RESERVATION -> ENTRY_WORKING
ENTRY_WORKING -> PART_FILLED / FILLED | CANCEL_PENDING | ORDER_STATE_UNKNOWN
```

The exact conditions remain D18/D19 until a full policy is selected. A resting conditional order may be submitted after its setup is valid and S10 passes, before the price crossing. A software-triggered order additionally records the crossing and execution latency. Replay must not assume these two methods fill identically.

## Rule-change process

Proposal → source/provenance review → measurable specification → data availability check → deterministic acceptance fixtures → chronological experiment → forward observation → broker verification where relevant → account-specific promotion. Register rejected proposals and trials. The compiler can verify completeness; it cannot certify an edge or authorize an account.
