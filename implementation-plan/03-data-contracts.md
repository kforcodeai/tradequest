# Data contracts and semantic rules

These are proposed domain schemas, not a migration already implemented. Use schema versions, explicit foreign keys, enum validation, timezone-aware UTC storage and Asia/Kolkata display/session interpretation. Money is INR decimal; percentages are decimal fractions; share counts are integers subject to the actual lot. Preserve original units alongside normalized values.

## Canonical entities

| Entity / key | Required fields | Integrity and version rule |
|---|---|---|
| `issuer / issuer_id` | legal name, ISIN relationships, aliases, effective intervals | Company identity is not a display symbol; mergers/reorganizations need explicit lineage |
| `listing / listing_id` | issuer, venue, segment, series, settlement, symbol, token, tick/lot, limits, status | Effective-dated routing identity; never merge NSE and BSE executions into one price stream |
| `session_profile / profile_id` | venue, security scope, trading date, phases, order permissions, official source, known/effective dates | Planned times and observed phase are separate; overlapping rules must resolve uniquely |
| `raw_object / hash` | source URI/provider key, content type, bytes location, receipt time, request/cursor, license tag | Immutable content-addressed object; repeat receipts may share bytes but retain separate receipt records |
| `announcement / announcement_id + revision_id` | issuer, source IDs, publication/receipt times, attachments, purpose, period, prior revision | Raw copies preserved; semantic deduplication does not delete earliest known dissemination |
| `catalyst_event / event_id` | catalyst class, issuer, parent/related events, timing class, evidence IDs, status | One catalyst can have several announcements, responses, attempts and venues |
| `price_response / response_id` | event or unknown driver, listing, response session, official/indicative gap, reference basis | During-session announcement and next-open response retain different timestamps; no causal assertion from a date match alone |
| `financial_fact / fact_id` | metric, reported value/unit, normalized value, period/length, currency, scope, EPS type, evidence span, revision | Do not collapse PAT/attributable PAT or EBITDA/operating profit; inferred Q4 from FY minus YTD is tagged derived |
| `bar / listing+interval+start+revision` | start/end, observed-at, OHLC, shares, value, phase, completeness, adjustment basis | Interval is half-open `[start,end)`; final bar usable after end and receipt; revisions append |
| `feature / feature_id` | formula/version, arguments, input IDs, lookback, feature-as-of, computed-at, available-at, quality | Input maximum availability cannot exceed decision cutoff; outcome labels use a separate namespace |
| `candidate_revision / id` | event/response/listing, universe, evidence, eligibility/context/rank, required missing inputs, next review | Immutable decision view with previous-revision pointer; rejection and missingness are different |
| `playbook / id+version` | entry, stop, management, carry, re-entry, applicability, provenance, validation | Every action has a formula/condition/clock; source labels are aliases only |
| `account_policy / id+version` | account, allowed scope, 29 parameter resolutions, approvals, effective dates, capability version | Null required value fails compilation; execution mode explicitly distinct from research |
| `decision / decision_id` | stage, as-of, snapshot, action, reason codes, policy/version, valid-until, next event | Immutable. Human override is another linked decision, never a mutation |
| `attempt / attempt_id` | event, entry/management versions, opening fills, original R0 convention, status | Re-entry starts another attempt; adds have tranche IDs without resetting event limits |
| `reservation / reservation_id` | account/event/issuer/theme, cash/risk/notional, intent, status, account version | Active until conclusively reconciled; a timeout/TTL alone cannot release possibly committed cash |
| `order_intent / intent_id` | account, listing, side/product, quantity, trigger/limit/max fill, expiry, protection method, evidence | Unique client command key; no broker call inside retriable DB transaction |
| `broker_event / source+event-key` | raw status, order/trade IDs, cumulative qty, timestamps, receipt, payload hash | Duplicate/out-of-order events tolerated; preserve source conflicts and late fills |
| `fill / broker+account+trade-id` | order, side, qty, price, fees estimate/actual, exchange time, receipt | Append corrections/reversals. Unique fill identity prevents double exposure |
| `position_lot / lot_id` | fills, corporate actions, unsettled/settled/blocked/sellable quantities, attribution | Broker net position and internal event attribution reconcile; one does not substitute for the other |
| `protection / protection_id` | residual exposure, mechanism, trigger/order IDs, phase validity, working/triggered/partial/failed state | A stored desired stop is not valid working protection |
| `outcome / label_id` | event/attempt, definition/version, horizon, maturity time, available-at, censoring, revision | Never enter a prior season feature before maturity and receipt |
| `experiment / experiment_id` | dataset hash, code/policy hashes, availability/fill models, splits, trial lineage, costs, outputs | Include discarded trials; rerun exactly from manifest |

## Time and knowledge

Store `occurred_at`, `exchange_published_at`, `first_received_at`, `processed_at`, `effective_from/to` and `recorded_at` where applicable. Unknown times remain null with a reason and precision (date-only, second, millisecond). For forward operation:

```text
available_at = max(required source receipt times, completed interval end,
                   validation/review completion time)
decision.as_of >= available_at of every decision input
```

A manually reviewed fact becomes usable when that review is saved, not when the source document was published. A future-effective session notice can be known today but cannot change today's phases. A late correction creates a new feature revision and a reassessment event; it does not change an earlier decision snapshot.

Use both effective time and recorded/knowledge time when reading reference data. Historical backfills explicitly select an availability model as described in [data sources](01-data-sources.md). A hash proves file identity, not authenticity or historical availability.

## Quality and missingness

`quality_status` = `VALID`, `PROVISIONAL`, `MISSING`, `STALE`, `CONFLICTED`, `INVALID`, or `REVIEW_REQUIRED`. Include `missing_reason`, source scope and completeness. Missing is never numeric zero. A provider conflict is not solved by averaging. Required invalid/unknown inputs prevent an entry; optional unknowns remain visible and rank handling is declared by policy.

Examples: no 200-day history; loss-to-profit percentage undefined; missing consensus; no auction match; no trades in a minute; feed disconnected; derivative-linked CAS status unknown. These are different reasons with different recovery paths.

## Feature definitions to implement once

| Feature | Definition / caveat |
|---|---|
| Opening gap | `official_open / comparable_previous_close - 1`; store source and corporate-action comparison basis. No-auction path identifies first continuous print separately |
| Indicative gap | Same formula with current indicative price, tagged provisional and observation time; never overwrite final gap |
| Return | Explicit endpoints and adjustment basis; compounded returns use price ratios, not sums of overlapping percentages |
| Turnover baseline | Chosen statistic/window over completed prior sessions, in INR; exclude current session and disclose absent days |
| ADR | Chosen definition such as mean `high/low - 1`; ATR is separately specified with true range, smoothing and warm-up |
| MA | SMA/EMA, period, price field, initialization/warm-up, timeframe and adjustment basis; intraday 10 and daily 10 are different IDs |
| Growth | Positive comparable base: `current/prior - 1`; zero/negative base yields raw values plus sign-transition flags rather than an ordinary growth score |
| Surprise | Actual versus a metric-compatible expectation snapshot before release; unavailable without such evidence |
| Close location | `(price-low)/(high-low)`; zero range gives undefined. Provisional current-price and official-close variants have different IDs |
| Season success | Proposed W1.5: Day-5 close above Day-0 close and all Days 1–5 closes at/above Day-0 low; define adjusted comparison basis and suspended-day handling before computing |
| Season window | Last ten fully matured qualifying events, deterministic ordering for same-time maturities; minimum sample ten for this experiment; exclude pending, report missing/censored separately |
| Portfolio stress | Sum scenario losses from current marks with joint shocks, costs and blocked-exit scenarios; separately report lifetime entry-based loss |

## Minimal decision example (illustrative schema)

```json
{
  "schema_version": "1",
  "decision_id": "demo-decision-001",
  "stage": "S4",
  "as_of": "2026-11-09T03:38:00Z",
  "candidate_status": "DATA_UNKNOWN",
  "entry_status": "NOT_EVALUATED",
  "action": "WATCH_ONLY",
  "reason_codes": ["AUCTION_RESULT_PENDING"],
  "evidence_refs": ["demo-indicative-snapshot-001"],
  "missing_inputs": ["official_open"],
  "policy_version": "research-demo-only",
  "valid_until": null,
  "next_review_event": "AuctionResultReceived"
}
```

The identifiers and timestamp illustrate a record; they are not observed market data. Null `valid_until` is acceptable for a watch decision with an explicit event; an order-capable decision requires a bounded validity rule.

## Retention, export and schema migration

Keep the raw, normalized, reviewed and decision layers separate. Source revisions and reviewer edits are append-only. Materialized views can be rebuilt. Export a case bundle with source references/hashes, exact input versions, policy, all decisions and fills; exclude credentials and honor data rights. D38 sets account-specific retention and access constraints.

Migration acceptance: old snapshots remain readable, a historical run retains its old formula/schema interpretation, all active positions retain their management version, and new schemas pass compatibility tests before new events use them.
