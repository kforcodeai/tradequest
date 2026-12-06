# POC implementation and acceptance

Follow [the POC scope](README.md), [six-item backlog](backlog.json) and [small campaign policy](policy.json). Build the workflow directly; keep reusable functions and versioned records without introducing a service framework.

## PC01: run existing rules before changing anything

The existing [pilot profile](../../research-database/pilot-profile.json), [pure replay function](../../research-database/tools/pilot_replay.py), [input normalization](../../research-database/tools/build_pilot_database.py), [offline checks](../../research-database/tools/check_populated_pilot.py) and [case query tool](../../research-database/tools/casebook.py) provide the starting point.

First capture exact source hashes, the latest release and input manifest. Read legacy data without modifying it. Reuse the cached normalization/replay path; bypass the outcome-based `select_daily` display selection when building the research report. Reconcile all 44 daily outcomes, both separate audits, per-case P&L/costs and reason codes against the original release before any challenger.

The following existing commands are available now. They inspect/check the pilot; they do not run the proposed iterative researcher:

```sh
python3 -I implementation-plan/delayed-ep/research-database/tools/casebook.py summary
python3 -I implementation-plan/delayed-ep/research-database/tools/casebook.py list --all
python3 -I implementation-plan/delayed-ep/research-database/tools/check_populated_pilot.py
```

Do not rebuild the old database for each experiment. Its cached builder is useful as reference code, while challenger outputs belong in a new workspace. Reproduction is a regression result; it cannot independently validate outcomes already inspected.

## PC02: declare what the research population means

Two dataset modes are explicit:

- **Exposed development seed:** existing 44 episodes, useful for software acceptance and exploratory learning. Its missing market-wide denominator and selection bias remain attached to every report.
- **Declared research cohort:** before outcome inspection, specify historical instrument eligibility, period, event categories, event source inventory, collection attempts, availability bounds and follow-up windows. Begin with a tractable event type such as earnings; keep every eligible release, including no reaction and failed candidates.

Keep a population manifest and coverage report with expected events, acquired/verified objects, missing evidence, duplicates, uncertain availability and exclusions. Define how the expected inventory was constructed; “everything downloaded successfully” is not evidence that all events were discovered. Where completeness is unknown, report the source-frame coverage and limit the claim accordingly.

Reserve chronological research/validation and any future protected partitions before inspection. Final protected data is not mounted into the researcher's workspace. If isolation or unseen history is unavailable, report development evidence and collect genuinely new future observations. Original prospective receipts can be captured as soon as a source collector exists; no trading route is required.

## PC03: implement a small serial runner

Proposed new application layout, separate from these planning files:

```text
research-system/poc/
  research.py             # CLI: baseline, diagnose, register, replay, compare, resume
  runner.py               # restricted profile adapter and deterministic replay
  records.py              # small schema and append/lookup helpers
  workspace/
    research.sqlite       # new ledger; existing pilot is read-only
    rules/                # frozen V0 and child profiles
    cohorts/              # population, source and split manifests
    hypotheses/           # registered hypothesis JSON
    runs/<run-id>/        # input manifest, decisions, outcomes, metrics, comparison
    journal.md            # chronological findings, including negative results
    checkpoint.json       # derived counters, hashes and exact next action
```

Use standard-library SQLite/JSON/CSV initially. Add another dependency only when a concrete data/analysis need warrants it. Seven small record domains are enough: profiles, cohorts, hypotheses, runs, run events, findings and exposures. Bulk cases and decision sequences live in run files referenced by hashes; do not create both independently editable DB and CSV authorities.

Each run receives a full key over rules, engine, feature code, data/cohort, costs/fills, capital assumptions, split and seed. Write a `STARTED` ledger entry, create a temporary output directory, verify artifacts, atomically rename it and mark the run complete. A crash leaves a retained incomplete/failed entry. An identical request returns the verified prior result and logs access; a changed input creates a new run and budget charge. On restart reconcile the ledger and run folders before accepting another hypothesis. A serial process/file lock is sufficient for this version.

Validate supported profile fields. The legacy kernel shares the base-window length with the trailing-low window and uses a shared buffer in initial/trailing stops. A change to those fields may affect multiple stages. Emit the **actual semantic diff**; either treat it as a named package change or separate those parameters in a new, regression-qualified engine version. Never pretend it changed entry alone. Features or rules the kernel does not implement must fail or be explicitly deferred.

## PC04: investigate the path, not just the final label

Save pre-decision feature values and rule states separately from later observations. Inspect successful and unsuccessful episodes, non-triggers, price-bound blocks and unknown-data cases. Use the [shared failure protocol](../08-research-loop-and-logs.md): observed facts, descriptive tags, competing mechanisms and a falsifiable next test.

Start with fields already supported: reaction size, base depth/age, entry extension, initial risk distance, time to failure/progress and management transitions. The first experiment is chosen from an observed ambiguity or failure pattern, not a mandatory threshold sweep. Broader volume/market/fundamental features need their own qualified history and clocks before use. Do not implement all 48 dimensions to finish this step.

## PC05: test a specific improvement

Register one hypothesis before its replay: mechanism, population, parent profile, exact changed fields, primary metric, guardrails/margins, minimum useful effect, falsifier and allowed analyses. Freeze unrelated layers. Compare the new profile with both V0 and the incumbent on the same population; if a new data release or engine correction is necessary, replay both and preserve the earlier evidence.

Produce a case transition table: unchanged, newly taken, newly rejected, changed entry/stop/exit, improved/deteriorated net result, and unknown comparison. Include missed winners and avoided losses under the frozen comparator. A stop change uses the same risk-budget convention with quantities recomputed; it cannot be assessed by keeping position size accidentally fixed while changing risk.

Report effect size and support with dependence-aware uncertainty where the data support it; otherwise mark the result descriptive/inconclusive. A higher net win rate must satisfy the predeclared economic and loss/coverage constraints. Missing guardrail values block a `PROVISIONAL_KEEP` verdict. This verdict means a development candidate, not a final champion. Save every result, including invalid, rejected and failed runs.

## PC06: repeat and resume without losing memory

After each round append the observation, hypothesis, rule diff, result, verdict, alternative explanations, open questions and next action. Up to three initial rounds and eight total distinct trials are engineering defaults. Additional data/cost/control reruns count. Stop on budget, data-integrity failure or lack of informative admissible hypotheses; record a resumable checkpoint.

The researcher may continue an explicitly extended campaign without erasing failed work or restoring consumed evidence. A future agent/session must read the journal, ledger and checkpoint before proposing a change. Human chart reviews and exploratory subgroup tables count as evidence exposure too.

## POC acceptance

Acceptance requires exact legacy reproduction; future-prefix/leaked-feature checks; honest event clocks; conservative gap/unknown-circuit treatment; all cases retained; deterministic same-input results; a logged challenger with guardrails; a rejected or inconclusive result that cannot become a final champion; and restart with correct counters. Check both a successful and a rejected hypothesis path using meaningful fixtures. Fictional fixtures remain outside the historical case database.

Only the legacy pilot commands currently exist. Implementation should expose the small CLI above before adding automation. Neither a polished UI nor a profitable parameter choice is required to pass POC acceptance.
