# Exit rules versus discretion: source notes and implementation

Reviewed 9 November 2026. Source: [When to Sell: Rules vs Discretion in Trading](https://www.youtube.com/watch?v=DvJdxlD6VOo), TradeTM, published 25 September 2026 in public metadata; duration **22:43**. This is a discussion of competing management approaches and judgment. It does not establish that discretionary exits outperform a fixed rule or supply a complete delayed-EP management package.

## Retrieved evidence

Archived **572 Hindi automatic-caption segments**: [timestamped transcript](sources/additional-videos/DvJdxlD6VOo/transcript.md), [raw captions](sources/additional-videos/DvJdxlD6VOo/captions.json), [metadata](sources/additional-videos/DvJdxlD6VOo/video.json) and [observation map](sources/additional-videos/DvJdxlD6VOo/observations.json). English captions were not retrieved: the collector selected Hindi after trying its configured English preferences. No English translation was requested or invented.

The full available Hindi caption text was reviewed using a Roman transliteration aid. Original-script checks covered the 21 EMA/hypothetical distribution, partial exit at 4R, exit/re-entry, opening-delay and R-versus-time passages. Automatic captions confuse R with words resembling “hour,” and terms such as decisive exit need definition. Audio, charts, account results, private discussions and the external practitioners' methods mentioned in passing were not independently inspected.

Raw final cue end is 1,364.72 seconds, approximately +1.72 seconds versus integer metadata duration; preserve it. Public watch-page metadata succeeded after oEmbed returned 401 with embedding disabled. The introduction recaps later discussion; it is not an independent trade sample. This shares the channel with the other TradeTM/MC/DD sources and adds no independent performance verification.

## Timed observations and engineering consequences

The source column is a brief paraphrase. The implementation column is our proposed design and audit, not a claim that the discussion already specifies it.

| ID | Source observation / evidence | Proposed implementation or audit |
|---|---|---|
| <a id="ex-o01"></a>EX-O01 | A 21 EMA trail and fixed-R sales illustrate different distributions. [1:41–3:18](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=101) | Treat them as distinct packages; hypothetical annual R totals are not data. Define MA clock/decisive exit and quantity-weighted R. |
| <a id="ex-o02"></a>EX-O02 | Participants ask whether stock-by-stock judgment can beat both simpler exits. [3:18–3:45](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=198) | The source does not resolve the counterfactual. Keep prospective package selection separate from choosing each historical best exit. |
| <a id="ex-o03"></a>EX-O03 | Changing context may make one sample average a poor guide to the next trade. [3:45–5:10](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=225) | Use contemporaneous context and uncertainty; a regime narrative neither invalidates a baseline automatically nor proves an adaptive edge. |
| <a id="ex-o04"></a>EX-O04 | Catalyst positions are often assigned a longer-hold objective. [5:10–5:59](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=310) | Authenticate the event and persist the chosen cohort; no rule that all EPs become large winners or that generic momentum has the same hold. |
| <a id="ex-o05"></a>EX-O05 | A few winners and their changing contribution are discussed. [5:59–6:46](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=359) | Report complete net outcomes, concentration and drawdown sensitivity; personal quarterly claims are not a reconciled performance sample. |
| <a id="ex-o06"></a>EX-O06 | The difficulty of following a package through a sample is emphasized. [6:46–7:53](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=406) | Predeclare evaluation/review boundaries and safety gates; a count of 50 trades does not itself establish sufficiency or guarantee recovery. |
| <a id="ex-o07"></a>EX-O07 | A faster MA example and two-thirds-at-4R sale are debated. [7:53–8:35](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=473) | Freeze clock/units/residual management and compare full packages; source first-leg averages and missed future 60R gains remain unverified. |
| <a id="ex-o08"></a>EX-O08 | Early-exit losses are weighed against savings and capital held longer. [8:35–9:11](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=515) | Measure net event/portfolio economics, financing, opportunity constraints and tails rather than counting avoided pullbacks alone. |
| <a id="ex-o09"></a>EX-O09 | Stock-level changes are distinguished from market-level management choices. [9:11–10:30](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=551) | Version classifier/evidence and allowed transition; subjective context is not permission to widen risk or change objectives without a record. |
| <a id="ex-o10"></a>EX-O10 | An objective is set to reduce repeated second-guessing. [10:30–10:47](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=630) | Commit a management version and explicit review conditions; no indefinite ambiguous state between fast and longer-hold packages. |
| <a id="ex-o11"></a>EX-O11 | A rigid framework may encounter unusually spiky action. [10:47–13:08](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=647) | An extension scenario needs predeclared evidence/actions and feasible exits; a chart story cannot bypass protection, bands or capacity. |
| <a id="ex-o12"></a>EX-O12 | Frequency and magnitude styles, account size and separate plans are discussed. [13:08–15:04](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=788) | Treat account size as one constraint among costs, liquidity and monitoring. Distinct sleeves still share actual account exposure and funds. |
| <a id="ex-o13"></a>EX-O13 | A decisive break/undercut and a later reversal raise exit questions. [15:04–16:12](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=904) | Specify exact bar/price/time semantics and causal availability; illustrated reversal does not retroactively make a valid exit an error. |
| <a id="ex-o14"></a>EX-O14 | One proposed response is to exit and consider a later entry. [16:12–17:15](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=972) | Keep separate attempt/fill records and shared event budget; conditional entry needs actual cash, quantity, route and protection reconciliation. |
| <a id="ex-o15"></a>EX-O15 | Opening and later reversals are linked to a qualitative regime hypothesis. [17:15–18:07](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=1035) | Do not turn a narrated probability into a calibrated forecast. Test a prospective timing/context rule across all outcomes. |
| <a id="ex-o16"></a>EX-O16 | Waiting versus exiting/re-entering is acknowledged to have downside; initial-minute selling is discussed. [18:07–19:21](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=1087) | No automatic opening deferral or stop cancellation. Later reference lows become usable only on their declared availability clock. |
| <a id="ex-o17"></a>EX-O17 | An established style can coexist with learned adaptation and return to a base rule. [19:21–21:18](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=1161) | Represent exceptions with owner, evidence, scope, effective time, expiry and fallback; hard account/protection constraints retain precedence. |
| <a id="ex-o18"></a>EX-O18 | Intuition and static/dynamic approaches are framed as choices. [21:18–22:43](https://www.youtube.com/watch?v=DvJdxlD6VOo&t=1278) | No verified comparison or dynamic-risk mandate is supplied. Preserve trial history and require evidence before promotion. |

## The question the source leaves open

The participants ask whether choosing exits stock by stock or by market conditions can improve on two simpler packages: a moving-average trail and a fixed-R sale. They discuss the costs of both discipline and adaptation. No controlled comparison, full trade distribution or reconciled counterfactual is provided. The answer remains an experiment, not “always follow the MA” or “use intuition whenever a trade feels different.”

For delayed EP, retain one named entry/management package per experiment. The [daily V04 draft](source-informed-profile.json), earlier DR comparator, source Hindi longer-hold approach and fast/velocity examples remain separate. A moving average can be optional for entry while still being a candidate exit method; those are different decisions. This video does not select EMA21, EMA5 or any MA50 interpretation as the daily strategy's default.

## Answers for the Indian workflow

| Question | Implementation direction | Still unresolved |
|---|---|---|
| Which stocks get longer holds? | Persist catalyst authentication, selected variant and intended management cohort before entry | Whether the source's catalyst-versus-technical heuristic improves outcomes; a catalyst is not proof of a large future move |
| Which exit applies? | Freeze the complete partial/trail/terminal package and original R convention | MA type/period/clock, decisive-break definition, confirmation, buffering, executable timing and full residual handling |
| Can market context change management? | Research a versioned context-conditioned package using evidence available at the decision | Observable regime classifier, transition predicates, allowed action, expiry and evidence of incremental benefit |
| Can a reviewer override? | Keep an explicit bounded review path separate from mechanical rules; every exception carries evidence and reason | Who may act, permitted scope and accountability; no unspecified discretionary order channel |
| What if an exit reverses? | Record the exit outcome; evaluate a fresh re-entry through shared qualification and risk | Exact re-entry trigger/stop/expiry, attempt limits, transaction costs and sellability/funds |
| Does a small account need high frequency? | Evaluate capacity, capital, costs, monitoring availability and intended horizon jointly | Account size alone cannot establish which approach has better net expectancy or is easier to operate |

### Three management experiments, not a hindsight mixture

| Experiment proposal | What must be frozen | Fair evaluation |
|---|---|---|
| Fixed package | All initial protection, partial/MA/terminal/carry rules; data availability and fill model | Run through failures and winners under the same account constraints |
| Context-conditioned package | Same base rules plus exact contemporaneous context features and permitted transitions | Include classification errors, transition costs and periods in which the context did not help |
| Reviewed exceptions | Named human role, allowed actions, reason/evidence, decision timestamp, expiry and fallback | Prospective decision log; distinguish actual human input from a retrospectively reconstructed “what I would have done” |

The last two are not the per-trade maximum of whichever exit later looks best. Compare complete portfolios, including changed holding times, competing opportunities, financing/costs and blocked/unfilled exits. A fixed-entry paired comparison can isolate management differences, but it is not a feasible portfolio track record unless cash and exposure are simulated chronologically. Use the [risk/metric definitions](13-tradetm-risk-returns-sizing.md) and [loss-attribution rules](15-tradetm-personalized-system.md#diagnose-the-actual-source-of-lost-gains).

## Boundaries around opening delays and protection

At roughly 16:00–19:20, a decisive exit followed by reversal leads to two alternatives: exit and potentially re-enter, or use a differently timed exit. The source explicitly recognizes that waiting can create a worse result. Its personal preference not to sell during an initial five-minute period is **not adopted here**. The first-hour-low alternative also needs a defined observation/activation clock; that low cannot be known before the hour finishes.

Keep a discretionary profit-management trigger separate from initial structural protection, a hard account exit and incident liquidation. The existing draft prohibits stop loosening. A source anecdote cannot authorize cancelling protection, holding through a mandatory failure or allowing a larger unbounded loss. If an alternative research package intentionally uses a later management decision, define and stress-test its protection and gap exposure before simulation; it is not an ad-hoc exception added to a losing live position.

In the broker adapter, desired exit, submitted order, accepted order, partial execution and completed liquidation are separate states. Kite's documentation distinguishes placement from execution; GTT documentation separately records trigger and resulting-order states, including failed order results. Neither an exit signal nor a triggered condition guarantees liquidation. [Official order API](https://kite.trade/docs/connect/v3/orders/), [official GTT API](https://kite.trade/docs/connect/v3/gtt/).

For an exit/re-entry sequence, keep the original closed attempt and its R0 intact. A new attempt has a fresh identity and risk record but retains parent event, issuer/account constraints, prior costs and losses. Re-entry requires actual position, order, cash and sellability reconciliation. It cannot “undo” the old exit or rely on a claim that a genuinely weak stock would never break a high again.

## Discretion as a review record

Proposed fields are `position_id`, `attempt_id`, `management_profile_version`, `context_snapshot_id`, `review_requested_at`, `decision_available_at`, `reason_code`, `evidence_ids`, `requested_action`, `quantity_scope`, `effective_at`, `expires_at`, `reviewer`, `policy_checks`, `broker_state_version` and `outcome`. These extend shared records; they do not create a second execution ledger.

A review worker can produce a proposal. The shared planner/risk/protection services check the action against the position's committed version and current state. Existing full-exit/protection precedence and quantity limits still apply. An expired review or stale broker state cannot mutate orders. If a mandatory exit fills while a discretionary partial is under review, cancel/reconcile dependent proposals instead of selling the same quantity twice.

For regime evidence, store the claim and timestamp as a feature or reviewer opinion. Do not label an entire historical quarter bullish using information that arrived near its end. An LLM may summarize observations and inconsistencies; it cannot certify a regime, infer future winners or supply missing authority to override rules. A review outcome should identify when the next decision returns to the base package, not leave the position indefinitely in an exception state.

## Accuracy and economic audit

The 50/100/150-trade discussions are examples of consistency and review, not validated minimum sample sizes. Returns driven by a few large winners require sensitivity to tail concentration and omitted/censored trades. Cluster by event/date/market conditions where relevant, retain all trials and use chronological untouched/forward periods. Neither a median outcome nor the best historical winner predicts the next position. Regime change is a hypothesis to test, not an explanation that automatically validates an override.

The source's illustrative 50–60R winners, annual R totals, first-leg percentage and personal quarterly results are not verified observations. Do not import them as trade probabilities, expected returns or account targets. A normalized R sum also does not directly equal a portfolio return when risk bases vary.

**Original partial-exit arithmetic:** selling two-thirds at +4R contributes `2/3 × 4 = 8/3R` before costs. If the remainder exits at gross entry, total is about +2.67R, not a full-position +4R. If the remaining third eventually exits at +60R, total would be about +22.67R. That future path is hypothetical; choosing the +60R alternative only after seeing it is not an executable management advantage. Preserve quantity rounding, actual fills, costs, adds and original R0.

This pass adds requirements under DP04/DP06/DP07/DP08/DP09/DP11/DP12. No management profile is adopted, account value populated, override role assigned or broker behavior certified by reading the discussion.

## Additional planned acceptance scenarios

| ID | Scenario | Required result |
|---|---|---|
| EX01 | EMA21, EMA5 or “decisive” is used without type, bar clock, confirmation or executable exit semantics | Incomplete package stays research/review-only; no implicit MA default |
| EX02 | Historical replay selects the better fixed/early/MA exit after observing each result | Reject combined performance claim; keep prospective package versions and full portfolios |
| EX03 | A discretionary opinion or opening delay cancels protection, widens a stop or suppresses a mandatory exit | Reject unqualified action; preserve adopted risk/protection constraints and incident handling |
| EX04 | Daily close, first-hour low or regime label is used before its information becomes available | No backdated decision/fill; use qualified causal inputs and next permitted action |
| EX05 | Exit signal, GTT trigger, partial execution or unknown broker response is treated as full liquidation | Reconcile actual residual and working orders; no duplicate sell or orphaned exposure |
| EX06 | Stock reverses after exit and a new entry is proposed | Fresh attempt/qualification/budget/funds checks; original realized outcome and event history retained |
| EX07 | A few large winners, 50 trades, a mean/median or source anecdotes are used as statistical proof | Report full net distribution, tails, cluster dependence, uncertainty and untouched evidence |
| EX08 | Partial sale of two-thirds at 4R is counted as a full 4R gain | Quantity-weighted original-R and actual INR attribution reconcile |
| EX09 | Small NAV, spare cash or a subjective regime belief forces extra trades or dynamic risk | Hard capacity/account gates and frozen sizing policy control; no source-derived mandate |
| EX10 | A reviewed exception expires or races with another exit/profile revision | Versioned rejection/review, fallback and residual-order reconciliation; no indefinite or duplicate override |

These are planned implementation obligations, not executed strategy or broker tests. Source integrity checks do not establish that discretion has positive incremental value.
