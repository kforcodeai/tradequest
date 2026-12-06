# Delayed-EP researcher: POC and full version

Updated 10 November 2026. **Simplicity first: run the existing rules, investigate where they worked and failed, test a specific improvement, and keep a complete running log.** Two implementation tracks share that loop. Start with the POC; expand the system when evidence and workload justify it.

**This researcher loop is the mandatory core of both versions.** The full version must first demonstrate the same reproduce → diagnose → hypothesize → change rules → backtest → compare → log cycle. Its added capabilities serve that cycle and cannot replace it with platform-building milestones.

These are implementation plans. The earlier restricted daily pilot exists; neither new researcher version is being declared built or empirically validated by this documentation update.

## Choose a version

| | [POC — start here](poc/README.md) | [Full version](full/README.md) |
|---|---|---|
| Goal | Prove a researcher can reproduce, investigate and improve/test rules honestly | Support broader evidence, funded portfolio claims and independent release decisions |
| Researcher | One agent, one hypothesis at a time | Same workflow; additional workers/agents only for measured needs |
| Implementation | Serial Python, versioned JSON, local files/SQLite, Markdown/CSV | Modular application; qualify richer data and adopt central control/analytics tools as needed |
| First baseline | Exact existing daily pilot, with its original limits | Import the same baseline/history; complete the separate intended mental-model profile explicitly |
| Experiments | Initial three rounds/eight distinct full trials; one active hypothesis | Larger registered campaigns, initially ten rounds/thirty trials; complete exposure history |
| Evidence | Development/rolling validation; protected final data excluded | Independent controlled final evaluation and frozen-policy forward shadow |
| Outputs | Rule versions, all outcomes, hypotheses, comparisons, journal and checkpoint | Same records plus funded ledger, release evidence, health/capacity and operational reporting |
| Delivery | [Six small steps](poc/backlog.json) | [24 phased work items](backlog.json), built selectively |

## The common research loop

```mermaid
flowchart TD
    A[Freeze and backtest existing rules V0] --> B[Keep every outcome and decision sequence]
    B --> C[Investigate successes, failures and missed opportunities]
    C --> D[Register one hypothesis and precise rule change]
    D --> E[Replay and compare against V0 and incumbent]
    E --> F[Provisional keep, reject or inconclusive]
    F --> G[Append findings, failed ideas and next action]
    G --> C
```

Win rate is measured after modeled costs, together with expectancy, payoff, losses and coverage. A change that produces more wins while making the economics unacceptable fails the declared objective. A rule may define situations in which not to trade; missed winners and avoided losses remain visible.

The researcher proposes and explains. Deterministic code computes decisions, hypothetical fills, costs and metrics. Every change gets a new version; V0 and failed experiments remain intact. [The shared loop, failure taxonomy and log contract](08-research-loop-and-logs.md) define the minimum records for both versions.

## Existing rules and evidence

The complete [daily pilot profile](../research-database/pilot-profile.json) and [replay function](../research-database/tools/pilot_replay.py) are the first reproduction target. The broader [source-informed profile](../source-informed-profile.json) is still incomplete; a separately named mental-model baseline must record any assumptions used to complete it.

Use the complete existing population, not just the ten illustrated cases: 44 daily episodes and two separate data audits. All are already exposed and outcome-selected. They are useful development/regression evidence; they cannot be recast as an unbiased market-wide cohort or fresh holdout. Declare and audit broader populations before outcome inspection.

Latest source input: [opening-EP execution review, 15 November](../19-tradetm-opening-ep-execution.md), with 24 timed observations and six untested questions mapped to existing dimensions. Both versions use the shared loop to evaluate any selected proposal; the daily baseline is unchanged.

## Reading map

| Document | Purpose |
|---|---|
| [POC plan](poc/README.md), [build steps](poc/01-build-and-run.md), [researcher brief](poc/02-researcher-brief.md) | Minimal implementation and operating instructions |
| [Full plan](full/README.md) | Growth path, adoption triggers and evidence-preserving migration |
| [Shared research loop/logs](08-research-loop-and-logs.md) | Layered evaluation, failures, counterfactuals, journal and checkpoints |
| [Source reconciliation](01-scope-and-source-review.md) | Existing answers, gaps and mental-model fidelity |
| [Research dimensions](02-research-dimensions.md) | Shared extensible catalogue of 48 proposed questions; implement/test only what the current research needs |
| [Architecture](03-architecture-and-contracts.md), [research protocol](04-research-and-learning.md) | Detailed full-system contracts and controlled validation |
| [Repository decisions](05-repository-and-stack-decisions.md) | Reuse/adapt/defer evidence for nine existing clones |
| [Delivery](06-delivery-and-acceptance.md), [operations](07-operations-and-research-console.md) | Full backlog and later operational capabilities |

Machine-readable scope: [versions](versions.json), [POC policy](poc/policy.json), [full policy](experiment-policy.json), [dimensions](dimensions.json), [full components](components.json) and [source evidence](sources/source-study.json). The supplied review is [archived](sources/review-feedback.original.md.txt). Prior full rollout documents are preserved in the source folder.

## Verification

```sh
python3 -I implementation-plan/delayed-ep/research-system/tools/check_system_plan.py
python3 -I implementation-plan/tools/build_plan.py --check
python3 -I implementation-plan/tools/validate_plan.py
```

These checks validate the two plans, dependencies and provenance. Existing pilot checks are separate; no new optimization or final trading claim follows from documentation checks. Actual account policy remains unset and live execution remains disabled.
