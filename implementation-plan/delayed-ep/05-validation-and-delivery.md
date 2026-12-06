# Accuracy, research validation and delivery

**Source update, 9 November:** this document preserves the earlier `DEP-DR-BASE-1` quiet-response comparator. Current post-reaction priority and source-specific corrections are in the [Hindi review](08-hindi-transcript-review.md), [Stockbee notes](09-stockbee-source-notes.md) and [Indian adaptation](10-indian-market-adaptation.md). Its numeric rules are not silently inherited by the new source-informed draft.

[Index](README.md). These are planned implementation tests and research obligations. None has been run against a trading engine. Existing documentation checks are reported separately.

<a id="dep-q49"></a>

## DEP-Q49 — What is the ground truth, and how accurate must identification be?

Separate source/event accuracy, numerical correctness, human materiality agreement, operational capture and economic expectancy. There is no single “EP accuracy” percentage that covers them all.

Build an adjudicated event set from official releases, including no-gap events, immediate reactions, delayed reactions, adverse reactions and missing/ambiguous cases. For the proposed first annotation-design pass use 100 event windows, selected before knowing subsequent returns, with two reviewers on a stratified subset. This is a starting workload, not proof of statistical power. Blind reviewers to future outcomes and preserve unknown labels. Measure event-discovery precision/recall and lateness, issuer/period exact match, material fact errors, reviewer disagreement, classification coverage and abstention. DP03/DP11 fix acceptance tolerances before evaluation.

The numerical DR bucket and base detector have exact rule truth once valid inputs are fixed. Whether those proxies identify a useful economic opportunity is a separate empirical question.

<a id="dep-q50"></a>

## DEP-Q50 — How do we prevent hindsight and information leakage?

Archive original filings/revisions and source receipts. Read only as-of listings, actions, prices and reviewed facts. Exclude future corrections from earlier decisions. Final daily volume, close position, SMA and a five-session base become available only after their required bars and checks arrive.

Freeze the base before the signal bar, use the declared first-signal rule, and trade no earlier than the next valid window. Historical models must declare publication/delivery/review-delay assumptions. Missing historical originals or receipt clocks restrict the claim; they do not justify pretending all data were available instantly. Record late reviews and excluded opportunities. Do not use later successful breakouts to decide which initial result was “material.”

<a id="dep-q51"></a>

## DEP-Q51 — Can daily candles alone backtest this strategy?

They can reproduce qualified daily features and confirmed **signals**, assuming the as-of event/reference history is adequate. They cannot reproduce the exact two-to-thirty-minute quote-entry window, pre-entry low breach, spread/depth, conditional-order lifecycle or partial fills.

Publish two clearly separated artifacts:

1. **Daily signal/event study:** signal frequency, later path, price-R envelopes, entry availability proxies and exclusions. It is not a verified execution backtest.
2. **Executable-window replay:** the specified entry protocol using time-stamped intraday observations, latency, capacity and order assumptions. Use captured forward data if suitable history is absent.

An alternative next-open-fill daily strategy is a different profile with different entry rules and risk. Register it separately if desired; do not claim that an open-price proxy validates the primary quote-timed strategy.

<a id="dep-q52"></a>

## DEP-Q52 — How are uncertain intrabar fills and gap exits simulated?

An interval touching both entry and invalidation/stop has unknown chronology without sufficient observations. Report conservative admissible paths or mark it ambiguous; do not always select entry-before-rally or stop-after-profit. Order activation cannot predate its signal/reservation/submission latency. Missing or one-sided quotes cannot establish executable volume.

Model partial fills, quantity participation, adverse spread/impact, order expiry, no fills and queue limitations. A gap below a stop exits at the next feasible modeled price, not S. Circuit-locked/no-buyer days keep the residual marked with accumulating holding time. Daily signal studies report path envelopes/censoring rather than fabricating these fills. Independent live capture is needed to calibrate a credible fill model.

<a id="dep-q53"></a>

## DEP-Q53 — What outcomes and metrics should we report?

Report the full funnel: eligible listings → received results → authenticated/materiality-reviewed events → response buckets → valid bases → confirmed signals → executable proposals → intents → filled attempts → closed/unresolved attempts. Count reasons for every exclusion, skip and failure.

Economic reports include gross/net R, win rate, average win/loss, expectancy, drawdown/time underwater, worst gap loss, costs, slippage, turnover, cash utilization, capital-days, liquidity/capacity skips and unresolved exposure. Cluster attempts by parent catalyst and market dates. Separate DR/FT/PB/FR, timing class, sector, market regime and data quality. Show uncertainty and sample size; a high win rate or a few large winners alone is insufficient.

Use immutable outcome definitions and maturity/availability timestamps. Forward outcomes do not enter prior regime features before they mature. The simple formula `p(win)*avg_win_R - p(loss)*avg_loss_R` requires net/gross cost conventions to be explicit; do not subtract costs twice.

<a id="dep-q54"></a>

## DEP-Q54 — How should we choose thresholds without overfitting?

Freeze version 1 before evaluating its untouched period. Use chronological development/validation/test splits with purge rules for overlapping event/holding windows, and keep correlated issuer/events together as appropriate. Record all trials, including discarded thresholds and failed management variants.

Predeclare a small diagnostic set: price-only versus 1.5× volume; five-bar base versus a separately specified alternative; primary management versus a separately complete exit package; and DR versus FT under their own labels. Do not search hundreds of combinations then present the best as an independent result. Sensitivity tests include wider slippage/costs, missing top winners, constrained cash, delayed reviews and several unfillable sessions. DP11 fixes economic/operational promotion criteria and minimum evidence; there is no automatic “30 trades proves it” rule.

<a id="dep-q55"></a>

## DEP-Q55 — Which acceptance scenarios must be implemented?

Each DT scenario must become ordered input events, a fixed profile/account where needed, expected gates/orders/exposure and invariant assertions. Reuse shared T01–T40 where applicable rather than duplicating the risk engine.

| ID | Scenario | Expected result |
|---|---|---|
| DT01 | Result has zero initial gap and later valid base | Event retained; gap-only discovery cannot remove it |
| DT02 | Same result on two venues, revised attachment | One linked catalyst with receipt/revision history; no duplicate opportunity |
| DT03 | r0/g0 equal ±3%/±4% boundaries | Exact declared DR/FT/NEGATIVE/OTHER comparisons; no fuzzy tolerance |
| DT04 | Intraday release or materiality review completed late | Correct E0 and timing/late flags; no pre-review action or rebased age |
| DT05 | Holiday/special session/suspension in event window | Effective calendar; no calendar-day age or compressed missing bars |
| DT06 | Future price bars would create a better-looking base | Use only t-5 through t-1; future data cannot alter past snapshot |
| DT07 | Base depth exactly 8%, tick boundary or zero-range bar | Inclusive depth rule; valid tick math; undefined CLV rejected |
| DT08 | One base bar missing or no-print day | Unknown/ineligible interval, not synthetic tightness |
| DT09 | E0-low breach then attractive breakout | DR continuation invalidated; reset not auto-enabled |
| DT10 | Insufficient SMA/ATR history, zero baseline volume | Required feature unknown; no confirmation |
| DT11 | Confirmation closes below T or weak close-location | No signal even if intraday high exceeded T |
| DT12 | EOD volume arrives late or daily bar is corrected | Signal after actual availability; revision supersedes dependent proposal |
| DT13 | Event age E0+5, E0+6, E0+20 or E0+21 | Only declared eligible signal ages; E0+20 gets at most next-session entry |
| DT14 | Signal close/stop makes Emax lower than T | Extended/wide-risk signal rejected; no cap relaxation |
| DT15 | Next session opens above Emax then returns | Wait; enter only within live window and all gates still valid |
| DT16 | Below-T recovery, earlier low breach, missing quote interval | Recovery allowed only with observed intact invalidation and fresh data |
| DT17 | Ask qualifies exactly at T/Emax, wide spread or no offers | Inclusive price gate; capacity/quote gate can still block |
| DT18 | Two candidates and an existing manually held issuer | Serialized shared allocation; no overspend or unintended add |
| DT19 | Tick/lot/fees/cost allowances reduce quantity to zero | No order; no fractional share or overspent risk |
| DT20 | Send timeout, crash or duplicated outbox delivery | Reconcile uncertain command; no duplicate order/reservation release |
| DT21 | Partial fill, cancel race, duplicated/late trade event | Exact confirmed exposure protected; residual and costs retained |
| DT22 | Stop/GTT rejected, expires or triggers without fill | Actual protection state/incident; no fictional flat position |
| DT23 | Gap through stop and several no-buyer sessions | Actual/slippage-limited fill or unresolved marked residual; loss may exceed R0 |
| DT24 | Early close below T and SMA10/time exit also fires | One coordinated residual sell intent; all reasons logged |
| DT25 | Trailing candidate lower than old stop | Old stop retained; no loosening or R0 reset |
| DT26 | Next scheduled result, unexpected result, new event while held | Correct cutoff/new-evidence branch; holding/protection never deleted |
| DT27 | Split/tick/band change before entry or while held | Cancel/review candidate; reconcile actual position/protection separately |
| DT28 | One expired/unfilled intent, later tempting breakout | No second baseline opportunity under same event/profile |
| DT29 | Same-bar entry/stop and daily-only data | Ambiguity/conservative bounds; no precise quote-window claim |
| DT30 | Overlapping event windows, revised fundamentals, survivor-only universe | Leakage/coverage checks fail or disclose exclusions before report |
| DT31 | Feed/DB outage, split-brain or restart near expiry | Fenced recovery; new risk inhibited; expired opportunity not extended |
| DT32 | Profile edit, different exit package or volume comparator | New immutable experiment version; active attempts unchanged |

<a id="dep-q56"></a>

## DEP-Q56 — What gates control release?

| Gate | Evidence | Deliverable allowed |
|---|---|---|
| DP-G0 Scope/specification | Earlier proposed DR-comparator scope, complete proposed rule profile, data trial scope, named decision roles | Fixtures, procurement and scanner prototype |
| DP-G1 Data-qualified | Actual source samples/rights, event/price/reference coverage, reconciliation, explicit historical availability model | Credible daily signal/event study |
| DP-G2 Research/replay | Frozen complete enabled profile plus declared research account/cost/capacity assumptions, DT fixtures, chronological reports and disclosed fill limits | Reproducible simulated decisions and review workspace |
| DP-G3 Forward-observed | Unseen captured receipts, measured finality/freshness, alerts, reconciliation and incident drills | Shadow operation under actual observation clocks |
| DP-G4 Account route | Shared G4: complete 29-field account policy, broker capabilities/protection/sellability, current applicable route evidence, economic review and account adoption | Only the expressly enabled execution mode |

DP-G0 documents a research proposal, not automatic acceptance of its numeric defaults. G1 daily evidence is narrower than an exact quote-window replay. Gates are scoped to enabled capabilities; an unresolved broker choice need not block daily research.

<a id="dep-q57"></a>

## DEP-Q57 — What is the engineering backlog and delivery order?

| Package | Concrete deliverable | Shared work reused / dependencies | Indicative effort |
|---|---|---|---|
| DP-WP01 | Event/daily/reference sample audit, rights and coverage matrix | WP01–WP04; DP01/DP02/DP10 | 1–2 engineer-weeks |
| DP-WP02 | Earnings watch ledger, DR buckets, daily features and first-signal scanner | DP-WP01; shared identity/archive; DP03/DP04 | 1–2 |
| DP-WP03 | Profile compiler, gates, entry/management state machines and fixture cases | DP-WP02; shared WP07/WP12 interfaces | 1–2 |
| DP-WP04 | Cost/risk/reservation and chronological signal/portfolio replay | DP-WP03; shared WP08/WP09; DP05–DP07/DP11 | 2–3 |
| DP-WP05 | Review workspace, explanation tiles, journal and case reconstruction | DP-WP02–DP-WP04; shared WP06/WP10 | 1–2 |
| DP-WP06 | Forward capture, shadow comparison, monitoring and recovery drills | DP-WP04/DP-WP05; shared WP14; DP09/DP12 | 1–2 |

Total **7–13 engineer-weeks** is an initial estimate for this narrower research/shadow scope from a minimal code base, with regular research review and available sample data. It excludes vendor waits, prolonged market observation, complete autonomous broker work and the other EP variants. The original 29–50-week estimate covers a broader system; these ranges are alternative scopes with substantial shared work, not numbers to add. Broker execution remains shared WP11 and account-dependent qualification.

First sprint: obtain representative releases/no-gap events/daily data, pin identity/calendar/adjustment conventions, implement pure feature fixtures, and produce one reproducible synthetic case plus a small reviewed real-event sample. Do not spend that sprint on an order button before data access and definitions are usable.

<a id="dep-q58"></a>

## DEP-Q58 — Which decisions still need answers?

The [twelve delayed-EP decisions](06-evidence-and-decisions.md#open-decisions) specify owner roles, proposed answer, blocking gate and closure evidence. Most urgent: qualified event/daily history and rights; materiality rubric; research-profile acceptance; risk/cost/liquidity assumptions; and a measured availability model.

The user's delayed-EP focus is known. Quiet-response-first was this plan's earlier proposal; the newly supplied sources support prioritizing post-reaction continuation instead. Exact thresholds, source subscriptions, account capital, account risk, broker and deployment preferences are not supplied by that focus. Proceed with documentation/fixtures/per-share studies while independent decisions are gathered; block only dependent claims/actions. No source default becomes an adopted live setting through a Markdown edit.

<a id="dep-q59"></a>

## DEP-Q59 — What is already answered, and what remains unproven?

| Topic | Answer available now | Remaining evidence |
|---|---|---|
| Discovery | Track all actual earnings, no initial gap requirement | Provider coverage/rights/receipt fidelity |
| Classification | Separate DR, FT, PB, FR; exact proposed DR bucket | Bucket robustness and economic usefulness |
| Confirmation/entry/stop | Five-bar base, daily confirmation, bounded next-session entry, structural stop | Threshold validation and executable fill calibration |
| Management | Full proposed daily package, expiry, disabled add/re-entry branches | Cost/tail sensitivity and alternative-package comparison |
| Automation | Shared contracts, deterministic evaluators, immutable versions and coordinated execution | Working implementation, operational performance and broker capability |
| Risk–reward | Definition and fair comparison protocol | No measured expectancy, win rate, return or superiority claim |

Local sources support the family concept and fresh-attempt discipline but leave many formulas open. This plan supplies testable proposals; it does not convert source anecdotes into statistical results.

<a id="dep-q60"></a>

## DEP-Q60 — What counts as implementation complete?

Every enabled rule has code/fixture/source/version links; required data are qualified; the 60-question traceability map is current; the selected research/account profile is complete; decisions and fills reconstruct from immutable snapshots; chronological and forward differences are explained; orders/exposure reconcile through fault cases; and measured results meet predeclared release criteria.

For a research release, completion means a working reproducible study/workspace with explicit execution limits. For actual orders it additionally means DP-G4 evidence. A green documentation validator, attractive historical chart or compiled JSON file alone establishes none of those implementation outcomes.
