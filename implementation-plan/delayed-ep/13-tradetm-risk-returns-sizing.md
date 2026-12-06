# Risk, returns and sizing: source notes and implementation audit

Reviewed 9 November 2026. Source: [How Professional Traders Think About Risk, Returns & Position Sizing](https://www.youtube.com/watch?v=xOoG0ua6FBQ), TradeTM, published 4 September 2026 in public YouTube metadata; duration 35:29. This is a risk/management discussion, not a fully specified delayed-EP entry system.

## Retrieved evidence

Retrieved **792 English automatic-caption segments**: [timestamped transcript](sources/additional-videos/xOoG0ua6FBQ/transcript.md), [raw captions](sources/additional-videos/xOoG0ua6FBQ/captions.json), [metadata](sources/additional-videos/xOoG0ua6FBQ/video.json), [observation map](sources/additional-videos/xOoG0ua6FBQ/observations.json). No Hindi caption track was available; the collection error is retained rather than replacing it with an invented original-language transcript.

The complete English captions were read. Recognition errors include trading terms rendered as ordinary words, unclear percentages and spreadsheet references. Audio, charts, spreadsheets, private chats and execution records were not independently inspected. The final caption cue ends approximately 1.48 seconds beyond the integer metadata duration; preserve the raw timestamps and disclose that discrepancy.

This shares the channel with the previous sources. Numerical examples, anecdotes and coaching goals do not establish independently verified performance, present brokerage/tax rates or permission to use leverage.

## Timed observations and engineering consequences

Observation labels summarize the source briefly. The implementation/audit column is our proposed design and analysis, not a claim that the discussion supplies those complete rules.

| ID | Source observation / evidence | Proposed implementation or audit |
|---|---|---|
| <a id="rk-o01"></a>RK-O01 | Scratches change headline win rates. [0:42–2:25](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=42) | Report net winners, scratches and losers separately. Non-losing share is not win probability; define costs and scratch tolerance before evaluation. |
| <a id="rk-o02"></a>RK-O02 | Partial exits are discussed. [2:38–4:15](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=158) | Compare complete exit packages on the same entries. Freeze partial quantity/rounding, trigger, residual trail and terminal exit before testing; do not retrospectively select the best sale. |
| <a id="rk-o03"></a>RK-O03 | External research is referenced. [4:19–5:02](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=259) | Mark referenced third-party work as unreviewed until the original source is obtained. Do not imply that an absent chart/report was analyzed or that its rules are reproduced. |
| <a id="rk-o04"></a>RK-O04 | Practice goals emphasize loss control. [5:04–7:42](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=304) | Separate training objectives from adopted account limits and economic evidence. An activity quota must never create a trade when eligibility/capacity/risk gates fail. |
| <a id="rk-o05"></a>RK-O05 | Capture ratio reviews missed upside. [8:13–11:20](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=493) | Freeze the metric horizon, quantity basis, costs and treatment of partials/adds. A retrospective peak is a diagnostic label, not an executable target or known future feature. |
| <a id="rk-o06"></a>RK-O06 | Downside targets precede upside goals. [11:22–12:31](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=682) | Require a complete net outcome distribution before asserting positive expectancy. Reducing losses does not by itself establish an edge or make a future large winner certain. |
| <a id="rk-o07"></a>RK-O07 | Review adverse excursions and stops. [13:09–14:43](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=789) | Measure MAE with a causal availability model. An ex-post smallest surviving stop is a hindsight diagnostic; it cannot be used as the entry-time stop for that same case. |
| <a id="rk-o08"></a>RK-O08 | Stop revisions use subsequent evidence. [15:10–17:55](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=910) | Persist each confirmed structural change and stop revision. Reconcile actual working protection; a desired tighter stop and a chart price are not proof of an executable exit. |
| <a id="rk-o09"></a>RK-O09 | Giving back profit differs from entry loss. [18:07–19:18](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=1087) | Report lifetime entry-based loss and current-mark equity stress independently. A cost stop can still expose substantial accrued equity to loss, fees and gaps. |
| <a id="rk-o10"></a>RK-O10 | Utilization and frequency are coaching targets. [19:19–20:21](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=1159) | Define utilization's denominator and time weighting separately from turnover. Keep actual targets null until adopted; do not increase frequency merely to meet a source aspiration. |
| <a id="rk-o11"></a>RK-O11 | Liquidity constrains position size. [20:27–21:54](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=1227) | Size against executable entry/exit capacity and joint account stress. A larger nominal book cannot be simulated with the same friction and unlimited liquidity as a small book. |
| <a id="rk-o12"></a>RK-O12 | Leverage and benchmarks are discussed. [22:10–24:31](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=1330) | Source goals are not an investor mandate. Borrowing/product authorization, financing cost, maintenance risk, benchmark selection and risk constraints require separate evidence and policy. |
| <a id="rk-o13"></a>RK-O13 | Replay supports decision review. [25:27–26:49](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=1527) | Freeze a baseline, run a causal alternative, and preserve all changed decisions. Replaying a small recent sample improves process review but does not establish independent statistical power. |
| <a id="rk-o14"></a>RK-O14 | Spreadsheet scenarios include friction. [27:06–30:22](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=1626) | Treat the displayed calculations as an unvalidated model. Reconstruct trade count, probabilities, partials, costs, funding, cash constraints and tax assumptions before reproducing any return claim. |
| <a id="rk-o15"></a>RK-O15 | Annual goals are expressed in R. [30:30–32:26](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=1830) | Freeze each attempt's original INR R0. Partial-exit R is quantity weighted; summed normalized R is not automatically a portfolio percentage when risk bases, sizes or cash flows differ. |
| <a id="rk-o16"></a>RK-O16 | Longer holds and pyramids differ. [32:26–35:29](https://www.youtube.com/watch?v=xOoG0ua6FBQ&t=1946) | Keep fast/hybrid/wider-hold packages versioned. Adds require fresh combined risk/capacity checks, not permission inferred from unrealized gains, a return target or spare buying power. |

## Metric definitions proposed for the Indian implementation

These are explicit engineering definitions to evaluate under DP06/DP11, not a claim that the source spreadsheet uses them:

| Metric | Proposed definition / caveat |
|---|---|
| Original risk `R0_INR` | Freeze the opening-fill quantity, original invalidation and selected cost/adverse-exit convention at attempt finalization. Never reset it after moving a stop or taking a partial |
| Net attempt R | `attempt_net_PnL_INR / original_R0_INR`; attribute all fills/fees under a declared convention and avoid charging the same cost twice |
| Outcome counts | Net winner / declared scratch band / net loser; publish the band and denominators, plus unclosed/censored positions |
| Non-losing proportion | Winners plus scratches divided by eligible closed attempts; label separately from net winner probability |
| Expectancy | Probability-weighted **net** outcomes in original-R units; include tails, unavailable fills and appropriate event/date dependence |
| Current equity stress | Mark-to-feasible-liquidation losses under gap/liquidity scenarios, including costs, working exposure and correlated holdings |
| MAE/MFE | Signed adverse/favourable price-path excursions over a predeclared horizon with known execution/data limits; separate outcome labels from decision-time features |
| Capture ratio | Net realized result divided by a predeclared same-quantity favourable-excursion opportunity, where defined; disclose horizon, censoring and cost basis. Adds/partials need a separately defined weighted version |
| Utilization | Time-weighted gross invested notional / reconciled NAV, with peak exposure also reported; distinguish funded amount, collateral and cash/reservations |
| Turnover/frequency | Traded notional / reference NAV and actual filled-attempt count over a declared period; not interchangeable with time-weighted utilization |
| Return | Cash-flow-aware account result or declared reference-NAV contribution; do not convert a sum of heterogeneous R values directly into CAGR |

For capture, a zero/undefined favourable-excursion denominator is not 100%. Negative capture can be meaningful after a loss; pyramiding can make a naive single-entry ratio misleading. A high capture statistic on selected winners says little about the full portfolio unless failures, costs and capacity are included.

## Original arithmetic checks

The following are synthetic examples, not source trades, forecasts or account settings.

**A high non-losing proportion can still lose money.** Suppose 10% of attempts win 2R, 60% scratch at gross zero, and 30% lose 1R. The non-losing proportion is 70%, but gross expectancy is `0.10*2 + 0.60*0 - 0.30*1 = -0.10R`. Charges make it worse. Moving trades between outcome buckets also changes the surviving win/loss distribution; it cannot be modeled as a free independent improvement.

**A partial at 5R is not a full-position 5R win.** Selling 30% at 5R contributes 1.5R before costs. If the remaining 70% exits at gross entry, total gross result is 1.5R, with fees still due. Quantity rounding and adds require fill-level attribution.

**Summed R is not a common INR amount.** A +5R trade with ₹1,000 R0 earns ₹5,000, while a -1R trade with ₹100 R0 loses ₹100. The sum is +4 normalized R; the actual gross result is ₹4,900. Converting that into account return requires the actual NAV/risk allocation and cash-flow convention.

**A 1R planned stop is not a maximum loss guarantee.** A gap, absent buyers, failed protection or a triggered-but-unfilled stop can exceed planned loss. Use actual fills/residual exposure and current-mark stress. The [earlier synthetic pyramid example](11-tradetm-earnings-masterclass.md#original-risk-example-why-cost-and-current-risk-differ) shows why reaching average cost does not remove current-equity risk.

## Indian fees, funding and account boundaries

Use the actual effective-dated broker/product/venue cost function, fills and contract/ledger records. Include entry/exit charges, partial/add order counts, slippage, funding/pledge expenses when applicable and a separately reviewed tax treatment. Source spreadsheet amounts are not current tariff values or certified post-tax return calculations.

MTF is a separate borrowing/product capability, not ordinary free cash. As one provider example, Zerodha documents funding interest and additional MTF-related charges; its terms do not automatically apply to an unspecified account or broker. [Official MTF cost explanation](https://support.zerodha.com/category/trading-and-markets/margins/margin-trading-facility/articles/interest-calculation-for-mtf). No rate from that page is adopted here.

Any funded route needs its own permitted scope, eligible instruments, funding/maintenance and liquidation stress, sellability/protection and cost model before execution. This source does not authorize MTF, leverage, concentration, a utilization quota or a return target. All existing account parameters remain unset.

Use the [shared constrained sizing solver](../06-execution-and-risk.md) and [existing Indian adaptation](10-indian-market-adaptation.md). Frequency, notional, stop width and win/loss assumptions must fit the same chronological portfolio simulation; multiplying frequency while leaving cash, correlated exposure and friction unchanged is not a realizability check.

## Relationship to the other sources

- **Stock selection:** retain the [quality and capacity gates](12-tradetm-stock-selection.md). A source preference for liquidity at larger size does not permit a mandatory gate to be bypassed or force a trade when none is feasible.
- **Management:** the Hindi longer-hold method, the Day-0 execution workshop and the partial-exit discussion are different packages. Compare them prospectively; do not choose the favourable exit retrospectively for each case.
- **Knowledge timing:** capture/MAE/MFE labels can support review only after their horizon matures. They cannot identify the exact initial stop or eventual top before the trade.
- **Evidence:** these are same-channel educational examples. Statistical profitability and exact spreadsheet outputs remain unverified. Tightening stops and recording more scratches cannot establish a guaranteed annual return.

The [source-informed draft](source-informed-profile.json) remains incomplete. This video adds metric and review requirements under DP06/DP07/DP10/DP11; it does not close the missing delayed-entry/base/expiry definitions.

## Proposed automation work

Add immutable original-R fields, fill/tranche attribution, metric definitions/versions, scratch labels, exposure-time observations, funding/fee events and matured excursion outcomes. Display entry-based risk beside current-mark stress; distinguish actual net outcomes from desired-stop and counterfactual results.

Build a baseline-versus-alternative management replay using identical causal inputs and the same portfolio constraints. Preserve the full trial register, rejected scenarios and unfilled/blocked exits. Require deterministic unit/cost reconciliation before publishing a dashboard's aggregate return or capture ratio. A spreadsheet can be an experiment interface; the event/account ledger remains authoritative.

## Additional planned acceptance scenarios

| ID | Scenario | Required result |
|---|---|---|
| RR01 | Many gross scratches but costs and losses exceed winners | Net categories/expectancy expose the loss; no inflated win-rate claim |
| RR02 | Stop tightened, partial sold or add opened | Original R0 preserved; tranche, current risk and event budget updated separately |
| RR03 | Fractional exit at an R milestone | Quantity-weighted original-R contribution and rounded residual reconcile with actual net P&L |
| RR04 | Capture uses a future high, zero denominator or unmatured horizon | Diagnostic/unknown status only; no decision-time leakage or fake 100% ratio |
| RR05 | Replay chooses a minimum stop after observing survival | Reject causal claim; retain as a hindsight diagnostic, not an executable backtest rule |
| RR06 | Turnover confused with utilization or a quota encourages excess entries | Distinct units/time weighting; hard eligibility/risk gates still control |
| RR07 | Source suggests MTF/leverage but account capability is unset | No funded order or assumed borrowing power |
| RR08 | Old tariff/tax assumption or funding charges omitted | Version/qualification failure or explicitly incomplete economics; no claimed verified net return |
| RR09 | Spreadsheet independently boosts frequency, scratches, size and compounding | Require chronological joint simulation and cost/capacity sensitivity before return claims |
| RR10 | Exit gaps beyond initial stop or liquidity disappears | Loss may exceed planned 1R; actual residual/mark/stress retained |
| RR11 | Fast versus wider management selected after outcomes are visible | Separate prospective versions; no cherry-picked combined track record |
| RR12 | Attempts use different R0/NAV/cash-flow bases | Sum INR outcomes and valid account returns; normalized-R sum not mislabeled CAGR |

These are planned implementation tests, not tests already executed against a trading system or a validation of the video's returns.
