# Orchestration, synchronization and recovery

## One workflow, several clocks

S0 is a research batch; S1 is a context projection; S2/S3/S4 are overlapping discovery passes; S5/S6 are reusable evaluators; S7 is attention/allocation; S8–S12 operate on attempts and exposure; S13 generates new candidates; S14 reviews the same evidence. They are not fifteen independent cron jobs that copy spreadsheet rows.

| Trigger | Job / stages | Inputs and watermark | Completion / downstream event |
|---|---|---|---|
| Calendar/profile update | Session preparation / all | Effective and knowledge-time reference versions | Validated `SessionProfileReady`; invalidate affected future schedules |
| Daily reference refresh and reconnect | S3 health/account preparation | Instrument master, statuses, broker positions/orders/trades/cash | `AccountReconciled`, eligibility version and declared discrepancies |
| Filing received/revised at any hour | S0,S2,S3,S4,S6 | Durable raw receipt; per-provider cursor with overlap | `EventRevised`, extract/review tasks, affected candidate invalidation |
| Evening review checkpoint | S1,S2,S5,S6 | Prior completed bars, filings received through review watermark | Immutable `EveningListPublished`; pending review queue remains visible |
| Pre-open preparation | S3 | Delta since last successful cursor, old family watches and account state | `MorningListPublished` plus unresolved required inputs |
| Indicative price/phase change | S4 | Current indicative snapshot and session status | Provisional candidates only; no final-open overwrite |
| Published auction result / declared no-auction path | S4,S5,S7 | Final reference and current quality state | Recomputed gap/context/rank; stale pre-open hypotheses invalidated |
| Completed bar or permitted tick | S7,S9,S11,S13 | Availability-gated market stream | Signals, management proposals and superseding decisions |
| Order update or trade | S10–S12 | Persistent order/trade history and account version | Reconciled exposure, protection task and capacity change |
| Pre-cutoff session event | S12 | Security-specific session/broker deadline, latest eligible features | Carry permission or exit intent; unresolved exposure incident |
| Official close received | S0,S1,S12–S14 | Final close and validity, completed horizon calendar | Daily features; next-opportunity signals; matured outcomes |
| End-of-day reconciliation / later contract note | S14 | Broker documents, internal journal, cost estimates | Reconciled report or explicit incomplete accounting state |
| Weekly/season research checkpoint | S14→S0/S1 | Frozen cohort and trial manifests | New research proposal; never automatic live policy change |

Clock triggers schedule work; data events establish readiness. “09:08”, “11:00” and “15:15” from teaching are not hard-coded global session transitions. The actual security/date profile determines the times.

## Durable handoff protocol

Every event has `message_id`, schema version, event type, aggregate ID/version, `occurred_at`, `received_at`, `available_at`, correlation/causation IDs, source key and payload hash. Persist input, domain change and outbox notification in one local transaction. Consumers store `(consumer_id,message_id)` with their output transaction. Delivery is at least once; domain effects deduplicate. External broker effects require the additional unknown-state protocol in [execution](06-execution-and-risk.md).

Partition event/feature work by issuer/event and order commands by account. Maintain a monotonic internal sequence per aggregate. Do not discard a lower-status broker event when it contains a newly reported trade. Cross-stream order is not presumed; build a decision from a complete snapshot and its dependency vector.

## Snapshot validity and invalidation

A candidate or order proposal references event revision, reference/session version, feature versions, policy hash and account version. Before submission revalidate them. If any required input changed, rerun the affected evaluator; persist the superseding decision and its reason. A material filing correction may invalidate S6 and rankings; it does not rewrite fills already executed.

| Change | Recompute | Existing working order / position handling |
|---|---|---|
| Filing correction | S6 and affected S2/S4/S7/S8 conclusions | Cancel/reconcile entry if policy says invalid; manage existing position by declared adverse-event branch |
| Official open replaces indication | Gap, context at open, rank, trigger eligibility | Anticipation fills remain real; reconcile and follow its management package |
| Corporate-action/reference correction | Price comparability, indicators, eligibility and size | Stop new risk until price/quantity/protection reconcile |
| Cash, fill or manual trade | Account allocation, issuer/theme limits, protection | Preserve reservations until order state resolves; import external exposure |
| Phase, halt or band change | Order capabilities, expiry, execution capacity | Retain valid protection; invalid orders need supported replacement/reduction |
| Policy revision | New candidates/attempts after its effective boundary | Existing attempt version remains unless explicit emergency action |
| Outcome matures | S1 season projection only after availability | No retroactive permission for earlier anticipation |

## Concrete end-to-end example

The following is synthetic and uses a regular-session profile, not an observed trade.

1. A filing arrives Friday evening. Save raw bytes and receipt, resolve issuer, publish event revision 1; the reviewer finishes comparable financial facts later that evening. S2 saves priority revision A and its review watermark.
2. A revised filing arrives Sunday. Its new receipt invalidates A's affected financial facts. The Monday S3 view shows review pending until the revised facts are validated. Holiday/special-session resolution comes from the calendar, not “Friday plus three”.
3. A 09:08 indicative quote shows a qualifying gap. S4 displays provisional rank only. The published auction result later changes the gap; the candidate is recalculated under the same selected band.
4. The 09:15–09:16 continuous bar arrives after 09:16. A valid red-anchor setup creates a trigger specification. S8 already names the package. S10 locks account/event budgets, sizes at maximum fill and commits the reservation and intent.
5. Submission times out. The executor sets `ORDER_STATE_UNKNOWN`, blocks conflicting new risk and queries before retrying. Broker history shows a partial fill. Deduplicated trades establish quantity; protect that quantity, reconcile the remainder and retain its reservation until cancellation/fill is settled.
6. A cancel races another fill. The later confirmed trade increases exposure; protection and reservations are updated from cumulative confirmed trades. Removing the chart tile does not remove the position.
7. Before the relevant session cutoff, S12 tests carry against current funding/stress and pre-entry eligibility. A close-based signal received later can only cause a next-executable-opportunity intent.
8. S14 records net costs, incidents, decisions and skipped competing names. The Day-5 success label reaches S1 only after the fifth subsequent session is complete and the data are received.

## Cursor, retry and backfill rules

Persist a provider cursor only when all records through it are durably archived. Poll with a bounded overlap and deduplicate; do not assume publication timestamps are unique or monotonic. Check pagination totals, schema changes and rate-limit responses. Use exponential backoff with jitter within provider limits for read retries; repeated failure raises an incident. Exact cadence is D09, selected from entitlement and measured latency.

Separate backfill runs from current projections. Backfill emits revisions with current knowledge time, not pretend historical receipts. It may rebuild a research dataset with a new manifest. It cannot silently mutate an active policy's input snapshot. A queue backlog shows both age and missing ranges; a “job succeeded” flag alone does not prove complete ingestion.

## Restart and leader failure

Use a fenced single executor. On restart: inhibit new entries; acquire account ownership; load durable intents/reservations; fetch broker order/trade/position/cash/conditional-trigger snapshots; reconcile uncertain sends and manual trades; restore valid protection monitoring; then allow new risk only after explicit health predicates pass. Never replay the outbox as blind order resubmissions.

A database outage prevents reliable new commands. Preserve broker-hosted protection, alert the operator and use the declared emergency route with verified quantities. Record any manual actions in an incident log and import them when persistence returns. Failover must first prove the old executor cannot still submit; do not solve split brain with two active broker sessions.
