## 26. Per-trade risk, quantity, and position sizing

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Size each EP from an explicit account risk budget and full execution-adjusted monetary risk; 0.5% is source arithmetic, not an adopted mandate. Cap the result by position value, cash, liquidity and gap stress, and work it out before 9:16 so nothing is improvised.

**Q417. What account-equity measure is used to calculate the trade's permitted rupee risk?**
*Default (test).* Use reconciled marked-to-market NAV and an explicit mandate risk base, not cash plus hypothetical stop-sale proceeds. Keep NAV, available cash, broker buying power, reserves, and risk headroom separate. A conservative proposed sizing base is the lower of start-of-session NAV and current NAV, less earmarked reserves, refreshed when material fills or losses occur. Open profits already belong to NAV; stop marks neither guarantee their value nor make them deployable cash. See [contract §5](agent-contract.md).

**Q418. Is risk fixed in rupees, a fraction of current equity, volatility-adjusted, or scaled by validated setup quality?**
*Taught + Your call.* The masterclass uses a fixed fraction: 0.5% of the portfolio per trade (MC P4-R36). The captions say "5%", but the 25%-at-2% arithmetic only works at 0.5% (MC inconsistencies #8). Chirag sizes from a fixed rupee risk, e.g. ₹10,000 (DD P4-R25). Stockbee varies 0.25–1% with market conditions and selection quality (SB-RISK2014-R2, R7), and Qullamaggie uses 0.25–1% (Q-SETUPS2021-R2). No one adjusts the risk itself for volatility; volatility enters through the stop width (MC P7-R29). Default: a fixed fraction, reset monthly. Scale by quality only once your own data supports it.

**Q419. How are entry price, stop price, expected slippage, and costs combined into estimated monetary risk per share?**
*Default (test).* For an unfilled long order, risk at quantity q is `q*(maximum_allowed_fill - stop + adverse_exit_allowance) + estimated_round_trip_costs(q)`. The maximum allowed fill already includes entry slippage, so do not add that same allowance twice. Costs can contain fixed, per-order, and quantity-dependent terms. Calibrate execution allowances by session, spread, size, and liquidity, using adverse-tail observations as well as medians. No generic 0.1% allowance is established as safe for this universe.

**Q420. What exact formula converts the risk budget into a share quantity before rounding?**
*Taught + Default (test).* Quantity = rupee risk budget ÷ risk per share (DD P4-R25; SB-RISK2014-R3). Chirag's example: ₹10,000 ÷ ₹10 = 1,000 shares. Using the full per-share risk from Q419, on ₹50 lakh at 0.5% the budget is ₹25,000. For Waaree RTL at ₹1,231 with a ₹25 stop and a ₹2 allowance, that is 25,000 ÷ 27 = 925.9 shares, about 23% of equity. The taught shortcut is position % = risk % ÷ stop %, so 0.5 ÷ 2 = 25% (MC P4-R36).

**Q421. How is quantity rounded down to a valid trading unit without exceeding risk limits?**
*India fact + Default (test).* Read the instrument's trading unit from current metadata; ordinary mainboard cash shares are generally sized in whole shares, while other instruments may differ. Round down to a valid unit after applying every constraint. Do not permit a 5% risk-budget overshoot for convenient mental rounding. Re-evaluate costs and notional after rounding; if even one valid unit breaches a hard limit, the result is zero quantity.

**Q422. What changes if the actual fill is worse than the price used in the quantity calculation?**
*Default (test).* Recompute monetary risk, purchase value, capacity, and portfolio headroom from confirmed fills and remaining orders. A fixed rupee-distance stop preserves price-distance risk only if that stop remains valid; worse fills can still breach cash, concentration, costs, or the thesis. Do not grant an automatic 20% budget tolerance. Reduce verified residual exposure under the incident procedure when a hard limit is exceeded, while cancelling or modifying outstanding orders through acknowledged state transitions.

**Q423. What separate position-value cap prevents an extremely tight stop from producing excessive concentration?**
*Taught + Default (test).* The sources' sizes are 25% on a 2% stop (MC P4-R36), and 20–35% could have been built in Persistent (MC P6 ~2:39:06). Qullamaggie keeps ≤30% overnight per instrument and usually 10–20% (Q-SETUPS2021-R2). Stockbee warns that tight stops create large position values (SB-RISK2014-R4). Default cap: 25% of equity at entry and 30% including pyramids. A 1% stop at 0.5% risk would imply a 50% position. The cap holds it at 25%, so the actual risk is 0.25%.

**Q424. What quantity cap follows from available cash, margin, liquidity participation, and stressed exit capacity?**
*Taught + Default (test).* Sources describe liquidity and buying-power constraints (MC P7-R7; DD P1-R17; DD P2-R37). Final capacity must include entry costs, cash already reserved, valid trading units, current spread/depth, participation, and a stressed exit horizon. A cap based on 5% of median daily turnover is only a proposed research screen; it does not demonstrate an executable one-day exit. Exceptional Day-0 turnover can disappear, and a locked lower circuit can leave no available buyer. Model those tails separately.

**Q425. Is final quantity the minimum allowed by all relevant risk, capital, concentration, and capacity constraints?**
*Inferred + Default (test).* Yes. Final quantity = floor(min(risk qty, value-cap qty, cash/margin qty, liquidity qty, portfolio-risk headroom qty)). Stockbee sizes from risk first and then checks aggregate exposure (SB-RISK2014-R3, R4). Anurag's margin limit overrides valid triggers (MC P7-R7, P7-R17). Record which constraint set the size on each trade. If the value or liquidity cap binds often, your stops are tighter than your capital can use. That tells you something about your edge; it isn't a reason to lift the caps.

**Q426. How does sizing differ between a volatile low-priced stock and a high-priced stock with similar rupee turnover?**
*Taught + Inferred.* With the same % stop and % risk, the position value is the same whatever the share price; only the share count differs. That is why Chirag uses turnover, not share volume (GMR/GVK vs MRF; DD P3-R14, P3-R15). Very high-priced names (~₹30,000, such as 3M India and Power India) get rupee stops (MC P6-R7), and on a large cap a 2% stop can be overkill (P6-R6). In volatile names, entry tightness sets the stop, not ADR (MC P7-R29, P7-R30). If the first-bar move is large against ADR, skip the trade rather than widen the stop (P7-R10). Low-priced names also have coarser ticks relative to price and more gap risk.

**Q427. What happens when the smallest executable unit already exceeds the risk budget?**
*Default (test).* Skip the trade. In cash equities the unit is one share, so this only happens with very high-priced stocks (MRF-type) or small accounts. Example: a ₹1 lakh share with a ₹1,500 rupee stop exceeds a ₹1,000 budget (0.5% of a ₹2 lakh practice account; DD P3-R36). Don't raise the risk, tighten the stop beyond what the entry supports, or switch to a futures lot, whose unit is far larger (Q469). Journal it as "untradable at size", so your count of missed trades stays honest.

**Q428. How much smaller should an opening entry be if its execution and gap uncertainty are materially higher?**
*Taught + Default (test).* Position fraction times stop fraction gives planned equity risk before costs: **12.5% × 4% = 0.5%**, not 0.25%; 12.5% × 2% = 0.25%. A half-size position with double stop distance leaves planned capital risk unchanged (MC P4-R39; MC P5-R3). To reduce opening-entry risk, explicitly reduce its rupee budget and include adverse execution and gap scenarios. No fixed reduction or slippage multiplier is validated here.

**Q429. Does “high conviction” permit more risk, and what objective evidence qualifies it for that treatment?**
*Taught + Default (test).* Sources disagree: Anurag develops conviction through observed follow-through (MC P7-R35), while Stockbee allows selection quality to affect risk (SB-RISK2014-R7). Neither supplies calibrated size multipliers for this agent. A score can increase risk only under a predeclared mandate and later-period evidence that the score predicts net outcomes beyond its costs, regime and selection biases. Fifty trades or a compelling narrative alone is not sufficient. An add still consumes issuer, event, liquidity and portfolio headroom.

**Q430. How are initial and added positions allocated within a single event-level risk budget?**
*Taught + Default (test).* The taught two-lot example splits intended position value, not automatically monetary risk (MC P4-R39). For the agent, each attempt/add belongs to one parent event. Allocate its approved loss budget across realised attempt losses and remaining stressed exposure, with costs and pending orders included. Specify whether any gains may replenish that budget; do not silently reset it after a cost-stop exit. A stop above entry does not eliminate giveback, gap, capacity or funding constraints. No 0.5% event budget is adopted by this answer.

**Q431. What would the position lose under an adverse gap scenario independent of the intended stop?**
*India fact + Default (test).* Let q be shares, E entry, M current mark, and X a stressed executable exit. Lifetime loss is `q*(E-X)` plus costs; current-equity drawdown is `q*(M-X)` plus remaining costs. A percentage gap must name its reference price; it is not automatically a percentage below the stop. A 25%-of-equity position falling 10% from its current mark loses 2.5% of equity before costs. Locked circuits may prevent exit over multiple sessions; a daily band does not cap total loss.

**Q432. Can the full calculation be performed correctly before a fast trigger without improvising size?**
*Taught + Default (test).* Prepare quantity/price scenarios before the expected trigger; sources stress rapid sizing (MC P4-R33; DD P4-R24–R25). The agent must use current maximum allowed fill, stop model, effective tick/lot, charges and available reserved resources, then validate again when triggering and filling. An indicative open or a precomputed 1.5%/2% row is only an estimate. If required data or sizing is not ready, the entry expires or is skipped under policy; speed never authorises bypassing checks.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** mandate risk base, maximum entry fill, stop model, cost function, liquidity cap, and pending reservations.
- **Decision:** Solve for the largest valid quantity satisfying every hard constraint. Separate stock-price stop percentage from percentage of account equity at risk.
- **Acceptance check:** Reject negative/zero risk distances, non-finite data, incorrect units, and convenience rounding above budget. Recompute after fills; freeze original R0 for performance.
