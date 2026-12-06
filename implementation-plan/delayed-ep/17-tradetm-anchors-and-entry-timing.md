# Anchors and entry timing: source notes and Indian delayed-EP design

Reviewed 9 November 2026. Source: [Bar-by-Bar Analysis: How to Identify Entries That Can Turn Into Big Winners](https://www.youtube.com/watch?v=dasgSFjHIFI), TradeTM, published **5 November 2026** in public metadata; duration **1:33:03**. This is a historical chart workshop plus supplementary examples, not an audited chronological portfolio or a complete scanner.

## Retrieved evidence

Archived **1,150 English and 1,150 Hindi caption segments**, both provider-labeled non-generated: [English transcript](sources/additional-videos/dasgSFjHIFI/transcript.md), [Hindi transcript](sources/additional-videos/dasgSFjHIFI/transcript.hi.md), [raw English](sources/additional-videos/dasgSFjHIFI/captions.json), [raw Hindi](sources/additional-videos/dasgSFjHIFI/captions.hi.json), [metadata](sources/additional-videos/dasgSFjHIFI/video.json) and [observation map](sources/additional-videos/dasgSFjHIFI/observations.json).

The full available English caption text was read. Hindi checks covered the next-day delayed-EP definition, maintaining an entry through a breakdown, tight-stop discussion, unattended orders, daily MA versus intraday display, and magnitude holding. Audio, chart visuals, exact historical security/event identities, displayed levels, fills, adjustments and returns were not independently inspected. English/Hindi recognition errors include “week/weak” for wick, EP/DP variants, R/time confusion, MA percentages and a garbled fixed-stop number. Do not convert these to precise rules.

Both tracks' raw final cues end at approximately 5,584.80 seconds, +1.80 seconds versus integer metadata duration; preserve them. Public metadata succeeded after oEmbed returned 401 with embedding disabled. “Today” in supplementary examples is not anchored to upload or retrieval date. Names such as IREDA and UBL are case leads, not independently authenticated trade records. The main historical example is not assigned a canonical ticker from captions alone. Introductory highlights repeat later material rather than adding observations of new trades. This shares source lineage with earlier TradeTM/MC/DD lessons.

## Timed observations and engineering consequences

The source column paraphrases the teaching. The implementation column is our proposed design and audit, not a statement that the speaker has specified those complete rules.

| ID | Source observation / evidence | Proposed implementation or audit |
|---|---|---|
| <a id="an-o01"></a>AN-O01 | An IPO/post-Covid historical case has an unattractive initial reaction. [1:58–4:08](https://www.youtube.com/watch?v=dasgSFjHIFI&t=118) | Keep case/date/security/filing unresolved until authenticated; a poor reaction neither proves event failure nor creates a valid reset automatically. |
| <a id="an-o02"></a>AN-O02 | A negative-looking bar is examined through a possible opposite response. [4:24–6:15](https://www.youtube.com/watch?v=dasgSFjHIFI&t=264) | Register an observable scenario rather than treating every red bar as a buy; require the selected confirmation and structural failure conditions. |
| <a id="an-o03"></a>AN-O03 | An entry at a reference high is conditional on a recovery. [6:15–8:48](https://www.youtube.com/watch?v=dasgSFjHIFI&t=375) | A trigger line does not guarantee valid size, fill or protection. Distinguish condition, activation, maximum fill and actual broker order. |
| <a id="an-o04"></a>AN-O04 | Earlier response entries are weighed against farther confirmation. [8:48–11:20](https://www.youtube.com/watch?v=dasgSFjHIFI&t=528) | Freeze complete variants and compare net full-candidate outcomes and monitoring needs; neither timing nor reliability is a proven monotonic advantage. |
| <a id="an-o05"></a>AN-O05 | Intraday views show consolidation in weakness before any reversal is known. [11:20–14:12](https://www.youtube.com/watch?v=dasgSFjHIFI&t=680) | Use available bars on the declared clock and retain alternative hypotheses; no final-candle or future breakout evidence at earlier times. |
| <a id="an-o06"></a>AN-O06 | A small gap and later selling prompt reassessment of earlier entry levels. [14:12–18:45](https://www.youtube.com/watch?v=dasgSFjHIFI&t=852) | Gap alone is insufficient. A stationary confirming high can become farther from structural invalidation; requalify the proposal envelope. |
| <a id="an-o07"></a>AN-O07 | An anchor is explained using a possible demand response. [18:45–21:00](https://www.youtube.com/watch?v=dasgSFjHIFI&t=1125) | Persist named reference bars/zone, context, availability and invalidation; no universal anchor formula or measured participant identity is supplied. |
| <a id="an-o08"></a>AN-O08 | An IREDA example illustrates multiple entries and an asserted gain. [21:00–24:00](https://www.youtube.com/watch?v=dasgSFjHIFI&t=1260) | Treat identity/prices/fills/returns as unverified case leads; preserve shared issuer exposure and avoid using a selected winner as expectancy proof. |
| <a id="an-o09"></a>AN-O09 | Reference highs and earlier buying responses are compared as confirmation areas. [24:00–27:07](https://www.youtube.com/watch?v=dasgSFjHIFI&t=1440) | Define causal observables and full-candidate review. A confident narrative about unseen buyers is not a machine feature or ranking proof. |
| <a id="an-o10"></a>AN-O10 | The speaker explicitly says delayed EP can begin the next day. [27:07–28:25](https://www.youtube.com/watch?v=dasgSFjHIFI&t=1627) | Separate timing eligibility from structure/clock qualification. Next-session buying is not proven informed, nor does retail reluctance authenticate a signal. |
| <a id="an-o11"></a>AN-O11 | Entry context and risk/position-size feasibility are discussed together. [28:25–32:26](https://www.youtube.com/watch?v=dasgSFjHIFI&t=1705) | Determine invalidation before size; farther confirmation may require resize/skip. Do not invent a stop or increase risk to recover desired allocation. |
| <a id="an-o12"></a>AN-O12 | A later reaction and volume are interpreted after an illustrated fill. [32:26–34:58](https://www.youtube.com/watch?v=dasgSFjHIFI&t=1946) | Keep final-volume/close facts after their availability; volume opinions do not establish calibration or replace hard liquidity checks. |
| <a id="an-o13"></a>AN-O13 | Gap-up, flat and gap-down-followed-by-strength entries are considered. [34:58–37:25](https://www.youtube.com/watch?v=dasgSFjHIFI&t=2098) | Version actual follow-through, maximum fill and failure branches. An open label or strong-looking first bar does not guarantee continuation. |
| <a id="an-o14"></a>AN-O14 | More small bars can contradict a renewed-momentum thesis. [37:25–39:45](https://www.youtube.com/watch?v=dasgSFjHIFI&t=2245) | Declare inactivity/expiry and entry-versus-position actions; source one/two-day examples are not a universal daily time stop. |
| <a id="an-o15"></a>AN-O15 | Not all opening-range breakouts are considered equivalent. [39:45–42:30](https://www.youtube.com/watch?v=dasgSFjHIFI&t=2385) | Freeze context/range/finality rules and test all eligible cases; do not copy a generic 1m/5m ORB onto every candidate. |
| <a id="an-o16"></a>AN-O16 | Contraction during market weakness and institutional/retail stories are discussed. [42:30–47:58](https://www.youtube.com/watch?v=dasgSFjHIFI&t=2550) | Align benchmark/security clocks and retain observable resilience; the buyer narratives and desired next bar are not verified causal facts. |
| <a id="an-o17"></a>AN-O17 | Repeated tight-area entries can be stopped before the actual move. [47:58–51:58](https://www.youtube.com/watch?v=dasgSFjHIFI&t=2878) | Teaching labels mean contextual earlier/later participation, not actual trader classes. Count all attempts, fees and missed opportunities. |
| <a id="an-o18"></a>AN-O18 | An anchor is connected to the possible origin of fresh demand after selling. [51:58–53:48](https://www.youtube.com/watch?v=dasgSFjHIFI&t=3118) | Freeze a reference at decision time; later identification of the exact origin is an outcome label, not an earlier feature. |
| <a id="an-o19"></a>AN-O19 | A bullish chart thesis can survive several poorly timed entries. [53:48–57:00](https://www.youtube.com/watch?v=dasgSFjHIFI&t=3228) | Keep distinct candidate, signal and actual position states. Re-entry never restores prior loss or replenishes event/account budgets. |
| <a id="an-o20"></a>AN-O20 | Participants disagree about cancelling an entry after breakdown and question the eventual stop. [57:00–1:01:08](https://www.youtube.com/watch?v=dasgSFjHIFI&t=3420) | Choose a pre-armed cancel/review or fixed-envelope protocol; changed structural distance cannot silently alter a live order risk. |
| <a id="an-o21"></a>AN-O21 | A tight stop is linked to local structure rather than being a default percentage. [1:01:08–1:05:40](https://www.youtube.com/watch?v=dasgSFjHIFI&t=3668) | Compare actual-time paths and invalidation; fixed tight stops after extended moves are separate unvalidated rules, not guaranteed protection. |
| <a id="an-o22"></a>AN-O22 | Participants acknowledge that the winning chart makes earlier entries look obvious. [1:05:40–1:08:14](https://www.youtube.com/watch?v=dasgSFjHIFI&t=3940) | Hide subsequent bars and retain no-trade/failed cases; a half-size trial still needs complete risk and causal rules. |
| <a id="an-o23"></a>AN-O23 | An unattended day-high order may fill before a later watched setup develops. [1:08:14–1:11:16](https://www.youtube.com/watch?v=dasgSFjHIFI&t=4094) | Do not reuse active-monitoring fills or tiny stops. Declare feasible unattended bounds, data/route capability and incident protection in advance. |
| <a id="an-o24"></a>AN-O24 | The group asks how a daily moving average appears on an intraday chart. [1:11:16–1:12:58](https://www.youtube.com/watch?v=dasgSFjHIFI&t=4276) | Daily and 5m MA periods are not interchangeable. Separate completed/developing series and prevent historical higher-timeframe lookahead. |
| <a id="an-o25"></a>AN-O25 | Late/wick entries, strong momentum and extension are discussed as distinct contexts. [1:12:58–1:20:04](https://www.youtube.com/watch?v=dasgSFjHIFI&t=4378) | Classify the clock/management family and preserve capacity/stop/max-fill gates; strength or a wick does not make unlimited extension safe. |
| <a id="an-o26"></a>AN-O26 | Several valid-looking opportunities may appear after waiting for momentum. [1:20:04–1:25:55](https://www.youtube.com/watch?v=dasgSFjHIFI&t=4804) | Treat anchors as competing hypotheses with shared arbitration. Record missed/no-trigger outcomes rather than forcing participation or promising another chance. |
| <a id="an-o27"></a>AN-O27 | The selected winner illustrates a long consolidation and large eventual advance. [1:25:55–1:28:40](https://www.youtube.com/watch?v=dasgSFjHIFI&t=5155) | Keep entry precision and holding package distinct; no outcome-selected fast exits, guaranteed holding feasibility or verified return from chart storytelling. |
| <a id="an-o28"></a>AN-O28 | Round numbers, converging averages and persistent/fast momentum are discussed. [1:28:40–1:33:03](https://www.youtube.com/watch?v=dasgSFjHIFI&t=5320) | No demonstrated order blocks, third-touch law or automatic MA50 default. Define features and promote only on declared causal/economic evidence. |

## Main source clarification: delayed EP can begin on Day 2

At **27:07–28:25**, the speaker explicitly places possible delayed-EP opportunities from the next day onward. This is source terminology for later participation after an initial event reaction; it does **not** require waiting two weeks or imply that every Day-2 setup is valid. The statement that later buying is necessarily informed is a participant narrative, not a fact established by price bars.

For the Indian implementation, define Day 0 using actual event availability and the selected reaction/session convention, then resolve Day 2 to the next eligible session in the effective-dated exchange calendar. Do not use “calendar date + 1” or assume the result's stated quarter/date is its tradable availability time. After-hours filings, holidays, special sessions and revised announcements need explicit handling under DP01/DP02/DP04.

Timing and entry structure are independent fields. A qualified next-session setup could belong to a source-compatible continuation, pullback or failure/reclaim research variant. An initial strong reaction can be followed by unattractive action and then a later opportunity; a poor-looking bar is not automatically proof that the catalyst is invalid. Conversely, this does not turn every losing reaction into a valid V06 reset: its chosen reference breach, reclaim, renewed evidence, stop and expiry must be present.

The [earlier quiet-response comparator](research-profile.json) retains its original multi-session base rules. The current [source-informed V04 draft](source-informed-profile.json) has unresolved structure/entry fields. This video clarifies the concept's earliest possible timing without filling those fields or authorizing a minute-entry strategy.

## What an anchor means operationally

The speaker uses an anchor as an area where a new buying response can be recognized and a nearby failure point can make an attempt manageable. The phrase is not one universally defined pattern. An old daily high, completed intraday pause/reversal reference and anticipated response near a moving average are different hypotheses, with different evidence and failure modes.

Proposed record fields:

| Field group | Required content |
|---|---|
| Identity/lineage | `anchor_id`, instrument, parent event, variant, review/signal version, source/reference bar IDs |
| Price/context | Named reference high/low/zone, adjustment basis, initial expansion/pullback context, benchmark snapshot and measurement units |
| Knowledge clock | Bar timeframe, start/end/finality, observed/received/validated times; completed versus developing status |
| Confirmation | Observable demand/reclaim/pause predicate, trigger reference/buffer, activation and permitted order semantics |
| Failure | Structural invalidation and buffer, price and inactivity expiry, allowed re-review and revision rules |
| Feasibility | Maximum fill, original protection convention, quantity/cash/risk/capacity envelope, monitoring and execution mode |

Every price/reference must have been available before the relevant decision. A final green daily candle or the eventual origin of a large move cannot identify an earlier executable anchor. The source's suggested probabilities are qualitative opinions; no calibrated model is supplied. “Wholesale,” “retail” and “institutional” are teaching labels for earlier/later participation, not verified trader identities or measurable ownership classes.

### Compare anticipation and confirmation fairly

Define separate prospective variants: an earlier response entry, a completed-pause/reclaim entry, and a farther confirming reference entry. Each needs the entire entry/stop/expiry/management package. They must include failed responses, no-trigger cases, repeated stop-outs, missed winners, unavailable quotes/fills and the actual monitoring burden.

The same price can have a different recent path and invalidation after a later pause. That is a reason to preserve context, not proof that the later entry is always better. Source statements that waiting improves reliability, or that an earlier price improves risk–reward, remain hypotheses until tested on the full candidate set. Compare event-level net INR/R outcomes and chronological portfolio constraints using [the existing replay requirements](14-tradetm-bar-by-bar-replay.md), not a selected winning chart's best entry.

## Scanning, conformance and stop placement

| Area | Indian implementation consequence | Still unanswered |
|---|---|---|
| Scanning | Keep authentic event candidates on reviewed watch with current structure state; later opportunities may emerge after a failed-looking reaction | No new reproducible liquidity, initial-reaction, ranking or earnings-quality scanner is supplied |
| Identification | Store initial response, pause/pullback/failure and later evidence independently | Exact mechanical grammar and source-specific labels; price cannot prove informed buying or retail absence |
| Confirmation | Validate the chosen anchor and demand predicate on its declared clock; an ORB needs qualifying context | What constitutes sufficient response, urgency, contraction, reclaim and failure |
| Entry | Distinguish watch/reference, armed condition, actual trigger and fill; a gap alone does not establish a complete reversal | Buffer, max fill, validity, gap branch, data latency and feasible broker mechanism |
| Stop | Set structural invalidation and quantity before arming; the ability to observe a microstructure setup is not itself permission for a tiny stop | Complete structural/buffer rule and monitored versus unattended package; source fixed percentages remain unadopted |
| Management | Maintain the intended velocity/hybrid/magnitude package, including failure/time/carry exits | Complete MA/trail/partial/terminal semantics; no universal 50-period default |
| Automation | Reviewed anchors and causal replay first; qualify fast-route inputs/monitoring separately | Data rights/history, exact grammar, account/route limits and prospective economic evidence |

A moving-average region can be a review area without being a buy trigger. Round numbers can be context features; the video does not verify resting order blocks or a universal reversal probability at those levels. Repeated MA touches or converging averages do not mechanically establish exhaustion. Such features require declared definitions and independent evaluation.

“A tight stop must be earned” translates to a design requirement: justify the invalidation with available structure and a feasible execution clock. It does not mean widen an existing stop after entry, assume the next response is guaranteed, or force source examples such as 1.5–2% into the daily swing package. If the selected structural distance exceeds feasibility, resize or skip under the chosen policy. Unattended entries need their own predeclared protection/capacity envelope; they cannot inherit the hypothetical fills of a trader watching each minute.

## Resting orders when the chart changes

At approximately **57:40–59:00**, participants disagree about removing an entry order after the chart breaks down. One argument is that the old high will only trigger if price recovers; another asks where the stop would go after a deep reversal. This is a concrete unresolved implementation risk. “Not filled until recovery” does not imply a valid quantity, bounded loss, fresh anchor or successful exit once triggered.

Choose and version one of two research protocols before arming:

1. **Invalidation cancels:** the named structural change expires the proposal and requests cancellation. A newly reviewed recovery setup receives a fresh version, risk check and reservation. A cancellation request is not proof that the broker cancelled before a fill.
2. **Recovery condition persists within a fixed envelope:** define the exact adverse-path tolerance, unchanged/conditional protection convention, maximum fill, expiry and quantity conservatively before placement. A breached envelope cancels/reviews; the order cannot silently move its stop to a new lower low while retaining old size.

These are our alternatives, not a conclusion that the source specifies either completely. A broker-side resting condition can trigger while the planning service is offline. A risk check performed only after the fill is too late to establish entry feasibility. Account for the worst permitted trigger/fill/protection relationship before arming, continue monitoring revisions and preserve residual protection after any cancel/fill race. If the required dynamic guard cannot be enforced by the qualified route, the hypothesis remains supervised/shadow-only.

**Original synthetic check:** entry ₹100, structural stop ₹98 and quantity 100 imply ₹200 gross planned loss. If a later review changes invalidation to ₹95, the same quantity implies ₹500, before costs or gaps. A stationary ₹100 trigger does not preserve the old ₹200 risk. With that same hypothetical loss budget, ₹5 distance permits at most 40 shares before other constraints. This is a proposal-consistency check, not a recommendation to widen a live stop or an account setting.

Kite's order and GTT documentation distinguish order type/price/trigger, condition states and resulting order outcomes. A plain buy limit above the ask can execute immediately; it does not inherently wait for a high to break. A GTT triggering can still produce a rejected or unfilled order. Qualify the actual route rather than compiling a spoken chart line directly into a payload. [Official order API](https://kite.trade/docs/connect/v3/orders/), [official GTT API](https://kite.trade/docs/connect/v3/gtt/).

## Daily and intraday indicators must share honest clocks

The discussion around **1:11:16–1:12:58** asks how a daily moving average is viewed on an intraday chart. A 10-period daily EMA is not a 10-period five-minute EMA. Store period, type, input timeframe and data availability separately.

For a completed-daily reference, compute from the selected completed daily bars and expose it only after receipt/finality. If a developing daily value is desired, it is a separate observation built from data available so far and may change. Do not backfill the day's final MA into earlier intraday decisions. Intraday ORB ranges likewise require their actual observation/finality before a completed-range trigger can activate. Daily OHLC cannot resolve trigger/stop ordering inside a bar.

TradingView's official documentation distinguishes developing higher-timeframe values from confirmed values and describes lookahead/repainting risks. A Pine implementation needs explicit, reviewed higher-timeframe request semantics and parity checks against the engine's canonical feature snapshots. Merely drawing the same-looking line is insufficient. [Official higher-timeframe data documentation](https://www.tradingview.com/pine-script-docs/concepts/other-timeframes-and-data/).

## Magnitude holding and entry detail are separate horizons

Late in the replay, a selected historical winner illustrates prolonged consolidation and a large eventual move. That result does not establish that the entry was available, that the position could be funded/held throughout, or that every catalyst gives another chance. Do not rely on the promise of a second entry after a missed move. Record untriggered/missed opportunities as valid outcomes rather than chasing to improve the appearance of participation.

A minute-level anchor can refine an entry while a daily management package governs the position. It cannot alternately use a wide holding thesis on advances and the most convenient fast exit on declines after the outcome is known. Specify management horizon, terminal/time/carry rules, partials, new-event handling and failed-protection branches before comparison. The [exit-rules review](16-tradetm-exit-rules-and-discretion.md) adds the bounded exception and exit/re-entry requirements; neither source closes DP07.

## Implementation and synchronization work

Extend existing [stage integration](07-workflow-integration.md) and shared ledger:

1. Ingest authenticated events, effective sessions/reference data and licensed finalized stock/benchmark bars; preserve amendments and actual availability.
2. Produce reviewed anchor versions and named structure/context evidence. State explicitly whether each candidate is a watch, complete armed proposal, expired review or rejected hypothesis.
3. Compile only fully specified variants, reserving joint account/issuer/event risk, cash and capacity. Multiple anchors are mutually competing entry hypotheses, not permission to take every line as separate funded exposure.
4. Trigger causally, deduplicate signals and use a qualified protection route. Reference revisions, inactivity, gaps outside max fill, data loss and broker uncertainty run through existing invalidation/recovery controls.
5. Reconcile orders/fills/protection before proposing re-entry or an add. Watch removal and relabeling never delete actual exposure or prior attempt costs.
6. Review all candidates and attempts with future bars hidden, retaining counterfactuals separately from realized results. Evaluate context rules, monitoring burden, timing/fill uncertainty and net event/portfolio outcomes on untouched/forward periods.

First release: timestamped reviewed anchors, an observable inactivity branch, indicator-clock fixtures and causal replay. Exact structural/confirmation/stop/expiry rules remain under DP04; DP05/DP06/DP08/DP09 govern sizing/route/clocks; DP07 management; DP11 promotion evidence; DP12 monitoring mode. Source review does not authorize live orders or change actual account values.

## Additional planned acceptance scenarios

| ID | Scenario | Required result |
|---|---|---|
| AN01 | Next-day opportunity occurs after an evening filing, holiday or special session | Resolve Day 0/next eligible session under the chosen convention; no calendar-date shortcut or compulsory two-week wait |
| AN02 | Red reaction, trader reluctance or a price pattern is treated as informed buying/retail absence/authenticated EP | Preserve hypothesis and unknown participant identity; require official event evidence and chosen structural rules |
| AN03 | Replay knows the eventual winner, anchor origin or best entry before it occurred | Hide future bars; retain failed, missed and no-trigger cases plus competing candidates |
| AN04 | Farther confirming entry or tiny fixed stop is used to force desired size | Joint structural risk/cost/capacity/max-fill checks; resize or skip, no invented invalidation |
| AN05 | Ordinary ORB, MA touch, round number or wick is treated as sufficient entry by itself | Apply the complete named context/confirmation rule; undefined grammar remains reviewed only |
| AN06 | Old high remains armed after the low falls, altering stop distance or thesis | Enforce the selected cancel/review or fixed-envelope protocol; no silent stop/size drift |
| AN07 | Proposal invalidation, order cancellation, trigger and fill race | Reconcile actual accepted/cancelled/filled state and protect residual quantity; no assumed cancellation or duplicate replacement |
| AN08 | Resting trigger fires during outage, gaps beyond max fill or creates unqualified protection | Pre-armed feasible envelope and route/failure controls apply; no post-fill-only feasibility claim |
| AN09 | Daily EMA is replaced with five-minute EMA, or final daily data leaks into earlier intraday signals | Distinct period/type/timeframe/finality fields and causal feature parity; no repaint/lookahead |
| AN10 | Repeated tight-area entries fail while chart thesis stays bullish | Preserve attempts/costs, declared inactivity/expiry and shared risk; no unlimited retry budget |
| AN11 | Same price later in the day is assigned the earlier setup's stop/context or unattended fills copy active-monitoring results | Require actual-time evidence and a separately qualified execution/monitoring package |
| AN12 | Several possible anchors, a recovery or Day-2/Day-3 entry cause duplicate issuer exposure | Shared arbitration/reservations and fresh add/re-entry qualification; original event history remains |
| AN13 | Minute entry detail switches a daily magnitude hold into an outcome-selected fast exit | Use committed management version and bounded prospective transition; no blended best-case record |
| AN14 | A broad move, another opportunity or reassuring anecdote is assumed certain | Retain no-trigger/missed/tail outcomes, actual costs/funding and uncertainty; no performance or second-chance guarantee |

These are planned requirements, not executed trading-system tests. Caption/hash/link checks verify documentation integrity; the selected historical replay does not establish profitable Indian anticipation or a safe automatic order rule.
