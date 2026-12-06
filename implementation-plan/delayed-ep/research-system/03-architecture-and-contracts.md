# Full version: architecture, contracts and synchronization

This is the [full-version blueprint](full/README.md). The [POC](poc/README.md) uses a serial runner and local ledger; this deployment is not its prerequisite. Both follow the [shared research loop and log contract](08-research-loop-and-logs.md).

The full version also starts by demonstrating that simple researcher core using the existing replay and local records. Implement the responsibilities below around demonstrated research needs; do not require the full component inventory before the first baseline/challenger/log cycle.

Use thirteen logical components in one modular application, with separate replay workers and a separately protected evaluator. Component boundaries are data and permission contracts; they do not require a fleet of microservices. [components.json](components.json) is the machine-readable inventory.

## Components and authority

| ID | Responsibility | Authoritative output |
|---|---|---|
| RC01 | Ingest original evidence, revisions and normalized releases | Raw object hashes, source receipts, qualified DatasetRelease |
| RC02 | Historical instrument/reference/accounting inputs | Identity versions, sessions, actions, bands, costs, settlement |
| RC03 | Ontology, research dimensions, feature/rule definitions | FeatureSpec, RuleProfile, decision/source crosswalk |
| RC04 | Two discovery pipelines, cohorts, controls and blind annotation | CohortManifest, EventEpisode, Candidate, Annotation |
| RC05 | Causal features and market/sector context | FeatureSnapshot with coverage and dependency clocks |
| RC06 | Compile rules; plan entries, stops, adds, exits and abstentions | DecisionTrace and OrderIntent; pure functions |
| RC07 | Reference execution and funded portfolio simulation | Orders/fills, positions, cash, actions and episode ledgers |
| RC08 | Measurement, uncertainty, attribution and diagnostics | ResultEvidence derived from immutable ledgers |
| RC09 | Research memory, hypotheses, bounded agent work | Proposed hypotheses, feature/code proposals, findings |
| RC10 | Trial controller, budgets, splits, leases and exposures | Campaign/TrialSpec/Job state and complete run manifests |
| RC11 | Protected evaluation and release decisions | EvaluationReceipt, gate verdict, signed ChampionBundle |
| RC12 | Case atlas, blinded review and research console | Scoped read projections and audited review actions |
| RC13 | Forward shadow, parity and drift monitoring | Timestamped shadow observations and health incidents |

RC10 decides what may run. RC07 defines reference simulation semantics. RC08/RC11 calculate evidence. RC09 cannot override any of them. Replacing an LLM, optimizer or chart interface must not change the meaning of a stored trial.

## Full target deployment and storage

Use a Python package, typed schemas and SQL migrations. When shared-control/concurrency requirements justify central infrastructure, PostgreSQL is the target control database for campaigns, immutable version references, jobs, budgets and access records. Until then retain serialized local control; qualify sources and population coverage before introducing that dependency. Store large source objects, ledgers and feature datasets in immutable content-addressed storage, beginning on local disk with backups; an S3-compatible store is a later interchangeable adapter. Partition Parquet by dataset release, date and useful instrument groups, with manifests rather than mutable “latest” files as trial inputs.

Each replay/feature worker uses DuckDB locally to query its permitted Parquet partitions. This avoids shared embedded-database writers. DuckDB also documents remote concurrency options; they are not needed for this deployment choice. [DuckDB concurrency documentation](https://duckdb.org/docs/stable/connect/concurrency.html).

PostgreSQL job claims can use transactions and `FOR UPDATE SKIP LOCKED`; the queue use is appropriate, while that inconsistent view is unsuitable as an analytical snapshot. Research inputs always use frozen release IDs. [PostgreSQL SELECT documentation](https://www.postgresql.org/docs/current/sql-select.html).

The existing SQLite pilot is imported as an immutable exposed dataset, not rewritten into a new schema in place. Root application code should eventually live under `research-system/`, separate from these planning documents:

```text
research-system/
  pyproject.toml
  src/dep_lab/
    contracts/          # typed IDs, clocks, manifests and safe rule AST
    evidence/           # source adapters, revisions, release validation
    reference/          # historical identities, sessions, actions, charges
    populations/        # events, linkage, cohorts, controls, annotation
    features/           # causal calculations and contexts
    rules/              # grammar, compilation, pure decision functions
    simulation/         # reference fills, portfolio and cash accounting
    measurement/        # metrics, uncertainty, controls, failure maps
    research/           # proposals, research memory and search adapters
    control/            # campaigns, budgets, jobs, exposures, checkpoints
    evaluation/         # separately deployed evaluator interface
    console/            # API/CLI and case/review projections
    shadow/             # observation and health monitoring; no orders
  migrations/
  tests/{contracts,causality,simulation,inference,recovery}/
  deploy/               # roles, permitted mounts, backups and runbooks
```

The evaluator's runtime has a separate dataset mount and credentials. A module called `evaluation` does not itself establish that boundary.

## Essential records and contracts

All records have typed IDs, schema versions, creation actor/time and immutable parent references. Mutable operational status is append-audited; scientific artifacts are immutable. Each child points to exact versions, never a floating profile name.

| Record | Required content |
|---|---|
| SourceObject / SourceReceipt | Original bytes/hash, URL/provider, license/usage class, fetch attempt/status, publisher time and precision, actual receipt, revision linkage, parser version |
| ReferenceRelease | Effective-dated identities/ISINs, symbol/series/listing changes, sessions/time zones, restrictions, actions, fees and settlement; coverage and conflicts |
| DatasetRelease | Raw and normalized manifests, reference/parser/code hashes, scope, missing/revision reports, qualification verdict; no silent source refresh |
| EventEpisode / Candidate | Issuer/event identity, event bundle and family, discovery pipeline, available-at mode, first candidate observation, status/attempt lineage and evidence |
| CohortManifest | Entire declared population, observation periods, inclusion/exclusion reasons, discovery coverage, duplicates, control assignment and censoring policy |
| FeatureSpec / Snapshot | Economic meaning, formula/unit, dependencies, lookbacks, lag, minimum history, missingness, clock, code hash; values with maximum dependency availability |
| RuleProfile | Family, causal structure grammar, entry/order bounds, stop/sizing, trail/add/retry/exit, ranking, market eligibility, policy references and unresolved fields |
| HypothesisSpec | Mechanism, null/alternative, dimension IDs, comparator, one primary contrast, population, effect of interest, guardrails, falsifier, search space and prerequisites |
| TrialSpec | Hypothesis ancestry, profile/code/data/feature/engine/fill/cost/capital versions, split IDs, seed, resource bounds and preregistration timestamp |
| RunManifest | Exact TrialSpec hash, software/runtime/lock hashes, input objects, feature snapshots, invocation, worker identity, timing and committed output hashes |
| DecisionTrace / OrderIntent | As-of time, candidate state, input values/versions, predicates, pass/fail/unknown reasons, desired quantity/price/stop, validity and risk checks |
| ExecutionLedger | Order transitions, fill/partial/reject/unknown evidence, price/quantity/fees, stop activation, cash/position/action effects, mark quality and unresolved exposure |
| ResultEvidence | Metric definitions and denominators, comparable cohort, uncertainty method, ledger hashes, costs/capacity sensitivities, limitations and verdict |
| EvaluationReceipt / ChampionBundle | Frozen submission, access/reveal receipt, evaluator version, gates and evidence; exact policy with supported scope and monitoring rules |

Database domains should include `sources`, `reference_versions`, `dataset_releases`, `events`, `event_links`, `cohorts`, `candidates`, `annotations`, `dimensions`, `feature_specs`, `feature_releases`, `rule_profiles`, `hypotheses`, `campaigns`, `splits`, `exposures`, `trials`, `jobs`, `artifact_manifests`, `decisions`, `orders`, `fills`, `cash_entries`, `metrics`, `comparisons`, `gate_decisions`, `champions`, `shadow_observations` and `incidents`. Bulk facts/ledgers may be Parquet artifacts referenced by control rows. Do not copy the same metrics into independently editable stores.

## Time, evidence and missingness

Keep economic/event time, publisher time with precision, effective date, actual receipt time, system ingestion time and decision time separately. Version revisions without replacing the original. Instrument identity is independent of its current ticker.

Historical replay has two explicitly labeled modes: reconstructed public availability, supported by original historical evidence, and receipt-faithful replay using actual recorded receipts. Today's retrieval timestamp is not a historical receipt. Date-only events receive a conservative declared availability boundary; where that prevents a same-day conclusion, the result is unavailable, not guessed.

Features carry `available_at`; a decision cannot read a dependency after its clock. Publication delay and computation/order latency are distinct. Validate prefix invariance: appending future data must not change already committed historical decisions, except a separately labeled restated analysis that creates a new release. Walk-forward training artifacts must themselves be fit only on earlier allowed data.

Retain orthogonal status axes: source quality, event identity, semantic setup label, trigger status, fill certainty, realized outcome and censoring. A blocked entry is not a losing fill. An untriggered good setup is not necessarily a false identification. A missing-data case cannot be turned into a non-trigger. Track counts along each axis and their intersections.

## Rule language and causal decisions

Represent rules as a validated, restricted AST or equivalent declarative model. Allowed constructs include causal feature comparisons, named structure state machines, bounded timers, rankings with deterministic tie-breaks, and explicit order/risk policies. Unit checking prevents comparing percentages with rupees. A missing required feature returns `UNKNOWN` with a reason, not a default favorable value.

The full baseline must specify structure start/end, anchor updates, family, trigger, expiry, entry bound, stop, quantity, management, adds, retries, superseding events, ranking and market policy. Source evidence, implementation assumptions and empirically selected thresholds remain separate fields. `None` blocks compilation where a mechanical decision is required. A compiler can emit a non-executable research draft without inventing defaults.

The decision function consumes an as-of snapshot, policy and portfolio state and returns intents/reasons. It has no network, wall-clock reads, direct DB writes or broker access. A new stop based on a completed bar becomes active only after that observation and configured latency. An entry at a closing price used to compute its own signal is disallowed unless a separately modeled protocol genuinely makes that action possible.

## Simulation fidelity and accounting

Use chronological event-driven replay with stable sequencing of observations, decision availability, intents, fills, actions and marks. Preserve order life cycles: pending, active, partial, filled, rejected, expired and unknown. Specify gap handling, price limits, protection activation, cancel latency and fill competition before looking at results.

Daily bars cannot reveal whether target or stop occurred first or whether a circuit queue filled. Use qualified finer data, conservative declared sequencing, or report admissible outcome bounds; do not choose the favorable path. Partial fills obey a stated liquidity model and participation ceiling. A stop limits an analytical plan, not an overnight gap or locked-market loss.

One funded portfolio ledger owns shared cash, reserved cash, positions, entitlements, fees, settlement, limits and marks. Each event/attempt/add links to that ledger; issuer/event exposure cannot be counted twice under different tickers or discovery pipelines. Track gross/net INR, equity return, initial planned R and total/additional risk separately. Planned initial risk is not rewritten to make a later trade appear safer.

If an end-of-test position cannot be exited, retain its marked/censored exposure with valuation uncertainty; do not force liquidation at an invented tradable price. Corporate-action adjusted features must map back to contemporaneous raw execution prices and actual share/cash changes.

## Durable job and artifact protocol

1. RC09 submits a typed proposal. RC10 validates prerequisites, permitted partitions, search scope and campaign budget.
2. In one transaction, create/resolve a unique full TrialSpec hash and reserve the corresponding trial slot. Identical cached requests return the existing result and log access.
3. Claim a job using a lease and fencing token. Workers receive read credentials only for permitted inputs and an isolated output prefix.
4. Write outputs to staging, hash and verify them, commit an immutable artifact manifest, then atomically attach that manifest to the current leased job. Expired workers cannot commit over newer leases.
5. RC08 verifies outputs and calculates metrics; RC10 marks completion or retains a failed/canceled state with error provenance. Retry transient I/O with bounded backoff; do not retry an invalid hypothesis until it succeeds.
6. Append a checkpoint containing remaining budget, exposures, pending leases, immutable run IDs, latest findings and next admissible actions. Resume from committed state rather than asking an agent to remember it.

State progression is `PENDING → RESERVED → LEASED → RUNNING → ARTIFACT_COMMITTED → VERIFIED → COMPLETE`, with auditable failure/cancellation transitions and lease recovery. Delivery is at least once; idempotent effects, uniqueness constraints and fencing make duplicate execution safe. Do not claim distributed exactly-once execution. A transactional outbox publishes job notifications only after the control transaction commits; polling is sufficient initially.

## Agent permissions and evaluator isolation

| Actor | Permitted | Prohibited |
|---|---|---|
| Research proposer | Development metrics/cases, registered search spaces, typed hypothesis submissions | Protected final outcomes; result edits; budget/promotion changes |
| Coding worker | Feature/engine patches in a sandbox, fixtures and authorized development slices | Production secrets, unrestricted network, final data; self-approving its engine changes |
| Skeptical reviewer | Development comparisons, mechanisms, confounders and registered plans | Certifying unseen performance from shared development evidence |
| Controller | Trial reservations, leases, exposure records and allowed partition grants | Rewriting scientific outcomes to satisfy a target |
| Measurement/evaluator | Deterministic metrics on permitted inputs; evaluator alone reads final partition | Feeding final diagnostics back into an allegedly untouched final test |
| Human reviewer | Scoped review UI and explicit campaign administration | Unlogged chart peeks or silently resetting consumed evidence |

The system needs independent **responsibilities**, not a separate LLM for every box. Deterministic code performs simulation and measurement. LLM calls handle mechanisms, extraction suggestions, critique and explanation; they never act as the numerical truth source.

Generated code runs with CPU/memory/time limits, read-only permitted inputs, no host secrets, no unrestricted network, and approved output paths. New feature code passes causality and numerical fixtures before use. Engine changes invalidate comparability until regression and independent reference tests pass; they are not ordinary parameter suggestions.

Final isolation requires OS/container credentials and storage mounts or an external evaluator under different control. If the researcher can read all files on the same host, the administrator remains trusted and security is limited. Label such evaluation protocol-controlled rather than securely hidden, or reserve genuinely new forward evidence. Current full-access IDE tooling cannot establish an untouched holdout merely by naming a directory `sealed`.

## One trial end to end

Example: “RD14 contraction helps FT entries.” RC09 registers RH14 against a frozen FT baseline, specifies training-only contraction candidates and a net-expectancy/coverage contrast, and lists liquidity as a confounder. RC10 checks qualified data and reserves a slot. RC05 computes causal features; RC06 emits both policies' intents; RC07 replays the same funded opportunity set; RC08 reports net effects, blocked/missed cases and uncertainty. An unfavorable or sparse result becomes rejected/inconclusive evidence. A promising result can enter selection validation; it never skips directly from an agent explanation to the champion registry.
