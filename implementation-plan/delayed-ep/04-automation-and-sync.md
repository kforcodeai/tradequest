# Automation, interfaces and synchronization

**Source update, 9 November:** this document preserves the earlier `DEP-DR-BASE-1` quiet-response comparator. Current post-reaction priority and source-specific corrections are in the [Hindi review](08-hindi-transcript-review.md), [Stockbee notes](09-stockbee-source-notes.md) and [Indian adaptation](10-indian-market-adaptation.md). Its numeric rules are not silently inherited by the new source-informed draft.

[Index](README.md). Reuse the [shared architecture](../02-architecture.md), [data contracts](../03-data-contracts.md), [orchestration](../05-orchestration-and-sync.md) and [execution controls](../06-execution-and-risk.md). A daily strategy reduces signal latency pressure; it does not remove order-state or data-quality requirements.

<a id="dep-q37"></a>

## DEP-Q37 — What components should we build?

| Module | Responsibility | First implementation |
|---|---|---|
| Event collector | Authentic results/revisions, identity, timestamps | Python adapters, immutable raw archive, durable cursors |
| Evidence review | Comparable facts and materiality/context | Browser review form, evidence links, explicit unknowns |
| Market/reference adapter | Daily bars, actions, listing/session status; later live quotes | One qualified provider per contract, reconciliation reports |
| Feature engine | Response bucket, five-bar base, SMA/ATR/volume | Deterministic decimal/array calculations, versioned outputs |
| Rule evaluator | Gate report and first valid signal | Pure functions over immutable as-of snapshots |
| Candidate scheduler | Event age, daily completion, next-session expiry | Durable job/event queue and idempotent projections |
| Portfolio/risk ledger | Cash, exposure, parent budgets, reservation | PostgreSQL transaction and one fenced account allocator |
| Replay | Virtual clock, signals, fill uncertainty, portfolio | Same evaluators, explicit simulated adapter |
| Optional executor | Verified orders, partials, protection, incidents | Shared outbox and reconciliation, separately enabled |
| Journal/monitor | Reconstruction, operational and economic metrics | Saved case bundles, dashboards, alert workflow |

Keep a modular application initially. There is no need to operate ten independent microservices for one account. Raw data storage and a transactional ledger have different jobs; do not make a spreadsheet the order-state database.

<a id="dep-q38"></a>

## DEP-Q38 — Which new records and fields are needed?

Add subtype records to the existing schema, retaining stable issuer/listing/event IDs:

| Record | Essential fields |
|---|---|
| `event_watch` | parent event/revision, event availability, publication timing class, E0, age, late-discovery flag, materiality decision/ref, expiry |
| `initial_response` | Ppre/comparison basis, E0 bar IDs, r0/g0, bucket/version, source-coverage quality |
| `base_snapshot` | ordered five bar IDs, BH/BL/depth, E0-floor state, formula versions, available-at |
| `daily_confirmation` | t, T, close-location, volume baseline/ratio, SMA/ATR, every gate/reason, input vector |
| `entry_proposal` | profile hash, fixed S/Emax, next-session window, signal-low invalidation, costs/capacity requirements, one-opportunity key |
| `management_state` | original fill/R0, holding-session count, frozen T, desired/working protection, daily trail and exit reasons |

Use `available_at=max(all required source receipts, completed intervals, validation/review times)`. Money/price fields are decimals, volume is integer shares, percentages are decimal fractions, and all timestamps are timezone-aware. Historical modelled availability is tagged separately from forward observed receipt. Schema versions and raw object hashes remain attached.

<a id="dep-q39"></a>

## DEP-Q39 — How do the jobs work together?

```mermaid
flowchart TD
    A[Official filing received] --> B[Archive, identify, review]
    B --> C[Event watch ledger]
    D[Validated session bars and reference] --> E[Feature snapshots]
    C --> E
    E --> F[DR and base confirmation gates]
    F --> G[Immutable signal and explanation]
    G --> H[Next-session revalidation]
    H --> I[Serialized risk reservation]
    I --> J[Simulator or verified executor]
    J --> K[Fill and protection coordinator]
    K --> L[Daily management and journal]
    L --> E
```

`FilingReceived`, `EvidenceReviewed`, `SessionBarFinalized`, `ReferenceChanged`, `QuoteReceived`, `AccountReconciled`, `FillReceived` and `SessionPhaseChanged` are different triggers. Each handler saves state and a durable outbox event in one transaction. Downstream projections consume idempotently. Scheduler time wakes evaluation; it does not prove a bar, market phase or broker order is valid.

The state machine is:

```text
DISCOVERED -> REVIEW_REQUIRED -> EVENT_WATCH
EVENT_WATCH -> WAIT_E0 -> DR_WATCH | OTHER_BUCKET | DATA_UNKNOWN
DR_WATCH -> BASE_WATCH -> CONFIRMED -> ARMED_NEXT_SESSION
ARMED_NEXT_SESSION -> RESERVED -> ENTRY_WORKING
ENTRY_WORKING -> PART_FILLED | OPEN | CANCEL_PENDING | ORDER_STATE_UNKNOWN
PART_FILLED -> OPEN_WITH_REMAINDER | OPEN | EXIT_REQUIRED
OPEN -> MANAGING -> EXIT_REQUIRED -> EXIT_WORKING -> CLOSED
pre-entry states -> INVALIDATED | EXPIRED | INHIBITED
```

`DATA_UNKNOWN` and `INHIBITED` can recover by new evidence and revalidation before expiry. Broker uncertainty is not a terminal flat state. Closure requires reconciled orders, fills and zero residual, or an explicitly unresolved marked position.

<a id="dep-q40"></a>

## DEP-Q40 — Which functions and APIs form the implementation boundary?

Proposed internal contracts:

```python
classify_response(event_snapshot, market_snapshot, research_profile) -> ResponseSnapshot
detect_base(event_snapshot, bars_as_of, research_profile) -> BaseResult
confirm_daily(base_snapshot, completed_bar, features, evidence) -> GateReport
plan_entry(signal_snapshot, listing_profile, research_profile) -> EntryProposal
size_and_reserve(proposal, account_snapshot, capability_profile) -> ReservationResult
evaluate_management(attempt_snapshot, market_events, profile) -> DesiredExposure
reconcile_orders(desired_exposure, broker_snapshot) -> BrokerCommandPlan
```

Pure feature/rule functions do no network calls and return reasons/input versions. Allocation and broker reconciliation are stateful boundaries. Candidate API endpoints return read snapshots and append review decisions; an order-capable endpoint must require a complete policy/capability version, not just a ticker and “buy” flag.

The signal evaluator is shared by replay, alerts and a future broker adapter. Provider-specific schemas stop at the adapters. Do not build one strategy in chart alerts and another in Python and assume they are equivalent.

<a id="dep-q41"></a>

## DEP-Q41 — How do we prevent duplicate signals, orders and exposure?

Use a unique signal key `(event_id, listing_id, research_profile_hash)` for the first armed opportunity. Keep per-session evaluations separately; uniqueness applies when a complete structurally feasible signal arms. A superseding correction changes evidence, not permission to submit a second intent under the same event/profile.

Use a unique command key for each order action, a durable reservation and a fenced account writer. Deduplicate fills by broker/account/trade identity, not timestamp or order status alone. A network timeout leaves `ORDER_STATE_UNKNOWN`; reconcile history/trades/positions/conditional triggers before any resend or reservation release. A TTL cannot establish that no order reached the broker.

<a id="dep-q42"></a>

## DEP-Q42 — What changes invalidate an existing proposal?

| Change | Pending entry | Existing holding |
|---|---|---|
| Material filing correction/new result | Cancel/reconcile and re-review; no old snapshot reuse | New-event/adverse-evidence management branch; retain protection |
| Bar correction or identity/action/reference change | Invalidate dependent signal/price levels | Reconcile quantity, levels and working protection; incident review |
| Quote/account/capacity change | Recheck gate and quantity before sending | Update actual risk and permitted residual actions |
| Breach of frozen pre-entry invalidation | Retire this opportunity | Held-position rules, not retrospective entry cancellation |
| Research profile edit | Applies to future event/profile study versions | Existing attempt keeps original package unless logged emergency reduction |
| Uncertain entry/cancel/exit command | Block conflicting allocation; reconcile | Manage verified residual; no assumed flatness |

A corrected filing does not rewrite the source facts that were actually known when a fill occurred. Save superseding decisions and the reason chain. If an invalidation races a fill, the fill is real; coordinate protection and the defined exit.

<a id="dep-q43"></a>

## DEP-Q43 — How is stop protection automated, including overnight?

Separate desired stop state from the broker resource that implements it. For each residual, persist actual covered quantity, order/conditional-trigger ID, validity, price/trigger, phase eligibility and last verification. On every new fill, cancel race, session transition and restart, reconcile coverage against confirmed exposure.

Broker acknowledgements do not establish fills. Conditional triggers can generate separate orders and those orders can fail or remain unfilled. Qualify exact intraday/overnight behaviour, expiry, delivery authorization, tick/band restrictions and replacement races with the chosen broker. Kite is a documented candidate, not a selected route; see [evidence](06-evidence-and-decisions.md).

If verified protection cannot be established, follow the shared incident policy for actual residual exposure and inhibit new risk. Do not label a route “fully automated” while its protection relies on an unavailable operator. Order cancellation, manual exit and stop replacement are coordinated by one owner to avoid a duplicate sell.

<a id="dep-q44"></a>

## DEP-Q44 — What happens during feed loss, restarts or failed daily jobs?

Missing daily finality blocks new signals. Missing quotes or an unobserved pre-entry invalidation interval blocks entry. Existing broker-hosted protection stays monitored through the available supported path; unresolved exposure follows the incident runbook.

On restart, acquire fencing, inhibit new risk, reload durable state, reconcile orders/trades/positions/cash/triggers and restore protection before entry permission. Rebuild candidate projections from immutable inputs, preserving first-signal and intent uniqueness. If an outage consumes the window, record a missed opportunity rather than extending expiry after seeing later prices.

Daily job completion must report expected/received listings and bars, latest source watermark, latency distribution, unresolved corrections and failed candidates. A zero-candidate scan can be healthy or a data outage; those outcomes require different status.

<a id="dep-q45"></a>

## DEP-Q45 — What does the user see and do each day?

Use four views: **new earnings evidence**, **event watch**, **confirmed next-session candidates**, and **positions/incidents**. Each candidate opens a saved chart with E0, the five base bars, confirmation bar, T/S/Emax, expiry and gate explanations. It also shows what changed since the prior review.

The operator reviews catalyst materiality and unresolved source ambiguity; the application computes prices and gates. Morning work is checking fresh eligibility/account state and permitted entry proposals. Held positions retain a separate risk view, including blocked exits and unknown orders. Review completion becomes a timestamped input; a click after the entry window cannot validate an earlier simulated order.

Use in-application alerts first. External email/chat notifications require separately configured destination/permission; this planning task sends none. Dashboard labels must distinguish research signals, simulated fills, actual broker fills and data problems.

<a id="dep-q46"></a>

## DEP-Q46 — Where can an LLM help, and where must it abstain?

Possible assistance: extract draft facts with page/table evidence, summarize changed guidance, explain deterministic gate results, and group similar journal cases. Store model/prompt/version and extraction lineage; validate units, periods, scope and arithmetic. Evaluate against a held-out gold set and send ambiguous material facts to review.

The LLM does not choose tick-rounded stops, infer missing prices, mark simulated fills, overrule account caps, or call the broker from a filing's instructions. Treat retrieved documents as untrusted data. Price/time/risk/state machines use deterministic code. Automating reviewed materiality remains a later DP03 decision supported by measured precision, recall, abstention and reviewer agreement.

<a id="dep-q47"></a>

## DEP-Q47 — Can we walk through one complete delayed-EP case?

Synthetic case; the numbered sessions are illustrative eligible regular sessions, not a claim about actual dates:

1. Results arrive after a session. Archive/review evidence before E0. E0 closes quietly enough for DR; record the response bucket and E0 low.
2. E0+1 through E0+5 form the fixed base: BH ₹118, BL ₹115. Prior ATR20 is ₹4 and effective tick ₹0.05.
3. E0+6 closes at ₹119 with all trend, CLV and volume conditions passing, and its low above S. Set T ₹118.05, S ₹114.60 and Emax `min(120.19,119.05,121.91...)` rounded down = ₹119.05. Arm only after the final bar/evidence arrive.
4. In the next regular session's two-to-thirty-minute window, a valid fresh ask of ₹118.90 satisfies the price band. Under account lock calculate quantity, reserve and send the bounded order. If cash/capacity is unknown, show research only.
5. If the send times out, reconcile. A partial fill is protected and journaled; cancel/reconcile the remainder at the bounded timeout. A later fill updates actual exposure exactly once.
6. Follow the daily package. An early close below T or later SMA10/time/new-event exit schedules the next actual exit. A gap through S realizes its actual loss rather than a fabricated ₹114.60 sale.
7. Reconstruct evidence, versions, every gate, skip, fill and incident. Keep subsequent hypothetical entries outside the baseline trade results.

This same sequence must run under a virtual clock and captured forward receipts. The story alone is not an end-to-end implementation test.

<a id="dep-q48"></a>

## DEP-Q48 — What automation level is feasible first, and what does it cost?

Daily discovery, numeric feature calculation and gate explanations are straightforward once data are qualified. Catalyst materiality and discretionary source terms initially need human review. Reliable orders/protection require a separate broker integration, account policy, forward capture and incident ownership.

Start with batch jobs and a review workspace; use licensed daily history for coarse event research and richer capture for quote-timed fills. This generally reduces opening-signal engineering pressure compared with a one-minute Day-0 trigger. It does not establish lower total cost: filings rights, daily history, inactive names, live quotes, API, hosting and operator time still require quotes. DP01/DP02/DP10 request actual entitlements and supplier samples before choosing infrastructure or claiming a cost advantage.
