-- Run against schema.sql. Empty databases return no measured results.
-- Descriptive prototype queries: no statistical edge or independent validation claim.

-- Q1: Every member is visible, including no-setup/non-trigger/blocked/missing cases.
SELECT run_id, eligibility, terminal_status, count(*) AS events
FROM cohort_member
GROUP BY run_id, eligibility, terminal_status
ORDER BY run_id, eligibility, terminal_status;

-- Q2: Preserve all-event, filled and observed denominators side by side.
SELECT run_id, fold, count(*) AS all_cohort_members,
    sum(CASE WHEN filled_attempts > 0 THEN 1 ELSE 0 END) AS filled_events,
    sum(CASE WHEN label_status = 'OBSERVED' THEN 1 ELSE 0 END) AS observed_events,
    sum(CASE WHEN label_status = 'OBSERVED' AND net_pnl_mu > 0 THEN 1 ELSE 0 END) AS net_winners,
    sum(CASE WHEN label_status = 'UNKNOWN' OR label_status IS NULL THEN 1 ELSE 0 END) AS unknown_outcomes,
    sum(CASE WHEN label_status = 'CENSORED' THEN 1 ELSE 0 END) AS censored_outcomes,
    sum(CASE WHEN label_status = 'OBSERVED' AND net_pnl_mu > 0 THEN 1 ELSE 0 END) * 1.0
      / NULLIF(sum(CASE WHEN label_status = 'OBSERVED' THEN 1 ELSE 0 END), 0) AS observed_net_win_rate,
    avg(net_r_on_initial_risk_sum) AS mean_net_r_on_initial_risk_sum
FROM v_cohort_results
GROUP BY run_id, fold;

-- Q3: Example pre-entry context report, with missing features retained.
-- The FIRST decision is an illustrative cohort index; production analyses must
-- preregister the exact as-of landmark (event close, setup, entry) and use it consistently.
SELECT run_id, fold,
    COALESCE(json_extract(first_decision_features, '$.initial_response_bucket'), 'UNCLASSIFIED') AS response,
    COALESCE(json_extract(first_decision_features, '$.market_regime'), 'UNKNOWN') AS market_regime,
    count(*) AS all_events,
    sum(CASE WHEN filled_attempts > 0 THEN 1 ELSE 0 END) AS filled_events,
    sum(CASE WHEN label_status = 'OBSERVED' THEN 1 ELSE 0 END) AS observed_events,
    sum(CASE WHEN label_status = 'CENSORED' THEN 1 ELSE 0 END) AS censored_events,
    avg(net_r_on_initial_risk_sum) AS mean_net_r_on_initial_risk_sum,
    sum(net_pnl_mu) / 1000000.0 AS observed_net_pnl_inr
FROM v_cohort_results
GROUP BY run_id, fold, response, market_regime;

-- Q4: Triage filled events whose result is not fully observed.
SELECT id AS cohort_id, run_id, terminal_status, label_status, filled_attempts
FROM v_cohort_results
WHERE filled_attempts > 0 AND (label_status IS NULL OR label_status <> 'OBSERVED');

-- Q5: Every historical revision remains countable; never overwrite a correction.
SELECT event_id, revision, published_at, available_at, availability_basis, artifact_id, supersedes_id
FROM event_version
ORDER BY event_id, revision;
