# Beyond the Scanner: source notes and Indian selection workflow

Reviewed 9 November 2026. Source: [Beyond the Scanner: How We Select Stocks to Trade](https://www.youtube.com/watch?v=Zo6HxwsetgY), TradeTM, published 11 September 2026 in public YouTube metadata; duration 1:23:55. This is **general stock selection and watchlist preparation**, not an earnings-only scanner or complete delayed-EP strategy.

## Evidence and review scope

Retrieved [English](sources/additional-videos/Zo6HxwsetgY/transcript.md) and [Hindi](sources/additional-videos/Zo6HxwsetgY/transcript.hi.md) captions, **965 segments per track**. YouTube labels both tracks non-generated; that does not certify translation or recognition accuracy. The complete English track was read and selected Hindi passages were checked. Charts, indicator source code, audio and candidate identities were not independently verified. [Raw English](sources/additional-videos/Zo6HxwsetgY/captions.json), [raw Hindi](sources/additional-videos/Zo6HxwsetgY/captions.hi.json), [metadata](sources/additional-videos/Zo6HxwsetgY/video.json), [observation map](sources/additional-videos/Zo6HxwsetgY/observations.json).

This is the same channel as the earlier MC/DD and [execution workshop](11-tradetm-earnings-masterclass.md). It adds teaching context, not independent performance evidence. The publication date does not establish the chart-session date; the illustrated names are not a current trading list.

## Timed observations and implementation implications

The observation labels are concise source paraphrases. The software requirements are our proposals; unresolved source definitions remain unresolved.

| ID | Source observation / evidence | Proposed Indian implementation |
|---|---|---|
| <a id="ts-o01"></a>TS-O01 | Rebuild the review list. [2:33–3:46](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=153) | Recompute a versioned watch projection. Do not delete events, previous decisions, working orders, budgets or positions when clearing the screen. |
| <a id="ts-o02"></a>TS-O02 | MA-persistence screening appears. [3:52–5:18](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=232) | Obtain the indicator formula, units, lookback, MA type, periods and sort direction before cloning it. Captioned numbers are insufficient to establish a production screen. |
| <a id="ts-o03"></a>TS-O03 | Prior shorthand is assumed. [5:18–7:00](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=318) | Keep unexplained “A&A/NA” terminology as an unresolved source label. Require a written rubric and outcome-blinded examples before an automatic eligibility gate. |
| <a id="ts-o04"></a>TS-O04 | Persistence and movement quality differ. [7:37–8:10](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=457) | Store sustained trend features separately from current impulse/overlap/extension. Do not equate the source's informal absolute-momentum label with an invented numeric return formula. |
| <a id="ts-o05"></a>TS-O05 | Chart appeal can fail tradeability. [14:44–19:18](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=884) | Qualify quantity-sensitive entry/exit capacity using the route's prices, spread, turnover and execution horizon. A good daily chart cannot overrule unavailable or inadequate capacity. |
| <a id="ts-o06"></a>TS-O06 | Compare relevant peers. [24:10–24:30](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=1450) | Use dated sector/theme membership and comparable as-of returns. Peer strength is an explicit descriptor or chosen gate, not proof that a laggard must catch up. |
| <a id="ts-o07"></a>TS-O07 | Read beyond the final candle. [26:50–29:46](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=1610) | Save the reviewed context window, prior impulse, structural levels and extension. Demand new evidence for a stale pattern; do not relabel two green bars as renewed momentum automatically. |
| <a id="ts-o08"></a>TS-O08 | Match objective to stock behaviour. [31:37–32:10](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=1897) | Check selected holding/monitoring objective against the intended setup and capacity. Do not expect a slower holding strategy to satisfy a fast intraday management clock. |
| <a id="ts-o09"></a>TS-O09 | Preserve a quality floor. [34:47–35:27](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=2087) | Permit an empty trading queue. Do not relax eligibility/quality merely because many candidates failed; log the reason and compare alternative criteria as separate experiments. |
| <a id="ts-o10"></a>TS-O10 | Candidate buckets serve different purposes. [35:27–38:12](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=2127) | Separate quality, setup type, priority and executable state. The displayed “Addition” bucket is a watch classification in this context, not authorization to pyramid a position. |
| <a id="ts-o11"></a>TS-O11 | One chart supports several hypotheses. [50:24–52:22](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=3024) | Give each breakout/pullback/reversal its own trigger and invalidation under the same issuer/event. Reconcile mutually exclusive hypotheses before allocating; never duplicate the cash budget. |
| <a id="ts-o12"></a>TS-O12 | Market context changes the emphasis. [59:20–60:41](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=3560) | Record the regime observation and its availability separately from a prediction. Reversal-heavy candidates are not proof of a profitable market reversal tomorrow. |
| <a id="ts-o13"></a>TS-O13 | Context depends on timeframe. [61:05–63:00](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=3665) | Preserve higher-timeframe trend and entry-timeframe structure independently. An intraday reversal can be an entry inside a larger pullback; avoid contradictory single-label classifications. |
| <a id="ts-o14"></a>TS-O14 | Ranking is explicitly discretionary. [65:25–65:43](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=3925) | Store reviewer, evidence, ranking rationale, timestamp and ties. An unexplained AI score would invent a rule; build agreement data before claiming autonomous selection. |
| <a id="ts-o15"></a>TS-O15 | Use primary and secondary tiers. [66:40–68:52](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=4000) | Keep an attention queue separate from the research universe. Promotion requires current validity and capacity; a secondary candidate is not automatically a weaker-size order. |
| <a id="ts-o16"></a>TS-O16 | Opening scenarios change eligibility. [68:52–72:40](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=4132) | Persist a next-session scenario table before the open. Re-evaluate after observed opening/phase evidence; no universal “gap up means buy” or automatic rejection of flat opens. |
| <a id="ts-o17"></a>TS-O17 | Rechecking liquidity changes priority. [74:30–75:15](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=4470) | Run the capacity gate before final attention/risk allocation and again at execution. Revoke or reduce a proposal when quantity-sensitive feasibility changes. Do not promote an infeasible favourite. |
| <a id="ts-o18"></a>TS-O18 | Refresh during the opening session. [75:24–77:04](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=4524) | Version the evening plan and each morning update. Indicative auction observations remain provisional; finality and supported session phase come from qualified data, not a clock alone. |
| <a id="ts-o19"></a>TS-O19 | IPO context and depth differ. [77:09–79:50](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=4629) | Keep listing age, unavailable MA history, structure depth and liquidity separate. Do not copy an IPO example's depth as a universal earnings-base limit or fill missing history with zero. |
| <a id="ts-o20"></a>TS-O20 | Upcoming earnings affect the plan. [79:55–80:51](https://www.youtube.com/watch?v=Zo6HxwsetgY&t=4795) | Preserve scheduled/released-event distinctions and carry policy. An intended move to cost before an announcement is not proof that announcement risk has disappeared. |

## Source details we cannot safely automate yet

The persistence-indicator sequence mentions several MA periods and cut-offs, but the exact formula and score units are not available from the captions. Hindi spot-checking does not resolve the contradictory-looking percent/day wording. The ADR/ATR sorting exchange also needs the actual screen/settings. Keep those fields unknown rather than treating the values as price-return thresholds.

Caption references to mediocre candidates must not become a blanket exclusion of mid-cap companies. “Addition” must not become `ADD_POSITION`. A source opinion about manipulation is not an exchange surveillance finding or a proven company attribute. Source tickers, pictured base depths and specific levels need independent chart/reference reconciliation before entering a canonical test set.

## Proposed feature implementation

This is a **research feature design**, not a reconstruction of the undisclosed indicator:

```text
above_fraction(N,L,t) = count(C_i > MA_N_i, i=t-L+1..t) / L
above_streak(N,t)     = consecutive completed sessions ending at t with C_i > MA_N_i
```

Choose SMA/EMA, warm-up, timeframe, price/adjustment basis and L explicitly. Maintain different feature IDs for a fraction and a streak; neither is automatically the source's score. Required history can be unknown for new listings. Do not compare today's revised history with an unrevised historical screen without a dataset version.

Additional components: prior impulse, range overlap, base width/depth, drawdown from a causal high, distance to structural invalidation, median traded value, spread, participation/liquidation capacity, relative peer performance and scheduled-news proximity. These are descriptors until a complete rule selects gates and ranking preferences. Measure missingness and reviewer agreement before optimizing.

## Scanner-to-action workflow for Indian delayed EP

```text
dated eligible universe + comparable data
  -> scanner feature snapshots
  -> catalyst link status + context review
  -> setup hypotheses and invalidations
  -> hard tradeability/data/account gates
  -> versioned primary/secondary/watch-only tiers
  -> next-session scenario evaluation
  -> bounded entry proposal + shared risk reservation
  -> reconciled order/fill/protection lifecycle
```

A generic momentum candidate is not automatically an EP. Preserve `catalyst_link_status=UNKNOWN/VERIFIED/NOT_APPLICABLE` and the selected strategy ID. Event authentication remains required for an earnings-based V04 proposal. A separately enabled price-only strategy retains its own population and reporting. This source does not replace the [two discovery pipelines](10-indian-market-adaptation.md#two-discovery-pipelines-one-shared-event-ledger).

Use independent dimensions: `trend_persistence`, `current_move_quality`, `higher_timeframe_context`, `setup_type`, `review_quality`, `watch_tier`, `readiness`, `event_link` and `capacity`. Multiple hypotheses for one stock share actual issuer exposure and parent-event accounting. No bucket name grants order permission.

Minimum reviewed hypothesis record: listing/event/version, as-of data IDs, setup type, levels, trigger/confirmation clock, expiry, scenario conditions, source of context judgment, unknown fields and next review event. A setup is `WATCH_ONLY` until those required values and account/capability checks are complete. Existing positions retain their selected management and protection independently of watchlist edits.

## Proposed next-session scenario matrix

The levels and conditions must be set for the named setup before evaluation. These are software actions, not universal trading predictions.

| Observation | Proposed system action |
|---|---|
| Indicative opening value only | Display provisional scenario; await required final/continuous-session evidence |
| Open matches the predeclared continuation case | Evaluate confirmation, maximum entry, structural stop, capacity and shared account limits |
| Open/ask exceeds the maximum fill | Wait/skip under the selected expiry; do not chase merely because the stock is high priority |
| Open or observed price breaches invalidation | Retire/cancel/reconcile that proposal; a reset/reversal requires its own enabled hypothesis |
| Flat opening | Apply the declared flat-open branch; preserve unknown rather than blanket accept/reject |
| Several valid hypotheses compete | Apply the common ranker and serialized allocation; no independent capital allowance per list |
| Primary candidates fail hard gates | Inspect eligible secondary candidates without lowering the quality floor; `NO_TRADE` is an allowed outcome |

Use effective Indian listing/series, ticks, bands, settlement/sellability and sessions. NSE/BSE evidence and issuer-level exposure are distinct. Actual account cost/capacity values remain DP05/DP06/DP08 choices. The video's dated examples and morning observations are not current recommendations or guaranteed liquidity.

## What this adds and what remains open

This source strengthens the design of S3/S5/S7 and the daily-to-live handoff: broad discovery, reviewed hypotheses, quality/capacity gates, conditional priority and auditable revalidation. It does not supply a complete persistence formula, autonomous ranker, delayed-EP base grammar, stop/management policy or measured expectancy.

DP03 should define the context/quality rubric; DP04 must choose the exact feature and setup variant; DP05/DP06 must fix capacity and account constraints; DP09 must define refresh/availability clocks; DP11 must predeclare evaluation criteria. Implement supervised selection first if reviewer agreement is not yet measured. Keep the [source-informed draft](source-informed-profile.json) incomplete and disabled until its dependent requirements close.

## Additional planned acceptance scenarios

| ID | Scenario | Required result |
|---|---|---|
| SS01 | A high-ranked momentum stock has no authenticated earnings catalyst | May remain generic research/watch; cannot silently become an earnings-EP order |
| SS02 | One stock appears in several MA screens and setup buckets | Deduplicated listing/event with separate hypotheses and one shared exposure ledger |
| SS03 | Persistence score units/formula or IPO history unavailable | Unknown feature/gate; no guessed percentage-return interpretation or zero-filled history |
| SS04 | Favourite candidate fails size-sensitive liquidity/exit capacity | No executable proposal; evaluate alternatives without relaxing hard constraints |
| SS05 | Reviewers disagree or ranking is discretionary | Preserve rationale/ties/uncertainty; no fabricated deterministic source formula |
| SS06 | Candidate placed in the source's “Addition” bucket | Watch classification only; no pyramid/add intent |
| SS07 | Indicative open changes, price exceeds cap or invalidation is breached | Versioned scenario re-evaluation and supported cancel/reconcile; no stale-plan submission |
| SS08 | Evening list is cleared and rebuilt while orders/positions exist | Review projection changes; ledger, reservations, history and protection survive |
| SS09 | Earnings approach while a position's desired stop is at cost | Apply the chosen scheduled-event/carry policy; preserve gap/liquidity stress |
| SS10 | A feature definition, dataset or reviewer label changes | New version and downstream invalidation; prior decisions and independent evaluation remain intact |

These are planned implementation fixtures, not tests already run against a scanner, broker or strategy.
