# TradeTM earnings masterclass: notes and Indian implementation

Reviewed 9 November 2026. Source: [How to Trade Earnings — The Complete Earnings Trading Masterclass](https://www.youtube.com/watch?v=oE3m5JR-9T0), TradeTM, published 31 July 2026 according to public YouTube metadata; duration 1:26:40. This is primarily a **Day-0 simulated execution workshop**, not a complete delayed daily-entry specification.

## Retrieved evidence

| Item | Record |
|---|---|
| English | [Timestamped transcript](sources/additional-videos/oE3m5JR-9T0/transcript.md), [1,116 segments](sources/additional-videos/oE3m5JR-9T0/captions.json) |
| Hindi | [Timestamped transcript](sources/additional-videos/oE3m5JR-9T0/transcript.hi.md), [1,116 segments](sources/additional-videos/oE3m5JR-9T0/captions.hi.json) |
| Metadata/provenance | [Video metadata](sources/additional-videos/oE3m5JR-9T0/video.json), [source manifest](sources/additional-videos/manifest.json), [observation map](sources/additional-videos/oE3m5JR-9T0/observations.json) |

YouTube labels both retrieved tracks non-generated. That label does not certify translation or factual accuracy. The complete English track was read; selected Hindi intervals were checked for ambiguous terminology/numbers. Audio and chart visuals were not independently inspected. Public playback is available; embedding is disabled, explaining the failed oEmbed lookup. Public watch-page metadata supplied the title/channel/date instead.

Both tracks' final cue ends about 1.199 seconds beyond the public metadata's integer duration. The raw timing is preserved and the discrepancy is recorded in the manifest; it is not silently trimmed or treated as precision timing evidence.

Use actual caption times below rather than assuming the publisher's chapter headings precisely locate each trading decision. Names, replay-session date, prices and order fills remain unverified without the chart/source records. This channel matches the repository's existing [MC](../../videos/ep-masterclass/meta.json) and [DD](../../videos/ep-unfiltered-deep-dive/meta.json) sources; another lesson is not independent performance validation.

## Concise source observations and engineering consequences

Observation labels are short paraphrases. The implementation column is our proposed system design, not a claim that the speaker supplied a complete algorithm. Timestamp ranges are evidence windows, not necessarily chapter boundaries.

| ID | Source observation / evidence | Proposed implementation consequence |
|---|---|---|
| <a id="tm-o01"></a>TM-O01 | Context before shortlist. [0:41–4:40](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=41) | Save the complete discovery population, applicable context and rejection reasons. Separate ordinary growth from one-off/sign-transition distortions. A reviewed shortlist is a dated decision snapshot, not a timeless list of attractive names. |
| <a id="tm-o02"></a>TM-O02 | Attention is constrained. [4:56–7:40](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=296) | Make screen/readiness slots and simultaneous working orders configurable by operator capacity. Keep the backend event archive broader than the displayed execution queue; measure capacity skips instead of deleting them. |
| <a id="tm-o03"></a>TM-O03 | Prefer an observable anchor. [8:00–10:00](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=480) | Store anchor bar/level, confirming evidence, trigger, invalidation, maximum fill and their availability times. Implement green-pause/red-reclaim alternatives separately. A later daily structure requires its own grammar, not rescaled minute thresholds. |
| <a id="tm-o04"></a>TM-O04 | Retire stale entry triggers. [17:16–18:21](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=1036) | Define the adverse move/age that invalidates an unfilled proposal, then cancel and reconcile. A late fill is real exposure. A fresh structure requires a new decision, without resetting parent-event costs or loss allowance. |
| <a id="tm-o05"></a>TM-O05 | Minute volume adds limited context. [21:41–22:38](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=1301) | Distinguish event-day activity, intraminute volume and consolidation dryness. Test each feature at its proper clock. This does not remove the other sources' daily RVOL experiments or authorize full-day volume before close. |
| <a id="tm-o06"></a>TM-O06 | A fixed-stop alternative appears. [23:00–23:15](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=1380) | Treat fixed-percent and structural-stop approaches as different complete variants. Precompute both when studying them; do not silently substitute a percentage inside a structural invalidation to make sizing convenient. |
| <a id="tm-o07"></a>TM-O07 | Raise protection at invalidation. [29:40–33:25](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=1780) | A stop revision needs its own observed bar/level, buffer, quantity and rationale. Keep desired stop separate from broker-accepted working protection. Specify modify/cancel/replace and unknown-state behaviour. |
| <a id="tm-o08"></a>TM-O08 | Avoid premature cost stops. [36:30–37:49](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=2190) | Define the evidence needed before tightening and the required room for a pullback. Compare stop packages on identical entries. The prior Hindi longer-hold method and this fast intraday package must retain separate IDs. |
| <a id="tm-o09"></a>TM-O09 | Opposite-direction setups are discussed. [45:00–47:20](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=2700) | A direction change needs a fresh intent, reconciled prior exposure and the appropriate product/route capability. Retain shared issuer/event risk. Bearish research does not automatically enable a short order. |
| <a id="tm-o10"></a>TM-O10 | Tightness alone is insufficient. [50:10–51:50](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=3010) | Annotate pre-base impulse, location, overlap, contraction and confirmation separately. Build blinded examples of strong/weak/uncertain structure before choosing a deterministic detector. Do not infer buyer identity from candle shape. |
| <a id="tm-o11"></a>TM-O11 | Adds change average entry. [52:34–57:35](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=3154) | Model tranches, fills and stops explicitly. Recompute combined cash, issuer/event/theme exposure, lifetime loss and current-mark stress before reserving an add. Do not make pyramiding default merely because a core stop reaches cost. |
| <a id="tm-o12"></a>TM-O12 | Exits depend on objective. [59:10–60:50](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=3550) | Freeze velocity/hybrid/longer-hold management before entry. Complete partial fractions, integer rounding, trail, terminal exit, carry and incident branches. A speaker's discretionary adjustment does not fill those missing policy values. |
| <a id="tm-o13"></a>TM-O13 | Practice targets are proposed. [61:00–61:35](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=3660) | Classify utilization/stop-frequency aspirations as research hypotheses. Risk reduction alone cannot prove positive net expectancy. Keep all account limits unset until explicitly supplied/adopted, including utilization and notional sizing. |
| <a id="tm-o14"></a>TM-O14 | Practice with sequential replay. [66:00–66:59](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=3960) | Advance a shared virtual clock across candidates, respecting source/bar availability and attention. A paused teaching replay does not measure live reaction time, broker latency, liquidity or actual fills. |
| <a id="tm-o15"></a>TM-O15 | Gaps also ration attention. [68:35–69:58](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=4115) | Keep a broad results ledger and a separate capacity-limited Day-0 queue. Do not apply a Day-0 attention filter to delayed-EP discovery. Record non-gap opportunities and selected threshold variants for coverage comparisons. |
| <a id="tm-o16"></a>TM-O16 | Outcome statistics are anecdotal. [71:00–72:48](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=4260) | Require dated fills, costs, a frozen scratch band, R0 convention and reconciled denominators. Distinguish positive exits, cost exits and large winners. The reported percentages are not adopted benchmarks or evidence of a guaranteed return. |
| <a id="tm-o17"></a>TM-O17 | Later setups remain possible. [80:40–83:35](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=4840) | Separate late intraday continuation from multi-session delayed EP. A timeframe switch changes bar availability and indicator semantics; specify it prospectively. Retain event identity, earlier attempts and costs across those changes. |
| <a id="tm-o18"></a>TM-O18 | Tightening needs supporting progress. [85:00–86:40](https://www.youtube.com/watch?v=oE3m5JR-9T0&t=5100) | Encode confirmation and invalidation conditions; keep uncertainty explicit. A desired cost stop cannot promise zero loss through spread, fees, gaps or missing liquidity. Do not turn ambiguous source size/percentage statements into portfolio defaults. |

## What transfers to the Indian delayed-EP plan

This lesson already uses Indian trading examples. The work here is to turn discretionary replay into testable software contracts. Keep the [Indian source-informed draft](source-informed-profile.json) as V04/V05 research; this video does not supply its missing daily base duration, depth, expiry or complete holding grammar.

Transfer the shared controls: evidence before action, explicit entry/invalidation, current capacity, original event accounting, conditional stop revisions, reconciled actual exposure, versioned management and replay without future knowledge. Reuse [the risk ledger](../06-execution-and-risk.md) and [synchronization contract](../05-orchestration-and-sync.md).

Do **not** transfer minute-entry stop examples to a daily swing, equate intraday indicator periods with daily periods, inherit a small-screen shortlist as the historical universe, or replace a complete trade policy with an aspiration to become risk-free quickly. The Hindi stop-width discussion, Stockbee delayed setups and this Day-0 workshop remain separately attributed.

For actual Indian routing, use the effective session/phase, auction finality, tick/lot, bands, eligibility, delivery/authorization and broker protection capability already required in [the Indian adaptation](10-indian-market-adaptation.md). Source mentions of an indicative pre-open quote are not proof of a final opening price. Numerical quote/stop buffers must scale with the chosen tick, size and fill model; no universal rupee buffer is inferred.

The short examples require a qualified directional route and cannot inherit long-only permissions. Partial exits and stop replacements must share one residual-exposure coordinator. A screen removal or teaching-replay assumption must never cancel real position management.

## Original risk example: why cost and current risk differ

These synthetic numbers illustrate the ledger design, not a source trade or an account allocation:

| Action/state | Quantity | Entry | Result |
|---|---:|---:|---|
| Initial long | 100 | ₹100 | With stop ₹98, gross original price risk is ₹200 |
| Add | 100 | ₹104 | Combined entry is ₹102 for 200 shares |
| Combined stop ₹102, current mark ₹104 | 200 | ₹102 average | Gross lifetime entry loss at that stop is zero; current-mark downside is ₹400 before costs/slippage |
| Unfillable stop, later executable price ₹99 | 200 | ₹102 average | Gross lifetime loss is ₹600 before costs |

Therefore, a pyramid proposal must pass original-entry loss, current-equity stress, costs and liquidity separately. Preserve tranche R0 and a common parent-event INR budget. A paper gain cannot automatically replenish the event allowance or prove that increasing size is safe.

## Specification gaps and next implementation work

| Decision | Required closure |
|---|---|
| DP03 / DP04 | Outcome-blinded labels and exact grammar for demand, weakness, anchor, pause and confirmation; choose one entry/stop variant and its expiry |
| DP05 / DP06 | Attention/capacity limits versus order-size capacity; account cash, risk, stress and shared event budgets |
| DP07 | Complete management versions, objective selection, partial rounding, stop-revision evidence and carry/final exits |
| DP08 / DP09 | Verified submit/modify/cancel/protection lifecycle, partial fills, live timing and recovery rather than replay assumptions |
| DP11 | Reconstructable net outcomes, comparable denominators and predeclared economic/operational acceptance criteria |

Immediate useful build work: add an evidence-backed anchor/stop-revision form, observation labels and replay fixtures to the existing candidate workspace; extend tranche accounting; benchmark multi-candidate review timing. None of this requires enabling a new broker route or changing an existing account policy.

## Additional planned acceptance scenarios

| ID | Scenario | Expected result |
|---|---|---|
| MT01 | Day-0 minute rule offered to a daily delayed variant | Compiler requires a separate complete version; no silent transfer |
| MT02 | Entry becomes invalid while cancellation races a partial fill | Reconcile real residual, protection and reservation; no assumed cancellation |
| MT03 | Stopped-out long followed by a short/re-entry proposal | New directional capability and intent; prior costs/exposure/event allowance retained |
| MT04 | Core plus add reaches cost on average but increases mark-to-stop loss | Combined current-equity stress/capacity can reject the add despite gross breakeven |
| MT05 | Stop moved to cost, exit gaps or remains unfilled | Actual fill/residual and net costs retained; no zero-loss guarantee |
| MT06 | Six displayed candidates but other eligible earnings events exist | Attention selection recorded; full population still available to delayed research |
| MT07 | Paused replay, delayed bar, timeframe switch and retrospective anchor | Causal evidence times retained; no simulated fill before signal/order availability |
| MT08 | Win-rate/scratch/return statements use incompatible definitions | Report remains unvalidated until denominators, costs and outcome labels reconcile |

These are planned trading-engine cases. Documentation/source-integrity checks do not constitute execution of MT01–MT08.
