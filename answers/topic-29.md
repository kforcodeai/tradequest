## 29. Derivatives, short trades, and alternative implementations

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Nothing in the sources tests futures, options or shorts for EPs. Treat each as a separate system with its own lot-size, margin, settlement and borrowing rules, and keep the cash-long rules out of it until it has its own backtest.

**Q465. Is there evidence that futures or options improve this EP implementation after all additional risks and costs?**
*Default (test).* No. Every taught example is a cash-equity trade. The only mention of options is as a catalyst: BSE starting options contracts (MC P3 ~0:59:34). Their universe of ₹1,000 cr–₹2 lakh cr (DD P2-R37) includes many stocks with no F&O contracts at all. Default: no derivatives until a paired test exists. Run the same EP signals in cash, futures and ATM calls over 100+ signals. Compare net expectancy per R after charges, slippage, margin cost and gap losses.

**Q466. Which underlying stocks have eligible and sufficiently liquid contracts for the intended holding period?**
*India fact + Default (test).* Only stocks admitted to NSE's F&O segment have contracts. Admission follows SEBI's eligibility criteria (market cap, liquidity, order-size and position-limit tests), and the list is revised from time to time. Stock futures and options expire monthly, and liquidity concentrates in the near month and near-the-money strikes. Default: a stock is eligible if its near-month future quotes a spread ≤0.05% and you can fill your size within 2–3 price levels. Option strikes are covered in Q476. A 5–20-day hold usually needs a roll or the next month's contract.

**Q467. How does exchange-defined contract lot size differ from a discretionary cash-equity share quantity?**
*India fact.* A cash-equity order can be any whole number of shares. A derivatives order must be a whole number of lots. The exchange sets lot sizes so that each contract meets SEBI's minimum contract value, and revises them periodically. Size therefore moves in lot-sized steps, often several lakh rupees each, and can't be fine-tuned to a 0.5% risk budget. Check the current lot-size file on NSE.

**Q468. What is the rupee loss per futures lot at the intended stop, including a gap-and-slippage allowance?**
*Default (test).* Loss per lot = lot size × (entry − stop + slippage) + charges. The gap case adds lot size × the gap allowance beyond the stop. Illustration: lot of 500, entry ₹1,200, 2% stop (₹24), ₹1 slippage, 5% overnight gap allowance (₹60). The stop case loses 500 × 25 = ₹12,500. The gap case loses 500 × 85 = ₹42,500, plus charges. Compare the stop case with the per-trade budget, and the gap case with the portfolio stress cap (Q434).

**Q469. What happens when one futures lot already exceeds the permitted trade or portfolio risk?**
*Default (test).* Don't trade the future. Trade the cash stock, sized per Q420, or skip it. Don't widen the risk budget, tighten the stop beyond what the entry supports, or hedge the lot with options to make it fit. Each of those creates a different trade. This mirrors Q427: if the smallest unit breaks the risk limit, the instrument doesn't suit the account.

**Q470. What margin and cash buffers are needed for variation margin, changing requirements, and adverse gaps?**
*India fact + Default (test).* Futures need an upfront initial margin (SPAN plus exposure margin) and daily mark-to-market settled in cash. The exchange can raise margins when volatility rises, and brokers may add their own. Default: keep free cash ≥ the initial margin plus a 10% gap loss on the full contract value, and never use more than 50% of account value as margin. Anurag is already limited to 3–4 cash bids a day by margin (MC P7-R7); leverage tightens that further.

**Q471. Could a position be forcibly reduced before the underlying reaches the intended invalidation level?**
*India fact.* Yes. The broker's risk system can square off futures or short options on a margin shortfall without waiting for your stop. Near expiry, brokers often close in-the-money stock options or futures when funds for physical delivery are short. When a stock's open interest crosses its market-wide position limit threshold (95% of MWPL; check the current rule), it enters the F&O ban period. During a ban, only trades that reduce open interest are allowed.

**Q472. How do futures basis, expiry, roll costs, and restrictions on new positions affect execution?**
*India fact + Default (test).* A future normally trades above spot by the cost of carry, less expected dividends. The basis shrinks to zero at expiry and can widen or flip around results. Holding past expiry means a roll, which costs two spreads and charges plus the next month's basis. The exchange sets the expiry weekday and has changed it in recent years, so check the current calendar. A ban period (Q471) blocks new entries even on a valid EP trigger. Default: enter only contracts with ≥10 sessions left to expiry, or use cash.

**Q473. For options, how do delta, gamma, time decay, and implied-volatility changes alter the exposure after the event?**
*Default (test).* These are standard options mechanics, not covered by the sources:
- Delta and gamma: a long call's delta rises as the stock runs, adding exposure like an automatic pyramid, and falls on pullbacks.
- Theta: time decay erodes the premium daily, which hurts over a 5–20-day EP hold, especially in the expiry month.
- Implied volatility (IV): IV is usually highest into the results and falls after them. The premium can drop even when the stock is flat or slightly up (Q475).

A call bought on Day 0 is a smaller, decaying version of the stock bet, bought when IV is falling. Size it by the premium at risk, not by notional value.

**Q474. Is an options stop triggered by the underlying price or the option premium, and why?**
*Default (test).* Use the underlying. The EP thesis and its invalidation (breakout-bar low, 2% stop; DD P5-R9, MC P7-R29) are defined on the stock. Premium moves with IV and time as well as price, and stock options have wide spreads, so premium stops fire on noise. When the stock trades through its stop level, exit the option with a limit order. Size so that the whole premium paid is ≤1R.

**Q475. Could post-event implied-volatility contraction produce a loss despite a correct directional view?**
*Default (test).* Yes; this is standard options behaviour, not discussed in the sources. IV usually builds into the results and falls once the numbers are out. A call bought before the result, or at the Day-0 open while IV is still high, can lose value on a modest rise. EPs that grind up over Days 2–5 (MC P6-R32) also pay time decay every day. Test it: for 50+ past EPs, compare ATM-call P&L with stock P&L from the Day-0 entry to Day 5, separating the IV effect from the price effect.

**Q476. What spread, depth, open interest, and executable size are required in the chosen strike and expiry?**
*Default (test).* Not covered by the sources. Starting thresholds:
- bid-ask spread ≤2% of the premium;
- open interest ≥10× the number of contracts you intend to trade;
- depth across the best 5 levels on each side ≥3× your order size;
- near month, at the money or one strike out.

Check these on a stress day too. If spreads double between 9:15 and 9:20, use the cash stock for the Day-0 entry.

**Q477. What delivery or settlement obligations can arise near expiry under the current contract rules?**
*India fact.* NSE stock futures and stock options are physically settled. An open future or an in-the-money option held to expiry becomes a delivery obligation. A long future, long call or short put means buying and paying for the shares. A short future, short call or long put means delivering them. Brokers raise margins in expiry week and may square off positions they judge unfunded. Check the current NSE physical-settlement circular and your broker's expiry policy.

**Q478. If bearish EPs are included, which lawful shorting or borrowing mechanism supports the intended overnight exposure?**
*India fact + Default (test).* Bearish implementations require an explicit lawful delivery/borrowing or derivative route and applicable broker support; an ordinary intraday cash short is not a general overnight position. SEBI's [short-selling framework](https://www.sebi.gov.in/legal/circulars/jan-2024/framework-for-short-selling_80448.html) must be read with current eligibility and settlement rules. Do not infer short-interest magnitude or squeeze probability from the existence of SLB. Keep shorts disabled in the default long-cash policy until separately specified and tested.

**Q479. How do borrow availability, recall, fees, corporate actions, and squeeze risk change a bearish EP's sizing?**
*India fact + Default (test).* SLB supply is limited and quoted stock by stock. Lenders can recall early, the fee is set by the market, and corporate actions (dividends, splits, bonuses) are adjusted for and can force an early return. Squeeze risk is high: a non-F&O stock can lock at its upper band and leave no exit. Default: size bearish EPs at half the long risk and cap each at 10% of equity. Use only F&O stocks or confirmed SLB borrows. Model a 20% adverse gap as the stress case.

**Q480. Which implementation-specific risks require a distinct backtest and playbook instead of reusing the cash-long rules?**
*Default (test).* Each of these changes sizing, stops and failure modes, so each needs its own test and rules:
1. Leveraged intraday Day-0 trades: forced square-off and margin limits.
2. Futures: lot size, mark-to-market, basis, ban periods and physical delivery.
3. Long options: IV crush, time decay and spreads.
4. Bearish EPs, intraday in cash or overnight via SLB or futures: squeezes, upper-band locks and borrow recall.
5. Delivery funded by MTF: interest cost and changing haircuts.

Stockbee's framework applies here: a complete setup specifies the instrument, sizing and exits (SB-SETUP2014-R1).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** implementation scope, contract metadata, borrow/delivery obligations, liquidity, expiry, and broker margin.
- **Decision:** The default long-cash playbook does not authorise futures, options, or borrowed shorts. Each alternative needs separate exposure and settlement logic.
- **Acceptance check:** Stock reduction is not necessarily a new short; options delta exposure is not premium value. Do not infer derivative quantity, margin, or settlement risk from the cash share formula.
