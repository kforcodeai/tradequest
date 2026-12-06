## 28. Orders, Indian cash-market mechanics, and execution costs

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Enter with stop-limit (SL) buy orders placed in advance at the trigger. Protect positions with stop orders, which are valid only for the day: re-place them each morning or use a GTT. Use CNC for anything you might carry. Measure every rupee of charges and slippage against R. Take rates from current NSE, SEBI and broker documents, never from memory.

**Q449. Which order type is used for each entry and exit, and what execution risk is being accepted?**
*India fact + Default (test).* Choose the supported order type for the intended condition. A buy limit is marketable against the best executable offer at or below its limit, not merely because its limit exceeds last traded price. A breakout trigger can use a supported stop-limit or a validated conditional execution service; a plain resting buy limit does not wait for an upward crossing. Auction eligibility and protective capabilities depend on session and broker. [IN-SESSION](india-market-reference.md#sessions), [IN-BROKER](india-market-reference.md#broker-adapters).

**Q450. What is the maximum permissible difference between the decision price and the eventual fill price?**
*Default (test).* The sources give no number. Chirag's novice slippage limit is garbled in the captions (DD ~1:00:26). In Waaree RTL, a ₹1,230 bid filled at ₹1,231 (MC P4 ~1:43:35). Default: the maximum entry slippage is 15% of the stop distance (0.3% on a 2% stop), set as the SL-buy limit = trigger + 0.3%. Cut back any fill worse than that per Q422. Track slippage on every trade, and tighten the cap once you know your median.

**Q451. When is a marketable limit order preferable, and what happens if price moves beyond its protection limit?**
*India fact + Taught.* Use one whenever a plain market order could sweep a thin order book: Day-0 opens, small caps, and stop exits in wide-spread names. Once price passes the limit, the unfilled part rests at the limit and may never fill. For an entry that is acceptable: "missed is missed" (MC P5-R28), and chasing is ruled out (MC P4-R29). For a stop exit it is dangerous, because an unfilled sell leaves the whole position open below the stop. Default: if a stop exit hasn't filled within 30–60 seconds, convert it to a market or wider-limit order.

**Q452. How are partial fills, cancelled remainders, and changed average entry prices reconciled with the protective stop?**
*Default (test).* Protect confirmed filled exposure while tracking the outstanding entry remainder and its reservation. Derive average cost from actual fills, but retain the original structural invalidation and frozen R convention. Update protection only through reconciled order states. Webinar descriptions of attached percentage stops are historical, broker-specific observations (DD P5-R3, P5-R4), not current API guarantees. A timeout, cancel request, or GTT trigger is not a fill; never assume protective quantity updates automatically.

**Q453. What happens if an order is pending when the entry setup becomes invalid?**
*Taught + Default (test).* Anurag keeps the order at the first-bar high even if the next bar is negative, because that is still the best-case confirmation entry (MC P4-R31). He drops a tile that goes "completely out of action" after about 3 minutes (P6-R4). Default: cancel the pending entry if any of these happens:
- the day low breaks before the trigger;
- price falls more than 1.5× the planned stop below the trigger;
- 10:00 passes on Day 0 without a trigger, since feedback arrives by 9:45–10:00 (DD P4-R34).

Check pending orders on every scan of the tiles.

**Q454. How are tick size, permitted quantity, applicable price bands, and broker risk controls verified before submission?**
*India fact + Default (test).* Before 9:00, check each candidate for:
- its NSE price band: 2/5/10/20% for non-F&O stocks, dynamic bands for F&O stocks;
- ASM/GSM surveillance or the trade-for-trade segment, which can mean 100% margin or no intraday netting;
- the tick size for its price range (NSE revises tick sizes; check the current circular);
- your broker's per-order quantity and value limits and its limit-price protection.

Trigger and limit prices must be multiples of the tick. Keep a one-page sheet of your broker's limits. Test each new order type with one share on a quiet day.

**Q455. Does the selected product support the intended overnight holding period without a forced square-off?**
*India fact + Taught.* Intraday products (MIS and similar) are squared off automatically by the broker before the close, at a time the broker sets. A position you might carry must be CNC (delivery), or converted from MIS to CNC with full cash before that cut-off. Anish's rule fits: before entry, classify each trade as a day trade or a carry with the full stop, and never decide on the fly (MC P5-R25). Default: book every Day-0 EP as CNC unless it is explicitly a velocity day trade.

**Q456. What cash, collateral, settlement, or authorisation requirements could prevent an intended delivery sale?**
*India fact + Default (test).* Verify holdings, unsettled purchases, blocked or pledged balances, outstanding sale quantities, depository authorisation, and the broker's actual deliverability rules. Some brokers allow direct sale of pledged holdings; do not assert unpledging is always required. DDPI/POA/eDIS mechanisms and validity are account- and broker-specific. Record `sell_authorised_quantity` and `sellable_quantity` separately from the position ledger; inability to confirm either prevents assuming an emergency exit is available. [IN-SETTLEMENT](india-market-reference.md#settlement).

**Q457. How are purchases not yet settled treated when evaluating the feasibility and risks of an early exit?**
*India fact + Default (test).* Under T+1, shares bought on Day 0 reach your demat on the settlement day. Selling them before then is a BTST trade. Most brokers allow it, but if your purchase is short-delivered to you, your own sale can also fail and go to the exchange auction or close-out. A Day-0 buy sold the same day is netted as an intraday trade for charges and tax. Default: allow Day-1 stop exits on unsettled shares, and log any short-delivery event as an operational loss.

**Q458. Which current settlement rules, short-delivery risks, and auction obligations apply to the intended implementation?**
*India fact.* Resolve the selected security's settlement mode and calendar; NSE documents T+1 and T+0 rather than one universal cash-equity cycle. Shortages, auction/close-out handling, and trade-for-trade obligations depend on that mode. Distinguish selling owned holdings from a short sale requiring a lawful delivery arrangement. Do not treat every cash short as categorically forbidden overnight if an eligible borrowing arrangement exists. Keep bearish and borrowed implementations outside the default long-cash policy. [NSE settlement](https://www.nseindia.com/static/products-services/equity-market-settlement-cycle).

**Q459. What brokerage, exchange charges, STT, GST, stamp duty, regulatory charges, and depository charges apply?**
*India fact + Default (test).* Build an effective-dated cost function covering broker fees, exchange/regulatory charges, statutory transaction levies, GST where applicable, stamp duty, depository charges, financing, and other actual account costs. Accrue estimates and reconcile to contract notes/ledger; minimums, rounding, and per-order/per-day charges matter. Income tax is separate and delivery profits are not automatically capital gains. Preserve economic trade/settlement records and the account's tax classification. [IN-ACCOUNTING](india-market-reference.md#accounting).

**Q460. How do charges differ between intraday and delivery execution, and between partial and complete exits?**
*India fact.* Delivery trades pay STT on both the buy and the sell, at a higher rate. Intraday trades pay STT only on the sell, at a lower rate, and stamp duty is also lower. DP charges apply only to delivery sales, once per scrip per day, so partial exits on different days pay the DP charge each day. Flat per-order brokerage multiplies with the number of exit orders. Percentage charges (STT, exchange fees, stamp duty) scale with turnover, so splitting an exit doesn't increase them. Check current rates.

**Q461. How large are total expected round-trip costs as a fraction of the planned R?**
*Default (test).* Cost in R = round-trip cost as a % of position value ÷ stop %. On a 2% stop, every 0.1% of round-trip cost is 0.05R; on a 1.5% stop, it is 0.067R. Add slippage on both legs (Q419). For illustration, if your contract notes showed 0.25% all-in plus 0.2% slippage, a 2% stop would cost about 0.22R per trade. Work out your own figure from your last 10 delivery contract notes. Tight stops raise cost in R, which partly offsets the bigger size they allow.

**Q462. How does a sequence of small scratches or repeated re-entries change net profitability after all charges?**
*Inferred + Default (test).* Breakeven trades are central to Anurag's edge: 40–50% of trades, alongside 10–15% big winners (DD P5-R18). A "breakeven" exit at the entry price actually loses the round-trip cost plus slippage, roughly 0.1–0.25R each on the Q461 arithmetic. Forty scratches a year at 0.2R cost 8R, about one big winner. DCB-style re-entries double that cost per event (MC P6-R24). Default: set cost-plus to cover all costs (Q503). Report expectancy net of charges, both with and without scratches.

**Q463. How is execution shortfall measured from the decision price, including spread, slippage, delay, and unfilled quantity?**
*Default (test).* Choose an arrival/decision price P0 and a fixed evaluation endpoint PT for the execution schedule. With side d=+1 for a buy and −1 for a sell, implementation shortfall is `d*Σq_i*(fill_i-P0) + d*q_unfilled*(PT-P0) + explicit_costs`. Label the unfilled term as opportunity cost, not realised P&L. The endpoint must be chosen before outcomes; an eventual discretionary exit makes comparisons inconsistent. Avoid adding half-spread again if actual fill-minus-arrival already captures it.

**Q464. What daily reconciliation confirms positions, holdings, cash, orders, charges, and the broker's contract notes agree?**
*Default (test).* Reconcile orders, trades, residual positions, deliverability, cash, and protection after material events and at session end. Reconcile estimated charges again when the contract note and ledger arrive; do not require a same-day document that has not yet been issued. A mismatch is an unresolved reconciliation item until established, not automatically a realised loss. Carry protection must be verified for the next applicable session and auction phase. Preserve snapshots and correction records. [IN-BROKER](india-market-reference.md#broker-adapters).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** venue/segment/product capabilities, quotes, tick/lot, order state, delivery authorisation, and effective tariff.
- **Decision:** Construct entry and exit intents from actual broker support. A product label or hypothetical limit crossing cannot prove a fill or a tax classification.
- **Acceptance check:** Test mismatched venue tokens, price-band rejection, expired authorisation, part fills, and delayed contract notes. Reconcile cost estimates against later documents without inventing same-day availability.
