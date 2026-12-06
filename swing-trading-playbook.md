# The end-of-day swing trading playbook

*A beginner’s operating guide for Indian cash equities, built from the trader notes in this repository. Market mechanics, charges and tax rates were checked on 6 December 2026. They change, so re-check them before relying on them.*

## The one-page plan

1. **Protect your capital.** Trade long-only, fully paid shares from a dedicated account. No futures, options, margin funding or intraday leverage. Start in replay or paper. When you go live, cap planned loss at **0.25% of trading equity per trade** and **0.50% across open positions and pending buys**.
2. **Trade one setup.** Find a liquid stock already leading the market. Wait for it to pause near its recent highs and form a tight range. A strong daily close through the top of that range on increased volume earns a trade plan.
3. **Do your thinking after the close.** Mark the price that confirms the setup, the maximum you’ll pay, the price that invalidates it, and the quantity. Keep at most five names ready. An empty list is a normal outcome.
4. **Check once next session.** Budget a short window around **09:25 IST** to check the opening move, submit a capped delivery order, and verify the fill and protective stop. Trades can also require action on broker alerts. If your schedule and broker cannot support this, practice on paper.
5. **Manage from the daily chart.** Keep the protective stop active, exit failed or stalled breakouts, and trail a winner after it makes meaningful progress. Review trades after costs and record skipped and missed setups.

Allow roughly **45–60 minutes on the weekend, 20–25 minutes after the close, and 5–10 minutes next session when there is an order to handle**. The exact thresholds below are a first version to test. The source notes teach a process and illustrate it with trades. They supply no return estimate for this version. Start with money you can afford to lose, keep living expenses and long-term savings outside the trading account, and size for the possibility that a stop fills well below its trigger. [SEBI investor guidance](https://investor.sebi.gov.in/securities-dos_and_donts.html)

**Use your time in this order.** On the weekend, refresh the universe, review the journal and set the initial watchlist. After each close, spend five minutes on open positions and tomorrow’s protection, ten on market and watchlist charts, and five on quantity, event checks and the order plan. Handle planned exits before new entries in the next-session window. Avoid daily and monthly profit quotas. A small loss taken according to plan is a sound decision. A profitable rule break belongs in the error log.

Every threshold is collected in the [rule card](#rule-card), unfamiliar terms are in the [glossary](#glossary), and the tools and clicks are in the [daily workflow](swing-trading-daily-workflow.md).

## Before your first trade

**What swing trading is.** A swing trade holds a stock for a few days to a few weeks to capture one leg of an uptrend that is already under way. You decide from completed daily candles, own the shares outright, and fix the exit and the rupee loss before you buy. It sits between intraday trading, which needs a screen all day, and investing, which rests on years of business performance.

**How it makes money.** Expect many small losses, some trades that go nowhere, and a minority of winners several times the size of a loss. The traders in the notes treat a 30–40% win rate as normal for this style, so the result depends on keeping losses small and letting the winners run. [Section 6](#6-practice-journal-and-earn-the-right-to-scale) shows the arithmetic. [EP deep dive](videos/ep-unfiltered-deep-dive/overview.md)

**Set up once.**

| You need | What to set up | Why |
| --- | --- | --- |
| A broker account | A demat and trading account with a mainstream broker. Buy in the delivery product, called CNC at some brokers. Leave the F&O segment inactive and margin funding (MTF) off. | Delivery means fully paid shares you can hold for as long as the trade needs. |
| Sell authorization | Activate DDPI with the broker, or plan to authorize your holdings with the CDSL TPIN before the open on every trading day you hold shares. | Without it, a multi-session stop can be rejected at the moment it triggers. |
| Dedicated capital | Decide the amount once and keep it apart from savings, the emergency fund and long-term investments. | You can measure results cleanly, and a bad month cannot reach money you need. |
| Charts and a screener | A daily candlestick chart with volume and a 50-day moving average, plus a screener such as Chartink. | The whole method runs on completed daily candles. |
| A sheet and a journal | One spreadsheet that sizes the order and holds one row per decision. | The sheet does the arithmetic the same way every time. The journal is how you find out whether the rules work for you. |

## The mindset that keeps you in the game

The rules in this playbook are the easy part. Most beginners who fail had a workable setup. They sized too large, moved a stop, or dropped the rules after four losses. These habits are what let you keep following the rules long enough to learn whether they pay.

| Principle | What it looks like at your desk |
| --- | --- |
| **You are a risk manager first.** | Know the exit and the rupee loss before you buy. No single trade should be able to hurt the account. Ranjan separates the odds of a good outcome from the severity of the worst one, and avoids any decision that could wipe him out. [Ranjan on risk of ruin](https://youtu.be/_G508yzwhWg?t=4088) |
| **Think in batches of trades.** | One trade tells you almost nothing. At a 40% win rate, five losses in a row turn up in about five of every six 50-trade stretches by chance alone. Judge the method over 30–50 trades, and size so that a streak like that is survivable. |
| **Grade the decision before the result.** | A planned loss is a good trade. A profit from a broken rule goes in the error log. The traders’ phrase is to journal the process and leave out the regret. [EP deep dive](videos/ep-unfiltered-deep-dive/overview.md) |
| **Decide the stop while you are calm.** | Set it before entry and never widen it. Never add to a losing position. Averaging down is how a small planned loss becomes an account-sized one. |
| **A missed trade costs nothing.** | Skipping a gap, an extended entry or an unclear chart is part of the edge. A chased entry sits far from its stop, at a size that no longer fits the risk budget. |
| **Cash is a position.** | Most evenings end without an order, and the market gate can stay off for weeks. Naik prepares about 20 candidates and expects only a handful to confirm. [Naik’s watchlist routine](https://youtu.be/OKSFo_iGekE?t=7281) |
| **Own every decision.** | Take no tips, Telegram calls or borrowed conviction. If you cannot state the pivot, the stop and the size, you do not have a trade. |
| **A failed trade stays a trade.** | When the stop or an exit rule fires, sell. Do not promote a losing swing trade to a long-term holding. You can buy the stock again on a fresh setup. |
| **Keep pressure off the account.** | Never trade borrowed money or money you will need soon, and do not ask a small account for a monthly income. Arora links his ability to hold winners to having household expenses covered by other income. [Arora on process and income](https://youtu.be/ZxeaNvB6JNQ?t=4067) |
| **Protect your state of mind.** | Use the same size after a big win and after a loss. Place no new trade when you are angry, tired or trying to win money back. The [pause rule](#6-practice-journal-and-earn-the-right-to-scale) exists for those days. |

**Why cash shares only.** Leverage multiplies the mistakes you are still learning to stop making. SEBI’s studies of individual traders in equity derivatives keep finding that about nine in ten lose money. [SEBI study](https://www.sebi.gov.in/sebi_data/attachdocs/aug-2026/1787233506209.pdf)

## What the traders agree on

| Common lesson | What it means at your desk |
| --- | --- |
| **Market and group context matter.** Nitin Ranjan tracks new highs minus new lows. Neel Naik watches breadth and sector leadership. TradeTM shows how a rising index can mask failing setups. | Check the broad market first and compare the stock with its peers. Trade less when leadership thins or your breakouts stop following through. |
| **Demand, pause, renewed demand.** Naik, Manas Arora, Jainish Lamoria and Ranjan describe versions of an advancing stock that contracts before it goes again. Kiran Bhosale adds earnings and sector research. | Look for the prior move, narrow ranges and quieter selling, then require fresh buying through a marked level. A tidy chart or good quarterly report earns a place on the watchlist. |
| **The entry has to be near a defensible exit.** An opening trader can use a minute-bar low. A daily trader needs daily structure. | Pick the price where the trade fails, then calculate shares. Let a stock go when the entry has run too far from that price. |
| **The holding period determines the exit.** The opening traders often protect quickly. Naik can trim and trail a core. Ranjan uses different references for a swing and a longer trend. | Write the exit rules before buying. Define what counts as failure and when a trade has progressed enough to start trailing it. |
| **Rehearse decisions and review execution.** The notes separate setup quality, market conditions, sizing and whether traders actually followed their plan. | Judge the decision using the information you had at the time. Study losses and names that never triggered alongside winners. |

Naik makes many entry decisions in the final ten minutes. This version waits for a completed candle, then accepts the cost of waiting until the next session. Arora and Lamoria often enter much earlier in the day. Bhosale can hold for months. Their stop distances, allocations, and reported trade outcomes belong to those methods. The beginner version uses one entry, one daily trail and no pyramiding. [Naik](https://youtu.be/OKSFo_iGekE) · [Ranjan](https://youtu.be/_G508yzwhWg) · [Arora](https://youtu.be/ZxeaNvB6JNQ) · [Lamoria](https://youtu.be/gPXTLlqPODo) · [Bhosale](https://youtu.be/QXve5QBA5jY) · [Adapting to changing markets](videos/adapting-to-changing-markets/notes.md)

## 1. Screen from market to stock

Use daily price and volume data, a weekly chart, an earnings calendar, your broker’s order book and a simple journal. Use split- and bonus-adjusted chart data for comparisons. Use current exchange prices, permitted ticks and actual holdings for orders, especially after corporate actions. The [daily workflow](swing-trading-daily-workflow.md) turns this screen into two saved Chartink scans.

| Step | First-version rule |
| --- | --- |
| **Market gate** | Use the Nifty 500. Take new longs only if its latest completed close is above its **50-day simple moving average** and that average is higher than it was **10 sessions ago**. When the gate is off, manage existing positions and build the list. Record breadth if available, such as the share of your universe above its 20-day EMA. Use it in review while testing the simple gate. |
| **Universe and liquidity** | Start with main-board Nifty 500 stocks. Require median daily traded value of at least **₹5 crore over the last 20 completed sessions**. Use median daily `close × volume` as a screening proxy if turnover data are missing. Skip wide spreads, thin order books, and stocks subject to a fixed 2% or 5% daily band. Skip stocks under exchange surveillance (ASM or GSM) or moved to trade-for-trade settlement, where a same-day exit after buying is not possible. Check live depth before placing an order. |
| **Trend and relative strength** | Stock close above its 50-day SMA, with that average higher than 10 sessions ago. Stock within **15% of its 52-week high**, and its **60-session price return** greater than the Nifty 500’s over the same dates. Relative strength here means performance versus a benchmark. |
| **Rank and inspect** | Sort by 60-session outperformance. Inspect the top **20** weekly and daily charts. Prefer clean weekly uptrends, stocks that hold up when the index dips, and sectors with several strong charts. Choose the cleanest candidate when peers represent the same trade. Pass on isolated spikes with little steady trading between them. |
| **Sanity-check the business** | Before a name becomes ready, glance at the latest quarterly numbers and recent exchange announcements. You are looking for reasons to pass, such as collapsing sales or profit, a governance scare, or a pending merger, open offer or buyback that pins the price. Good numbers are a bonus. The chart still has to qualify. |
| **Watchlist** | Keep up to **15 developing setups** and up to **five ready names** inside that list. For each ready name, write the pivot, stop, next overhead resistance and next scheduled result. Price alerts point you to a chart. A completed candle makes it actionable. |

A market trend filter cannot detect every weak regime. Keep a count of confirmed breakouts that make progress versus those that close back in their bases. If you see a cluster of failures, study those sessions before adding risk. Ranjan’s breadth method and Naik’s percent-above-average method are separate ways to refine the gate after you have a baseline. [Nifty index definitions](https://www.niftyindices.com/resources/index-concepts/faqs) · [NSE price bands](https://www.nseindia.com/products-services/equity-market-price-bands) · [Momentum stock types](videos/momentum-stock-types/notes.md#rules-and-criteria)

## 2. Recognize one setup

**The tight continuation breakout** is a stock already moving up, a pause near the highs, and a close above the price where sellers have been stopping it.

![Annotated candlestick diagram of a tight continuation breakout, showing the advance, the pause, the shelf, the pivot, the stop, the signal day and its volume](swing-trading-setup.svg)

*The shaded box is the shelf. The pivot is its high, and the stop sits one tick below its low. The band to the right of the signal day is the only price range you buy in at the next-session check. Prices are illustrative and match the [worked trade](#one-worked-trade).*

1. **Mark the advance and pause.** Look for a visible advance into a **5–20-session** pause. Prefer a first or second orderly pause in the current uptrend. The pause should hold in the upper half of the preceding advance. A deep, erratic selloff goes back to the developing list.
2. **Mark the shelf before it breaks.** The final **3–5 completed sessions** should have overlapping, visibly narrower ranges than the earlier part of the pause, with quieter volume. Put the **pivot** at the highest price of that shelf. Put the **initial sell-stop trigger** one valid tick below the shelf low. Keep the same shelf when reviewing the signal the next day. If the stock has repeatedly cut through that low or the levels still need arguing, pass.
3. **Require a completed breakout.** The signal candle must close **above the pivot**, in the **top third of its own high–low range**, on at least **1.5× the mean daily volume of the prior 20 sessions**, excluding the signal day. If the candle trades at or below the planned stop, retire the setup.
4. **Set the highest price you’ll pay.** The buy limit must be at or above the signal close and pass three checks. It can be at most **2% above the pivot**, the stop can be at most **5% below that buy limit**, and obvious overhead resistance must leave upside of at least **2× the limit-to-stop distance**. If the signal close itself fails any of these checks, wait for a new shelf. At fresh all-time highs, mark the overhead field as clear if there is no visible resistance. The 2R room test is a filter for entry prices.

**Grade the setup before you plan it.** Every row on the right is a reason to pass.

| Stronger | Weaker |
| --- | --- |
| First or second pause of the uptrend | Third or later pause after a long, steep run |
| The pause drifts sideways and tightens from left to right | Wide, loose swings with long wicks in both directions |
| Volume dries up in the shelf, and the heaviest volume comes on up days | Heavy volume on down days inside the pause |
| Several stocks in the same sector are setting up or breaking out | The stock is alone while its peers break down |
| Clear air above, or a fresh 52-week high | Major weekly resistance just overhead |
| The levels are obvious at a glance | You have to argue with yourself about where the shelf is |

| Chart shape | How to treat it |
| --- | --- |
| Flat base or shelf | Mark the repeated ceiling and nearby structural low. This is the simplest chart to learn on. |
| Volatility contraction pattern (VCP), a flag or a cup with handle | A VCP has successively smaller swings. A flag is a short, orderly pause after a strong advance. A cup with handle is a rounded recovery with a smaller pullback near the rim. The last shelf must still pass the same rules. |
| Pullback, breakout retest or undercut-and-reclaim | Study how the stock holds up. Reconsider it when it builds a fresh shelf and confirms again. The first-version entry stays the same. |
| Day-one earnings gap, sell-climax reversal or parabolic low-float spike | Record the example for study. These have different timing and risk. |

**Earnings and news.** Maintain a small watchlist of meaningful surprises. Read the exchange filing, compare sales, operating profit and margins with the comparable prior period, and check for one-offs. A genuine earnings or news surprise plus a strong price response is often discussed as an **episodic pivot (EP)**. For this routine, watch whether the stock holds the initial move, forms a new daily shelf and confirms through it. It can then qualify under the same rule with an earnings or news tag. JWL’s first-minute move illustrates an opportunity a part-time trader can deliberately pass. [NSE announcements](https://www.nseindia.com/companies-listing/corporate-filings-announcements) · [NSE financial results](https://www.nseindia.com/companies-listing/corporate-filings-financial-results) · [EP masterclass](videos/ep-masterclass/overview.md) · [EP deep dive](videos/ep-unfiltered-deep-dive/overview.md) · [Opening EP study](videos/opening-ep-execution/notes.md) · [JWL case](videos/adapting-to-changing-markets/notes.md)

## 3. Size the trade before sending the order

- **Risk per trade** is 0.25% of current trading equity, including cash and marked-to-market holdings. **Allocation** is the cash spent buying the shares. Setting aside ₹10,000 to buy a stock says little about the size of the loss if it falls.
- **Per-stock allocation cap** is 10% of equity. Allow at most two open or pending positions, one per sector or shared theme. Reserve the cost and planned risk of pending buys as though they all fill. Cap total planned stop risk across the book at 0.50% of equity. For each filled position take `(average entry − active stop) × shares`, add estimated trading costs and slippage, and floor the result at zero. Add those figures to the planned risk of pending buys. Monitor drawdown from current account equity separately. A winner can give back open gains, and gaps can take a position through its stop.
- **Calculate shares from your buy-limit price**, your stop and your available cash. Reserve estimated round-trip charges and a slippage allowance. Reduce quantity if the costs at the calculated size exceed that allowance. A quantity of zero is a pass. So is a trade where costs consume too much of the expected move. Never shrink the stop distance to make the order fit.

```text
risk budget       = 0.0025 × trading equity
risk per share    = buy-limit price − initial stop trigger
cash for trade    = smaller of available unreserved cash and 10% of equity
shares            = smaller of the following, rounded down
                    (risk budget − cost and slippage allowance) / risk per share
                    (cash for trade − estimated buy charges) / buy-limit price
```

**A quick check.** Position size as a share of equity is roughly `risk % ÷ stop distance %`. A 0.25% risk with a 3.2% stop is about 7.8% of equity before the cost reserve. This is why a tight shelf matters. A close stop lets the same risk buy a larger position, and a wide stop shrinks the position until costs dominate.

Use a nonnegative quantity and lower the risk budget if the portfolio has less room. `1R` for review is the **actual entry minus the original stop trigger**, multiplied by filled shares. Keep that denominator fixed even after raising the stop. Net R is realized P&L after trading charges divided by this original price risk. Record slippage versus your intended fill separately so you can see the difference without counting it twice. Include brokerage where applicable, exchange and SEBI fees, STT, stamp duty, GST where applicable and demat debit charges where applicable. [Section 7](#7-costs-taxes-and-records) puts rupee figures on them. [NSE levies](https://www.nseindia.com/static/invest/first-time-investor-sebi-turnover-fees-stt-other-levies) · [Example broker charge schedule](https://zerodha.com/charges)

## 4. Enter without staring at a screen

Continuous trading in the NSE cash market runs **09:15–15:30 IST** on regular trading days. The evening signal is valid for the **next regular session only**. The intended fill range runs from **one tick above the pivot** up to your written buy limit. [NSE market hours](https://www.nseindia.com/market-data/market-timings)

**Read signals from the official close.** From 7 December 2026, stocks that have futures and options finish with a closing auction after 15:30, and the auction price is the day’s close. Other stocks close at the volume-weighted average price of the final 30 minutes. Either figure can differ from the last trade you saw at 15:30, so judge the signal on the finalized daily candle. [Closing auction explained](https://support.zerodha.com/category/trading-and-markets/trading-faqs/general/articles/closing-auction-session)

**Check the results calendar** when preparing and again before submitting the order. Skip the entry if results are scheduled from entry day through the fourth trading session after it, so the trade can run its first five sessions. Companies can give as little as two working days’ notice of a results board meeting. In results season, also look up when the company reported the same quarter last year and treat a likely date like an announced one. Quarterly results arrive within 45 days of the quarter-end, and annual results within 60 days of the March year-end. [NSE board meetings](https://www.nseindia.com/companies-listing/corporate-filings-board-meetings)

| At your next-session check | Action |
| --- | --- |
| Session opened above your buy limit or below the entry band | Skip the signal for the day. Wait for a fresh setup even if the price returns to your range. |
| Session opened in the band but the last price or best ask is now outside it, price touched the initial stop, the stock is circuit-locked, or material new information changes the plan | Skip. Leave the cash available for a different day. |
| Open, live price and best ask are inside the band, the stop is intact, and order-book depth and the spread are acceptable | Submit the sized **delivery buy limit** with the written maximum. Use immediate-or-cancel if your broker supports it for this order. Otherwise cancel any unfilled quantity immediately in your check window. Avoid leaving it pending as the setup fades. |
| Full or partial fill | Verify the individual fills and quantity, cancel the unfilled balance, and establish the protective sell for precisely the filled shares. Confirm position and stop status before leaving. If any fill was below the entry band, price touched the stop before protection went live, or protection cannot be established, exit the resulting position as soon as executable. Record the exception and fix any order or protection issue before another entry. |

A buy limit caps what you pay. It can also buy at a cheaper price after a breakdown, which is why the check and quick cancellation matter. Even a checked order can fill after the quote moves. If your broker lacks an order that enforces the intended entry conditions, attend the fill yourself. A fully unattended workflow needs verified entry conditions and linked protection that handles partial fills. Test that entire sequence at minimal size or in the broker’s simulator where available. A price alert or an after-market order (AMO) alone provides neither check. [NSE order system](https://www.nseindia.com/products-services/equity-market-trading-system) · [Qualcomm opening-scenario replay](videos/qualcomm-1999-replay/notes.md)

**Know your stop.** A stop protects you only if it exists, covers the right quantity and can actually fill.

- **The trigger and the limit are different prices.** A stop trigger releases an order. A sell stop-limit specifies the lowest price you accept and can remain unfilled if the market gaps through it. A stop-market, where supported, can fill materially below the trigger and still needs buyers. A lower circuit with no bids can block both.
- **Leave the limit room to fill.** A sell limit set a few ticks under the trigger is the usual reason a stop triggers and then misses. A lower limit accepts more slippage and is more likely to get you out. Decide that trade-off before the trade and reflect it in your slippage allowance.
- **Cover every session.** An ordinary DAY stop expires at session end. Use verified multi-session protection or arrange to renew DAY stops with coverage from the start of the next session. A 09:25 entry check alone leaves a gap in protection if the stop expired. Check protection on every holding even when you have no new entries.
- **Entry day is different.** Shares bought today settle on the next trading day. Until then they sit under positions, and afterward under holdings. Confirm that your broker’s stop works on the fresh position as well as on settled holdings.
- **Authorize the sale.** Broker triggers such as GTT have their own order type, lifespan and authorization rules. Without DDPI or a power of attorney, holdings can need a fresh CDSL TPIN authorization each trading day, or the sell is rejected when the stop triggers. Test fresh delivery protection and next-session sell authorization before relying on them.
- **Nothing triggers in the closing auction.** Unfilled exchange stop orders are cancelled when continuous trading ends at 15:30, and broker triggers such as Zerodha’s GTT stop firing at the same time. A stock in the closing auction can therefore close at or below your stop with the order untouched. Catch it at the evening review.
- **Check and reconcile.** Confirm the trigger, the sell limit if applicable, validity, eligible quantity, and holdings authorization. Set execution and rejection alerts. If a stop triggers or is rejected with shares remaining, check the order book, address the rejection or unfilled limit, and work the exit when executable. Reconcile any fills and cancel duplicate orders before replacing the exit.

[NSE order system](https://www.nseindia.com/products-services/equity-market-trading-system) · [NSE price bands](https://www.nseindia.com/products-services/equity-market-price-bands) · [Example GTT fill issues](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/why-did-my-gtt-order-trigger-but-was-not-executed) · [Example sell authorization rules](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/why-was-my-sell-gtt-order-rejected)

## 5. Exit the trade you actually took

| Event | First-version action |
| --- | --- |
| Price hits the protective stop | The stop acts during the session. Check the actual fill and remaining shares. |
| The day closes at or below the active stop with shares still held, after a closing auction, a lower circuit, or an unfilled or rejected order | Treat the stop as hit. Fix the order and exit in the next executable window. |
| Daily close at or below the breakout pivot while the initial stop is still intact | The breakout failed. Plan a full exit in the next executable session window. |
| Fifth completed session, counting entry day as session one, closes below **entry + 0.5R per share**, and the trail has never armed | Exit in the next session window. At the next opportunity, a fresh base can qualify on its own. |
| First daily close at or above **entry + 2R per share** | Start trailing the whole position. Each evening set the next-session stop to the higher of the existing stop and one tick below the **lowest low of the last five completed daily bars**, including that day. Keep it armed through ordinary pullbacks. |
| Scheduled results approach | Plan to be flat by the close of the last trading session before the announced results date. In results season, check each holding’s filings every evening, because the date can appear with two working days’ notice. If dates move or fresh disclosures change the plan, act at the next executable opportunity. |
| The market gate turns off while you hold | Take no new entries. Existing positions keep their own stops and exit rules. |

Here **R per share** means actual entry minus original stop. The trailing rule never lowers your current stop. Keep protection in place until the exit is handled. When placing a discretionary full exit, use a broker-supported linked exit or manage the cancellation and sell in the same checked window, reconciling any stop fills first. These daily rules are a training baseline. Naik can hold a stalled trade longer and trim strength. Ranjan can use a structural or moving-average trail. Track your sample before changing the time stop, trail or partial-profit rule. [Naik’s trade management](https://youtu.be/OKSFo_iGekE?t=5450) · [Ranjan on trailing stops](https://youtu.be/_G508yzwhWg?t=8656)

### One worked trade

Suppose trading equity is **₹1,00,000**, the pivot is **₹247**, the initial stop trigger is **₹242**, and the next obvious overhead resistance is **₹275**. The stock confirms at ₹249 with a strong close and 1.7× prior average volume. You write a **₹250** delivery buy limit and reserve **₹45** for charges and slippage. The stop distance at that price is **₹8** or **3.2%**. The upside to resistance is **₹25**, a little over three times the ₹8 distance. The ₹250 per-trade risk budget allows **25 shares** after rounding down `(250 − 45) ÷ 8`. The cash outlay is **₹6,250** before buy charges and estimated planned loss is **₹245** including the buffer.

The example uses a ₹0.05 tick. NSE sets the tick by price slab and resets it each month from the previous month’s last close. It is ₹0.01 below ₹250, ₹0.05 from ₹250 to ₹1,000, ₹0.10 above ₹1,000 up to ₹5,000, and larger above that. A stock trading near ₹247 can be in either of the first two slabs, so read the tick from your broker’s order window. [NSE tick-size circular](https://nsearchives.nseindia.com/content/circulars/CMTR67133.pdf)

| Path | What happens |
| --- | --- |
| Opens ₹249, still eligible at the check, fills at ₹250 | Protect 25 shares with a ₹242 trigger. For a sell stop-limit, an illustrative sell limit is ₹241.50 if the broker and the instrument allow it. That leaves only ₹0.50 of room, so a fast drop can skip it. Chart risk is ₹8 per share and 1R is ₹200. |
| Opens ₹253 or ₹245 | Pass for the day. Your plan bought strength inside a specific range. |
| Fills, then closes back at ₹246 with the stop intact | Plan the next-session full exit. The trade lost its pivot even though ₹242 held. |
| Closes at ₹266 while still held | The +2R trail arms. If the last five lows bottom at ₹253, move the stop to one valid tick below ₹253 if that raises it. |
| Gaps to ₹230 | The example ₹241.50 sell limit cannot fill there. If you replace it and exit at ₹230, the gross loss is ₹500, or **−2.5R**, before fees. |

## 6. Practice, journal, and earn the right to scale

**Weeks 1–2, learn the chart.** Replay at least 30 decisions, including failed breakouts, untriggered shelves, gap skips and winners. Hide the future bars and record the plan before advancing. Use the universe, filings and corporate actions known at that date. When daily OHLC can’t tell you whether the entry or stop happened first, flag the case or use the adverse plausible sequence for scorekeeping. Avoid assuming fills from chart highs, lows or candle closes alone. The swing drills in [TradeQuest](tradequest/) rehearse the same plan, open-check and exit decisions with these thresholds.

**Next, paper-trade the routine in real time.** Follow the same evening scan and the same next-session check. Collect at least 20 decisions, including at least 10 eligible simulated entries. Document simulated fills using observable quotes and explicit order assumptions. Rehearse an unfilled buy, a partial fill, an expired or rejected stop and a gap through the stop. Paper trading can reveal schedule and rule problems. It is a weak test of actual fills and your response to losses.

**Go live at the smallest practical size once the routine is reliable.** Use the 0.25% budget as a ceiling. Review after 30–50 fully logged exits across differing conditions, counting smaller or simulated batches separately. Before raising size, look for positive net expectancy, at least 90% adherence, no unresolved protection failures and a drawdown you can stick with. Small samples are noisy. Check whether the edge disappears after removing the best trade or increasing your slippage estimate. If there is little evidence yet, keep the size or trade on paper. Change one rule at a time and date the version.

**Scale in stages.** The first live stage is tuition. With two positions capped at 10% each, most of the account sits in cash, and charges take a visible share of every result. Its purpose is to prove you can follow the rules with real money. Ranjan warns about the opposite error too, which he calls the risk of comfort, where positions are so small that good or bad execution stops mattering. The planned loss should be tolerable and still meaningful. Stage 1 sits where Naik’s own example does, at roughly 0.2–0.25% of equity per new trade. Stages 2 and 3 are suggested defaults to test, in line with the 0.5% examples in the Arora and EP masterclass notes. [Ranjan on risk of comfort](https://youtu.be/_G508yzwhWg?t=4200) · [Naik’s risk per trade](https://youtu.be/OKSFo_iGekE?t=6732)

| Stage | You get here after | Risk per trade | Total open risk | Positions | Allocation cap | Drawdown pause |
| --- | --- | --- | --- | --- | --- | --- |
| 0. Replay and paper | Start here | None | None | Any | None | None |
| 1. Tuition | 30 replays and 20 paper decisions run to the routine | 0.25% | 0.50% | 2 | 10% | 2% |
| 2. Building | 30–50 logged live exits with positive net expectancy, 90% adherence and no open protection failure | 0.50% | 1.5% | 3 | 15% | 4% |
| 3. Working size | The same evidence again at Stage 2, including a losing stretch handled inside the rules | 0.75–1.0% | 3% | 4–5 | 20–25% | 6% |

Move up one stage at a time and drop back one stage after any pause-rule trigger. Each stage has its own drawdown pause, shown in the last column. Sections 3 to 5, the rule card and the workflow’s sheet all use the Stage 1 numbers.

**Pause rule.** Pause new live entries after three consecutive losing closed trades, a mark-to-market drawdown of your stage’s threshold, which is 2% at Stage 1, from your running trading-equity high adjusted for deposits or withdrawals, or a failure to keep a position protected. Manage any open positions. Review the actual fills and market regime, fix execution problems, and rehearse five fresh decisions on paper. Resume at smaller size, reset the pause-rule loss count, and use restart equity as the new threshold baseline. Keep recording the original drawdown.

Use one journal row for every ready signal, including skips. Keep pre-entry and exit screenshots for filled trades.

```text
Date | symbol | sector/theme | market gate | setup/catalyst | result date
Pivot | maximum buy | stop and reason | planned shares | estimated ₹ risk
Open and checked quote | order and fill | protected quantity | skip reason
Exit reason and fills | charges | net ₹ P&L | net R | followed plan? | one lesson
```

Each weekend total the net R, average win, average loss, win rate, peak-to-trough drawdown and execution mistakes. **Net expectancy is total net R divided by completed trades.** For illustration, winning 40% at an average +2.5R and losing 60% at an average −1R gives +0.4R per trade before charges. Your own averages may differ substantially. Review missed moves separately. A skipped runner tells you something about opportunity cost and nothing about your realized return. When assessing whether trading deserves more of your time and capital, compare your whole trading account, including idle cash and all costs, with a broad total-return index over the same dates. Keep long-term saving and diversified investing on their own plan.

### Three source exercises for the weekend

- **Good setups can lose.** Replay Naik’s first Motilal Oswal breakout and the later fresh base as separate decisions. Pair them with Jindal Worldwide, which failed despite constructive earnings, tightness and volume. Mark where the trade earned an exit with the information available that day. [Motilal Oswal](https://youtu.be/OKSFo_iGekE?t=2754) · [Jindal Worldwide](https://youtu.be/BoGVJ6H0e9U?t=5105)
- **Leadership shows up before the story is obvious.** Use synchronized daily charts for Indian Hotels and its benchmark. Mark where the stock held higher lows while the benchmark made lower lows. Apply the same exercise to stocks on a current watchlist. [Naik’s winner study](https://youtu.be/BoGVJ6H0e9U) · [Indian Hotels](https://youtu.be/BoGVJ6H0e9U?t=1263)
- **The next open changes the trade.** Replay Qualcomm’s gap-up, flat and gap-down scenarios and write the skip or enter decision in advance. Then do the same with a recent Indian candidate. Qualcomm is a selected US winner with gaps in intraday data, useful for decision practice. The TradeTM deep dive also asks traders to include the EPs that failed. [Qualcomm scenarios](videos/qualcomm-1999-replay/notes.md) · [EP deep dive](videos/ep-unfiltered-deep-dive/overview.md)

The first milestone is a month in which every order, risk decision and exit can be reconstructed from the journal. Consider increasing size only after you have evidence that repeating those decisions pays after costs across different markets.

## 7. Costs, taxes and records

**What a round trip costs.** At a zero-brokerage delivery broker, you pay STT of 0.1% on both the buy and the sell, stamp duty of 0.015% on the buy, small exchange and SEBI fees with GST on them, and a flat demat charge of about ₹15 each time you sell a stock. That comes to roughly 0.22% of the position plus the flat charge. [Example broker charge schedule](https://zerodha.com/charges)

| Position value | Round-trip charges | Share of the position |
| --- | --- | --- |
| ₹6,250 (the worked trade) | about ₹29 | 0.47% |
| ₹10,000 | about ₹38 | 0.38% |
| ₹25,000 | about ₹71 | 0.28% |
| ₹50,000 | about ₹127 | 0.25% |

In the worked trade, ₹29 of charges is about 15% of the ₹200 at risk, before any slippage. The flat demat charge weighs most on small positions, so an account much below ₹1 lakh pays proportionally more at Stage 1 sizes. Count every result after charges.

**Tax.** How a profit is taxed depends first on how you hold the shares. The holding period sets the rate only after that. If the shares are investments, profit on listed shares sold within 12 months is a short-term capital gain, taxed at a flat 20% plus cess and any surcharge when STT has been paid, and gains on shares held longer are taxed at 12.5% above ₹1.25 lakh a year. Short-term capital losses can then be set off against capital gains and carried forward for eight years if you file your return on time. If your trading is frequent and organized enough to be a business, or you hold the shares as stock-in-trade, the profit is business income taxed at your slab rate, with its own rules for expenses and losses. A trade closed without taking delivery, such as buying and selling the same shares on the same day, is speculative business income. Settle the treatment with a chartered accountant before your first filing and apply it consistently. Set tax aside from realized gains during the year, because paying it out of trading capital later shrinks the account, as Bhosale describes for 2022. [Income Tax Department on the sale of shares](https://www.incometaxindia.gov.in/en/sale-of-shares) · [Capital gains rates for FY 2026–27](https://www.valueresearchonline.com/learn/stocks/ltcg-stcg-tax-stock-gains-fy-2026-27/) · [Bhosale’s 2022 capital](https://youtu.be/QXve5QBA5jY?t=1250)

**Records to keep.** Keep the journal, the broker’s contract notes and its tax P&L statement for each financial year. Reconcile the journal’s net P&L with the broker statement every month. A gap between them is usually an unrecorded charge or a trade you did not log.

## 8. Common mistakes and the rule that prevents each

| Mistake | The rule that prevents it |
| --- | --- |
| Trading options or futures, or using margin funding, to grow a small account faster | Cash delivery only. [One-page plan](#the-one-page-plan) |
| Buying on a tip, a Telegram or WhatsApp call, or a social media post | Trade only setups you marked yourself. [Mindset](#the-mindset-that-keeps-you-in-the-game) |
| Penny stocks, SME listings, operator-driven names and upper-circuit chasing | Nifty 500, ₹5 crore traded value, no narrow price bands, no surveillance tags. [Section 1](#1-screen-from-market-to-stock) |
| Buying breakouts when the market is falling | The market gate. [Section 1](#1-screen-from-market-to-stock) |
| Chasing a stock that has already run or gapped | The buy limit and the next-session skip rules. [Section 4](#4-enter-without-staring-at-a-screen) |
| Sizing by gut feel or by a round rupee amount | Shares come from the stop distance and the risk budget. [Section 3](#3-size-the-trade-before-sending-the-order) |
| Keeping a mental stop | A live protective order on every holding, every session. [Section 4](#4-enter-without-staring-at-a-screen) |
| Widening the stop or averaging down | The stop only ever moves up. [Section 5](#5-exit-the-trade-you-actually-took) |
| Selling winners after a small gain while holding losers | Exits come from the table, and the trail waits for +2R. [Section 5](#5-exit-the-trade-you-actually-took) |
| Holding through results because the chart looks strong | Flat before results. [Section 5](#5-exit-the-trade-you-actually-took) |
| Several positions in one sector | One per sector or theme. [Section 3](#3-size-the-trade-before-sending-the-order) |
| Changing the rules after every loss | One change at a time, after a logged sample. [Section 6](#6-practice-journal-and-earn-the-right-to-scale) |
| Trading bigger to win back a loss | Fixed risk per trade and the pause rule. [Section 6](#6-practice-journal-and-earn-the-right-to-scale) |
| Counting gross profit and ignoring charges and tax | Score in net R and reconcile monthly. [Section 7](#7-costs-taxes-and-records) |

## Rule card

The risk, allocation and pause rows are the Stage 1 values. The [scaling table](#6-practice-journal-and-earn-the-right-to-scale) gives the limits for later stages.

| Decision | First-version rule |
| --- | --- |
| Market gate | Nifty 500 close above its 50-day SMA, and that SMA higher than 10 sessions ago |
| Universe | Nifty 500, median traded value of ₹5 crore a day over 20 sessions, no 2% or 5% band, no surveillance or trade-for-trade tag |
| Trend and strength | Close above a rising 50-day SMA, within 15% of the 52-week high, 60-session return above the Nifty 500’s |
| Pause and shelf | A 5–20 session pause in the upper half of the advance. The final 3–5 sessions are narrow and overlapping |
| Pivot and stop | Pivot at the shelf high. Stop trigger one tick below the shelf low |
| Signal day | Close above the pivot, in the top third of the day’s range, on at least 1.5× the prior 20-session average volume |
| Buy limit | At or above the signal close, at most 2% above the pivot, stop within 5% of it, at least 2R of room to resistance |
| Entry | Next session only, around 09:25. Open, last price and best ask all between one tick above the pivot and the buy limit |
| Results | No entry with results inside the first five sessions. Flat before the results date |
| Risk, Stage 1 | 0.25% of equity per trade. 0.50% across open positions and pending buys |
| Allocation, Stage 1 | At most 10% of equity per stock, two positions, one per sector or theme |
| Failed breakout | A close at or below the pivot. Exit next session |
| Time stop | Session five closes below entry + 0.5R and the trail has never armed. Exit next session |
| Trail | Arms on the first close at or above entry + 2R. Stop is the higher of the current stop and one tick below the lowest low of the last five completed sessions |
| Pause, Stage 1 | Three consecutive losing trades, a 2% drawdown from the equity high, or any protection failure |

## Glossary

| Term | Meaning |
| --- | --- |
| Allocation | The cash spent on a position, as a share of trading equity. It is different from risk. |
| AMO | After-market order. An order entered outside trading hours and sent to the exchange at the next open. |
| ASM and GSM | Exchange surveillance lists. Stocks on them can face tighter price bands and trading restrictions. |
| Breakout | A close above a level where sellers have repeatedly stopped the stock. |
| Candle | One session’s open, high, low and close drawn as a single bar. |
| Circuit or price band | The exchange’s daily limit on how far a stock can move. A stock locked at its lower circuit may have no buyers. |
| Delivery (CNC) | Buying fully paid shares that are credited to your demat account and can be held for any period. |
| DDPI and TPIN | Two ways to authorize the sale of shares from your demat account. DDPI is a standing authorization. TPIN is entered for the day. |
| Drawdown | The fall from an account’s highest value to its current value. |
| Expectancy | The average result per trade, measured in R. |
| Gap | An open well away from the previous close. |
| GTT | Good-till-triggered. A broker-held trigger that sends an order to the exchange when the price is reached, across sessions. |
| IOC | Immediate-or-cancel. An order that fills what it can at once and cancels the rest. |
| Market gate | The broad-market condition that allows new entries. |
| Pause or base | A sideways stretch within an uptrend. |
| Pivot | The price a stock must close above to confirm the setup. Here it is the shelf high. |
| R | One unit of initial risk, equal to entry minus the original stop. Results are counted in multiples of R. |
| Relative strength | A stock’s performance compared with a benchmark over the same dates. |
| Shelf | The last few narrow, overlapping sessions of a pause. |
| Slippage | The difference between the price you planned and the price you got. |
| SMA | Simple moving average. The 50-day SMA is the average of the last 50 closes. |
| Stop trigger and limit | The trigger is the price that releases a sell order. The limit is the lowest price that order will accept. |
| T+1 | Settlement on the trading day after the trade. Shares bought today reach your demat account the next trading day. |
| Tick | The smallest permitted price step for a stock. |
| Time stop | An exit for a trade that has not made progress after a set number of sessions. |
| Trade-for-trade | A settlement category in which every trade must result in delivery, so shares bought today cannot be sold the same day. |
| Traded value | Price multiplied by volume, a measure of liquidity. |
| Trail | A stop that is raised as the trade advances and never lowered. |
