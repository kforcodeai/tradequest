# Current-state audit

## What is actually present

The workspace contains a knowledge base and documentation build scripts. It does not contain an application, market-data adapter, broker adapter, historical market database, trading simulator or deployed runtime. The directory is not a Git checkout at review time, so the plan records content hashes rather than inventing a commit identifier.

| Asset | Existing answer | Implementation readiness |
|---|---|---|
| [Workflow](../workflow/ep-workflow.md) | Fifteen stages, 236 W-questions, source citations, conflicts and missing definitions | Requirements input; not executable |
| [Operating guide](../workflow/operating-guide.md) | Decision order, variant separation, common ranker proposal, cost-aware sizing, timing corrections | Strong architecture constraints; values and algorithms incomplete |
| [Agent contract](../answers/agent-contract.md) | Identity/time envelope, explicit unknown states, risk invariants, persistent intents, reconciliation | Use as the cross-stage contract |
| [Parameter register](../answers/policy-parameters.json) | 29 parameter names: 25 required and 4 variant-dependent | All 29 values null; policy/account/adapter identity unset; execution explicitly disabled |
| [Answer bank](../answers/README.md) | 1,006 answer records in 65 topics, each topic with implementation notes | Retrieval/reference corpus with proposed defaults; not a single consistent policy |
| [Source material](../README.md) | Two video note/transcript trees and blog source cards | Edited captions/translation and case uncertainty remain; inaccessible secondary material remains absent |
| [Workflow build](../workflow/build/assemble.py) | Structural checks, assembly, link/reference checking and freshness | Reuse for documentation only; it proves neither claim support nor trading validity |
| Shared spreadsheet / AmiBroker exploration / portal | Described in teaching | No actual feed credentials, spreadsheet schema, automation code or guaranteed API supplied |

## What is already answered well enough to design around

1. Candidate quality, tradable entry and position outcome are separate objects.
2. Both evening earnings-first discovery and morning gap-first discovery must converge on the same candidate/event record.
3. S5 and S6 are reusable modules, not stages that run just once.
4. S8 chooses a complete management package; S9 specifies a trigger; S10 passes before any entry submission, including an auction or resting conditional entry.
5. Actual filing availability outranks board-calendar arithmetic. Indicative prices, final auction prices and continuous-session bars are different facts.
6. Quantities must fit cash, costs, liquidity, event risk and portfolio stress together. Orders and fills must be reconciled.
7. Re-entry preserves event losses. A new result does not terminate management of a previous holding.
8. Reviews retain failures, skips and unfilled opportunities; outcomes mature only after their observation window.

These are stated in the operating guide and contract. The proposed implementation makes them enforceable without claiming they establish an economic edge.

## What remains unanswered

| Area | Missing answer | Evidence needed | Consequence |
|---|---|---|---|
| Product mandate | Research, alerts, human-confirmed orders, or autonomous execution? Which account/venue/monitoring hours? | D01–D03, D10 | Start offline research; no implicit execution mandate |
| Data | Actual supplier, permissions, history, latency, revision completeness, delisted coverage | D04–D09, D27 | Historical feasibility and operating cost unknown |
| Signal definitions | Neglect, steepness, base boundaries, pause, reclaim, selling, extension | D15–D18, D20–D23 | Human annotation first; deterministic rules require explicit versions |
| Strategy selection | Which source, trigger, stop and management package? | D11–D14, D19–D24 | No ad hoc mixture of conflicting teachings |
| Account constraints | Every required policy field, settlement, charges, holding permissions | D25–D30 | No executable order generation |
| Accuracy | Ground truth, extraction error tolerances, clock error, missing-data thresholds | D31–D33 | No justified accuracy percentage yet |
| Economic feasibility | Net expectancy, tails, capacity, missed winners, data cost | D34–D36 | Profitability is unknown |
| Operations | Runtime owner, recovery targets, incident actions, support coverage | D37–D40 | Unattended operation cannot be assumed |

The decision register provides the concrete question, proposed resolution and closure criterion for every ID.

## Residual contradictions to quarantine

The [previous review](../workflow/review.md) corrected stage cards but explicitly did not re-audit every answer. Several older examples still conflict with its operational rules:

| Location | Residual issue | Implementation disposition |
|---|---|---|
| W13.15 vs operating guide §4 | Family entries ranked by stop distance and attempts versus one common ranker | Common ranker owns allocation; time priority is an explicit experiment. Stop width is feasibility, not assumed edge |
| W13.6 vs contract §5 | A structural stop described as capped at 2% | Keep actual structural level; reject/wait if too wide. Fixed-distance stop requires a different variant |
| Q648 in [topic 40](../answers/topic-40.md) | Re-place after rejection with proposed 30-second / two-minute allowances | Do not import as an outage SLA. Reconcile confirmed quantity and protection immediately; broker-certified incident policy controls |
| Q649 in topic 40 | Position screen treated as sufficient partial-fill reconciliation | Trade ledger, order history and positions must agree; a position screen alone cannot settle a cancel/fill race |
| Q650 in topic 40 | Generic stop-limit spacing and a timed market conversion | Require supported session/product operation and verified residual quantity; no universal offset or fill promise |
| Q646 in topic 40 | Event risk expressed as 1.5R without a common denominator | Use fixed event rupee budget; freeze attempt R0 separately |
| Q644 in topic 40; W2.7/W5/W7 | Alternative rankings | Record as competing hypotheses; exactly one ranker active per portfolio experiment |
| W8.3 / W2.12 / W11.18 | Bias appears to authorize a management style or carry | Bias is evidence, not authorization; explicit S8 package and S12 checks control |
| W1.5 vs Q187 | Ten versus twenty matured events and different bands | Separate season-feature versions; no silent substitution |
| Source phrases “risk-free”, “no capital at risk”, expected returns | Claims assume execution and inconsistent samples | Record as source claims; account stress and verified fills control |

No upstream source document is edited by this planning pass. Each discrepancy is addressed in the proposed engine and its tests. Do not automatically compile imperative text in answer bodies into executable policy.

## Review boundary

Read the full fifteen stage sources, operating guide, contract, policy register, prior review, answer index, all 65 topic implementation-note sections, and targeted answer bodies for conflicts and operational details. Structurally inventory all answer records. Check relevant current exchange/broker/data documentation independently in [external evidence](11-external-evidence.md). This is not an exhaustive audio/chart audit, a benchmark of a vendor feed, or a backtest. Named historical examples with unresolved dates/prices stay unresolved.
