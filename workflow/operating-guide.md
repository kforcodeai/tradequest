# EP operating guide

**Review date: 8 November 2026. Status: proposed specification for research and replay.** Read this before using the [236-question source walkthrough](ep-workflow.md). The [session checklist](session-checklist.md) is generated from its stage cards. The [agent contract](../answers/agent-contract.md) governs execution; the [parameter register](../answers/policy-parameters.json) still has unspecified required values and authorises no live execution.

## 1. Decide what is being traded

An earnings surprise can cause repricing, but a gap alone establishes neither earnings quality nor a tradable entry. Keep three separate decisions: **candidate quality**, **entry feasibility**, and **position management**. A candidate can remain attractive after a failed entry; a strong candidate can still be untradeable at the available price or size.

*Inferred:* the sources describe several methods. They do not specify one combined system. *Default (test):* give each experiment an immutable entry variant and management version before the first order:

| Entry variant | Source basis | Choices that must be resolved before testing |
|---|---|---|
| MC tight Day-0 confirmation | MC P4-R29–R38; P7-R29 | Completed opening bar versus intrabar signal; pause definition; maximum fill; structural versus fixed-percentage invalidation |
| MC day-low confirmation | MC P6-R2, P6-R3 | Use the session low known at the decision time; width and size constraints; do not substitute the eventual day's low |
| MC opening anticipation | MC P5-R1–R5 | Auction versus continuous-open execution, maximum price, season evidence, protection gap; cannot use the not-yet-formed first bar to authorise the order |
| MC follow-through / pullback | MC P3-R43, P3-R44; P6-R38 | Base/pullback definition, trigger clock, stop anchor, catalyst age and shared event budget |
| MC failure reset | MC P3-R45–R47 | Undercut/reclaim definition, reset timing, fresh trigger and invalidation; evaluate separately from a continuation holding above the gap low |
| DD price-only gap trading | DD P2-R46–R49 | Separate candidate population and event classification; missing earnings evidence does not become a verified earnings EP |

The MC examples include a fast cost trail, a reclaimed-pullback trail and a wider hold. DD adds other variants. Choose one complete management package: stop, trailing condition and timeframe, partials, carry test, final exit and incident response. “Velocity”, “hybrid”, “magnitude” and “conviction” are insufficient specifications. Hybrid partials are unspecified in MC; Shubham's magnitude example omits partials. Qullamaggie's EP volume/LOD/ATR approach and Stockbee's dated implementations are separate comparisons, not extra rules to splice into MC (Q-EP2021-R1–R3; Q-SETUPS2021-R5, R8; SB-FLOW2014-R5; SB-EP2010-R6).

All numerical proposals in the walkthrough are experiments. Select values once in a versioned policy derived from the existing parameter register; do not choose among competing defaults after seeing a chart outcome. Missing required policy values mean `WATCH_ONLY`, not permission to use a speaker's example.

## 2. Follow the decision order

```text
event / price discovery
  -> evidence and instrument eligibility
  -> context and candidate rank
  -> entry variant + management plan
  -> trigger specification and maximum permitted fill
  -> stop, quantity, cash and portfolio checks + reservation
  -> order submission and acknowledgement
  -> confirmed partial/full fill -> protection reconciliation
  -> management -> carry/exit -> review
```

S9 defines the signal; S10 must pass **before any entry order is submitted**, including a resting conditional order. Recheck after changes to price, available cash, positions, fills or session state. Later entries and pyramids return through S8–S10. Neither a chart trigger nor a broker acknowledgement is a fill.

Use explicit actions: `WATCH_ONLY`, `READY`, `SKIP_ATTEMPT`, `ORDER_INTENT`, `MANAGE`, `EXIT_INTENT`, `INCIDENT`. A known failed gate is a rejection with a reason; missing required data is `DATA_UNKNOWN`. Missing optional ranking data stays unknown and is never silently scored zero. Record the next review event: final auction price, completed bar, new filing, reconciled order, or next session.

## 3. Freeze the information available at the decision

Use the [contract's data envelope](../answers/agent-contract.md), including issuer/ISIN, venue/series, event and revision IDs, exchange publication, local receipt, feature time, source and adjustment basis. A board-meeting date is a discovery hint; the actual filing establishes what was announced and when it became available. Weekend and holiday arithmetic is a teaching reconstruction, not an event matcher. Resolve the next applicable session from a dated calendar, including special sessions. Results during a session retain that timing even if a later opening gap is traded.

Define the gap as `(official_open / comparable_previous_close) - 1`. Before the auction result is published, store a separate indicative gap. Record corporate-action adjustments; do not turn a split, dividend adjustment, stale price or a special listing auction into an earnings surprise. Continuous-session bar timestamps and auction prints must be distinguished in the feed. A completed 09:15–09:16 bar is usable after 09:16 plus receipt/processing latency; its final high and low cannot support a 09:15 fill.

For results, preserve consolidated/standalone basis, period length, currency, units and share-count changes. Compare like quarters for seasonality. Percentage growth is undefined at a zero denominator and misleading across negative bases: store raw levels and sign transitions (loss narrowing, loss to profit, profit to loss). QoQ/YoY growth is not consensus surprise. Record contemporaneous guidance/expectations when available; otherwise mark surprise unknown. Banks, insurers and other financial businesses need sector-appropriate metrics; the industrial revenue → operating profit → EPS chain is not universal. “Suspect earnings” means investigate the reconciliation, not an established allegation of manipulation.

For the proposed season measure, use **only fully observed outcomes**: a Day-5 label enters the sample after the fifth subsequent session closes and data is received. Pending events are neither wins nor losses. Take the last ten matured qualifying events, report successes and sample size, and keep the result unknown until the chosen minimum exists. The proposed four-of-ten gate is a research hypothesis, not a reliable readiness test or permission for opening anticipation. Speaker-reported failure rates are not a measured prior for this sample.

## 4. Screen first; rank only feasible candidates

*Default (test):* use one ranking experiment across S2, S5, S6, S7 and S13:

1. Apply the chosen entry variant's eligibility and context gates. A rejected entry may stay on a later-entry watchlist. Never lower a gap threshold because the stock was on last night's list.
2. Assign a documented context grade from point-in-time structure: neglect/base, recent run-up and overhead room. Store the component observations. Unknown required context remains watch-only.
3. Among equal grades, prefer the candidate with better execution capacity for its intended quantity: spread, depth, participation and stressed exit capacity. Market cap and turnover are proxies, not proof that an order fits.
4. Use catalyst quality as a tie-breaker only where the chosen variant requires/reviews it. Then use the gap within that variant's allowed band, followed by a stable instrument identifier for an exact tie.

This order is proposed, not source-taught or validated. Record alternative rankings for replay. Stop width affects sizing and feasibility; a tiny stop is not evidence of a better edge. Evening ranks are provisional and must not use next morning's gap or volume. A 20-session median-turnover floor is an added definition, not DD's stated averaging method. Average baselines exclude the current session; same-time RVOL and full-day relative volume are different features. MC's rejection of RVOL ranking does not remove the need to verify liquidity.

## 5. Size and reconcile the whole account

Apply [agent contract §5](../answers/agent-contract.md). For a long, use maximum allowed entry fill `E`, invalidation `S`, and adverse exit allowance `g`:

```text
planned_loss(q) = q * (E - S + g) + estimated_round_trip_costs(q)
q = largest valid whole-share quantity satisfying every constraint
```

Constraints include attempt and remaining event budgets, cash after reservations, issuer/theme exposure, portfolio planned loss, stressed loss and executable capacity. Include existing positions and working orders. Reserve resources atomically when candidates compete. Round prices to valid ticks and recalculate; rounding must not expand a hard limit. Fixed and quantity-dependent fees require a cost function. A structural-stop variant skips or waits when the structural stop is too wide; it must not silently move the stop inside the structure. A fixed-percentage stop is a separately selected experiment.

The familiar 0.5% / 2% = 25% position is a frictionless illustration. Example only: with ₹10 lakh NAV, a ₹5,000 attempt budget, `E=₹1,231`, `S=₹1,206`, `g=₹2`, and illustrative ₹100 total costs for this order, the risk limit gives `floor((5000-100)/27)=181` shares, not 200. Other caps may reduce it further. These inputs are not current broker charges or recommended settings.

Freeze the attempt's original `R0_rupees`; report each attempt's net P&L/R0. Measure cumulative event losses in rupees (and a separately frozen event budget), because attempts can have different R0. A winning scratch does not reset an event's attempt count or replenish loss allowance unless policy explicitly says so. Adds consume new risk; do not force the original stop upwards to manufacture capacity.

After each partial fill, reconcile actual quantity, remaining entry, valid protection and reservations. A submission timeout creates `ORDER_STATE_UNKNOWN`: query before retrying. A cancel acknowledgement must be reconciled against fills. Protect the confirmed residual exposure promptly under a specified broker method; the replay's “within five minutes” is not a permitted unprotected interval. If protection fails, inhibit new risk and follow the declared exposure-reduction procedure while retaining valid protection. A triggered stop-limit can remain unfilled.

## 6. Carry and exits are independent risk decisions

A stop at entry reduces planned loss **if it executes near that price**. Continue monitoring order validity, cash, exposure and incidents; slippage, costs, gaps and circuit locks remain. Overnight scenarios must consider joint market/sector shocks and unavailable liquidity, not just twice a tight intraday stop. Measure giveback from current marks as well as loss from entry. Do not offset every new loss against unrealised profits.

Carry only if it was an allowed branch before entry, the setup remains valid, cash and stressed exposure pass, and the next session's protection method is known. A day-trade-only position exits under its planned session rule. For daily-close signals, record the close when received and use the next executable opportunity; a backtest must not both observe the final close and fill at that same close. Before an auction, use a separately timestamped provisional price if the policy needs an earlier decision.

*India fact, checked 8 November 2026:* NSE regular pre-open can close randomly during 09:08–09:10; auction completion, not the printed 09:08 clock, determines the final open. Stops are excluded. [NSE pre-open](https://www.nseindia.com/static/products-services/equity-market-pre-open). Current Phase-1 CAS applies to cash stocks with derivatives and starts at 15:15; stops do not transition as ordinary protection. [NSE CAS](https://www.nseindia.com/static/products-services/closing-auction-session). The October circular changes timings from 7 December 2026 and order transitions from 8 February 2027. [SEBI circular §6](https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1792079571420.pdf). Resolve venue, security, date and broker cut-offs each session; do not apply NSE mechanics to BSE by inference.

## 7. Review economic edge and execution separately

Keep every discovered candidate, failed gate, skip, unfilled order and attempt, with the decision snapshot and policy version. Include dead/delisted names where data permits and disclose exclusions. Retain source-reported examples as teaching cases, not a representative performance sample.

Measure net expectancy, loss/scratch/win counts with a declared scratch band, MAE/MFE, costs, failed fills, exposure, drawdown and capital time. Compare stop variants on the **same entry population** and rankers in a portfolio replay with resource contention. Cluster related events and use chronological evaluation; preserve a later untouched period. Log all parameter trials and check sensitivity to missing the largest winners. Twenty or fifty trades can reveal an implementation defect; they do not establish a durable edge. Reduce a failure rate only if net outcomes and tail risk also improve. Follow contract §7 for promotion; this review promotes no strategy.
