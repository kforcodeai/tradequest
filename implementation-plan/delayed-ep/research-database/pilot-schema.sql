-- Additive application tables. Original research schema and its guards retained.
CREATE TABLE IF NOT EXISTS pilot_build (
    release_id TEXT PRIMARY KEY REFERENCES dataset_release(id),
    daily_run_id TEXT NOT NULL REFERENCES research_run(id),
    audit_run_id TEXT NOT NULL REFERENCES research_run(id),
    built_at INTEGER NOT NULL,
    manifest_json TEXT NOT NULL CHECK(json_valid(manifest_json))
);
CREATE TABLE IF NOT EXISTS market_bar (
    release_id TEXT NOT NULL REFERENCES dataset_release(id),
    instrument_id TEXT NOT NULL REFERENCES instrument(id),
    date TEXT NOT NULL,
    provider TEXT NOT NULL,
    artifact_id TEXT NOT NULL REFERENCES artifact(id),
    open_mu INTEGER NOT NULL, high_mu INTEGER NOT NULL,
    low_mu INTEGER NOT NULL, close_mu INTEGER NOT NULL,
    volume INTEGER NOT NULL CHECK(volume >= 0),
    isin TEXT,
    CHECK(low_mu > 0 AND low_mu <= open_mu AND low_mu <= close_mu
        AND high_mu >= open_mu AND high_mu >= close_mu),
    PRIMARY KEY(release_id, instrument_id, date, provider)
);
CREATE TABLE IF NOT EXISTS source_attempt (
    id TEXT PRIMARY KEY,
    url TEXT NOT NULL,
    captured_at TEXT NOT NULL,
    http_status TEXT NOT NULL,
    artifact_id TEXT REFERENCES artifact(id),
    error TEXT
);
CREATE TABLE IF NOT EXISTS pilot_case (
    id TEXT PRIMARY KEY,
    cohort_id TEXT NOT NULL UNIQUE REFERENCES cohort_member(id),
    release_id TEXT NOT NULL REFERENCES dataset_release(id),
    event_id TEXT NOT NULL REFERENCES catalyst_event(id),
    classification TEXT NOT NULL,
    case_kind TEXT NOT NULL CHECK(case_kind IN ('DAILY_REPLAY','DATA_AUDIT')),
    selected INTEGER NOT NULL CHECK(selected IN (0,1)),
    event_source_url TEXT NOT NULL,
    result_json TEXT NOT NULL CHECK(json_valid(result_json))
);
CREATE INDEX IF NOT EXISTS idx_pilot_case_selected ON pilot_case(release_id, selected, classification);
CREATE TABLE IF NOT EXISTS pilot_order_event (
    id TEXT PRIMARY KEY,
    order_id TEXT NOT NULL REFERENCES order_intent(id),
    effective_at INTEGER NOT NULL,
    state TEXT NOT NULL,
    note TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS fill_evidence (
    fill_id TEXT PRIMARY KEY REFERENCES fill(id),
    bar_artifact_id TEXT NOT NULL REFERENCES artifact(id),
    precision TEXT NOT NULL CHECK(precision IN ('OPEN_PROXY','DAILY_BAR_ONLY')),
    interval_start INTEGER NOT NULL,
    interval_end INTEGER NOT NULL CHECK(interval_end >= interval_start),
    fill_verified INTEGER NOT NULL CHECK(fill_verified = 0),
    assumption TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS pilot_cash_ledger (
    id TEXT PRIMARY KEY,
    cohort_id TEXT NOT NULL REFERENCES cohort_member(id),
    date TEXT NOT NULL,
    kind TEXT NOT NULL,
    cash_delta_mu INTEGER NOT NULL,
    receivable_delta_mu INTEGER NOT NULL DEFAULT 0,
    fill_id TEXT REFERENCES fill(id)
);
CREATE VIEW IF NOT EXISTS v_pilot_casebook AS
SELECT pc.id, pc.release_id, pc.event_id, pc.classification, pc.case_kind, pc.selected,
       pc.event_source_url, pc.result_json, v.fold, v.label_status, v.net_pnl_mu,
       v.net_r_on_initial_risk_sum, v.filled_attempts
FROM pilot_case pc JOIN v_cohort_results v ON v.id = pc.cohort_id;
