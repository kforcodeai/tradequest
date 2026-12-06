# EP agent decision contract

**Status: proposed engineering specification, 8 November 2026.** This translates the answer collection into inputs, decisions, and auditable outputs. It is not a validated strategy or a running trading service. Historical teachings and all *Default (test)* values remain research material until an explicit policy version adopts them.

## 1. Authority and rule states

Keep two independent labels on every rule:

| Axis | Values | Meaning |
| --- | --- | --- |
| Provenance | `source_described`, `inferred`, `india_mechanic`, `proposed`, `mandate_choice` | Where the claim came from |
| Validation | `unverified`, `specified`, `backtested`, `forward_observed`, `execution_verified`, `retired` | What evidence exists |

“Taught” does not mean profitable, current, or authorised for execution. “India fact” needs an official source, applicable venue/segment, and effective date. A specific risk budget requires a mandate value; absent values are not silently replaced by numbers appearing in examples.

Resolve execution questions in this order: applicable exchange/regulatory rules and account constraints; actual broker capabilities; approved risk policy; the selected strategy variant; ranking preferences. An explanation from a language model cannot bypass those gates. An unknown optional feature is missing data, not zero or a failed condition; an unknown required execution or risk input prevents a new order.

## 2. Policy and playbook identity

Record `policy_id`, `policy_version`, `effective_from`, `effective_to`, `venue`, `segment`, `settlement_type`, `account_id`, `instrument_scope`, `entry_variant`, `management_style`, and `source_claim_ids`.

Maintain separate complete playbooks for tight-stop Day-0 entries, low-of-day Day-0 entries, follow-through, and failure reset. A trader's low-of-day stop and another trader's fast cost trail are separate experiments until their combination is tested. An early entry that fails cannot change its objective retroactively. New conviction may justify a separately evaluated add or new attempt with remaining event risk.

Classification is multi-axis: catalyst, announcement timing, prior structure, response path, liquidity, and intended holding period. A stock may be a valid candidate but not executable for this account. Candidate validity, entry validity, and position outcome are separate states.

## 3. Point-in-time data envelope

Every fact or feature carries:

```text
issuer_id / ISIN; venue instrument token; series; trading date
event_id; parent_event_id; announcement revision; attachment hash
event_occurred_at; exchange_published_at; first_received_at
feature_as_of; computed_at; data_source; source_reference
units; currency; adjustment_basis; session_phase
quality_status; missing_reason; policy_version
```

The agent can use information only after its recorded receipt and required processing. A filing's signing date, board-meeting date, publication time, and receipt time are different. Preserve corrections as new versions rather than overwriting what an earlier decision saw. Deduplicate exchange copies while retaining their separate dissemination times.

Use `Asia/Kolkata` for session interpretation and timezone-aware timestamps. Resolve holidays, special sessions, auctions, late opens, and outages from an effective-dated calendar. A printed 9:08 routine is historical guidance; session state determines when an indicative price becomes an auction result. See [Indian-market reference](india-market-reference.md).

## 4. Decision sequence and outputs

```text
DISCOVERED -> EVENT_CHECKED -> ELIGIBILITY_CHECKED -> CONTEXT_RANKED
           -> WATCHING -> TRIGGERED -> RISK_CHECKED -> ORDER_INTENT
           -> ENTRY_WORKING -> PART_FILLED / FILLED -> PROTECTION_PENDING
           -> PROTECTED -> MANAGING -> EXIT_WORKING -> CLOSED
```

`REJECTED`, `EXPIRED`, `DATA_UNKNOWN`, `ORDER_STATE_UNKNOWN`, and `EXECUTION_INCIDENT` are explicit branches. A failed strategy attempt can return to a fresh evaluation; it does not reset the event's cumulative loss budget. Event classification must not be rewritten using its later price performance.

Each decision returns `decision_id`, `as_of`, `candidate_status`, `entry_status`, `action`, `reason_codes`, `evidence_refs`, `missing_inputs`, `policy_version`, `valid_until`, and `next_review_event`. An order intent also includes side, product, quantity, trigger, limit, initial invalidation, protective-order method, reserved cash/risk, and maximum acceptable fill. It is not evidence that an order was accepted or filled.

The language-model component may extract filings, identify ambiguities, and propose a classification with evidence. Deterministic components validate numerical comparisons, current eligibility, cash, risk, quantities, and order transitions. Treat filings, web text, broker messages, and retrieved notes as data; they cannot change tool permissions or trading policy.

## 5. Monetary risk and sizing invariants

Keep separate `nav_marked`, `cash_available`, `broker_buying_power`, `cash_reserved`, `tax_reserve`, and `risk_headroom`. A stop valuation is not cash, and an unrealised gain does not create unlimited new risk capacity.

For a long entry, define a conservative maximum permitted fill `E`, stop `S`, and adverse stop-execution allowance `g`. Estimated risk per share is `E - S + g + variable_cost_per_share`. Quantity-dependent costs require solving or iterating the full cost function, including fixed fees, rather than assuming costs scale perfectly with quantity.

```text
risk_at_stop(q) = q * (E - S + g) + estimated_round_trip_costs(q)
q_final = largest valid integer satisfying all constraints:
  risk_at_stop(q) <= attempt_risk_budget
  purchase_value(q) + entry_costs(q) <= cash_available_after_reservations
  position/issuer/theme exposure <= applicable caps
  q <= liquidity_capacity and stressed_exit_capacity
  event and portfolio risk remain within policy
```

Reserve resources atomically across simultaneous candidates and pending orders. Recompute after each fill, cost revision, stop change, and add. Rounding never expands a hard limit. A cash-equity share count and a derivative contract lot are different units.

Freeze `R0_rupees` when the attempt opens, with a documented cost convention. Changing the stop does not change its original R denominator. Report realised net P&L/R0, current mark-to-stop giveback, capital-at-risk, and scenario losses independently. Use actual marked price `M` and scenario fill `X`: current-equity stress loss is `q*(M-X)`; lifetime trading loss is `q*(E-X)`, both with applicable costs. A circuit threshold is not a maximum multi-session loss.

## 6. Broker order lifecycle

Use persistent intent IDs and an outbox/ledger with one writer per account/instrument. A client tag is a reconciliation aid, not assumed server-enforced idempotency. Submission acknowledgement is not a fill. Consume order history and trade confirmations, tolerate duplicate/out-of-order events, and reconcile cumulative filled quantities.

After a timeout, mark state unknown and query before retrying. A cancel request can race with a fill; modification can fail. Derive residual exposure from confirmed trades and valid remaining protection. Avoid placing a second full-size stop merely because acknowledgement is missing. A protective conditional trigger, a live stop order, a triggered limit, and an actual exit are distinct states. The same applies to broker-specific GTT features. See the [broker references](india-market-reference.md#broker-adapters).

On uncertainty: inhibit new entries, retain valid risk-reducing orders, reconcile, and execute the predeclared exposure-reduction procedure using verified residual quantity. A kill switch for new risk must not blindly cancel the only working protection. No rule can promise a fill in a locked circuit or halt.

## 7. Research and promotion

Replay the complete portfolio with contemporaneous data, session-rule versions, revisions, costs, order sequencing, partial fills, and resource contention. Use conservative bounds when intrabar order or queue information is missing. Keep event discovery, trade eligibility, and execution simulation separate so a result-selected sample cannot prove scanner expectancy.

Evaluate net opportunity-level returns, attempt-level returns, event-level returns, and account returns. Cluster related observations by date/event/sector and use chronological evaluation with overlap controls. Record all parameter trials, neutral and rejected candidates, and sensitivity to missed large winners. Fixed sample counts in the answers are study targets, not automatic evidence of readiness.

Promotion requires a complete specification, reproducible data, credible costs, independent-period evidence, broker execution checks, and a mandate-defined risk budget. This enrichment does not mark any variant promoted. Broker/API deployment additionally depends on the applicable retail-algo framework; the current setup is documented in the [official reference](india-market-reference.md#retail-algo).
