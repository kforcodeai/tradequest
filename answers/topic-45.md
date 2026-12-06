## 45. Return measurement, accounting, and trading as a business

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The sources supply only a few business yardsticks (Anurag's 20%+ a quarter target, "return on time invested", the ₹50 lakh small-account line), so the rest is a measurement routine you set up yourself, with tax and charge rules taken from current official documents.

**Q721. Is the strategy evaluated against cash, a relevant Indian equity benchmark, or another realistic use of the same capital?**
*Default (test).* Use three yardsticks over the same dates. (1) Cash: a liquid-fund or savings yield on the whole account. (2) Market: NIFTY 500 TRI, or NIFTY Smallcap 250 TRI if most holdings are ₹1,000–20,000 cr names. (3) A simple alternative, such as buying and holding a momentum index fund. The sources benchmark only loosely: Anurag describes the frustration of "the market went up x%, I only did x/2%" as what pushes traders to quit or change (DD P5-R35, ~2:14). Report all three every quarter.

**Q722. Are comparisons adjusted for exposure, leverage, volatility, drawdown, and time spent invested?**
*Default (test).* They should be. Each quarter, report:
- return ÷ average gross exposure;
- return ÷ maximum drawdown;
- annualised volatility of daily equity;
- % of days with any position open;
- margin or MTF leverage, shown separately.

EP books sit idle out of season (seasons run ~120–150 days a year, DD P1-R18) and concentrate in season (a 25% position at a 2% stop, MC P4-R36), so raw returns mislead in both directions. Compare against a benchmark scaled to the same average exposure.

**Q723. What is the difference between return on total equity and return on the smaller amount temporarily committed to trades?**
*Default (test).* With no external flows, total-equity return is net P&L divided by beginning NAV; otherwise use a declared flow-adjusted method. A deployed-capital diagnostic divides by measured capital usage and needs an explicit averaging/time convention. It is not guaranteed to look larger: losses, leverage, or different denominators change the comparison. Headline performance should include idle cash and actual operating costs, with deployment metrics shown separately.

**Q724. How are deposits and withdrawals separated from investment performance?**
*Default (test).* Record timestamped external flows separately. Exact TWR requires valuing the account around flows, calculating each flow-free subperiod return, and geometrically linking them. If those valuations are unavailable, use a labelled approximation such as Modified Dietz with explicit time weights; it is not exact TWR. XIRR answers the investor cash-flow question. Use a unitised, flow-adjusted equity series for drawdowns, and update actual deployable cash independently from performance.

**Q725. When are time-weighted and money-weighted returns useful, and which is being reported?**
*Default (test).* Time-weighted return (TWR) measures the strategy and removes the effect of when money was added or taken out. Use it to judge the EP process and to compare with NIFTY. Money-weighted return (XIRR) measures what your own rupees earned, including the timing of top-ups and withdrawals. Use it for personal finance decisions. Make TWR the headline, show XIRR beside it, and label both. No source says which method it reports; Anurag's "20%+ a quarter" target doesn't specify one (DD P5-R19).

**Q726. Are open positions marked consistently so unrealised losses cannot disappear from the performance record?**
*Default (test).* Mark every open position to the NSE closing price each day. That includes positions partly hedge-sold or traded around a core (DD P3-R48, P4-R1). Equity = cash + market value of holdings − accrued charges. Never carry a position at cost until it is sold. Anurag's open-risk idea depends on this: open profit at risk counts as risk, and a 12.5% gain on a 1.5% stop is ~8.5R exposed (DD P4-R8, P5-R38).

**Q727. What annual data, platform, research, hardware, and financing costs must be earned before the strategy is economically worthwhile?**
*Default (test) + Your call.* Total these into one fixed annual hurdle:
- charting and data (the masterclass uses AmiBroker plus TradingView, MC P1-R10–R17);
- screener subscriptions;
- a laptop plus second screen (DD P3-R32) and backup internet;
- course or community fees;
- interest on any MTF or borrowed money.

Hurdle % = annual fixed cost ÷ account equity. The sources give no prices, so get them from the vendors. As a starting rule, if the hurdle is above ~5% of equity, the account is probably too small to justify the effort.

**Q728. What is the return on preparation and execution time compared with a simpler implementation?**
*Taught + Default (test).* Anurag judges a routine by "ROI — return on time invested". Executing in the first 5–15 minutes makes a working professional ~80% as effective as a full-time trader (DD P4-R14, P4-R15 ~1:38:35). To measure it, log hours per quarter (preparation, 9:00–10:00 execution, review) and compute net ₹ P&L per hour. Compare it with a simpler version, such as Day-0 entries only, with resting orders and no follow-through trades. Keep an extra activity only if its added ₹ per hour beats the simple version.

**Q729. How are delivery trades, intraday trades, and derivatives kept distinct for accounting and the applicable current tax treatment?**
*India fact + Default (test).* Broker product labels do not determine income-tax treatment. Preserve actual fills, delivery, holding periods, costs, and the account's accounting classification. Capital-asset versus stock-in-trade treatment is fact-specific under [CBDT guidance](india-market-reference.md#accounting); delivery swing trades cannot automatically be labelled capital gains. Applicable speculative/non-speculative rules, tax rates, set-offs, and reporting requirements must be checked for the financial year and account. Keep pre-tax strategy performance distinct from investor-specific after-tax performance.

**Q730. What records are required to reconcile broker statements, realised gains, charges, and tax reporting accurately?**
*India fact + Default (test).* Keep:
- broker contract notes, which itemise brokerage, STT, exchange charges, SEBI fee, stamp duty and GST;
- the broker's tax P&L and ledger;
- the CDSL/NSDL demat holding statement;
- bank statements for deposits and withdrawals;
- the Annual Information Statement (AIS) from the income-tax portal.

Reconcile monthly. Journal trades must match contract notes, journal charges must match contract-note charges, and ending holdings must match the demat statement. Investigate any gap above ₹100 or one share.

**Q731. How much cash must be reserved for taxes and expenses rather than treated as freely riskable capital?**
*Default (test).* After each profitable quarter, move two amounts to a separate account and leave them out of the equity used for sizing: (1) estimated tax (your CA's applicable rate × realised net gains); (2) the next quarter's fixed costs from Q727. Advance-tax instalments apply to many traders; check the current due dates on the income-tax portal. Never size a 0.5% risk (MC P4-R36) off money that is already owed.

**Q732. What evidence is required before strategy profits are treated as a dependable source of withdrawals?**
*Default (test).* Look for 8 consecutive quarters (2 years, covering strong and weak results seasons) of positive TWR after costs and tax. The worst rolling 12-month return must still cover the planned withdrawals. Anurag's own profile is lumpy: 3–6 trades make the year, and drawdowns are "a feature, not a bug" (DD P5-R20, P5-R32). Nothing in the sources suggests EP can fund a smooth monthly withdrawal. Keep 12–24 months of living costs outside the trading account.

**Q733. How do fixed living expenses and irregular EP opportunities interact with the capital required to continue trading?**
*Inferred + Your call.* EP income is seasonal. Results seasons cover ~120–150 days a year, and 60–65% of a season's results arrive in its last ~10 days (DD P1-R18, MC P5-R9). Living costs arrive every month. If withdrawals are forced in a dry quarter, risk gets cut at the worst time; Anurag warns this optimises for drawdowns, not upside (DD P5-R34). Your options:
- keep a separate living-expense reserve;
- trade plain gap days all year, as Chirag does (DD P2-R49);
- stay employed and trade the first 15 minutes, as Anurag does (DD P4-R14).

**Q734. At what account size do extra operating complexity and reduced liquidity outweigh the benefit of scaling further?**
*Taught + Default (test).* Anurag says liquidity, not setups, is what limits scaling in India, and EP days supply it (DD P1-R17, MC P7-R39). Chirag's floor is turnover of at least ₹5 cr, possibly ₹10 cr (DD P2-R37). Starting rule: cap any position at 1–2% of the stock's 20-day median daily turnover. Scaling has stopped helping once the 25% position that 0.5% risk requires (MC P4-R36) breaks that cap in most of your candidates. Work out that account size from your own fills and slippage.

**Q735. What costs or risks arise from changing brokers, adding accounts, or splitting orders across venues?**
*Taught + Default (test).* The ICICI/Zerodha differences in the webinar are dated observations, not verified current capabilities (DD P5-R3, P5-R4). For each broker adapter, confirm supported orders, conditional triggers, authorisation, margin reservations, settlement handling, and status semantics. Aggregate issuer exposure and pending risk across accounts, but retain venue-specific order books. Splitting execution adds operational and reconciliation cost; any capacity benefit must be measured. [IN-BROKER](india-market-reference.md#broker-adapters).

**Q736. What precommitted criteria would justify keeping, simplifying, expanding, or shutting down this trading activity?**
*Default (test).* Review once a year against rules written in advance:
- **Keep:** 2-year TWR after costs beats both cash and NIFTY 500 TRI, and the maximum drawdown stayed within your limit.
- **Simplify:** one variant (say, follow-through) shows negative expectancy over ≥30 trades while Day-0 entries are positive.
- **Expand:** ≥100 trades with a 95% confidence interval on expectancy above zero.
- **Shut down:** two straight years below cash after costs, or a drawdown 1.5× your planned maximum.

This follows Chirag's rule of acting on data, not feel (DD P3-R19, P4-R19).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** unitised NAV, external cash flows, time-integrated deployed capital, effective fees, and accounting treatment.
- **Decision:** Headline strategy performance includes idle cash and costs; exact TWR and approximations must be labelled correctly. Keep income-tax estimates separate from trading charges.
- **Acceptance check:** Match valuations around cash flows and official closing mechanisms. CAGR/annualisation is inappropriate for selectively sampled trades without an actual portfolio timeline.
