# Stops, sizing, management and risk–reward

**Source update, 9 November:** this document preserves the earlier `DEP-DR-BASE-1` quiet-response comparator. Current post-reaction priority and source-specific corrections are in the [Hindi review](08-hindi-transcript-review.md), [Stockbee notes](09-stockbee-source-notes.md) and [Indian adaptation](10-indian-market-adaptation.md). Its numeric rules are not silently inherited by the new source-informed draft.

[Index](README.md). Shared [risk/execution invariants](../06-execution-and-risk.md) apply. The parameters below specify research behaviour; account capital, budgets and capacity remain required external inputs.

<a id="dep-q25"></a>

## DEP-Q25 — Where exactly do we put the initial stop loss?

Under the base that justified this entry:

```text
buffer = max(effective_tick, 0.10 * ATR20_prev)
S = floor_to_tick(BL - buffer)
require 0 < S < T AND signal_day_low > S
```

BL is the low of the five **pre-signal** base sessions, not an eventual entry-day low. Freeze the base, buffer and S in the proposal. For example, BL ₹115, tick ₹0.05 and prior ATR ₹4 imply buffer ₹0.40 and S ₹114.60. These are synthetic values, not a stock recommendation.

Distinguish the analytical invalidation S, broker trigger, executable exit-order price and realized fill. A stop-limit can trigger without filling; a market-type stop, if supported, can slip. The permitted mechanism and gap allowance must be verified under DP08. Never call a stored stop number working protection.

<a id="dep-q26"></a>

## DEP-Q26 — What if that stop is too far away?

Version 1 requires structural width at Emax no greater than 6%. If it fails, reject the signal as `STRUCTURAL_RISK_TOO_WIDE`; do not move S inside the base to manufacture an attractive R. A later narrower structure belongs to a separately enabled signal rule, not a hidden exception to this one-signal baseline.

Reducing quantity reduces INR loss but does not repair a poor or invalid stop location. Even when width passes, the account and liquidity constraints may require a smaller quantity or zero. The 6% threshold needs comparison with alternatives under DP04/DP11; it is not a universal delayed-EP stop limit.

<a id="dep-q27"></a>

## DEP-Q27 — How do ticks, gaps, costs and rounding affect the stop?

Use the effective listing tick and lot, not a hard-coded ₹0.05. Round the long trigger upward and maximum entry downward; round the protective analytical boundary downward, then recompute every constraint. Reject non-finite prices, zero-width stops, non-positive ATR/baselines and price bands incompatible with the intended order.

Planned stop loss is not maximum possible loss. Keep separate per-share adverse exit allowance and joint/multi-session gap stress. Use current tariffs for the actual venue/product and preserve cost-model effective dates. A quote crossing S while no buyers exist does not create a fill. No exit liquidity means the residual remains a real marked position with an unresolved exit, even after the backtest horizon.

<a id="dep-q28"></a>

## DEP-Q28 — How do we determine position size?

Solve for the largest valid lot-aligned quantity q satisfying all inherited constraints, using worst permitted entry Emax:

```text
planned_loss(q) = q * (Emax - S + adverse_exit_allowance)
                  + estimated_round_trip_costs(q)
purchase_need(q) = q * Emax + entry_costs(q)
```

Limits include attempt allowance, remaining parent-event INR allowance, cash/reserves, issuer/theme exposure, portfolio planned loss, joint stress and quantity-sensitive entry/exit capacity. Charge prior attempts, realized losses, fees, existing exposure and working reservations before sizing. A research account must supply these settings before portfolio replay; an actual account supplies its own policy before orders.

Synthetic arithmetic only: Emax ₹119.05, S ₹114.60, adverse allowance ₹0.50, fixed illustrative round-trip costs ₹150 and an attempt budget ₹1,000 permit at most `floor((1000-150)/4.95)=171` shares under that **single** constraint, for ₹996.45 planned loss. Cash and other limits can reduce it further. Real costs need not be fixed, so production uses the shared constrained solver.

Freeze R0 from confirmed opening fills, the original S and the chosen original-cost/allowance convention, as described in the shared risk plan. Pre-trade reservation uses Emax. Partial-fill finalization and subsequent actual-cost corrections cannot silently reset R0. Report per-share price-R separately from net attempt INR-R.

<a id="dep-q29"></a>

## DEP-Q29 — Is there a minimum risk–reward target?

There is no source-supported guaranteed destination. Version 1 uses trend/structure exits rather than an invented fixed price target. Display distance to known, causal resistance as context; do not label that level a certain profit.

Report planned distance, realized net R, MAE/MFE, win/loss distribution, capital-time return, costs, missed signals and tail losses. A tighter structural stop can improve R per winning move while increasing stop-outs or reducing fill capacity. Compare expectancy after costs, not the best chart's theoretical target/stop ratio. DP11 selects any future minimum-room-to-resistance gate as a separate experiment.

<a id="dep-q30"></a>

## DEP-Q30 — How do we manage a position after entry?

Use a separate proposed package `DEP-DAILY-HOLD-1`:

| Trigger | Action |
|---|---|
| Confirmed partial or full entry | Reconcile actual exposure and establish verified protection for that quantity; do not wait for a full fill |
| Price reaches working analytical/protective boundary | Use the selected verified exit mechanism; record actual fills and residual |
| Any of the first three holding-session closes is below frozen T | Request full residual exit at the next executable opportunity |
| A completed daily close is below its SMA10 | Request full residual exit at the next executable opportunity |
| Three post-entry regular sessions have completed | Begin daily structural trailing: `S_next=max(S_current, floor_tick(min(last 3 completed daily lows)-max(tick,0.10*ATR20_current)))` |
| Thirty regular holding sessions complete, counting entry session as 1 | Request full residual exit at the next executable opportunity |
| New material contradictory evidence or new earnings catalyst | End old-event new entries; request residual exit under the declared adverse/new-event branch |

ATR20_current is the simple mean of the last 20 completed true ranges including the just-completed day. Trailing starts only after three completed holding sessions; the original S remains until then. Never lower a stop, reset its original R0, or turn paper profit into permission for more event risk.

All daily exit signals become available after bar receipt; execution is at the next actual permitted opportunity. If several exits fire together, a single protection/exit coordinator produces one residual-quantity sell intent. The baseline has no profit partials, no automatic move to cost and no adds. These are explicit disabled branches, not unspecified behaviour.

<a id="dep-q31"></a>

## DEP-Q31 — What does a failed breakout look like, and when do we exit early?

Before entry: any post-signal observed trade below the signal-day low or at/below S invalidates the proposal, even if it later recovers. Missing intraday history means that predicate is unknown. During a position: working stop remains active; a close below T in the first three holding sessions creates the next-opportunity failure exit above. Do not retrofit a stop fill at T from daily OHLC.

Version 1 deliberately distinguishes the stricter pre-entry invalidation from the held-position management package. It does not promise to exit every failed breakout intraday. A gap through S, stop rejection or an unfilled exit is an execution incident; retain the residual and invoke verified risk reduction. Loss can exceed planned 1R.

<a id="dep-q32"></a>

## DEP-Q32 — Can we carry overnight or through the next earnings release?

This is a swing experiment; carry eligibility, funded delivery, actual sellability and monitored protection must be established **before entry**. A route that only supports day trades cannot substitute for this strategy. Recheck funding, reservations, corporate actions and joint gap stress before every relevant session cutoff.

Version 1 does not intentionally hold through the next **known scheduled earnings release**: when the official schedule is known, plan to be flat by the applicable continuous-session cutoff of the last eligible session before that release. Derive the cutoff from the security/session profile; do not use a fixed generic 15:30 timer. If the release is first announced too late, treat it as new information and request next-executable exit. If selling is impossible, log a blocked residual rather than assuming compliance.

No scheduled result is not proof no unexpected announcement can occur. DP07/DP08 must establish overnight and exit contingencies for the actual route. A newly enabled event cannot erase the risk of an existing holding.

<a id="dep-q33"></a>

## DEP-Q33 — What is the final exit, and how are competing sell orders handled?

The first effective exit condition wins command priority, while every reason is retained: incident/protection breach, new adverse event, scheduled-result cutoff, early failure, SMA10 close, or 30-session time stop. Do not fire independent full-size sells from each rule.

Keep a single desired residual-exposure/protection state. Before a discretionary sell, reconcile existing stop/conditional orders and execute the route's tested cancel/modify/reduce protocol. A cancellation request is not cancellation confirmation; late fills can race it. Stop replacement must not create duplicate exits or an assumed protected interval. At the horizon, unsellable exposure is marked and reported as open/unresolved; it is not a successful terminal fill at a convenient daily close.

<a id="dep-q34"></a>

## DEP-Q34 — Do we re-enter after a stop-out?

Not in version 1. One armed signal/entry opportunity per event keeps the first study interpretable. The tool retains subsequent structures for shadow labels, including a potential FR reclaim, without issuing another baseline entry.

A later FR or re-entry experiment needs an explicit new structure/trigger/stop, attempt count, expiry and remaining event INR budget. Retain any prior Day-0 attempts from the same catalyst even if they came from another tool or manually traded account. Different attempt R values are not interchangeable units for an event budget. See W13.16 and the shared agent contract.

<a id="dep-q35"></a>

## DEP-Q35 — Can this signal be an add to a position we already own?

No automatic add in version 1. If the issuer is already held, the candidate becomes `EXISTING_EXPOSURE_REVIEW`, unless a later complete tranche policy explicitly enables it. Do not double-count a new trade as independent just because its trigger came from a different scanner.

An add needs separate quantity, fill/R0 attribution, stop compatibility, combined event/issuer/theme/portfolio stress and sell-quantity coordination. A higher core stop does not automatically fund another tranche. Existing holdings continue under their original management; the new profile does not rewrite them.

<a id="dep-q36"></a>

## DEP-Q36 — How do we compare delayed EP with Day-0 EP fairly?

Start from the same complete earnings-event population. An initial EP may occur without any later valid DR or FT setup; count that missed opportunity. Conversely, a no-gap event may produce DR without qualifying for the Day-0 scanner. Report both opportunity sets and their overlap.

Compare predeclared complete entry/management packages under the same capital, fees, availability, execution capacity and portfolio contention. Separate DR, FT, PB and FR results; compare per-attempt, per-event and portfolio outcomes. Initial entries may capture more of the move; later structures may improve evidence or stop placement. Neither advantage establishes higher realized expectancy without the study. Include worst adverse gaps and fewer/smaller top winners, not only average reward/risk.
