# POC: a simple delayed-EP researcher

Planned 10 November 2026. **Build this version first.** One researcher uses a deterministic serial Python runner to execute existing rules, inspect every outcome, propose one specific improvement, replay it and record what was learned. Local files and a small SQLite ledger preserve the work between sessions.

The [mandatory shared core](../08-research-loop-and-logs.md) is identical in the full version. Simplicity remains the default in both; only demonstrated research needs justify extra machinery.

This is the POC implementation plan. The existing daily pilot already runs; the new iterative researcher/runner described here is not yet implemented. [Full version](../full/README.md) · [shared research loop and logs](../08-research-loop-and-logs.md).

## The loop

```text
Freeze existing rules as V0
  -> backtest without changing them
  -> retain every success, failure, rejection and unknown
  -> inspect observation sequences and comparable cases
  -> propose one falsifiable explanation
  -> register one precise rule change as a new version
  -> replay on the same declared population and assumptions
  -> compare with V0 and the current incumbent
  -> provisional keep / reject / inconclusive
  -> append findings and next question; repeat within budget
```

The agent does the research reasoning. Code calculates features, decisions, hypothetical fills, costs and results. A losing experiment is useful when it resolves a question; the journal must preserve it.

## Which existing rules run first?

Start with [DEP-CASEBOOK-DAILY-PILOT-1](../../research-database/pilot-profile.json), using the existing [daily replay function](../../research-database/tools/pilot_replay.py). Preserve its profile, code and data hashes. Its rules are fully numeric: initial response, three-session base, completed-close confirmation, bounded next-open entry, structural stop, trailing and time exit, with declared proxy costs and independent episode sizing.

The [source-informed mental-model draft](../../source-informed-profile.json) is broader and still incomplete. Keep a rule crosswalk showing what is implemented, missing or assumed. If studying that fuller mental model, create a **separate** complete profile with named assumptions after reproducing V0. Do not call the small pilot the complete practitioner setup or silently fill gaps with optimized thresholds.

The current release has 44 daily event episodes and two separate data audits. Reproduction should retain 22 `NO_SETUP`, 14 `LOSER`, four `NON_TRIGGER`, two `WINNER` and two `BLOCKED` daily records. The two audits remain unknown-data evidence outside the daily trade denominator. Use all cases, not just the ten displayed examples.

Those cases are already exposed and outcome-selected. They can demonstrate the procedure and generate development hypotheses. A broader outcome-independent cohort and later evidence are needed to support a general trading claim.

## Keep the implementation small

| Part | POC choice |
|---|---|
| Researcher | One agent/session following a short research brief |
| Execution | One serial Python command at a time |
| Rules | Versioned JSON plus a readable explanation; no new rule language |
| Data | Existing cached evidence first; a frozen population manifest for each expansion |
| Simulation | Reuse and qualify the existing daily function; add capabilities only for a registered question |
| Memory | New local SQLite research ledger, immutable run folders and an append-only Markdown journal |
| Reports | JSON/CSV and Markdown with changed-case links |
| Evaluation | Logged chronological development/validation; protected final data stays outside the POC |

DuckDB, Parquet, PostgreSQL, a dashboard, API, distributed jobs, multiple agents and optimization frameworks are optional future responses to measured needs. None is required to begin this POC. Never write challenger experiments into the frozen pilot database.

## What the researcher measures

Separate discovery/identification, selection/entry and management. For each layer, count passes, rejections and unknowns, and record the decisions that were possible at the time. Then compare net positive/negative completed episodes, mean net R/INR, payoff, worst losses, coverage, missed winners and cost sensitivity. Open/censored cases remain visible.

Improving success rate means improving **net** consistency while respecting preregistered economic, loss and coverage guardrails. Wider stops, smaller profit targets or rejecting almost every candidate may raise win rate while making the strategy less useful. Record those trade-offs and use `INCONCLUSIVE` where evidence is weak.

The initial pilot supports independent episode analysis, not a funded portfolio return or portfolio drawdown. Add shared-cash replay only when a question requires it, or move that claim to the full version.

## Initial work and stopping point

[Six implementation steps](backlog.json): reproduce V0, declare/audit the population, add the serial runner/log, diagnose cases, test one change, then repeat and resume. [Build details](01-build-and-run.md) specify reuse and acceptance. [Researcher brief](02-researcher-brief.md) supplies the execution instructions for a future implementation agent.

Initial engineering defaults: one active hypothesis, up to three rounds and eight distinct full trials, including baseline, controls and changed-cost/code/data reruns. No fixed explore/exploit percentage is needed. Extend an explicit campaign budget when justified; keep the prior history and evidence exposure. These limits control work, not statistical validity.

Success is a reproducible baseline and at least one honestly evaluated rule change with a complete log. A final result of “none of these changes improved the setup” is valid. All new POC work items remain planned; writing this plan does not start the research campaign.
