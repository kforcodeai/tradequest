#!/usr/bin/env python3
"""Offline evidence/schema checks. Fictional records; NOT a strategy backtest.

No network, dependencies, broker connection, persistent database or third-party
application execution. Guards verify declared metadata, not market-data truth.
"""
from __future__ import annotations

import hashlib
import json
import sqlite3
import subprocess
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]
ROOT = BASE.parents[2]


def require(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def digest(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def insert(db: sqlite3.Connection, table: str, **values) -> None:
    # Only internal fixture table/column names are interpolated; values are bound.
    columns = ",".join(values)
    params = ",".join("?" for _ in values)
    db.execute(f"INSERT INTO {table} ({columns}) VALUES ({params})", tuple(values.values()))


def reject(db: sqlite3.Connection, sql: str, params=(), contains: str = "") -> None:
    try:
        db.execute(sql, params)
    except sqlite3.IntegrityError as exc:
        require(contains in str(exc), f"Unexpected rejection: {exc}; expected {contains!r}")
    else:
        raise AssertionError(f"Invalid operation unexpectedly accepted: {sql}")


def run_row(db, ident="r1", experiment="exp", fold="VALIDATION", mode="RECONSTRUCTED", status="RUNNING"):
    insert(db, "research_run", id=ident, experiment_id=experiment, fold=fold,
           status=status, availability_mode=mode, code_sha="0" * 40,
           started_at=10000, execution_mode="OFFLINE_RESEARCH")


def decision_row(db, ident, cohort="c0", feature="f0", at=40, kind="ENTER"):
    insert(db, "decision", id=ident, cohort_id=cohort, feature_snapshot_id=feature,
           decision_at=at, kind=kind, reason="FICTIONAL_MECHANICS_CHECK")


def cohort_row(db, ident, index=0, run="r1", version=None, terminal="PENDING"):
    insert(db, "cohort_member", id=ident, run_id=run, instrument_id="inst",
           event_id=f"ev{index}", event_version_id=version or f"ev{index}_v1", family="V04_TEST_ONLY",
           eligibility="ELIGIBLE", terminal_status=terminal, reason="FICTIONAL_MECHANICS_CHECK")


def make_db() -> sqlite3.Connection:
    db = sqlite3.connect(":memory:")
    db.row_factory = sqlite3.Row
    db.executescript((BASE / "schema.sql").read_text())
    for ident in ("a_original", "a_revision", "a_manifest", "a_spec", "a_late"):
        insert(db, "artifact", id=ident, kind="SYNTHETIC_TEST", source="FICTIONAL",
               origin_uri=f"fixture:{ident}", content_uri=f"fixture:{ident}", captured_at=10000,
               sha256=hashlib.sha256(ident.encode()).hexdigest(), rights_status="SYNTHETIC_TEST")
    for ident in ("rel", "other_rel"):
        insert(db, "dataset_release", id=ident, manifest_artifact_id="a_manifest", status="DRAFT",
               population_spec_artifact_id="a_spec", coverage_artifact_id="a_spec",
               price_basis="SYNTHETIC_RAW", created_at=10000)
    for ident in ("a_original", "a_revision", "a_manifest", "a_spec"):
        insert(db, "dataset_artifact", release_id="rel", artifact_id=ident, role="FIXTURE")
    db.execute("UPDATE dataset_release SET status='FROZEN' WHERE id='rel'")
    insert(db, "issuer", id="issuer", name="Fictional issuer, not a market security")
    insert(db, "instrument", id="inst", issuer_id="issuer", venue="TEST", isin=None,
           security_type="ORDINARY_CASH_EQUITY", currency="INR")
    insert(db, "strategy_profile", id="profile", family="V04_TEST_ONLY", status="FROZEN",
           spec_artifact_id="a_spec", missing_fields_json="[]", research_only=1)
    insert(db, "strategy_profile", id="draft", family="V04_TEST_ONLY", status="DRAFT",
           spec_artifact_id="a_spec", missing_fields_json='["entry"]', research_only=1)
    for ident, profile, release, budget in (("exp", "profile", "rel", 100),
                                          ("draft_exp", "draft", "rel", 100),
                                          ("unfrozen_exp", "profile", "other_rel", 100),
                                          ("one_run_exp", "profile", "rel", 1)):
        insert(db, "experiment", id=ident, release_id=release, profile_id=profile,
               protocol_artifact_id="a_spec", research_policy_artifact_id="a_spec",
               fill_cost_artifact_id="a_spec", registered_at=10000, trial_budget=budget,
               final_holdout_status="SEALED")
    run_row(db)
    states = ("TRADED", "TRADED", "NO_TRIGGER", "DATA_MISSING", "CENSORED", "BLOCKED")
    for i, state in enumerate(states):
        insert(db, "catalyst_event", id=f"ev{i}", issuer_id="issuer", catalyst_type="TEST_EARNINGS",
               period_end=None, selection_method="POPULATION")
        insert(db, "event_version", id=f"ev{i}_v1", event_id=f"ev{i}", revision=1,
               artifact_id="a_original", published_at=10, available_at=20,
               availability_basis="ORIGINAL_PUBLICATION", recorded_at=10000, supersedes_id=None)
        insert(db, "feature_snapshot", id=f"f{i}", release_id="rel", instrument_id="inst",
               event_version_id=f"ev{i}_v1", observed_through=30, input_available_at=35,
               computed_at=10000, code_sha="0" * 40, input_manifest_artifact_id="a_manifest",
               values_json='{"initial_response_bucket":"TEST_STRONG","market_regime":"TEST_UP"}')
        cohort_row(db, f"c{i}", i, terminal=state)
    for i in (0, 1, 4):
        decision_row(db, f"d{i}", cohort=f"c{i}", feature=f"f{i}")
        insert(db, "attempt", id=f"at{i}", cohort_id=f"c{i}", ordinal=1,
               entry_decision_id=f"d{i}", initial_risk_mu=1000000)
        insert(db, "order_intent", id=f"ord{i}", attempt_id=f"at{i}", decision_id=f"d{i}",
               side="BUY", purpose="ENTRY", qty=10, activation_at=50, expires_at=70,
               limit_price_mu=101000000, stop_price_mu=None, idempotency_key=f"intent{i}")
        insert(db, "fill", id=f"fill{i}", order_id=f"ord{i}", filled_at=50,
               qty=6 if i == 4 else 10, price_mu=100000000, charges_mu=0,
               model_note="Fictional mechanics fixture; zero fees only for arithmetic check",
               execution_mode="SIMULATED")
    for i, exit_price, net in ((0, 100200000, 2000000), (1, 99900000, -1000000)):
        decision_row(db, f"exit_d{i}", cohort=f"c{i}", feature=f"f{i}", at=60, kind="EXIT")
        insert(db, "order_intent", id=f"exit_ord{i}", attempt_id=f"at{i}", decision_id=f"exit_d{i}",
               side="SELL", purpose="DISCRETIONARY_EXIT", qty=10, activation_at=61, expires_at=70,
               limit_price_mu=None, stop_price_mu=None, idempotency_key=f"exit_intent{i}")
        insert(db, "fill", id=f"exit_fill{i}", order_id=f"exit_ord{i}", filled_at=61,
               qty=10, price_mu=exit_price, charges_mu=0, model_note="Fictional exit", execution_mode="SIMULATED")
        insert(db, "outcome", cohort_id=f"c{i}", label_status="OBSERVED", net_pnl_mu=net,
               initial_risk_sum_mu=1000000, measured_through=70, reason="FICTIONAL")
    for i, label in ((2, "NOT_APPLICABLE"), (3, "UNKNOWN"), (4, "CENSORED"), (5, "NOT_APPLICABLE")):
        insert(db, "outcome", cohort_id=f"c{i}", label_status=label, net_pnl_mu=None,
               initial_risk_sum_mu=None, measured_through=70, reason="FICTIONAL")
    return db


def query_results(db):
    statements, buffer = [], ""
    for line in (BASE / "queries.sql").read_text().splitlines(keepends=True):
        buffer += line
        if sqlite3.complete_statement(buffer):
            statements.append([dict(row) for row in db.execute(buffer)])
            buffer = ""
    require(not buffer.strip(), "Incomplete query statement")
    require(len(statements) == 5, "Expected five descriptive query examples")
    return statements


def check_sources():
    manifest = json.loads((ROOT / "repositiories/manifest.json").read_text())
    evidence = json.loads((BASE / "evidence-register.json").read_text())
    require(len(manifest["repositories"]) == len(evidence["repositories"]) == 9, "Expected nine clones")
    study = {r["repository"]: r for r in evidence["repositories"]}
    source_count = 0
    for repo in manifest["repositories"]:
        require(repo["clone_status"] == "CLONED" and repo["code_executed"] is False, "Unexpected clone state")
        path = ROOT / "repositiories" / repo["directory"]
        head = subprocess.check_output(["git", "-C", str(path), "rev-parse", "HEAD"], text=True).strip()
        require(head == repo["commit"] == study[repo["repository"]]["commit"], "Repository HEAD changed")
        for item in study[repo["repository"]]["inspected_files"]:
            require(digest(path / item["file"]) == item["sha256"], f"Reviewed source changed: {item['file']}")
            source_count += 1
    doc_dir = BASE / "sources/openalgo-docs"
    docs = json.loads((doc_dir / "manifest.json").read_text())
    require(len(docs["pages"]) == 7, "Expected seven archived OpenAlgo pages")
    for page in docs["pages"]:
        path = doc_dir / page["file"]
        require(digest(path) == page["sha256"] and path.stat().st_size == page["bytes"], "Doc archive changed")
    require(digest(BASE / "sources/user-repositories-list.txt") == manifest["user_attachment_sha256"],
            "User attachment archive changed")
    profile = json.loads((BASE.parent / "source-informed-profile.json").read_text())
    require(profile["execution_enabled"] is False and profile["account_policy"] is None
            and profile["can_compile_as_executable_policy"] is False, "Real profile boundary changed")
    print(f"PASS sources: 9 pinned repositories, {source_count} inspected-file hashes, 7 doc archives and attachment")


def main():
    check_sources()
    checks = []

    def check(name, action):
        db = make_db()
        try:
            action(db)
            require(not db.execute("PRAGMA foreign_key_check").fetchall(), "Foreign-key error")
        finally:
            db.close()
        checks.append(name)

    check("draft profile rejected", lambda d: reject(d,
          "INSERT INTO research_run SELECT 'draft_run','draft_exp','TRAIN','RUNNING','RECONSTRUCTED','x',10000,'OFFLINE_RESEARCH'",
          contains="draft policy"))
    check("unfrozen data rejected", lambda d: reject(d,
          "INSERT INTO research_run SELECT 'draft_data','unfrozen_exp','TRAIN','RUNNING','RECONSTRUCTED','x',10000,'OFFLINE_RESEARCH'",
          contains="dataset must be frozen"))
    check("sealed final holdout rejected", lambda d: reject(d,
          "INSERT INTO research_run SELECT 'final_run','exp','FINAL','RUNNING','RECONSTRUCTED','x',10000,'OFFLINE_RESEARCH'",
          contains="holdout is sealed"))
    check("historical receipt not invented", lambda d: require(
          d.execute("SELECT computed_at > observed_through FROM feature_snapshot WHERE id='f0'").fetchone()[0] == 1,
          "Fixture must distinguish actual computation and replay availability"))
    check("too-early decision rejected", lambda d: reject(d,
          "INSERT INTO decision VALUES ('early','c0','f0',15,'ENTER','test')", contains="unavailable"))
    check("future feature rejected", lambda d: reject(d,
          "INSERT INTO decision VALUES ('future','c0','f0',32,'ENTER','test')", contains="unavailable"))
    check("other-event snapshot rejected", lambda d: reject(d,
          "INSERT INTO decision VALUES ('mismatch','c0','f1',40,'ENTER','test')", contains="mismatched"))

    def wrong_release(d):
        d.execute("INSERT INTO feature_snapshot SELECT 'f_other','other_rel',instrument_id,event_version_id,"
                  "observed_through,input_available_at,computed_at,code_sha,input_manifest_artifact_id,values_json "
                  "FROM feature_snapshot WHERE id='f0'")
        reject(d, "INSERT INTO decision VALUES ('other_release','c0','f_other',40,'ENTER','test')", contains="mismatched")
    check("other-release snapshot rejected", wrong_release)

    def strict_forward(d):
        run_row(d, "strict", mode="STRICT_FORWARD")
        cohort_row(d, "strict_c", run="strict")
        reject(d, "INSERT INTO decision VALUES ('strict_d','strict_c','f0',40,'ENTER','test')", contains="unavailable")
    check("reconstructed source rejected in strict-forward mode", strict_forward)

    def unknown_time(d):
        d.execute("INSERT INTO catalyst_event VALUES ('unknown_event','issuer','TEST',NULL,'POPULATION')")
        d.execute("INSERT INTO event_version VALUES ('unknown_v1','unknown_event',1,'a_original',NULL,NULL,'UNKNOWN',10000,NULL)")
        d.execute("INSERT INTO cohort_member VALUES ('unknown_c','r1','inst','unknown_event','unknown_v1','V04_TEST_ONLY',"
                  "'UNKNOWN','DATA_MISSING','missing publication')")
        d.execute("INSERT INTO feature_snapshot SELECT 'unknown_f',release_id,instrument_id,'unknown_v1',"
                  "observed_through,input_available_at,computed_at,code_sha,input_manifest_artifact_id,values_json "
                  "FROM feature_snapshot WHERE id='f0'")
        reject(d, "INSERT INTO decision VALUES ('unknown_d','unknown_c','unknown_f',40,'ENTER','test')", contains="unavailable")
    check("unknown publication retained but cannot produce entry", unknown_time)
    check("excluded member cannot enter", lambda d: (
        d.execute("UPDATE cohort_member SET eligibility='EXCLUDED' WHERE id='c0'"),
        reject(d, "INSERT INTO decision VALUES ('excluded','c0','f0',40,'ENTER','test')", contains="unavailable")))

    check("revision cannot supersede a different catalyst", lambda d: reject(d,
          "INSERT INTO event_version VALUES ('bad_revision','ev0',2,'a_revision',70,80,"
          "'ORIGINAL_PUBLICATION',10001,'ev1_v1')", contains="same event"))

    def revision(d):
        insert(d, "event_version", id="ev0_v2", event_id="ev0", revision=2, artifact_id="a_revision",
               published_at=70, available_at=80, availability_basis="ORIGINAL_PUBLICATION",
               recorded_at=10001, supersedes_id="ev0_v1")
        d.execute("INSERT INTO feature_snapshot SELECT 'f_revision',release_id,instrument_id,'ev0_v2',60,90,10001,"
                  "code_sha,input_manifest_artifact_id,values_json FROM feature_snapshot WHERE id='f0'")
        reject(d, "INSERT INTO decision VALUES ('revision_early','c0','f_revision',40,'ENTER','test')", contains="unavailable")
        decision_row(d, "revision_later", feature="f_revision", at=100, kind="WATCH")
        require(d.execute("SELECT count(*) FROM event_version WHERE event_id='ev0'").fetchone()[0] == 2, "Revision lost")
        require(d.execute("SELECT feature_snapshot_id FROM decision WHERE id='d0'").fetchone()[0] == "f0", "Old decision changed")
        reject(d, "INSERT INTO cohort_member SELECT 'duplicate',run_id,instrument_id,event_id,'ev0_v2',family,"
                  "eligibility,terminal_status,reason FROM cohort_member WHERE id='c0'", contains="UNIQUE")
    check("revision retained, usable later, same economic event counted once", revision)
    check("source append-only", lambda d: reject(d, "UPDATE artifact SET sha256=printf('%064d',0) WHERE id='a_original'", contains="append-only"))
    check("event append-only", lambda d: reject(d, "UPDATE event_version SET available_at=1 WHERE id='ev0_v1'", contains="append-only"))
    check("snapshot append-only", lambda d: reject(d, "UPDATE feature_snapshot SET input_available_at=1 WHERE id='f0'", contains="append-only"))
    check("release membership frozen", lambda d: reject(d, "INSERT INTO dataset_artifact VALUES ('rel','a_late','late')", contains="immutable"))
    check("same-time order rejected", lambda d: reject(d,
          "INSERT INTO order_intent VALUES ('same','at0','d0','BUY','ENTRY',10,40,70,NULL,NULL,'same')", contains="follow"))
    check("pre-activation fill rejected", lambda d: reject(d,
          "INSERT INTO fill VALUES ('early_fill','ord4',49,1,100000000,0,'test','SIMULATED')", contains="active order"))
    check("expired fill rejected", lambda d: reject(d,
          "INSERT INTO fill VALUES ('late_fill','ord4',71,1,100000000,0,'test','SIMULATED')", contains="active order"))
    check("fill beyond limit rejected", lambda d: reject(d,
          "INSERT INTO fill VALUES ('bad_price','ord4',51,1,102000000,0,'test','SIMULATED')", contains="order limit"))

    def partial(d):
        d.execute("INSERT INTO fill VALUES ('remainder','ord4',51,4,100000000,0,'test','SIMULATED')")
        require(d.execute("SELECT sum(qty) FROM fill WHERE order_id='ord4'").fetchone()[0] == 10, "Partial sum wrong")
        reject(d, "INSERT INTO fill VALUES ('over','ord4',52,1,100000000,0,'test','SIMULATED')", contains="exceeds order")
    check("partial fills sum once, overfill rejected", partial)
    check("initial risk cannot be reset", lambda d: reject(d,
          "UPDATE attempt SET initial_risk_mu=2000000 WHERE id='at0'", contains="immutable"))

    def no_fill_outcome(d):
        run_row(d, "empty_run", fold="TRAIN")
        cohort_row(d, "unfilled", index=2, run="empty_run")
        reject(d, "INSERT INTO outcome VALUES ('unfilled','OBSERVED',0,1000000,70,'test')", contains="filled entry")
    check("observed trade result requires entry fill", no_fill_outcome)

    def budget(d):
        run_row(d, "failed_trial", "one_run_exp", status="FAILED")
        reject(d, "DELETE FROM research_run WHERE id='failed_trial'", contains="retained")
        reject(d, "INSERT INTO research_run SELECT 'second','one_run_exp','TRAIN','FAILED','RECONSTRUCTED','x',10000,'OFFLINE_RESEARCH'",
               contains="budget exceeded")
    check("failed trials retained and counted in budget", budget)

    def selected_example(d):
        d.execute("INSERT INTO catalyst_event VALUES ('selected','issuer','TEST',NULL,'SELECTED_SOURCE_EXAMPLE')")
        d.execute("INSERT INTO event_version VALUES ('selected_v1','selected',1,'a_original',10,20,'ORIGINAL_PUBLICATION',10000,NULL)")
        reject(d, "INSERT INTO cohort_member VALUES ('selected_c','r1','inst','selected','selected_v1','V04_TEST_ONLY',"
                  "'ELIGIBLE','NO_SETUP','test')", contains="selected examples")
    check("source-selected winners excluded from validation population", selected_example)

    def reports(d):
        result = query_results(d)
        row = result[1][0]
        require(row["all_cohort_members"] == 6 and row["filled_events"] == 3 and row["observed_events"] == 2,
                "Funnel denominators changed")
        require(row["unknown_outcomes"] == 1 and row["censored_outcomes"] == 1, "Unknown/censored lost")
        require(row["observed_net_win_rate"] == 0.5 and row["mean_net_r_on_initial_risk_sum"] == 0.5,
                "Unknown outcome incorrectly counted or R arithmetic wrong")
        require(len(result[3]) == 1 and result[3][0]["cohort_id"] == "c4", "Open filled exposure lost")
        require(sum(row["events"] for row in result[0]) == 6, "Funnel does not reconcile")
    check("failures/non-triggers/unknowns retained and report denominators reconcile", reports)
    check("run cannot be relabeled final", lambda d: reject(d,
          "UPDATE research_run SET fold='FINAL' WHERE id='r1'", contains="immutable"))
    check("non-trigger cannot be removed from denominator", lambda d: reject(d,
          "DELETE FROM cohort_member WHERE id='c2'", contains="denominator"))
    check("real execution disabled", lambda d: reject(d,
          "UPDATE schema_meta SET execution_enabled=1", contains="CHECK"))

    empty = sqlite3.connect(":memory:")
    empty.row_factory = sqlite3.Row
    empty.executescript((BASE / "schema.sql").read_text())
    require(all(not rows for rows in query_results(empty)), "Empty database invented results")
    empty.close()
    for name in checks:
        print(f"PASS {name}")
    print(f"PASS {len(checks)} fictional constraint/report checks; empty schema produces no results")
    print("SCOPE: this schema checker runs no market ingestion, strategy replay or live execution; see check_populated_pilot.py for the separate populated release")


if __name__ == "__main__":
    main()
