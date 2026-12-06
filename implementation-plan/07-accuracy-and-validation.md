# Accuracy, feasibility evidence and acceptance

Accuracy has several meanings here: source fidelity, identity/timestamp correctness, numerical calculation, event/technical classification, execution reconstruction and economic prediction. Report them separately. A high extraction accuracy does not imply a profitable strategy, and a structurally valid citation does not prove the cited claim.

## Evidence ladder

1. **Specified:** formulas, required inputs, clocks, failure branches and owners exist.
2. **Data-qualified:** representative raw data passes completeness, identity, timing and comparability checks.
3. **Replay-verified:** deterministic decisions and simulated account transitions reproduce from a manifest; fill limitations disclosed.
4. **Forward-observed:** actual receipts, latency, candidate decisions and account simulations reconcile over unseen sessions.
5. **Execution-verified:** exact account/broker route demonstrates capability and recovery under a separately authorized test plan.
6. **Promoted:** account owner adopts a complete policy after reviewing economic and operational evidence.

These are independent dimensions as well as gates. No fixed number of trades moves a policy automatically from one to the next.

## Data and extraction evaluation

Build an adjudicated gold set stratified by issuer/sector, PDF versus XBRL, scanned quality, units, negative/zero earnings, changed share count, consolidated/standalone, revised filings and quarter/YTD ambiguity. Proposed starting sample: 200 filings with at least two reporting periods per relevant comparison; increase until each important error class is represented. This is a test-design estimate, not a statistical assurance.

Measure identity exact match, numeric value/unit/period/basis exact match, material-field error rate, event-timing classification precision/recall, revision detection, reviewer corrections and abstention. Report denominators, coverage and uncertainty. Evaluate both all records and automatically accepted records; a system that sends everything to review is not “100% accurate automation.” A model's self-reported confidence is not calibrated accuracy.

Require evidence spans/page/table cells for accepted financial facts. Numerical checks include unit scaling, total/subtotal reconciliations where applicable, EPS/share bridge, comparable reporting scope and explicit undefined growth. Do not require an industrial accounting equation of a bank. OCR and LLM outputs remain draft until deterministic validation and the selected D32 review policy pass.

For technical context, blind reviewers to future prices, record disagreement and the label's availability time. Compare subjective labels with transparent feature-based alternatives; retain an unknown class. Do not optimize the rubric on memorable source winners and call it independent validation.

## Research design

Freeze discovery population before outcomes: all qualifying gaps for each variant, actual earnings events, price-only candidates, during-session and delayed reactions, failures, rejections and unavailable data. Report coverage/exclusions by date and sector. Current survivors cannot stand in for the historical universe.

Use chronological training/validation/test periods. Purge overlaps from lookbacks, outcome horizons and holding periods; define the boundary rule before running trials. Keep a later untouched period and register every threshold/ranker/management trial, including discarded variants. Cluster uncertainty by event/date/sector where appropriate; correlated attempts are not independent observations.

Report opportunity, attempt, event and portfolio performance separately. Include costs, slippage, partial/unfilled orders, idle cash, reserved cash, drawdown/time underwater, capital time, capacity skips, MAE/MFE and exits still unresolved. Freeze a scratch band and R0 convention. Include missing-largest-winners, worse fills, no-big-winner season and no-buyer multi-session sensitivity. Do not annualize a selected set of chart winners as account CAGR.

## Fill and timing models

- With daily bars, study event response/context only; do not infer a minute entry.
- With minute OHLC, an interval touching both trigger and stop has unknown path. Use conservative admissible-path bounds or flag ambiguous; never select the profitable ordering. Require order activation latency and avoid fills earlier in the bar than submission.
- Tick or quote observations improve chronology but still do not establish queue priority, full depth or guaranteed fill. Model participation/depth and conservative impact; report assumptions.
- Auction replay requires auction participation, final price and applicable order constraints. A candle open alone is not a verified auction fill model.
- Close-based features cannot trade at that already-observed close. Revisions and historical receipt proxies are versioned assumptions.

Compare live-observed and replay decisions on identical captured inputs. Any difference must be explained by the adapter/fill model, not different rule implementations.

## Acceptance scenario catalogue

Each scenario below becomes an implementation fixture with initial state, ordered events, policy/data versions, expected decision/reason, ending orders/exposure and invariant assertions. They are planned tests, not tests already run against a trading application.

| ID | Scenario | Required result |
|---|---|---|
| T01 | Same symbol/look-alike company, dual venue, token remap | Unique listing identity; ambiguous input quarantined; issuer exposure aggregated |
| T02 | Two meeting schedules, reschedule and canceled meeting | Discovery history preserved; only actual received result verifies event |
| T03 | Friday/weekend/midnight release plus holiday/special Sunday session | First applicable response resolved from dated profile; no weekday shortcut |
| T04 | Same attachment on two exchanges with different publication times | One catalyst evidence group, both receipts retained; no double attempt |
| T05 | Revised filing changes a material fact after evening review | New revision and downstream refresh; original decision unchanged |
| T06 | Split/dividend/rights/reference-price adjustment | Mechanical gap excluded/flagged under explicit basis; no false earnings label |
| T07 | Delisted/suspended/newly listed issuer missing history | Universe omissions and unavailable features explicit; no survivor-only sampling |
| T08 | Indicative gap qualifies, final open does not; no auction match | Correct final/no-match path; no promotion by 09:08 clock |
| T09 | Session-specific CAS, special auction and future-effective rule | Correct date/security capabilities and cutoffs; no NSE-to-BSE inference |
| T10 | Dropped/duplicated/out-of-order feed messages, no-trade minute | Detect gaps, distinguish empty interval from disconnect, no duplicate feature effects |
| T11 | Final first-minute high arrives after the minute | Earliest decision respects receipt; no 09:15 fill using 09:16 knowledge |
| T12 | Scanner full-universe gap absent from evening list | Candidate discovered; list membership does not change qualification |
| T13 | Season Day-5 outcome still pending or revised | Excluded before maturity; count/denominator/availability reproducible |
| T14 | Breadth missing constituents or zero decliners | Coverage and undefined ratio explicit; no false positive regime |
| T15 | Zero/negative prior EPS, seasonal jump, YTD statement | Correct sign/basis/period handling; growth not mistaken for surprise |
| T16 | Bank/insurer versus industrial financial statement | Appropriate metric schema; inappropriate chain abstains |
| T17 | OCR decimal/unit error or prompt injection in a filing | Failed validation/review; no policy/tool action from document instructions |
| T18 | Unknown consensus, new listing without 200-day MA | Unknown feature; required gate blocks; optional feature not zero |
| T19 | Base/pivot needs future bars to confirm | Confirmation time delayed; historical decision never sees future pivot |
| T20 | Red/green/doji opening bar and green pause boundary | Each chosen variant follows exact grammar; unspecified branch disabled |
| T21 | Runaway beyond max fill, expired trigger, late reclaim | Skip/cancel/reconcile old entry; new structure requires new evaluation |
| T22 | Above-market plain buy limit versus conditional buy | Different simulated semantics; no accidental immediate-entry equivalence |
| T23 | Tick rounding, tiny/negative stop distance, nonlinear fees | Valid quantity fits all hard limits; invalid/non-finite inputs rejected |
| T24 | Two simultaneous candidates can each spend remaining cash | One serialized allocation; no double reservation/overspend |
| T25 | Worker crashes before send, during send, after accepted send | Recovery distinguishes definitely unsent from unknown; no blind replay |
| T26 | Duplicate partial trade and out-of-order order status | Exposure counted once; new late trade not discarded by old status |
| T27 | Cancel acknowledgement races final entry fill | Exact residual/working quantity and protection; reservation released only when resolved |
| T28 | Protective order rejected/expired or stop-limit unfilled | New risk inhibited; verified residual handled; no fabricated stop exit |
| T29 | Stop and discretionary sell race or modification fails | No duplicate full-size exits; old valid protection retained until resolved |
| T30 | Core plus add exceeds event/theme stress despite paper profit | Reduce/skip add; no forced core-stop adjustment |
| T31 | Net P&L scratch, different R0 on re-entry, costs revised | Frozen attempt denominator; event rupees reconcile; no budget reset |
| T32 | Day-trade-only loss near cutoff; final close arrives afterward | Planned exit intent; no improvised carry; no same-close look-ahead |
| T33 | Carry gap beyond stop and locked circuit for several sessions | Actual marked/unrealized risk retained; no promise to exit or 1R bound |
| T34 | Manual trade, settlement hold, authorization expired | Account discrepancy and sellability handled; no accidental short |
| T35 | Day-0 low breach and later reclaim; new result while old position open | Continuation/reset states separate; old management persists |
| T36 | Fast-cost versus reclaim on identical entries | Rules fixed in advance; compare net distributions and missed winners |
| T37 | Chronological split overlaps outcomes/holdings | Leakage excluded/purged; independent evaluation preserved |
| T38 | Remove top winners, worsen impact, constrain cash | Report economic sensitivity and capacity rather than just win rate |
| T39 | Database outage, stale clock, split-brain executor, restore | No new unsafe commands; retain protection; fenced recovery and audit continuity |
| T40 | Knowledge edit or source drift after policy activation | Coverage detects drift; active policy and past decisions unchanged |

## Release evidence and test boundaries

Unit/property tests: arithmetic, units, eligibility, causal features, state-machine invariants. Integration tests: provider parsing/cursors, DB transactions, adapter mapping and event replay. Fault/concurrency tests: T24–T29/T39. End-to-end tests: synthetic multi-day timeline plus measured representative data. Operator drills: unknown order, lost feed, unprotected residual and restore. Performance tests use measured peak message rates and cold/warm starts.

Risk-control acceptance is zero observed violations in the required fixtures and fault campaigns; that is a release gate, not a mathematical guarantee of all future behaviour. D33 sets numerical tolerances, corpus size and operational service targets before final evaluation. No accuracy/return/speed benchmark is claimed until the corresponding artifact exists.

The only executable checks delivered by this planning pass validate documentation coverage and internal references. Their results appear in [coverage](coverage.md); they must not be reported as trading-engine tests.
