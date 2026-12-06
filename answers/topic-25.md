## 25. Stop execution, gap risk, and stop reliability

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Protection depends on the actual order, broker, session phase, and opposing liquidity. An order at cost is not a guarantee against losses, and exchange orders and broker conditional triggers need separate lifecycle handling.

**Q401. Is protection exchange-resident, broker-resident, conditional, or dependent on the trader's device remaining connected?**
*India fact + Taught.* Indian cash equities offer three levels of protection:
1. Exchange-resident: SL (trigger + limit) and, where your broker offers it, SL-M (trigger + market) orders. They sit in the exchange order book as day orders and survive your device disconnecting.
2. Broker-resident: GTT and OCO orders. They sit on the broker's server and send a limit order to the exchange when triggered, so they depend on the broker's systems.
3. Device-dependent: mental stops and price alerts.

Anurag places an exchange SL order once the buy has filled (DD P5-R3).

**Q402. Which stop order types are actually supported for this instrument, product, and broker?**
*India fact + Default (test).* Obtain a current capability matrix for the specific broker, instrument, product, and session. Distinguish exchange order types, order validity, AMO scheduling, and broker conditional services such as GTT/OCO; they are not interchangeable protection levels. The webinar's ICICI/Zerodha descriptions remain dated source observations (DD P5-R3, P5-R4). Do not assume an attached percentage stop exists on the API route being implemented. [IN-BROKER](india-market-reference.md#broker-adapters).

**Q403. What happens when the stop trigger is reached but available liquidity is insufficient for the full quantity?**
*India fact + Default (test).* A triggered stop-limit creates a limit order whose remaining quantity may not execute; a market-style exit also requires available opposing liquidity and may face broker or exchange controls. Classify `triggered`, `working`, `part_filled`, `filled`, `rejected`, and `unknown` separately. Use confirmed fills to update exposure. A trigger is not evidence of protection having succeeded, and an unfilled remainder stays an open risk. See [broker adapter rules](india-market-reference.md#broker-adapters).

**Q404. What is the trade-off between execution uncertainty with a stop-limit order and price uncertainty with a market-style exit?**
*India fact + Default (test).* Stop-limits constrain the acceptable execution price but can remain unfilled; market-style exits seek execution without assuring its price or completion. Permitted types and market-protection rules depend on the route. Choose a measured adverse-execution allowance and an explicit unfilled-exit recovery policy; do not prescribe SL-M for illiquid names as if it removes liquidity risk. The relevant tradeoff is uncertain fill versus uncertain price, with circuit/halt failure possible for either.

**Q405. How far apart are trigger and limit prices, and what failure scenarios does that spacing create?**
*Default (test) + Taught.* Proposed spacing between trigger and limit:
- large and mid caps: the larger of 0.5%, 5 ticks, or 3× the average spread;
- small caps: 1–2%.

What goes wrong at each extreme:
- too narrow: a fast drop skips past the limit and leaves you unfilled below your stop;
- too wide: you fill far below your planned R;
- a trigger set too precisely: noise hits it (MC P4-R50, Aditya's ₹1,219 case).

Review the spacing against your measured slippage (Q414).

**Q406. How is a resting stop handled if the stock opens below both the trigger and limit?**
*India fact + Default (test).* Reconcile whether protection is a valid current exchange order or only a broker conditional instruction. A newly submitted stop with an already crossed trigger may be rejected or handled differently; do not assume it triggers immediately. Invoke the predeclared gap-exit procedure using supported order types, available liquidity, and verified residual shares. No price or first-minute fill is guaranteed. [Session rules](india-market-reference.md#sessions), [broker adapter](india-market-reference.md#broker-adapters).

**Q407. What happens if price reaches a lower circuit with no buyers or trading is halted?**
*India fact + Default (test).* At the lower band only sell orders queue and there are few or no buyers, so stop orders can't fill. You stay locked in until the band clears, which can take several sessions in illiquid names. A stock with a fixed price band can't trade below it that day. F&O stocks have dynamic bands; check the NSE circular. Index circuit breakers halt the whole market, and a trading halt or suspension freezes the position completely. Default (test): treat a move to the lower band as the plausible loss when sizing (Q415). Avoid 5%-band and illiquid names (MC P4-R21–R23).

**Q408. Does a multi-session conditional order remain active after an unfilled trigger, rejection, or expiry?**
*India fact + Default (test).* Do not assume a triggered multi-session condition automatically rearms. Query both the broker's conditional-trigger resource and the exchange orders/trades it generated. An expired, consumed, rejected, or unfilled trigger may leave exposure without active protection. Re-establish coverage only after reconciling residual shares and outstanding orders, avoiding duplicate exits. Broker-specific validity, rearming, and rejection semantics belong in the adapter and must be checked again before a new session. [Kite GTT example](https://kite.trade/docs/connect/v3/gtt/).

**Q409. Is the protective quantity updated automatically after partial entries, partial exits, and pyramid additions?**
*Default (test).* Assume quantities require explicit reconciliation unless verified broker functionality says otherwise. After each entry/exit/add, compute confirmed residual long shares, valid working exit coverage, and outstanding entry quantity. Serialise any necessary change and verify acknowledgement; do not blindly cancel the only protection before replacement. Part fills and fills racing a cancel must update the ledger before another full-size order is sent. Broker-native linked orders are usable only with their exact documented semantics.

**Q410. What prevents an old stop from selling more shares than remain after a manual exit?**
*Default (test) + India fact.* Do not rely on CNC or delivery availability checks to prevent an oversized exit. Compute residual shares from confirmed fills, account for every working exit, and serialise manual/automated actions. After closure, reconcile and cancel obsolete protection with acknowledgement; cancellation can race with execution. A verified broker reduce-only capability may help, but must not be assumed. The acceptance criterion is no unintended short exposure, not merely that a particular broker usually rejects an excess sell.

**Q411. What monitoring confirms that a stop was accepted and remains valid rather than merely submitted?**
*Default (test).* Confirm the broker/exchange order identity, accepted status, intended trigger/limit/validity, and residual protective quantity against confirmed exposure. Monitor rejection, expiry, cancellation, trigger, and partial-fill events as well as connectivity/heartbeat freshness. A submit response, local UI line, or conditional-trigger ID alone does not prove an executable stop remains active. On stale or contradictory status, mark protection unknown, inhibit new risk, and reconcile through the incident procedure.

**Q412. What backup action follows a rejected stop, broker outage, disconnection, or delayed order acknowledgement?**
*Default (test).* Classify the failure first: rejected instruction, unknown order state, disconnected client, unavailable broker, or unavailable market liquidity. Use the verified alternate access/contact route and reconcile before resubmitting. Do not improvise a cross-broker hedge or assume it offsets the original risk. Exposure reduction uses confirmed remaining quantity and supported instructions; an outage or locked circuit may prevent it. Log the incident, continuing risk, and actual outcomes, not a promised recovery time.

**Q413. What distribution of realised loss relative to planned R has occurred, including gaps and operational errors?**
*Default (test) + Taught.* For every closed loss, realised R = (exit price − entry price) × quantity ÷ planned ₹ risk, after charges. Plot a histogram with these bins: below −1.5R, −1.5R to −1.1R, −1.1R to −0.9R, −0.9R to −0.1R, and breakeven. Tag each loss by cause: gap, slippage, operational error or discretionary exit. Anurag's benchmark: of 30–40 losers per 100 EP trades, only 10–15 are a full −1R (DD P5-R17, P5-R18). Review every quarter and after every 50 trades.

**Q414. How often do stops fail to fill near the intended price in ordinary conditions versus stressed conditions?**
*Default (test).* Measure stop-to-fill shortfall in rupees and frozen R0, grouped by session phase, spread, size/participation, venue, and market stress. Include partial fills, rejected orders, and exits deferred across sessions; do not report only successfully completed stops. Show median, adverse-tail observations, no-fill frequency, and data coverage. Any quantile from a small historical sample is uncertain and does not cap future loss. Choose reporting thresholds before seeing the results.

**Q415. What additional reserve or size cap is needed when the plausible adverse exit is much worse than the stop price?**
*Default (test).* Apply both an attempt-loss budget and a separate current-equity stress limit. Evaluate adverse executable prices, multi-session circuit locks, correlated holdings, costs, and uncertain liquidity; then solve for quantity satisfying every cap. A percentage gap multiplied by shares is dimensionally wrong without a price reference. Historical worst gaps and daily bands are scenarios, not maximum possible loss. No reserve level is validated here; account limits must be explicit mandate parameters.

**Q416. How will the trader communicate and measure residual risk after moving a stop to entry instead of calling the trade risk-free?**
*Taught + Default (test).* Preserve “risk-free” only as an attributed source expression (MC P7-R22). Operationally report original-capital loss at the current stop, current-mark-to-stop profit giveback, and scenario current-NAV loss separately. Protection may fail to execute, including through auctions, gaps, and locked circuits. Use shares times a rupee price difference plus costs, divided by frozen R0 where appropriate; neither a trailing stop at entry nor a historical slippage percentile makes residual risk zero.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** confirmed exposure, live exit orders, conditional triggers, broker order history, and executable depth.
- **Decision:** Model protection as a state machine. Triggered does not mean filled, and a stop at cost does not mean zero current-NAV or gap risk.
- **Acceptance check:** Exercise rejected triggers, part fills, lower circuits, CAS transition, and connectivity loss. Keep the remaining unexited quantity on the risk sheet until a fill is confirmed.
