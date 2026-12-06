#!/usr/bin/env python3
"""Read-only design/evidence checks. Does not backtest or validate trading edge."""

from collections import Counter
import hashlib
import json
from pathlib import Path
import subprocess
import sys

PLAN = Path(__file__).resolve().parents[1]
ROOT = PLAN.parents[2]
errors = []


def check(condition, message):
    if not condition:
        errors.append(message)


def read(relative):
    return json.loads((PLAN / relative).read_text())


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def unique(rows, key, expected):
    values = [row[key] for row in rows]
    check(len(values) == len(set(values)), f"Duplicate {key}")
    check(set(values) == expected, f"Unexpected {key} coverage")
    return set(values)


def main():
    dimensions = read('dimensions.json')['dimensions']
    components = read('components.json')['components']
    backlog = read('backlog.json')['items']
    policy = read('experiment-policy.json')
    evidence = read('sources/source-study.json')
    versions = read('versions.json')
    poc_policy = read('poc/policy.json')
    poc_backlog = read('poc/backlog.json')['items']
    unique(versions['versions'], 'id', {'POC', 'FULL'})
    check(versions['preferred_start'] == 'POC', 'Simple POC must be the starting track')
    core = versions['mandatory_core']
    check(core['simplicity_first'] and core['existing_rules_first']
          and core['infrastructure_is_not_a_substitute'], 'Shared researcher core weakened')
    check(core['steps'] == ['freeze_existing_rules', 'backtest_all_declared_cases',
          'report_each_rule_and_outcome', 'investigate_deeper_patterns',
          'register_one_rule_hypothesis', 'backtest_changed_rules',
          'compare_net_success_and_guardrails', 'append_complete_running_log'],
          'Researcher loop/log steps drift')
    for version in versions['versions']:
        check(version['status'] == 'PLANNED', 'Unsupported version build claim')
        check(version['inherits_mandatory_core'], f"{version['id']} omits shared researcher core")
        for field in ('entrypoint', 'policy', 'backlog'):
            check((PLAN / version[field]).is_file(), f"Missing {version['id']} {field}")
    check((PLAN / versions['shared_protocol']).is_file(), 'Missing shared loop/log protocol')
    feedback = versions['feedback_source']
    check(digest(PLAN / feedback['archive']) == feedback['sha256'], 'Review feedback drift')
    check(not poc_policy['execution_enabled'] and poc_policy['actual_account_policy'] is None,
          'POC changed live/account scope')
    check(poc_policy['researchers'] == 1 and poc_policy['parallel_trials'] == 1,
          'POC lost its simple serial scope')
    small = poc_policy['defaults']
    check(small['max_active_hypotheses'] == 1 and small['max_rounds'] == 3
          and small['max_distinct_trial_specs'] == 8, 'POC campaign defaults drift')
    check(small['final_holdout_reveals'] == 0 and not small['automatic_budget_extension'],
          'POC can expose final data or extend itself')
    for item in poc_policy['existing_baseline_inputs']:
        path = (PLAN / 'poc' / item['path']).resolve()
        check(path.is_file() and digest(path) == item['sha256'],
              f'POC existing baseline changed: {path}')
    pc_ids = unique(poc_backlog, 'id', {f'PC{i:02}' for i in range(1, 7)})
    pc_by_id = {row['id']: row for row in poc_backlog}
    pc_done, pc_active = set(), set()

    def pc_visit(ident):
        if ident in pc_active:
            errors.append(f'POC dependency cycle at {ident}')
            return
        if ident in pc_done or ident not in pc_by_id:
            return
        pc_active.add(ident)
        for dependency in pc_by_id[ident]['depends_on']:
            pc_visit(dependency)
        pc_active.remove(ident)
        pc_done.add(ident)

    for item in poc_backlog:
        check(set(item['depends_on']) <= pc_ids, 'POC inherits an external/full dependency')
        check(item['status'] == 'PLANNED' and not item['passed'],
              'Unsupported POC acceptance claim')
        check(len(item['acceptance']) > 60, 'Missing POC acceptance contract')
        pc_visit(item['id'])
    check(not pc_by_id['PC01']['depends_on'], 'V0 reproduction has platform prerequisites')
    component_ids = unique(components, 'id', {f'RC{i:02}' for i in range(1, 14)})
    dimension_ids = unique(dimensions, 'id', {f'RD{i:02}' for i in range(1, 49)})
    unique(dimensions, 'hypothesis_id', {f'RH{i:02}' for i in range(1, 49)})
    work_ids = unique(backlog, 'id', {f'RS{i:02}' for i in range(1, 25)})
    groups = Counter(row['group'] for row in dimensions)
    check(groups == {f'G{i:02}': 6 for i in range(1, 9)}, 'Dimension group coverage')
    rendered = (PLAN / '02-research-dimensions.md').read_text()
    for row in dimensions:
        ident = row['id']
        for field in ('name', 'kind', 'hypothesis', 'measurements',
                      'availability_and_data_contract', 'test_and_falsifier',
                      'current_readiness', 'components'):
            check(bool(row.get(field)), f'{ident}: missing {field}')
        check(set(row['components']) <= component_ids, f'{ident}: unknown component')
        check(row['status'] == 'PROPOSED_UNTESTED' and row['observed_result'] is None,
              f'{ident}: unsupported empirical claim')
        check(row['gate_tunable'] == (row['kind'] != 'INTEGRITY'),
              f'{ident}: integrity gate cannot be optimized away')
        check(f"### {ident} — {row['name']}" in rendered, f'{ident}: missing rendered section')
        check(row['hypothesis'] in rendered and row['test_and_falsifier'] in rendered,
              f'{ident}: registry/render drift')
    check(len(dimension_ids) == 48, 'Expected 48 research dimensions')
    check(all(c['status'] == 'PLANNED' for c in components), 'Unsupported build claim')

    by_id = {row['id']: row for row in backlog}
    delivery = (PLAN / '06-delivery-and-acceptance.md').read_text()
    visited, active = set(), set()

    def visit(ident):
        if ident in active:
            errors.append(f'Backlog cycle at {ident}')
            return
        if ident in visited or ident not in by_id:
            return
        active.add(ident)
        for dependency in by_id[ident]['depends_on']:
            visit(dependency)
        active.remove(ident)
        visited.add(ident)

    for row in backlog:
        ident = row['id']
        check(set(row['depends_on']) <= work_ids, f'{ident}: unknown dependency')
        check(set(row['components']) <= component_ids, f'{ident}: unknown component')
        check(row['status'] == 'PLANNED' and row['passed'] is False,
              f'{ident}: unsupported acceptance claim')
        check(len(row['acceptance']) > 60, f'{ident}: missing concrete acceptance')
        check(row['acceptance'] in delivery, f'{ident}: rendered acceptance drift')
        for dependency in row['depends_on']:
            if dependency in by_id:
                check(by_id[dependency]['phase'] <= row['phase'],
                      f'{ident}: dependency scheduled in later phase')
        visit(ident)
    check(set(c for row in backlog for c in row['components']) == component_ids,
          'Unscheduled component')

    def ancestors(ident, seen=None):
        seen = set() if seen is None else seen
        for dependency in by_id[ident]['depends_on']:
            if dependency in by_id and dependency not in seen:
                seen.add(dependency)
                ancestors(dependency, seen)
        return seen

    check('RS02' not in ancestors('RS03'), 'Evidence probe still requires central DB')
    check('RS06' in ancestors('RS02'), 'Central DB precedes population qualification')
    check('RS16' in ancestors('RS17') and 'RS17' in ancestors('RS02'),
          'First researcher loop is not V0-first and before central infrastructure')
    check(not {'RS02', 'RS18', 'RS19', 'RS20'} & ancestors('RS17'),
          'Shared researcher core requires server/UI/optimizer machinery')
    check(not {'RS18', 'RS19', 'RS20'} & ancestors('RS21'),
          'Final evaluation requires console/unused regime/automatic search')

    defaults = policy['campaign_defaults']
    check(defaults['max_distinct_trial_specs'] == 30, 'Initial trial limit drift')
    check(defaults['allocation_slots'] == {'exploit': 21, 'explore': 6,
                                          'falsification_control': 3},
          'Initial exploration allocation drift')
    check(sum(defaults['allocation_slots'].values()) == defaults['max_distinct_trial_specs'],
          'Allocation does not reconcile')
    check(defaults['max_final_evaluation_reveals'] == 1, 'Final evidence consumption drift')
    check(not defaults['automatic_budget_extension'], 'Unbounded research')
    check(not policy['execution_enabled'] and policy['actual_account_policy'] is None,
          'Live/account authorization changed')
    access = policy['final_access']
    check(access['evaluator_read'] and not any(access[k] for k in
          ('proposer_read', 'coder_read', 'console_unrestricted_read', 'flag_alone_is_security')),
          'Protected evaluation access contract drift')
    check(not policy['promotion']['automatic_live_promotion'], 'Research enables live orders')

    for source in evidence['inputs']:
        original, archive = ROOT / source['original'], PLAN / source['archive']
        for path in (original, archive):
            check(path.is_file(), f'Missing source {path}')
            if path.is_file():
                check(digest(path) == source['sha256'], f'Source drift: {path}')
                check(path.stat().st_size == source['bytes'], f'Source size drift: {path}')

    clones = json.loads((ROOT / 'repositiories/manifest.json').read_text())['repositories']
    clone_pins = {row['directory']: row['commit'] for row in clones}
    check(len(evidence['repositories']) == 9, 'Expected nine reviewed repositories')
    inspected = 0
    for repo in evidence['repositories']:
        location = ROOT / 'repositiories' / repo['directory']
        check(repo['commit'] == clone_pins.get(repo['directory']), 'Clone pin mismatch')
        actual_head = subprocess.check_output(
            ['git', '-C', str(location), 'rev-parse', 'HEAD'], text=True).strip()
        check(actual_head == repo['commit'], f"HEAD drift: {repo['directory']}")
        check(repo['code_executed'] is False, 'Review scope claim changed')
        for item in repo['inspected_files']:
            file = location / item['file']
            check(file.is_file(), f'Missing inspected file {file}')
            if file.is_file():
                check(digest(file) == item['sha256'], f'Inspected source drift: {file}')
            inspected += 1
    check(inspected == 43, 'Expected 43 selected-file hashes')

    pilot = ROOT / 'implementation-plan/delayed-ep/research-database'
    manifest = json.loads((pilot / 'data/pilot-build-manifest.json').read_text())
    check(digest(pilot / manifest['database']) == manifest['database_sha256'],
          'Existing pilot database differs from its saved build manifest')
    if errors:
        for error in errors:
            print('FAIL:', error, file=sys.stderr)
        return 1
    print('PASS: POC/full plans, 6 POC and 24 full acyclic work items, '
          'shared loop/log protocol, 48 proposed dimensions/hypotheses, '
          '13 planned full components, bounded policies, 2 original drafts + review, '
          '9 repository pins / 43 selected-file hashes; pilot hash unchanged.')
    print('Scope: planning integrity only; no strategy or platform acceptance tests run.')
    return 0


if __name__ == '__main__':
    try:
        raise SystemExit(main())
    except (OSError, ValueError, KeyError, subprocess.CalledProcessError) as exc:
        print(f'FAIL: cannot validate plan: {exc}', file=sys.stderr)
        raise SystemExit(1)
