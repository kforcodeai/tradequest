# Operations, performance and human controls

## Operating modes

| Mode | Permitted effects | Exit condition |
|---|---|---|
| Offline research | Load licensed fixtures/history, annotate, simulate, export reports | Reproducible data/policy/tests |
| Observed data / shadow | Capture actual data and produce decisions/simulated intents | Forward accuracy/latency/reconciliation evidence |
| Human-confirmed execution | Only separately enabled account route; explicit approval of current bounded intent | Broker controls and mandate reviewed |
| Policy-controlled execution | Only a promoted policy/account/capability combination | Ongoing health/limits; automatic inhibit on declared failures |
| Degraded / incident | Discover/read where safe, retain valid protection and execute declared risk reduction | Reconciled exposure and restored predicates |

Implementation starts in offline mode. Separate credentials, adapter wiring and permission checks prevent a replay or practice drill from reaching the real broker. A UI mode badge is informative; backend authorization enforces the boundary.

## Human workflow

The workspace needs five views: (1) system/account readiness; (2) filing/fact review with source evidence; (3) provisional/final candidate cards and tiles; (4) positions/orders/protection/incidents; (5) journal/replay and experiments. Each displays its as-of time, unknowns, policy version and next action.

Review cards show normalized figures beside original units and document locators. Edits create reviewed fact versions with reviewer identity/time. Candidate cards distinguish “good candidate”, “valid signal”, “funded intent” and “confirmed exposure”. Approving a stale candidate fails with the changed fields; it does not authorize a new price/quantity silently. Emergency controls use clear action names and residual quantity status.

The operator may reject a candidate or reduce risk within mandate. A discretionary override cannot exceed market/account constraints, erase an event loss, alter a prior decision or invent a fill. If the operator is unavailable, any variant requiring their review stays watch-only. Do not infer availability or fitness from chat tone.

## Initial engineering targets to measure, not promises

The following are proposed performance objectives for design/load testing. D09/D33/D37 must select measured release thresholds; none is an authorized unprotected trading interval.

| Metric | Proposed experiment target / measurement | Failure action |
|---|---|---|
| Local event normalization and feature update | p95 below 500 ms after receipt for active candidates; measure p99 and backlog under burst | Required-feature stale status, inhibit affected signals |
| Completed-bar decision pipeline | p95 below 1 second after validated bar receipt through persisted decision | Record missed/late opportunity; no retroactive order |
| Risk allocation | p95 below 100 ms in a synthetic one-account test, with independent invariant checks | Queue boundedly or reject expired signal; never bypass transaction |
| Filing extraction | Record per-format p50/p95, review backlog and error rate; proposed goal under 60 s for straightforward structured/text filings | Pending review rather than incomplete auto-accept |
| Fill-to-protection | Measure end-to-end broker-dependent latency and unprotected share-seconds; immediate task and incident signal | Verified protection/reduction procedure; no delay budget from teaching |
| Stream health | Transport heartbeat age, sequence holes, time sync and per-instrument quote age separately | Quiet stock differs from disconnected feed; enforce selected freshness policy |
| Recovery | Research restore target within one working day; observed/live targets require broker/host-specific drills | Keep new risk disabled until state reconciles |
| Data quality | Exact critical identity/units in required fixtures; numerical feed/extraction tolerances selected with gold set | Quarantine and evidence review |

Benchmark cold caches, provider reconnect bursts, hundreds of simultaneous filings, full-universe scans, active protection changes and slow storage. Use a measurement horizon encompassing peak sessions before promising runtime capacity. Do not put OCR, LLM calls, archival compaction or backfill on the order/protection path.

## Observability and runbooks

Correlate logs with source message, event, candidate, decision, policy, intent, order, trade, account and incident IDs. Track ingestion cursors/completeness, feature latency, queue lag, clock skew, unknown inputs, rank changes, capacity rejections, reserved-versus-confirmed cash, order unknown duration, uncovered residual, failed modifications, actual-versus-estimated costs and reconciliation deltas. Alerts must contain affected quantity and the next safe action, not only a stack trace.

| Incident | Immediate automated action | Operator/recovery evidence |
|---|---|---|
| Feed stale/disconnected | Block affected new signals; preserve broker protection; mark stream gap | Confirm alternate route or recovery/backfill; no fabricated live decisions during gap |
| Filing parser/schema change | Quarantine source batch; continue unaffected records | Review raw sample, fix parser, replay idempotently with new version |
| Unknown order after timeout | Hold resources; inhibit conflicting new risk; query history/trades | Resolve by authoritative IDs/fills; ambiguous match remains unknown |
| Rejected or expired protection | Raise immediate incident; inhibit new risk; run supported residual-protection/reduction logic | Confirm working order or actual exit; document gap exposure |
| Broker unavailable / locked market | Retain supported valid orders and outstanding exposure; stop retries that may duplicate | Use declared broker/manual route; acknowledge inability to execute where applicable |
| Cash/position mismatch | Import known external activity and freeze new allocation | Trades/orders/holdings/cash reconcile, with unexplained differences resolved |
| DB/disk outage or executor split brain | Disable new commands; fencing prevents concurrent writers | Restore durable ledger, reconcile broker and prove single ownership before resume |
| Bad policy/data release | Stop new affected entries; keep active attempt versions and protection | Roll back application/projection safely; reconcile any exposure before restart |

Define critical paging, acknowledgment and escalation owners before observed/live operation. No messages or alerts are configured or sent to others by this planning pass.

## Security and isolation

Use a secret manager/OS credential store for provider/broker secrets; no tokens in Markdown, logs, URLs captured in diagnostics or dataset exports. Authenticate UI/API, restrict network exposure and apply role-based read/review/policy/order permissions. Record policy approval and manual commands immutably. Encrypt backups/account exports and test restoration.

Treat filings, retrieved notes and broker messages as untrusted data. Extraction workers run without order credentials, with bounded file size/time/memory and controlled network access. Validate structured model output; reject instructions embedded in a PDF, source page or text field. Store model/prompt version for reproducibility, and confirm data-use rights before sending licensed or account content to an external service.

Use independent research, shadow and execution configuration/secrets. Prefer a read-only account integration during qualification. Dependency pinning, schema migrations, reproducible builds and rollback procedures belong in CI. Multi-account support, externally shared dashboards and autonomous upgrades are separate scope decisions.

## Maintenance cadence

- Each session: reference/profile changes, data freshness, authentication, account/protection reconciliation, incident clearance and after-session broker/ledger comparison.
- On source revision: targeted feature/candidate invalidation; preserve past decisions and raw versions.
- Weekly: ingestion gaps, extraction corrections, costs/slippage, alert quality and operator burden.
- Each release: deterministic fixture suite, migration compatibility, fault tests affected by the change and source/contract coverage.
- Each season: universe/cohort coverage, chronological experiment review, capacity/cost economics and readiness evidence.
- On regulatory/broker/provider change: verify effective date/applicability, update capability profile, rerun impacted tests before enabling that route.

Retention and backup periods depend on actual agreements and account obligations (D08/D38), not arbitrary defaults. Keep acknowledged intents/fills durable before external effects whenever possible; a recovery-point objective is not permission to lose order knowledge. Reconcile independently after any restoration.
