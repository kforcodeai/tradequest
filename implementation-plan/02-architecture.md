# Architecture and implementation boundaries

## Proposed shape

Start with a modular Python backend, PostgreSQL for transactional state and audit metadata, immutable object files for original disclosures and market-data partitions, and a browser workspace for review. Use a local filesystem in the research milestone behind an object-storage interface; choose a supported managed or self-hosted database/runtime after D37. Pin dependency versions during implementation. Use fixed-decimal or integer money/price units, never binary floats for order budgets.

Keep ingestion, deterministic domain code, extraction workers and the optional execution adapter in separate processes. This prevents PDF/OCR or language-model work from delaying protection. One account executor owns commands. A durable database job queue and transactional outbox are sufficient initially; introduce a streaming platform only if measured throughput/recovery requirements justify it.

PostgreSQL offers row locks and serializable transactions; the design must handle deadlock/serialization retries and take locks in a fixed order. These mechanisms coordinate local reservations; they cannot make an external broker call part of a database transaction. [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html), [locking](https://www.postgresql.org/docs/current/explicit-locking.html).

```mermaid
flowchart TD
  Sources[Licensed prices, filings, reference data] --> Raw[Immutable raw archive and ingestion receipts]
  Raw --> Normalize[Identity, sessions, normalization and quality]
  Normalize --> Events[Event registry and as-of features]
  Events --> Prep[S0-S7 research and candidate workspace]
  Prep --> Policy[S8-S9 versioned plan and trigger engine]
  Policy --> Risk[S10 account risk and reservations]
  Risk --> Ledger[Intent ledger and transactional outbox]
  Ledger --> Adapter[Simulator or separately enabled broker adapter]
  Adapter --> Reconcile[Orders, trades, positions and protection reconciliation]
  Reconcile --> Manage[S11-S12 management and carry]
  Manage --> Family[S13 later-entry candidates]
  Family --> Policy
  Events --> Review[S14 journal, labels and experiments]
  Reconcile --> Review
  Review --> Prep
  Ops[Health, policy gates and incident controls] --> Risk
  Ops --> Reconcile
```

## Component ownership

| Component | Owns | Reads / emits | Proposed implementation boundary |
|---|---|---|---|
| Source adapters | Provider cursors, raw receipts, checksums | Provider messages → `RawReceived` | Poll/stream/file adapters; bounded retries, pagination, reconnect and backfill |
| Reference service | Effective instrument and session versions | Exchange/broker masters → `ReferenceChanged`, `SessionPhaseChanged` | Stable issuer and listing identity; calendar compiler; reject ambiguous joins |
| Event registry | Announcement/revision graph and discovery cohorts | Filings, meetings, price discovery → `EventRevised`, `CandidateDiscovered` | Exact duplicate detection plus reviewed semantic grouping |
| Financial extraction | Evidence-linked statement facts | Raw attachment → draft facts → reviewed facts | Structured first, PDF text next, OCR last; deterministic arithmetic validation |
| Feature service | Formula/version/as-of feature vectors | Bars, raw facts, reference versions → `FeatureReady` | Pure functions shared by replay and observed-data operation |
| Candidate service | Evening, morning, tile and family views | Feature changes → immutable candidate revisions | Eligibility first; common ranker; no order permissions in UI |
| Policy compiler | Complete strategy/account manifests | Draft choices → validated policy artifact | Required-field, compatibility, units, lifecycle and authorization checks |
| Signal engine | Observable setup state machines | Completed bars/valid ticks → `SignalSpecified` | Fixed input windows and expiry; no network or LLM calls |
| Risk allocator | Account, event, issuer/theme reservations | Current state + signals → accepted/resized/rejected intents | Account serialization, hard caps, costs and capacity solver |
| Execution coordinator | Intent state, protection and reconciliation | Intents → adapter commands; trades → exposure | One fenced writer per account; durable history, unknown-order branch |
| Management engine | Per-attempt/tranche stop/add/exit plans | Confirmed positions + observed bars → intents | Same S10 gate for adds; serialized residual-quantity exit handling |
| Replay/journal | Dataset manifests, trials, outcomes | Everything above → reports and promotion evidence | Virtual clock and simulated adapter; isolated from actual accounts |
| Operator workspace | Review tasks, annotations, health and decisions | Read projections; explicit commands with version preconditions | Show missingness and freshness; optimistic concurrency on human edits |

DE = data engineer, BE = backend engineer, QR = strategy/research owner, OP = operator, AO = account owner. These are staffing roles, not separate agent services or an instruction to delegate this task.

## Proposed package layout for future implementation

```text
ep/
  domain/          # immutable types, policy, risk, signal and management functions
  adapters/        # providers, broker, simulator, storage
  ingest/          # cursors, normalizers, checks, revision processing
  services/        # event registry, feature jobs, candidate projection, executor
  replay/          # virtual clock, portfolio simulation, evaluation
  api/             # authenticated queries and operator commands
  ui/              # candidate cards, evidence review, positions, journal
  migrations/      # database schemas and projection rebuilds
  tests/           # fixtures, state-machine, concurrency and recovery tests
```

This is a proposed layout, not files implemented in this planning pass. Keep the knowledge repository as the attributed reference corpus. Use stable claim/Q/W IDs in manifests; do not scrape prose on every tick. Updating a markdown answer changes available knowledge, not an active strategy version.

## Interface contracts

Pure evaluators accept `snapshot_id`, `policy_version`, `as_of` and normalized inputs; return a typed decision and evidence dependencies. Their outputs are deterministic for the same versioned inputs. The LLM produces draft extraction/classification records only and cannot construct executable orders or alter policy.

Proposed internal operations:

- `resolve_session(listing_id, date, reference_version)` returns phases and applicable order capabilities.
- `build_candidate(event_id, listing_id, as_of, policy_version)` returns qualification, context, missingness and refresh dependencies.
- `evaluate_signal(candidate_revision, bars_as_of, variant_version)` returns wait/trigger/expiry, geometry and evidence.
- `allocate(signal_id, account_id, expected_account_version)` returns reservation and order intent or a reasoned rejection.
- `reconcile(account_id, broker_snapshot, trade_events)` returns verified exposure, discrepancies and protection work.
- `evaluate_management(attempt_id, current_snapshot)` returns a proposed modification/add/exit, never an assumed fill.

UI/API writes require a command ID and expected record version. A stale approval returns a conflict with the changed evidence; it must not approve the newer candidate implicitly. Read models can lag with a visible watermark. Risk and execution read authoritative transactional state.

## Design choices and alternatives

| Choice | Reason | Reconsider when |
|---|---|---|
| Modular service rather than fifteen independent deployed stages | S5/S6 are reused; S9/S10/S11 share invariants; minimizes distributed-state failure | Teams or measured load require independent deployment |
| Account-level serialization | Instrument-level locks alone cannot stop two names spending the same cash | Additional accounts can use independent partitions with explicit global mandate controls |
| Raw append-only evidence plus rebuildable projections | Revisions and model updates must not erase past decisions | Retention/licensing requires controlled archival or deletion |
| Human technical labels for first release | Neglect and context definitions have low specification maturity | Blind-label agreement and deterministic model evaluation justify automation |
| Same decision functions in replay and production | Reduces semantic drift | I/O and fill models remain intentionally different |
| Full universe discovery, small rich-data working set | Avoids watchlist selection bias while keeping opening processing bounded | Feed coverage/limits require an explicitly documented universe reduction |

No claim of microsecond execution or full-market tick completeness is made. Minute-bar confirmation is the first target; opening anticipation and intrabar decisions need stronger data and execution proof.
