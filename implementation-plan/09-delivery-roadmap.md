# Delivery roadmap, estimates and feasibility gates

## Delivery order

Build all fifteen workflow stages through the shared contracts. Release capabilities progressively: research → observed-data decisions → optional broker route. Planning the entire workflow does not require activating all strategy variants simultaneously.

**Source/priority update, 9 November 2026:** [delayed EP](delayed-ep/README.md) remains first, with V04 post-reaction continuation prioritized after reviewing the supplied Hindi and Stockbee sources. The old V09 numeric profile is a comparator. The [scoped backlog](delayed-ep/05-validation-and-delivery.md#dep-q57) is an earlier estimate to revise after the source-informed profile gaps close; the estimates below still describe the broader all-variant system.

The estimates below are **engineering estimates**, not quotes or committed dates. They assume one primary backend/data engineer, regular QR/account-owner review, some UI/QA assistance, available samples and a single initial account/venue route. Staff availability, data rights, provider procurement and strategy-definition work can dominate calendar time. Source date is 8 November 2026; no future delivery schedule has been booked.

| Package | Concrete deliverable | Dependencies | Effort estimate | Acceptance evidence / owner |
|---|---|---|---|---|
| WP01 Data feasibility and contracts | Supplier trials, entitlement/cost comparison, schema/clock/coverage manifest and go/no-go | D01–D08/D36 | 1–2 engineer-weeks plus vendor wait | DS qualification report; DE + QR |
| WP02 Identity and session reference | Effective-dated issuer/listing/status/calendar service and change processor | WP01 | 1–2 | T01–T03/T07/T09; DE |
| WP03 Filings and financial evidence | Durable ingestion, revision graph, extraction, evidence review and gold set | WP01/WP02 | 3–5 | T02–T05/T15–T18; DE + QR |
| WP04 Market archive and capture | Daily/minute/raw adjustment storage, universe capture, auction semantics, gap/bar quality | WP01/WP02 | 2–4 | T06–T12; DE |
| WP05 Context and feature engine | Versioned technical/fundamental/regime/season features and human rubric | WP03/WP04; D13–D17 | 2–3 | T13–T19, blind annotation report; QR + BE |
| WP06 Candidates and workspace | S2/S3/S4 convergence, common ranking, review queue, tiles, freshness and snapshots | WP05; provisional WP08 interface | 2–3 | T12/T18/T24; BE + UI |
| WP07 Policy compiler and signals | Freeze/implement first source-informed V04 + complete management; keep V09 and later V01 separately versioned | WP05; D11/D12/D18–D20/D23 and delayed DP03/DP04/DP07 | 2–3 | Shared T19/T21–T23/T40 and scoped delayed/source scenarios; BE + QR |
| WP08 Risk and account ledger | Constrained quantity solver, event/issuer accounting, reservations and journal events | WP02/WP07; D25–D27/D30 | 2–3 | T23/T24/T30/T31/T34; BE |
| WP09 Replay and research | Virtual clock, conservative fills, portfolio contention, chronological manifests/reports | WP04/WP07/WP08 | 3–5 | T11/T13/T24/T36–T38; BE + QR |
| WP10 Journal and review | S14 process/economic metrics, case exports, practice mode and experiment registry | WP06/WP08/WP09 | 1–2 | Complete case reconstruction and cost/denominator checks; BE + QR |
| WP11 Broker and protection | One verified adapter, outbox, unknown-state recovery, partial fills and protection coordinator | WP08; D10/D19/D28/D29 | 3–5 | T25–T29/T34; BE + OP |
| WP12 Management and carry | S11/S12 package state machines, adds, partials, daily exits and phase-aware protection | WP07/WP08; simulator first, WP11 for real route | 2–4 | T28–T33/T36; BE + QR |
| WP13 Family setups | Expand initial V04 into distinct pullback/reset/re-entry variants plus new-event linkage; retain V09 comparator | WP07–WP09/WP12; D23/D24/D30 | 2–4 | T19/T21/T30/T31/T35; BE + QR |
| WP14 Operations and security | Health gates, dashboards, fenced executor, secrets, backup/restore and incident drills | Cross-cutting from WP01; full tests after WP11/WP12 | 2–3 | T17/T39/T40 and runbook drill; BE + OP |
| WP15 System acceptance and promotion dossier | End-to-end captured-session replay, coverage audit, economic/operational evidence, unresolved limits | Relevant packages and all gate-critical decisions | 1–2 | D33/D35 evidence review; AO + QR + BE |

Sum of these package ranges is **29–50 engineer-weeks**, before procurement delays and ongoing forward observation. Some work can overlap across staffed roles; it is not a 29-week calendar promise. Research-only delivery omits the real broker integration and some operational certification, but still needs complete definitions and honest data/fill limits. Several seasons may be needed for representative strategy evidence; software completion cannot compress market observation time.

## Milestones and go/no-go decisions

| Gate | Required evidence | Permitted next capability | What blocks it |
|---|---|---|---|
| G0 Scope ready | D01–D03/D36 product, account-independent research scope, staffing and cost ceiling; source/requirements inventory | Data trial and fixture development | Undefined objective or unavailable budget for chosen feed |
| G1 Data feasible | Qualified source access/rights, historical/forward availability matrix, identity/calendar, revision and gap checks | Credible event database and constrained historical study | No usable timestamps/history/rights; narrow the claim or start forward capture |
| G2 Research complete for a variant | Complete research policy, required context/risk/management/family definitions as enabled; replay and planned invariant tests pass | Reproducible research reports and practice | Subjective unresolved rules, incomplete cost/fill model, leakage or missing inputs |
| G3 Shadow ready | Forward feed capture, measured freshness/quality, operator workflow, recoverable ledger and incident monitoring | Observe new sessions with simulated orders only | Unmeasured latency, unresolved data drift, missing operations owner |
| G4 Account route ready | Applicable broker route, complete account mandate, actual capability/recovery evidence, independent research evidence and AO adoption | Only the expressly enabled account/policy scope | Any required account setting, order uncertainty control, protection route or entitlement absent |

G4 is a future release criterion rooted in the existing research-only contract, not a request for user confirmation now. The current task is to document the implementation plan; no deployment or trading activation is being attempted.

## First ten working days: concrete proposed sprint

| Work interval | Output | Exit question |
|---|---|---|
| Days 1–2 | Assign product/QR/AO/engineering roles; choose target mode and initial universe; approve trial budget; create version-control repository if desired | What precisely are we building, and who owns decisions? |
| Days 2–4 | Provider capability/rights questionnaires, permitted samples, raw archive and source manifest | Can we obtain the information the opening decisions require? |
| Days 3–6 | Identity/calendar fixtures, event revisions, comparable gap calculations | Can we reproduce a case without guessing symbol, date or adjustment? |
| Days 5–8 | Financial gold-set slice, technical rubric and delayed daily-base profile fixtures | Which decisions are mechanical, human-reviewed or still undefined? |
| Days 7–10 | One synthetic end-to-end session plus one representative recorded case; supplier findings and revised estimates | Is full historical replay possible, or must we constrain claims/start forward capture? |

This is a proposed sequence, not external appointments or agent assignments. Useful fixture/schema work proceeds while provider answers are pending; production adapter coding waits for concrete contracts.

## Feasibility risks and kill criteria

| Risk | Test / mitigation | Scope decision if unresolved |
|---|---|---|
| No historical filing revisions/receipt evidence | Compare archived releases; label availability proxies; capture forward now | Limit retrospective causal claims; do not present precise hindsight-free opening backtest |
| Auction feed lacks finality/latency | Capture and reconcile official session states | Start after confirmed continuous information or disable anticipation |
| Context cannot be labeled consistently | Blind reviewer exercise and feature-based alternatives | Keep supervised context; do not pretend fully autonomous selection |
| Vendor economics exceed expected value | Obtain quotes and measure expected operational burden | Reduce universe/features or remain manual research; do not assert net profitability |
| Broker cannot protect partial exposure reliably | Capability trial and fault scenarios | Disable corresponding route/package; research remains usable |
| Opening workflow too slow | Cache prior-close features, bounded queues, isolate extraction | Narrow active review set transparently or use later-entry variant |
| Economic edge disappears after friction/contention | Conservative portfolio replay and untouched evaluation | Do not promote; retain research result rather than tuning indefinitely |
| Operator coverage unavailable | Shadow drills and incident ownership | No unattended route that depends on manual recovery |

## Definition of implementation done

All enabled W requirements and stage checks have implementation/test links; all relevant policy values and capability fields are complete; every decision/fill/skip is reconstructable; data lineage and timing pass checks; account reconciliation and recovery drills pass; measured service/accuracy results meet predeclared targets; reports disclose unsupported variants and data limitations. G4 additionally requires the account-specific adoption evidence. A completed code backlog or green unit suite alone is insufficient.
