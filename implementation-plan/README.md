# EP implementation plan

Prepared 8 November 2026; delayed-EP priority added 9 November 2026. This is a build specification and decision register, not a deployed trading system. Scope: every stage S0–S14, every W-question, and every operational stage-card check in the existing workflow. All work for this planning pass lives in this directory.

**Current priority: [delayed EP](delayed-ep/README.md).** The new Hindi transcript and three Stockbee video transcripts support post-reaction continuation/pullback research. Read the [Indian adaptation](delayed-ep/10-indian-market-adaptation.md) first. The earlier 60-question quiet-response hypothesis remains a separate comparator; its source-update map, scenarios and all-stage/policy traceability are preserved.

The additional [TradeTM Day-0 workshop](delayed-ep/11-tradetm-earnings-masterclass.md) now has English/Hindi transcripts and timed implementation notes. Its shared risk/execution lessons are scoped separately from delayed daily entry rules.

New [stock-selection notes](delayed-ep/12-tradetm-stock-selection.md) and [risk/returns/sizing audit](delayed-ep/13-tradetm-risk-returns-sizing.md) extend the scanner-to-watchlist workflow and metric/cost requirements. Both preserve the distinction between source teaching, engineering proposals and adopted policy.

The [bar-by-bar replay notes](delayed-ep/14-tradetm-bar-by-bar-replay.md) add a multi-session decision review: fresh demand after failed moves, anticipation versus confirmation, inactivity expiry, repeated-attempt economics and the Indian session calendar. English/Hindi captions and source-to-question/scenario links are archived.

The [personalized-system review](delayed-ep/15-tradetm-personalized-system.md) adds Hindi source notes on scan/readiness handoffs, allocation-versus-stop consistency, management tranches, calendars and loss attribution. Personal risk/return examples remain separate from actual account policy; unavailable English captions and the failed translation request are recorded explicitly.

The [exit-rules discussion](delayed-ep/16-tradetm-exit-rules-and-discretion.md) and [anchor/entry workshop](delayed-ep/17-tradetm-anchors-and-entry-timing.md) add next-session delayed-entry clarification, bounded management review, resting-order requalification and daily/intraday feature-clock requirements. Neither establishes discretionary outperformance or completes a mechanical strategy.

The system is feasible as a research and supervised decision-support application. Reliable automated execution is a separate milestone. Its critical dependencies are point-in-time data, explicit definitions for discretionary rules, a complete account policy, and verified broker behaviour. None is established merely by the existing answers.

## Read in this order

| Document | What it resolves |
|---|---|
| [Current-state audit](00-current-state.md) | What exists, what is answered, what remains open, and contradictions to contain |
| [Data sources and procurement](01-data-sources.md) | Every input, candidate supplier, access/accuracy questions, fallbacks and qualification work |
| [Architecture](02-architecture.md) | Components, ownership, interfaces, technology choices and build boundaries |
| [Data contracts](03-data-contracts.md) | Identity, clocks, schemas, revisions, units and lineage |
| [Rules and playbooks](04-rules-and-playbooks.md) | How prose becomes deterministic decisions; complete variant requirements |
| [Synchronization](05-orchestration-and-sync.md) | Evening/morning/live/review handoffs, event ordering, invalidation and recovery |
| [Execution and risk](06-execution-and-risk.md) | Atomic allocation, sizing, partial fills, protection, exits and incidents |
| [Accuracy and validation](07-accuracy-and-validation.md) | Data accuracy, extraction evaluation, leakage controls, replay and acceptance scenarios |
| [Operations](08-operations.md) | Monitoring, performance budgets, security, human controls, recovery and maintenance |
| [Delivery roadmap](09-delivery-roadmap.md) | Dependency-ordered work packages, estimates, feasibility spikes and release gates |
| [Decision register](10-decisions.md) | Named questions, proposed answers, decision owners, evidence and blocking milestones |
| [External evidence](11-external-evidence.md) | Official documentation checked during this pass and what it does not prove |
| [Delayed-EP plan](delayed-ep/README.md) | Source-linked video/scanner notes, Indian adaptation, post-reaction priority and preserved quiet-response comparator |
| [Stage plans](stages/README.md) | The detailed implementation of each of the fifteen stages, including all 236 W-questions |
| [Coverage report](coverage.md) | Workflow/checklist/policy coverage and reproducible validation instructions |

The machine-readable registers are [workflow requirements](registers/workflow-requirements.json), [stage-card checks](registers/stage-checks.json), [decisions](registers/decisions.json), [policy mapping](registers/policy-map.json), [answer inventory](registers/answer-inventory.json), and [source manifest](registers/source-manifest.json). The answer inventory indexes all Q001–Q1006; it does not claim a fresh factual audit of all 1,006 answer bodies.

## Recommended first release

Build a single-account research application around a licensed data archive, the event database, an evening/morning candidate workspace, human-reviewed context and deterministic replay. The newly supplied sources shift the recommended first delayed research track to V04 post-reaction base continuation, with V05 pullbacks separate. Freeze the missing source-informed entry/stop/management rules before executable replay. Retain `DEP-DR-BASE-1` / V09 as its original quiet-response comparator rather than silently rewriting it.

The first delivery decision is a data qualification sprint. For delayed EP, establish historical filing revisions, availability/review clocks, inactive listings and comparable daily records first. Daily data can support a signal/event study; exact next-session quote-window execution additionally needs qualified intraday observations and a fill model. Auction/one-minute opening data remain requirements of the corresponding Day-0 variants. Where history is inadequate, disclose the limits and start forward capture.

## Status conventions

- **Answered:** the repository states a usable principle; implementation and verification may still be pending.
- **Partial:** direction exists, but inputs, formula, timing or exceptions are missing.
- **Conflict:** sources or proposed defaults disagree; retain separate experiments or apply the contract's precedence.
- **Open:** a product, data, account or research decision still needs evidence or an owner choice.
- **Reference:** a teaching example or psychological observation; preserve it without turning it into a trading gate.

All architecture choices below are **proposals**. Owners are roles to assign, not people already committed. No account settings are invented, no provider subscription is purchased, and no live policy is enabled by these documents.
