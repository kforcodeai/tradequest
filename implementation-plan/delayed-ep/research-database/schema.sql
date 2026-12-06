-- SQLite design prototype, v1; fictional checks only, no trading engine.
-- Times are UTC epoch seconds; money/prices use integer micro-rupees (1 INR = 1e6).
-- Quantity is integer shares: this prototype is restricted to long cash equities.
-- Application code must independently verify payload hashes, calendars, feature
-- lineage, full accounting and all economic rules described in the plan.
PRAGMA foreign_keys = ON;

CREATE TABLE schema_meta (
    version INTEGER PRIMARY KEY CHECK (version = 1),
    research_only INTEGER NOT NULL CHECK (research_only = 1),
    execution_enabled INTEGER NOT NULL CHECK (execution_enabled = 0)
);
INSERT INTO schema_meta VALUES (1, 1, 0);

CREATE TABLE artifact (
    id TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    source TEXT NOT NULL,
    origin_uri TEXT NOT NULL,
    content_uri TEXT NOT NULL,
    captured_at INTEGER NOT NULL,
    sha256 TEXT NOT NULL CHECK (length(sha256) = 64 AND sha256 NOT GLOB '*[^0-9a-f]*'),
    rights_status TEXT NOT NULL CHECK (rights_status IN ('QUALIFIED', 'UNVERIFIED', 'SYNTHETIC_TEST')),
    UNIQUE (source, origin_uri, captured_at, sha256)
);

CREATE TABLE dataset_release (
    id TEXT PRIMARY KEY,
    manifest_artifact_id TEXT NOT NULL REFERENCES artifact(id),
    status TEXT NOT NULL CHECK (status IN ('DRAFT', 'FROZEN')),
    population_spec_artifact_id TEXT NOT NULL REFERENCES artifact(id),
    coverage_artifact_id TEXT NOT NULL REFERENCES artifact(id),
    price_basis TEXT NOT NULL,
    created_at INTEGER NOT NULL
);
CREATE TABLE dataset_artifact (
    release_id TEXT NOT NULL REFERENCES dataset_release(id),
    artifact_id TEXT NOT NULL REFERENCES artifact(id),
    role TEXT NOT NULL,
    PRIMARY KEY (release_id, artifact_id)
);

CREATE TABLE issuer (id TEXT PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE instrument (
    id TEXT PRIMARY KEY,
    issuer_id TEXT NOT NULL REFERENCES issuer(id),
    venue TEXT NOT NULL,
    isin TEXT,
    security_type TEXT NOT NULL CHECK (security_type = 'ORDINARY_CASH_EQUITY'),
    currency TEXT NOT NULL CHECK (currency = 'INR')
);
CREATE TABLE instrument_alias (
    id TEXT PRIMARY KEY,
    instrument_id TEXT NOT NULL REFERENCES instrument(id),
    symbol TEXT NOT NULL,
    series TEXT NOT NULL,
    effective_from INTEGER NOT NULL,
    effective_to INTEGER,
    available_at INTEGER NOT NULL,
    artifact_id TEXT NOT NULL REFERENCES artifact(id),
    CHECK (effective_to IS NULL OR effective_to > effective_from)
);
CREATE TABLE market_session (
    id TEXT PRIMARY KEY,
    venue TEXT NOT NULL,
    local_date TEXT NOT NULL,
    open_at INTEGER NOT NULL,
    close_at INTEGER NOT NULL CHECK (close_at > open_at),
    session_type TEXT NOT NULL,
    artifact_id TEXT NOT NULL REFERENCES artifact(id),
    UNIQUE (venue, local_date, open_at)
);
CREATE TABLE universe_member (
    id TEXT PRIMARY KEY,
    release_id TEXT NOT NULL REFERENCES dataset_release(id),
    universe_name TEXT NOT NULL,
    instrument_id TEXT NOT NULL REFERENCES instrument(id),
    effective_from INTEGER NOT NULL,
    effective_to INTEGER,
    available_at INTEGER NOT NULL,
    artifact_id TEXT NOT NULL REFERENCES artifact(id),
    CHECK (effective_to IS NULL OR effective_to > effective_from)
);

CREATE TABLE catalyst_event (
    id TEXT PRIMARY KEY,
    issuer_id TEXT NOT NULL REFERENCES issuer(id),
    catalyst_type TEXT NOT NULL,
    period_end TEXT,
    selection_method TEXT NOT NULL CHECK (selection_method IN ('POPULATION', 'SELECTED_SOURCE_EXAMPLE'))
);
CREATE TABLE event_version (
    id TEXT PRIMARY KEY,
    event_id TEXT NOT NULL REFERENCES catalyst_event(id),
    revision INTEGER NOT NULL CHECK (revision >= 1),
    artifact_id TEXT NOT NULL REFERENCES artifact(id),
    published_at INTEGER,
    available_at INTEGER,
    availability_basis TEXT NOT NULL CHECK (availability_basis IN (
        'FORWARD_OBSERVED', 'ORIGINAL_PUBLICATION', 'RECONSTRUCTED_CONSERVATIVE', 'UNKNOWN')),
    recorded_at INTEGER NOT NULL,
    supersedes_id TEXT REFERENCES event_version(id),
    CHECK (published_at IS NULL OR available_at IS NULL OR available_at >= published_at),
    CHECK ((availability_basis = 'UNKNOWN' AND available_at IS NULL)
        OR (availability_basis <> 'UNKNOWN' AND available_at IS NOT NULL)),
    UNIQUE (event_id, revision)
);

CREATE TABLE feature_snapshot (
    id TEXT PRIMARY KEY,
    release_id TEXT NOT NULL REFERENCES dataset_release(id),
    instrument_id TEXT NOT NULL REFERENCES instrument(id),
    event_version_id TEXT NOT NULL REFERENCES event_version(id),
    observed_through INTEGER NOT NULL,
    input_available_at INTEGER NOT NULL CHECK (input_available_at >= observed_through),
    computed_at INTEGER NOT NULL,
    code_sha TEXT NOT NULL,
    input_manifest_artifact_id TEXT NOT NULL REFERENCES artifact(id),
    values_json TEXT NOT NULL CHECK (json_valid(values_json) AND json_type(values_json) = 'object')
);
CREATE TABLE strategy_profile (
    id TEXT PRIMARY KEY,
    family TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('DRAFT', 'FROZEN')),
    spec_artifact_id TEXT NOT NULL REFERENCES artifact(id),
    missing_fields_json TEXT NOT NULL CHECK (json_valid(missing_fields_json)
        AND json_type(missing_fields_json) = 'array'),
    research_only INTEGER NOT NULL CHECK (research_only = 1),
    CHECK (status <> 'FROZEN' OR json_array_length(missing_fields_json) = 0)
);
CREATE TABLE experiment (
    id TEXT PRIMARY KEY,
    release_id TEXT NOT NULL REFERENCES dataset_release(id),
    profile_id TEXT NOT NULL REFERENCES strategy_profile(id),
    protocol_artifact_id TEXT NOT NULL REFERENCES artifact(id),
    research_policy_artifact_id TEXT NOT NULL REFERENCES artifact(id),
    fill_cost_artifact_id TEXT NOT NULL REFERENCES artifact(id),
    registered_at INTEGER NOT NULL,
    trial_budget INTEGER NOT NULL CHECK (trial_budget > 0),
    final_holdout_status TEXT NOT NULL CHECK (final_holdout_status IN ('SEALED', 'REVEALED'))
);
CREATE TABLE research_run (
    id TEXT PRIMARY KEY,
    experiment_id TEXT NOT NULL REFERENCES experiment(id),
    fold TEXT NOT NULL CHECK (fold IN ('DISCOVERY', 'TRAIN', 'VALIDATION', 'FINAL')),
    status TEXT NOT NULL CHECK (status IN ('RUNNING', 'COMPLETE', 'FAILED')),
    availability_mode TEXT NOT NULL CHECK (availability_mode IN ('RECONSTRUCTED', 'STRICT_FORWARD')),
    code_sha TEXT NOT NULL,
    started_at INTEGER NOT NULL,
    execution_mode TEXT NOT NULL CHECK (execution_mode = 'OFFLINE_RESEARCH')
);
CREATE TABLE cohort_member (
    id TEXT PRIMARY KEY,
    run_id TEXT NOT NULL REFERENCES research_run(id),
    instrument_id TEXT NOT NULL REFERENCES instrument(id),
    event_id TEXT NOT NULL REFERENCES catalyst_event(id),
    event_version_id TEXT NOT NULL REFERENCES event_version(id),
    family TEXT NOT NULL,
    eligibility TEXT NOT NULL CHECK (eligibility IN ('ELIGIBLE', 'EXCLUDED', 'UNKNOWN')),
    terminal_status TEXT NOT NULL CHECK (terminal_status IN (
        'PENDING', 'NO_SETUP', 'NO_TRIGGER', 'BLOCKED', 'TRADED', 'INVALIDATED',
        'EXPIRED', 'DATA_MISSING', 'CENSORED', 'EXCLUDED')),
    reason TEXT NOT NULL,
    UNIQUE (run_id, instrument_id, event_id, family)
);
CREATE TABLE decision (
    id TEXT PRIMARY KEY,
    cohort_id TEXT NOT NULL REFERENCES cohort_member(id),
    feature_snapshot_id TEXT NOT NULL REFERENCES feature_snapshot(id),
    decision_at INTEGER NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('WATCH', 'SKIP', 'ENTER', 'EXIT', 'TRAIL', 'ADD', 'CANCEL')),
    reason TEXT NOT NULL
);
CREATE TABLE attempt (
    id TEXT PRIMARY KEY,
    cohort_id TEXT NOT NULL REFERENCES cohort_member(id),
    ordinal INTEGER NOT NULL CHECK (ordinal > 0),
    entry_decision_id TEXT NOT NULL REFERENCES decision(id),
    initial_risk_mu INTEGER NOT NULL CHECK (initial_risk_mu > 0),
    UNIQUE (cohort_id, ordinal)
);
CREATE TABLE order_intent (
    id TEXT PRIMARY KEY,
    attempt_id TEXT NOT NULL REFERENCES attempt(id),
    decision_id TEXT NOT NULL REFERENCES decision(id),
    side TEXT NOT NULL CHECK (side IN ('BUY', 'SELL')),
    purpose TEXT NOT NULL CHECK (purpose IN ('ENTRY', 'ADD', 'PROTECTIVE_EXIT', 'DISCRETIONARY_EXIT')),
    qty INTEGER NOT NULL CHECK (typeof(qty) = 'integer' AND qty > 0),
    activation_at INTEGER NOT NULL,
    expires_at INTEGER,
    limit_price_mu INTEGER CHECK (limit_price_mu > 0),
    stop_price_mu INTEGER CHECK (stop_price_mu > 0),
    idempotency_key TEXT NOT NULL UNIQUE,
    CHECK (expires_at IS NULL OR expires_at >= activation_at),
    CHECK ((purpose IN ('ENTRY', 'ADD') AND side = 'BUY')
        OR (purpose IN ('PROTECTIVE_EXIT', 'DISCRETIONARY_EXIT') AND side = 'SELL'))
);
CREATE TABLE fill (
    id TEXT PRIMARY KEY,
    order_id TEXT NOT NULL REFERENCES order_intent(id),
    filled_at INTEGER NOT NULL,
    qty INTEGER NOT NULL CHECK (typeof(qty) = 'integer' AND qty > 0),
    price_mu INTEGER NOT NULL CHECK (typeof(price_mu) = 'integer' AND price_mu > 0),
    charges_mu INTEGER NOT NULL CHECK (typeof(charges_mu) = 'integer' AND charges_mu >= 0),
    model_note TEXT NOT NULL,
    execution_mode TEXT NOT NULL CHECK (execution_mode = 'SIMULATED')
);
CREATE TABLE outcome (
    cohort_id TEXT PRIMARY KEY REFERENCES cohort_member(id),
    label_status TEXT NOT NULL CHECK (label_status IN ('OBSERVED', 'UNKNOWN', 'CENSORED', 'NOT_APPLICABLE')),
    net_pnl_mu INTEGER,
    initial_risk_sum_mu INTEGER CHECK (initial_risk_sum_mu > 0),
    measured_through INTEGER NOT NULL,
    reason TEXT NOT NULL,
    CHECK ((label_status = 'OBSERVED' AND net_pnl_mu IS NOT NULL AND initial_risk_sum_mu IS NOT NULL)
        OR (label_status <> 'OBSERVED' AND net_pnl_mu IS NULL AND initial_risk_sum_mu IS NULL))
);

CREATE INDEX idx_event_available ON event_version(event_id, available_at);
CREATE INDEX idx_features_asof ON feature_snapshot(instrument_id, observed_through, input_available_at);
CREATE INDEX idx_cohort_run ON cohort_member(run_id, terminal_status);
CREATE INDEX idx_decision_cohort ON decision(cohort_id, decision_at);
CREATE INDEX idx_fill_order ON fill(order_id, filled_at);

-- These guards protect declared metadata. They cannot verify that an external
-- provider timestamp is truthful or that an arbitrary feature implementation is causal.
CREATE TRIGGER no_artifact_update BEFORE UPDATE ON artifact
BEGIN SELECT RAISE(ABORT, 'artifact metadata is append-only'); END;
CREATE TRIGGER no_artifact_delete BEFORE DELETE ON artifact
BEGIN SELECT RAISE(ABORT, 'artifact metadata is append-only'); END;
CREATE TRIGGER no_event_version_update BEFORE UPDATE ON event_version
BEGIN SELECT RAISE(ABORT, 'event revisions are append-only'); END;
CREATE TRIGGER no_event_version_delete BEFORE DELETE ON event_version
BEGIN SELECT RAISE(ABORT, 'event revisions are append-only'); END;
CREATE TRIGGER event_revision_guard BEFORE INSERT ON event_version
WHEN NEW.supersedes_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM event_version old WHERE old.id = NEW.supersedes_id
      AND old.event_id = NEW.event_id AND old.revision < NEW.revision)
BEGIN SELECT RAISE(ABORT, 'supersession must refer to an earlier revision of the same event'); END;
CREATE TRIGGER no_snapshot_update BEFORE UPDATE ON feature_snapshot
BEGIN SELECT RAISE(ABORT, 'feature snapshots are append-only'); END;
CREATE TRIGGER no_snapshot_delete BEFORE DELETE ON feature_snapshot
BEGIN SELECT RAISE(ABORT, 'feature snapshots are append-only'); END;
CREATE TRIGGER no_frozen_release_update BEFORE UPDATE ON dataset_release WHEN OLD.status = 'FROZEN'
BEGIN SELECT RAISE(ABORT, 'frozen release is immutable'); END;
CREATE TRIGGER no_frozen_release_delete BEFORE DELETE ON dataset_release WHEN OLD.status = 'FROZEN'
BEGIN SELECT RAISE(ABORT, 'frozen release is immutable'); END;
CREATE TRIGGER no_frozen_membership_insert BEFORE INSERT ON dataset_artifact
WHEN (SELECT status FROM dataset_release WHERE id = NEW.release_id) = 'FROZEN'
BEGIN SELECT RAISE(ABORT, 'frozen release membership is immutable'); END;
CREATE TRIGGER no_frozen_membership_update BEFORE UPDATE ON dataset_artifact
WHEN (SELECT status FROM dataset_release WHERE id = OLD.release_id) = 'FROZEN'
  OR (SELECT status FROM dataset_release WHERE id = NEW.release_id) = 'FROZEN'
BEGIN SELECT RAISE(ABORT, 'frozen release membership is immutable'); END;
CREATE TRIGGER no_frozen_membership_delete BEFORE DELETE ON dataset_artifact
WHEN (SELECT status FROM dataset_release WHERE id = OLD.release_id) = 'FROZEN'
BEGIN SELECT RAISE(ABORT, 'frozen release membership is immutable'); END;
CREATE TRIGGER no_frozen_profile_update BEFORE UPDATE ON strategy_profile WHEN OLD.status = 'FROZEN'
BEGIN SELECT RAISE(ABORT, 'frozen profile is immutable'); END;
CREATE TRIGGER no_frozen_profile_delete BEFORE DELETE ON strategy_profile WHEN OLD.status = 'FROZEN'
BEGIN SELECT RAISE(ABORT, 'frozen profile is immutable'); END;

CREATE TRIGGER run_guard BEFORE INSERT ON research_run
BEGIN
    SELECT CASE WHEN (SELECT p.status FROM experiment e JOIN strategy_profile p ON p.id = e.profile_id
        WHERE e.id = NEW.experiment_id) <> 'FROZEN' THEN RAISE(ABORT, 'draft policy cannot replay') END;
    SELECT CASE WHEN (SELECT d.status FROM experiment e JOIN dataset_release d ON d.id = e.release_id
        WHERE e.id = NEW.experiment_id) <> 'FROZEN' THEN RAISE(ABORT, 'dataset must be frozen') END;
    SELECT CASE WHEN NEW.fold = 'FINAL' AND (SELECT final_holdout_status FROM experiment
        WHERE id = NEW.experiment_id) <> 'REVEALED' THEN RAISE(ABORT, 'final holdout is sealed') END;
    SELECT CASE WHEN (SELECT count(*) FROM research_run WHERE experiment_id = NEW.experiment_id)
        >= (SELECT trial_budget FROM experiment WHERE id = NEW.experiment_id)
        THEN RAISE(ABORT, 'registered run budget exceeded') END;
END;
CREATE TRIGGER cohort_guard BEFORE INSERT ON cohort_member
BEGIN
    SELECT CASE WHEN NOT EXISTS (
        SELECT 1 FROM instrument i JOIN event_version ev ON ev.id = NEW.event_version_id
        JOIN catalyst_event ce ON ce.id = ev.event_id WHERE i.id = NEW.instrument_id AND i.issuer_id = ce.issuer_id
          AND ce.id = NEW.event_id
    ) THEN RAISE(ABORT, 'event and instrument issuer mismatch') END;
    SELECT CASE WHEN NOT EXISTS (
        SELECT 1 FROM research_run r JOIN experiment e ON e.id = r.experiment_id
        JOIN strategy_profile p ON p.id = e.profile_id JOIN event_version ev ON ev.id = NEW.event_version_id
        JOIN dataset_artifact da ON da.release_id = e.release_id AND da.artifact_id = ev.artifact_id
        WHERE r.id = NEW.run_id AND p.family = NEW.family
    ) THEN RAISE(ABORT, 'event or family outside release/profile') END;
    SELECT CASE WHEN (SELECT fold FROM research_run WHERE id = NEW.run_id) IN ('VALIDATION', 'FINAL')
        AND (SELECT selection_method FROM catalyst_event WHERE id = NEW.event_id) = 'SELECTED_SOURCE_EXAMPLE'
        THEN RAISE(ABORT, 'selected examples cannot enter validation population') END;
END;
CREATE TRIGGER decision_guard BEFORE INSERT ON decision
BEGIN
    SELECT CASE WHEN NOT EXISTS (
        SELECT 1 FROM cohort_member c JOIN feature_snapshot f ON f.id = NEW.feature_snapshot_id
        JOIN research_run r ON r.id = c.run_id JOIN experiment e ON e.id = r.experiment_id
        JOIN event_version ev ON ev.id = f.event_version_id
        JOIN dataset_artifact da ON da.release_id = e.release_id AND da.artifact_id = ev.artifact_id
        WHERE c.id = NEW.cohort_id AND f.instrument_id = c.instrument_id
          AND ev.event_id = c.event_id AND f.release_id = e.release_id
          AND f.observed_through <= NEW.decision_at AND f.input_available_at <= NEW.decision_at
          AND ev.available_at IS NOT NULL AND ev.available_at <= NEW.decision_at
          AND (r.availability_mode = 'RECONSTRUCTED' OR ev.availability_basis = 'FORWARD_OBSERVED')
          AND (NEW.kind NOT IN ('ENTER', 'ADD') OR c.eligibility = 'ELIGIBLE')
    ) THEN RAISE(ABORT, 'unavailable or mismatched decision evidence') END;
END;
CREATE TRIGGER attempt_guard BEFORE INSERT ON attempt
WHEN NOT EXISTS (SELECT 1 FROM decision d WHERE d.id = NEW.entry_decision_id
    AND d.cohort_id = NEW.cohort_id AND d.kind = 'ENTER')
BEGIN SELECT RAISE(ABORT, 'attempt needs its own entry decision'); END;
CREATE TRIGGER order_guard BEFORE INSERT ON order_intent
WHEN NOT EXISTS (SELECT 1 FROM decision d JOIN attempt a ON a.cohort_id = d.cohort_id
    WHERE d.id = NEW.decision_id AND a.id = NEW.attempt_id AND NEW.activation_at > d.decision_at)
BEGIN SELECT RAISE(ABORT, 'order must follow its own decision'); END;
CREATE TRIGGER fill_guard BEFORE INSERT ON fill
BEGIN
    SELECT CASE WHEN NOT EXISTS (SELECT 1 FROM order_intent o WHERE o.id = NEW.order_id
        AND NEW.filled_at >= o.activation_at AND (o.expires_at IS NULL OR NEW.filled_at <= o.expires_at))
        THEN RAISE(ABORT, 'fill outside active order interval') END;
    SELECT CASE WHEN NEW.qty + COALESCE((SELECT sum(qty) FROM fill WHERE order_id = NEW.order_id), 0)
        > (SELECT qty FROM order_intent WHERE id = NEW.order_id)
        THEN RAISE(ABORT, 'fill quantity exceeds order') END;
    SELECT CASE WHEN EXISTS (SELECT 1 FROM order_intent o WHERE o.id = NEW.order_id
        AND o.limit_price_mu IS NOT NULL AND ((o.side = 'BUY' AND NEW.price_mu > o.limit_price_mu)
            OR (o.side = 'SELL' AND NEW.price_mu < o.limit_price_mu)))
        THEN RAISE(ABORT, 'fill violates order limit') END;
END;
CREATE TRIGGER observed_outcome_guard BEFORE INSERT ON outcome
WHEN NEW.label_status = 'OBSERVED' AND NOT EXISTS (
    SELECT 1 FROM attempt a JOIN order_intent o ON o.attempt_id = a.id
    JOIN fill f ON f.order_id = o.id WHERE a.cohort_id = NEW.cohort_id AND o.side = 'BUY')
BEGIN SELECT RAISE(ABORT, 'observed trade outcome needs a filled entry'); END;
CREATE TRIGGER no_decision_update BEFORE UPDATE ON decision
BEGIN SELECT RAISE(ABORT, 'decisions are append-only'); END;
CREATE TRIGGER no_decision_delete BEFORE DELETE ON decision
BEGIN SELECT RAISE(ABORT, 'decisions are append-only'); END;
CREATE TRIGGER no_order_update BEFORE UPDATE ON order_intent
BEGIN SELECT RAISE(ABORT, 'order intents are append-only'); END;
CREATE TRIGGER no_order_delete BEFORE DELETE ON order_intent
BEGIN SELECT RAISE(ABORT, 'order intents are append-only'); END;
CREATE TRIGGER no_fill_update BEFORE UPDATE ON fill
BEGIN SELECT RAISE(ABORT, 'fills are append-only'); END;
CREATE TRIGGER no_fill_delete BEFORE DELETE ON fill
BEGIN SELECT RAISE(ABORT, 'fills are append-only'); END;
CREATE TRIGGER no_outcome_update BEFORE UPDATE ON outcome
BEGIN SELECT RAISE(ABORT, 'outcomes are append-only; use a new run'); END;
CREATE TRIGGER no_outcome_delete BEFORE DELETE ON outcome
BEGIN SELECT RAISE(ABORT, 'outcomes are append-only; use a new run'); END;
CREATE TRIGGER no_attempt_update BEFORE UPDATE ON attempt
BEGIN SELECT RAISE(ABORT, 'initial attempt risk is immutable'); END;
CREATE TRIGGER no_attempt_delete BEFORE DELETE ON attempt
BEGIN SELECT RAISE(ABORT, 'attempt history is immutable'); END;
CREATE TRIGGER no_run_delete BEFORE DELETE ON research_run
BEGIN SELECT RAISE(ABORT, 'failed and completed trials must be retained'); END;
CREATE TRIGGER run_metadata_immutable BEFORE UPDATE ON research_run
WHEN NEW.id IS NOT OLD.id OR NEW.experiment_id IS NOT OLD.experiment_id OR NEW.fold IS NOT OLD.fold
  OR NEW.availability_mode IS NOT OLD.availability_mode OR NEW.code_sha IS NOT OLD.code_sha
  OR NEW.started_at IS NOT OLD.started_at OR NEW.execution_mode IS NOT OLD.execution_mode
  OR OLD.status IN ('COMPLETE', 'FAILED')
BEGIN SELECT RAISE(ABORT, 'run provenance is immutable'); END;
CREATE TRIGGER experiment_metadata_immutable BEFORE UPDATE ON experiment
WHEN NEW.id IS NOT OLD.id OR NEW.release_id IS NOT OLD.release_id OR NEW.profile_id IS NOT OLD.profile_id
  OR NEW.protocol_artifact_id IS NOT OLD.protocol_artifact_id
  OR NEW.research_policy_artifact_id IS NOT OLD.research_policy_artifact_id
  OR NEW.fill_cost_artifact_id IS NOT OLD.fill_cost_artifact_id
  OR NEW.registered_at IS NOT OLD.registered_at OR NEW.trial_budget IS NOT OLD.trial_budget
  OR OLD.final_holdout_status = 'REVEALED'
BEGIN SELECT RAISE(ABORT, 'experiment registration is immutable'); END;
CREATE TRIGGER cohort_identity_immutable BEFORE UPDATE ON cohort_member
WHEN NEW.id IS NOT OLD.id OR NEW.run_id IS NOT OLD.run_id OR NEW.instrument_id IS NOT OLD.instrument_id
  OR NEW.event_id IS NOT OLD.event_id OR NEW.event_version_id IS NOT OLD.event_version_id
  OR NEW.family IS NOT OLD.family
  OR (SELECT status FROM research_run WHERE id = OLD.run_id) <> 'RUNNING'
BEGIN SELECT RAISE(ABORT, 'cohort identity or completed cohort is immutable'); END;
CREATE TRIGGER no_cohort_delete BEFORE DELETE ON cohort_member
BEGIN SELECT RAISE(ABORT, 'cohort denominator must be retained'); END;
CREATE TRIGGER no_experiment_delete BEFORE DELETE ON experiment
BEGIN SELECT RAISE(ABORT, 'registered experiments must be retained'); END;

CREATE VIEW v_cohort_results AS
SELECT c.*, r.fold, o.label_status, o.net_pnl_mu, o.initial_risk_sum_mu,
    CASE WHEN o.label_status = 'OBSERVED' THEN o.net_pnl_mu * 1.0 / o.initial_risk_sum_mu END
        AS net_r_on_initial_risk_sum,
    (SELECT count(DISTINCT a.id) FROM attempt a JOIN order_intent oi ON oi.attempt_id = a.id
        JOIN fill f ON f.order_id = oi.id WHERE a.cohort_id = c.id AND oi.side = 'BUY') AS filled_attempts,
    (SELECT fs.values_json FROM decision d JOIN feature_snapshot fs ON fs.id = d.feature_snapshot_id
        WHERE d.cohort_id = c.id ORDER BY d.decision_at, d.id LIMIT 1) AS first_decision_features
FROM cohort_member c JOIN research_run r ON r.id = c.run_id
LEFT JOIN outcome o ON o.cohort_id = c.id;
