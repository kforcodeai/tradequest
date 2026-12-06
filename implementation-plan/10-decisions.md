# Decision and unanswered-question register

All 40 decisions below are **open for implementation**. Proposed answers make the work concrete; they do not claim user approval or substitute for evidence. Engineering can proceed with offline fixtures and data qualification without waiting for every account choice. Gates G0–G4 are defined in the [roadmap](09-delivery-roadmap.md). Owner abbreviations are in [architecture](02-architecture.md).

Resolve D01–D08 and D36 first for product/data feasibility; resolve D11–D27 for a reproducible first playbook; resolve D10 and D28–D39 as applicable before any actual account route. A required unanswered decision blocks its dependent feature, not unrelated documentation or research.

To close a decision, append selected answer, decision-maker, decision time, evidence references, affected versions and revisit trigger to the JSON record. Change status to `DECIDED` only after those fields exist. Keep unselected alternatives and the reason for rejecting them.

<a id="d01"></a>

## D01 — Operating mode

**Question:** Is the target research, alerts, human-confirmed orders or autonomous execution?

**Proposed answer:** Start research and supervised decision support; execution is a later separately enabled milestone.

**Owner:** Product owner + AO. **Blocks:** G0/G4. **Status:** OPEN.

**Closure evidence:** Written scope, allowed actions and excluded actions; do not infer trading authorization from this planning request.

<a id="d02"></a>

## D02 — Market scope

**Question:** Which venues, series and instruments are in the first release?

**Proposed answer:** Long Indian cash equities; implement one venue execution route first while preserving both-venue evidence and identity. Select that venue explicitly.

**Owner:** AO + QR. **Blocks:** G0. **Status:** OPEN.

**Closure evidence:** Named universe and exclusions; test dual listings, SME/illiquid segments and special auctions separately.

<a id="d03"></a>

## D03 — Mandate and attention

**Question:** Which account, capital, monitoring hours and human decisions are available?

**Proposed answer:** Account-specific mandate; record monitoring capacity and operator coverage. No account values supplied.

**Owner:** AO + OP. **Blocks:** G2/G4. **Status:** OPEN.

**Closure evidence:** Completed mandate and escalation roster; demonstrate behaviour when operator unavailable.

<a id="d04"></a>

## D04 — Filings access

**Question:** Which licensed source provides original announcements, revisions and usable timestamps?

**Proposed answer:** Qualify exchange/distributor corporate feed; preserve original attachments; use calendars only for discovery.

**Owner:** DE. **Blocks:** G1. **Status:** OPEN.

**Closure evidence:** Sample ingestion plus official reconciliation, revision coverage, delivery semantics and agreement.

<a id="d05"></a>

## D05 — Historical market data

**Question:** Can we obtain comparable daily/minute/auction data and inactive listings for the study horizon?

**Proposed answer:** Trial at least one permitted historical source; separate adjusted and executable raw prices.

**Owner:** DE + QR. **Blocks:** G1. **Status:** OPEN.

**Closure evidence:** Coverage matrix and mismatch report; documented limits for unavailable tick/depth/receipts.

<a id="d06"></a>

## D06 — Live market feed

**Question:** Does the selected feed expose auction finality, reliable completed bars, spread/depth and reconnect gaps?

**Proposed answer:** Measure a full-universe discovery stream and rich subscriptions for active candidates; no auction finality inferred from the clock.

**Owner:** DE + BE. **Blocks:** G3/G4. **Status:** OPEN.

**Closure evidence:** Captured session, timestamps, packet semantics, limits and failover behaviour; supported no-auction path.

<a id="d07"></a>

## D07 — Reference data

**Question:** Who supplies historical and current identity, eligibility, bands, ticks and session rules?

**Proposed answer:** Effective-dated exchange reference service with separate broker restrictions.

**Owner:** DE. **Blocks:** G1/G4. **Status:** OPEN.

**Closure evidence:** Unique identity joins; special-session and rule-change fixtures; historical status availability assessed.

<a id="d08"></a>

## D08 — Data rights

**Question:** Which automated-use, storage, model-processing and display rights are granted?

**Proposed answer:** Obtain explicit entitlement for intended use; retain license tags and avoid redistributing raw data by default.

**Owner:** Product owner. **Blocks:** G1. **Status:** OPEN.

**Closure evidence:** Recorded supplier terms for research, non-display, retention, derived data, export and cloud use.

<a id="d09"></a>

## D09 — Freshness and service budgets

**Question:** What stale-data cutoffs, polling cadence and processing deadline are tolerable per input?

**Proposed answer:** Measure first; distinguish price age from transport health and static reference validity. Set per-phase thresholds in policy.

**Owner:** DE + BE + QR. **Blocks:** G3/G4. **Status:** OPEN.

**Closure evidence:** Latency distribution on burst sessions; outage tests and no trade with stale required inputs.

<a id="d10"></a>

## D10 — Broker route

**Question:** Which broker/account/product/API route is supported and applicable?

**Proposed answer:** Choose one after capability and current framework review; use a simulator until route is verified.

**Owner:** AO + BE. **Blocks:** G4. **Status:** OPEN.

**Closure evidence:** Documented capability matrix, authentication/network/identification requirements and controlled verification evidence.

<a id="d11"></a>

## D11 — Entry variant

**Question:** Which complete entry variant is first?

**Proposed answer:** Following the user's delayed-EP focus and newly supplied Hindi/Stockbee sources, prioritize V04 post-reaction continuation; keep V05 pullbacks distinct. `DEP-POST-REACTION-IN-DRAFT-1` records unresolved entry/stop/expiry/management choices and cannot compile for execution. Preserve earlier `DEP-DR-BASE-1` / V09 and its management as a quiet-response comparator. The focus is selected; exact profile adoption and validation remain open. See the [source-informed Indian adaptation](delayed-ep/10-indian-market-adaptation.md).

**Owner:** QR + AO. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Signed research manifest with source claims, required inputs and all branches; no source conflict unresolved inside one variant.

<a id="d12"></a>

## D12 — Management package

**Question:** Which stop, trail, partial, carry and terminal-exit package accompanies each entry?

**Proposed answer:** Compare fast/reclaim/wider hold as independent versions; undefined hybrid remains disabled.

**Owner:** QR + AO. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Complete state transitions including flat/no-follow-through scenarios and residual quantity rules.

<a id="d13"></a>

## D13 — Season state

**Question:** What does worked mean, which population/window is used, and how does it affect permission?

**Proposed answer:** W1.5 ten-matured-event definition is one experiment; compare Q187 separately. No automatic anticipation permission.

**Owner:** QR. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Definition, maturity calendar, same-time tie order, missing outcomes and minimum sample tested.

<a id="d14"></a>

## D14 — Market permission

**Question:** Which regime features gate which variants; what happens when readings conflict or are missing?

**Proposed answer:** One decision table with explicit precedence; do not invent an index gate from MC.

**Owner:** QR + AO. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Versioned formula/universe/windows and downgrade actions for new versus existing risk.

<a id="d15"></a>

## D15 — Neglect and attention

**Question:** Can reviewers identify neglect consistently, and which measurable components are valid?

**Proposed answer:** Human rubric and blind annotations before automated classification; separate popularity from price consolidation.

**Owner:** QR. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Annotated set, disagreement log, rubric version and unknown/short-history cases.

<a id="d16"></a>

## D16 — Trend and extension

**Question:** What exactly are steep, mild, strong and extended?

**Proposed answer:** Record pre-event returns and volatility-normalized distances; freeze windows and test thresholds without outcome selection.

**Owner:** QR. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Feature formulas, threshold trials and abstention at missing or zero-volatility denominators.

<a id="d17"></a>

## D17 — Structure and indicators

**Question:** How are bases, pivots, ATH, overhead room and MAs computed causally?

**Proposed answer:** Explicit lookbacks, SMA/EMA/timeframe/warm-up; reviewed structure first; delayed pivot confirmation recorded.

**Owner:** QR + BE. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Golden feature cases, cross-listing/adjustment checks and no future pivot leakage.

<a id="d18"></a>

## D18 — Trigger geometry

**Question:** What pause, red-bar, doji, failed-breakdown and reclaim conditions create a signal?

**Proposed answer:** Finite-state completed-bar rules first; exact counts, range/depth, trigger offset and valid stop anchor are required.

**Owner:** QR + BE. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Positive, boundary and reject fixtures for every permitted opening path.

<a id="d19"></a>

## D19 — Entry order policy

**Question:** Which conditional mechanism, maximum fill, expiry and cancellation conditions are used?

**Proposed answer:** Size at maximum fill; distinguish broker-resting triggers from software triggers; no chase after expiry.

**Owner:** AO + BE + QR. **Blocks:** G2/G4. **Status:** OPEN.

**Closure evidence:** Tick-valid geometry, supported session/order type and stale-signal/cancel-race tests.

<a id="d20"></a>

## D20 — Bias and objectives

**Question:** How does a human choose a package and record conviction without retrospective changes?

**Proposed answer:** Dated evidence statement plus immutable package selection; bias cannot override hard risk or required evidence.

**Owner:** QR + OP. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Reviewed example cards, versioned decisions and stale-approval handling.

<a id="d21"></a>

## D21 — Trail and adds

**Question:** Which event moves protection and how is a pyramid authorized?

**Proposed answer:** Explicit fast/reclaim/time variants; monotonic long stop under normal management; adds return through allocation.

**Owner:** QR + BE. **Blocks:** G2/G4. **Status:** OPEN.

**Closure evidence:** Reclaim availability, modify rejection and aggregate-tranche risk fixtures; no stop raised solely to finance an add.

<a id="d22"></a>

## D22 — Carry and final exits

**Question:** When may exposure cross the close, and what ends a stalled or profitable hold?

**Proposed answer:** Pre-entry carry branch plus funding/stress/protection; choose provisional-cutoff versus completed-close/next-fill logic.

**Owner:** AO + QR. **Blocks:** G2/G4. **Status:** OPEN.

**Closure evidence:** Weekend, CAS, gap, daily-MA/time exit and unfilled liquidation cases.

<a id="d23"></a>

## D23 — Family setups

**Question:** What defines follow-through, pullback, immediate reset, late surge and expiry?

**Proposed answer:** Separate structure state machines with shared event budgets; a low breach can invalidate continuation but enable reset review.

**Owner:** QR. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Causal boundaries, timing/depth thresholds and new-event/old-position cases.

<a id="d24"></a>

## D24 — Ranking and allocation

**Question:** How do evening, opening and family candidates compete, including simultaneous triggers?

**Proposed answer:** One context/capacity/catalyst/gap/stable-ID ranker experiment; define batch timing and optional family time priority.

**Owner:** QR + BE. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Portfolio contention replay, unknown-feature policy and deterministic ties without future signals.

<a id="d25"></a>

## D25 — Account risk values

**Question:** What NAV base, attempt/event/issuer/theme/portfolio/drawdown/cash limits are authorized?

**Proposed answer:** Leave numeric mandate values unset until AO selects them; compile all required limits and include working orders.

**Owner:** AO. **Blocks:** G2/G4. **Status:** OPEN.

**Closure evidence:** All relevant register fields complete with units, effective dates, scenario references and risk-base reconciliation.

<a id="d26"></a>

## D26 — Liquidity and stress

**Question:** What participation, spread, impact and stressed liquidation limits fit intended quantity?

**Proposed answer:** Estimate ordinary and adverse capacity separately; multi-session joint shocks from marks and entry; no cap-to-band loss assumption.

**Owner:** QR + AO. **Blocks:** G2/G4. **Status:** OPEN.

**Closure evidence:** Empirical cost/capacity curves, no-buyer scenarios, minimum executable quantity and sensitivity report.

<a id="d27"></a>

## D27 — Costs and accounting

**Question:** What are effective broker/statutory charges and treatment of account cash flows/tax reserves?

**Proposed answer:** Version quantity-dependent fees; reconcile contract notes; keep income tax/account treatment separate from strategy transaction costs.

**Owner:** AO + BE. **Blocks:** G2/G4. **Status:** OPEN.

**Closure evidence:** Actual tariff schedule, fee rounding examples and ledger/contract-note reconciliation.

<a id="d28"></a>

## D28 — Protection capability

**Question:** Which protection works after partial fills and across phase/day transitions?

**Proposed answer:** Verify broker-specific stop/conditional behaviour and delivery authorization; maintain desired versus working protection separately.

**Owner:** BE + OP. **Blocks:** G4. **Status:** OPEN.

**Closure evidence:** Controlled order lifecycle evidence; rejected/triggered-unfilled/expired stop and oversell prevention tests.

<a id="d29"></a>

## D29 — Unknown-order incidents

**Question:** How are timeout, failed protection, cancel/fill races and broker outages handled?

**Proposed answer:** Inhibit new risk, retain valid protection, query before retry, reduce verified residual exposure through declared route.

**Owner:** BE + OP + AO. **Blocks:** G4. **Status:** OPEN.

**Closure evidence:** Fault-injection and operator drill; no duplicate send or double exit; recovery ownership proved.

<a id="d30"></a>

## D30 — Event and inventory accounting

**Question:** How do attempts, adds, gains, partial sales, next results and manual trades affect budgets and deliverability?

**Proposed answer:** Frozen event rupee budget; no default replenishment by gains; explicit add count; import all account exposure.

**Owner:** AO + QR + BE. **Blocks:** G2/G4. **Status:** OPEN.

**Closure evidence:** Cross-venue issuer totals, settlement/sell authorization and event rollover reconciliation.

<a id="d31"></a>

## D31 — Human labels and case truth

**Question:** Which examples can be independently reconstructed and used as ground truth?

**Proposed answer:** Source-only examples retain uncertainty; build adjudicated point-in-time labels from actual records.

**Owner:** QR. **Blocks:** G1/G2. **Status:** OPEN.

**Closure evidence:** Case provenance and ambiguous chart/date ledger; blind labeling protocol and agreement measurements.

<a id="d32"></a>

## D32 — Financial extraction

**Question:** Which fields can be accepted automatically and which require review?

**Proposed answer:** Structured extraction then PDF/OCR, with schema/arithmetic checks and per-field evidence; LLM proposes only.

**Owner:** DE + QR. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Stratified gold set, held-out field/error report, unit/period/sector cases and calibrated review thresholds.

<a id="d33"></a>

## D33 — Quality release criteria

**Question:** What exact data coverage/error/latency thresholds are acceptable for each use?

**Proposed answer:** Zero tolerated risk-invariant violations in required fixtures; empirical numeric quality targets selected before holdout evaluation.

**Owner:** DE + QR + BE. **Blocks:** G2/G3. **Status:** OPEN.

**Closure evidence:** Acceptance matrix with denominators, tolerances, missingness, sign-off and a measured result rather than aspirational accuracy.

<a id="d34"></a>

## D34 — Study design

**Question:** Which cohorts, horizons, splits and fill/availability models will be evaluated?

**Proposed answer:** All-discovered opportunities; chronological evaluation with overlapping labels/holdings controlled; costs and capacity included.

**Owner:** QR. **Blocks:** G2. **Status:** OPEN.

**Closure evidence:** Frozen manifests, all-trial log, independent evaluation and adverse fill scenarios.

<a id="d35"></a>

## D35 — Promotion evidence

**Question:** What would justify moving research to shadow or limited live operation?

**Proposed answer:** Separate completeness, economic evidence, observed execution and account mandate gates; no fixed trade-count shortcut.

**Owner:** AO + QR + BE. **Blocks:** G3/G4. **Status:** OPEN.

**Closure evidence:** Reproducible evaluation, uncertainty/tail analysis, forward reconciliation and verified broker controls.

<a id="d36"></a>

## D36 — Budget and feasibility

**Question:** What engineering, license, hosting and review budget is available?

**Proposed answer:** Time-box data feasibility first; use quote-based recurring cost model and phase estimates, then revise scope deliberately.

**Owner:** Product owner + AO. **Blocks:** G0/G1. **Status:** OPEN.

**Closure evidence:** Budget ceiling, vendor quotes, staffing/availability and accepted cost-to-benefit uncertainty.

<a id="d37"></a>

## D37 — Deployment and recovery

**Question:** Where will it run and what availability/recovery targets are required?

**Proposed answer:** Local research first; isolated runtime and a fenced single account executor for observed/live stages; choose host after measurements.

**Owner:** BE + OP. **Blocks:** G3/G4. **Status:** OPEN.

**Closure evidence:** Restore/restart drill, backup plan, failover fencing, time sync and incident-path availability.

<a id="d38"></a>

## D38 — Security and retention

**Question:** Who may see account data, edit policy, approve decisions and access data exports?

**Proposed answer:** Least privilege, secret store, authenticated UI, audit trail, separate research/live credentials and license-aware retention.

**Owner:** AO + BE. **Blocks:** G3/G4. **Status:** OPEN.

**Closure evidence:** Access matrix, credential rotation, retention schedule, malicious-document tests and no secrets in logs.

<a id="d39"></a>

## D39 — Operational ownership

**Question:** Who watches alerts, reconciles every session and handles degraded mode?

**Proposed answer:** Named operator/on-call coverage; incident priorities, runbooks, daily reconciliation and no-new-risk health gates.

**Owner:** OP + AO. **Blocks:** G3/G4. **Status:** OPEN.

**Closure evidence:** Successful failure drills, acknowledgment routing, escalation and reopen checklist.

<a id="d40"></a>

## D40 — Knowledge and change governance

**Question:** How do upstream edits, source conflicts and policy versions remain synchronized?

**Proposed answer:** Hash source snapshots, validate W/checklist/policy coverage, append decisions and regenerate documentation; policy activation is separate.

**Owner:** BE + QR. **Blocks:** G0 onward. **Status:** OPEN.

**Closure evidence:** Coverage checks pass; source drift visible; changes cannot mutate existing attempts or silently adopt prose defaults.

