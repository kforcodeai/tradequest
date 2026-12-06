# The part-time swing trading workflow

Use Chartink to find candidates, NSE to verify events, a spreadsheet to calculate the order, and your broker to place and reconcile it. Set aside **45–60 minutes on the weekend**, **20 minutes after the close** and **5–10 minutes around 09:25 IST** on sessions when an order needs attention. Screens, arithmetic and the protective stop are handed to tools. The trader decides whether the chart qualifies and whether the order is still valid at the next-session check.

This guide applies the tight continuation breakout from the [End-of-Day Swing Trading Playbook](swing-trading-playbook.md). The thresholds are practice defaults to test on paper. Tool details were checked on 6 December 2026.

| Step | Let the tool do it | Check yourself |
| --- | --- | --- |
| Build the watchlist | Chartink finds leading stocks resting in a tight range. | Keep up to 15 charts and mark levels on up to five ready names. |
| Screen | Chartink filters the Nifty 500 for the day’s breakouts by trend, liquidity, volume and close. | Check market direction. Shortlist up to two clean charts. |
| Plan the entry | A sheet calculates the highest acceptable buy limit. | Mark the pivot, stop and overhead resistance. Verify the results calendar. |
| Size | The sheet calculates whole shares and reserves cash and risk for pending orders. | Verify current trading equity, usable cash and working orders with your broker. |
| Enter and protect | A delivery limit caps the buy price. A supported broker trigger can protect confirmed holdings across sessions. | Check the open and quote, submit the buy, and verify the fill and active sell protection. |
| Exit | The broker handles the hard stop trigger. The sheet calculates exit levels and stop updates. | Verify actual exit fills and shares remaining. Approve and reconcile changes to sell orders. |

## The week at a glance

| When | Time | What happens |
| --- | --- | --- |
| Weekend | 45–60 minutes | Run the watchlist scan, mark levels, check results dates, review the journal. |
| Each evening, after about 18:30 IST | 20 minutes | Review open positions, check the market gate, run the breakout scan, check charts and events, write the order plan. |
| Before the open, on any day you hold shares | 2 minutes, only if your account lacks DDPI or you rely on DAY stops | Authorize holdings with the CDSL TPIN after 07:00, or place the day’s stops, so every position is protected from 09:15. |
| Next session, around 09:25 IST | 5–10 minutes, only when an exit or entry is pending | Handle exits, run the open check, buy, protect the fill. |

Most evenings end at the scan with nothing to plan. That is the routine working.

## 0. Set up once

1. **Broker.** Use the delivery product only. Activate DDPI. It is what keeps this routine part-time. Without it, a Zerodha sell GTT needs a fresh CDSL TPIN authorization after 07:00 on every trading day you hold shares, and a stop that is not authorized before the open is rejected when it triggers. Turn on order, trigger and rejection notifications. Then rehearse the whole sequence with one share: a buy limit, a protective stop trigger, a change to the trigger, and a cancellation.
2. **Chart template.** Daily candles with a 50-day SMA, volume with its 20-day average, a Donchian Channel set to 5, and Rate of Change set to 60. The lower Donchian band is the lowest low of the last five sessions, which is the trail level. Rate of Change gives the 60-session return, which you compare between the stock and the Nifty 500. Your broker’s charts are enough. TradingView’s free plan limits how many indicators and alerts you can keep.
3. **Chartink.** Create a free login, build the two scans below on the **Nifty 500** segment with all conditions required, and save them.
4. **Sheet.** One tab that sizes the order, one tab for open positions, and one journal tab with a row per decision.

## 1. Weekend: build the watchlist

A breakout is easier to judge on a chart you have already studied. The weekend scan finds leaders that are resting, so the levels are marked before the signal arrives.

Both scans share four base filters.

| Base filter | What to enter in Chartink |
| --- | --- |
| Stock above its trend | `Latest Close > Latest SMA(Close, 50)` |
| Trend is rising | `Latest SMA(Close, 50) > 10 days ago SMA(Close, 50)` |
| Near a 52-week high | `Latest Close >= Latest Max(252, Latest High) * 0.85` |
| Liquidity proxy | `Latest Close * Latest SMA(Volume, 20) >= 50000000` |

**Scan A, tight leaders.** Add two filters to the base.

| Filter | What to enter in Chartink |
| --- | --- |
| Leading the index | `Latest Close > 60 days ago Close * M` |
| Five sessions inside a 5% box | `Latest Max(5, Latest High) <= Latest Min(5, Latest Low) * 1.05` |

`M` is the Nifty 500’s 60-session move on the day you run the scan. Read the Rate of Change (60) value on the index chart. If it shows +6%, enter 1.06. If it shows −3%, enter 0.97. Refresh it every time you run this scan, because a value from an earlier session compares the stock and the index over different dates.

A stop more than 5% below the buy limit fails the playbook’s rule, so a shelf deeper than about 5% cannot produce a trade. The scan only says the stock is tight. You still judge whether there was an advance, whether the pause is orderly and whether the last few sessions are narrower than the ones before.

For each result, open the weekly and daily charts.

1. Keep up to **15 developing setups**. Drop the rest without regret.
2. For up to **five ready names**, write the pivot at the shelf high, the stop one tick below the shelf low, the next overhead resistance and the next results date.
3. Optionally set a price alert at each pivot. An alert tells you to look at the chart after the close. It is never an order.
4. Review the week’s journal rows and total the net R.

The ₹5 crore liquidity formula uses current price times mean volume as a shortcut. The full playbook uses median daily traded value across 20 sessions. The live spread and order-book depth still matter. [Chartink scanner guide](https://chartink.com/articles/scanner/scanner-user-guide/) · [NSE daily reports](https://www.nseindia.com/all-reports)

## 2. Each evening: review open positions first

Keep **R per share** fixed at `actual average entry − original stop trigger`. Use the latest completed close and the last five completed daily lows. The hard stop remains active during the session.

| Flag | Rule | Action |
| --- | --- | --- |
| **Exit next session** | The close is at or below the pivot, or the fifth completed session closes below entry + 0.5R and the trail has never armed. Count entry day as session one. Also flag a close at or below the active stop with shares still held, and the deadline to be flat before scheduled results. | Work the exit in the next executable window, with an earlier planned window when needed for the results deadline. Reconcile any existing protective order and any fills. |
| **Raise stop** | A close at or above entry + 2R arms the trail. Once armed, the candidate stop is one tick below the lowest low of the last five completed sessions. | Update the broker stop only if the candidate raises it. Keep the trail armed. |
| **Hold** | The stop remains intact and no exit or raise rule applies. | Verify protection stays active and authorized for the next session. |

Handle any broker alert about a triggered or rejected stop with shares remaining as an execution issue. Keep broker-confirmed quantities current before acting on the sheet. In results season, check each holding’s exchange filings every evening, because a results date can be announced with two working days’ notice. Zerodha’s built-in trailing stop uses a fixed price gap. Calculate this playbook’s daily trail in the sheet and approve the stop update yourself. [Playbook exit rules](swing-trading-playbook.md#5-exit-the-trade-you-actually-took) · [Zerodha trailing stop](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/trailing-stop-loss)

## 3. Each evening: find and check candidates

**Check the market gate.** Open the Nifty 500 chart. New entries need its close above the 50-day SMA and that average higher than it was 10 sessions ago. Note the index’s Rate of Change (60) while you are there. If the gate is off, stop here, manage existing holdings and keep building the watchlist. [Nifty Indices historical data](https://www.niftyindices.com/reports/historical-data)

**Run Scan B, breakout today,** around **18:30 IST**. Add four filters to the base.

| Filter | What to enter in Chartink |
| --- | --- |
| Volume confirmation | `Latest Volume >= 1 day ago SMA(Volume, 20) * 1.5` |
| Closed above the recent highs | `Latest Close > 1 day ago Max(3, Latest High)` |
| Closed in the top third of the day’s range | `Latest Close >= Latest Low + (Latest High - Latest Low) * 0.66` |
| The prior sessions were tight | `1 day ago Max(3, Latest High) <= 1 day ago Min(3, Latest Low) * 1.05` |

Put the **1 day ago** offset on the volume average so the signal day stays out of its own baseline. Every filter is a condition the playbook already requires, so the scan narrows the list without deciding the trade. Check that the date is the latest completed trading session. Run the scan after the close and before the next pre-open, because “Latest” moves to the new, unfinished candle once the next session starts. The free scanner is delayed by a few minutes during market hours and is run manually. Scheduled scanner alerts are a premium feature. [Chartink scanner FAQ](https://chartink.com/articles/scanner/stock-screener-faq/)

**Work from the official close.** From 7 December 2026, continuous trading ends at 15:30 for every stock, and stocks with futures and options then go through a closing auction that sets the day’s close by about 15:45. Other stocks close at the volume-weighted average price of the final 30 minutes. Either can differ from the last price you saw at 15:30, so confirm the close of any name you plan to trade on the finalized daily candle. [NSE closing-auction circular](https://nsearchives.nseindia.com/content/circulars/CMTR77754.pdf) · [Zerodha closing-auction order behavior](https://support.zerodha.com/category/trading-and-markets/trading-faqs/general/articles/closing-auction-session)

**Check the chart.** Only shortlisted names need a full look, and a name already on your watchlist takes a minute. Confirm the stock had an advance, formed a tight shelf and finished above the shelf high in the **top third of the candle’s range**. Confirm relative strength on the same dates. The stock’s Rate of Change (60) must be higher than the index’s value for that session. Scan B leaves this out because a number typed into a saved scan goes stale. If the signal candle traded at or below the intended stop, retire the setup. Keep at most two.

**Check events.** Do this for each name you would actually buy.

- **Results.** Skip the entry if results are due from entry day through the fourth trading session after it. A company can announce its results board meeting with two working days’ notice, so during results season also check when it reported the same quarter last year and treat a likely date as a scheduled one. [NSE board meetings](https://www.nseindia.com/companies-listing/corporate-filings-board-meetings)
- **Announcements.** Scan the last few exchange filings for anything that changes the trade, such as a merger, an open offer, a buyback or a regulatory order. [NSE announcements](https://www.nseindia.com/companies-listing/corporate-filings-announcements)
- **Restrictions.** Skip a stock in a fixed 2% or 5% price band, on a surveillance list (ASM or GSM), or in trade-for-trade settlement. Brokers flag these in the order window.

## 4. Mark the chart and size the order

In one spreadsheet row, enter the **pivot** at the shelf high, the **initial sell-stop trigger** one permitted tick below the shelf low, the **signal close** and the nearest obvious overhead resistance. Record the permitted tick for the instrument. NSE sets it by price slab, at ₹0.01 below ₹250, ₹0.05 from ₹250 to ₹1,000 and ₹0.10 above ₹1,000 up to ₹5,000, reset monthly from the previous month’s last close. Read it from the order window. [NSE tick-size circular](https://nsearchives.nseindia.com/content/circulars/CMTR67133.pdf)

Have the sheet take the smallest of the following prices and round it down to the permitted tick.

| Calculation | Purpose |
| --- | --- |
| `Pivot × 1.02` | Cap the entry at 2% above the pivot. |
| `Stop ÷ 0.95` | Keep the stop within 5% of the buy limit. |
| `(Resistance + 2 × Stop) ÷ 3` | Leave at least twice the limit-to-stop distance before resistance. Omit this term if there is no visible overhead resistance. |

If the confirmed close exceeds this ceiling, skip. Otherwise, choose a buy limit at or above the close and within the ceiling. The intended fill range runs from **one tick above the pivot through the chosen buy limit**.

```text
Proceed only if 0 < stop < buy limit and risk available > cost and slippage allowance
Risk available = min(0.0025 × trading equity,
                     0.005 × trading equity − risk reserved for other positions and pending buys)
Cash available = min(usable unreserved cash, 0.10 × trading equity)
Shares by risk = floor((risk available − round-trip cost and slippage allowance)
                       ÷ (buy limit − stop))
Shares by cash = floor((cash available − estimated buy charges) ÷ buy limit)
Order quantity = max(0, min(shares by risk, shares by cash))
```

Require a positive buy limit and stop distance before calculating. Skip if the risk budget or cash is exhausted, the order quantity is zero, two slots are already taken, or the same sector or theme is already in the book. Count pending buys against both the risk and the cash limits. Use current account equity, including holdings marked to market. Broker charges and statutory levies still apply when the tools themselves are free. [NSE levies](https://www.nseindia.com/static/invest/first-time-investor-sebi-turnover-fees-stt-other-levies) · [Zerodha charge schedule](https://zerodha.com/charges)

### The sheet, cell by cell

These formulas work in Google Sheets and Excel, and row 6 can be copied down for each new plan. Type the levels from the chart and the balances from the broker. Keep stop prices typed by hand from the chart and away from delayed price feeds.

| Cell | Holds | What to enter |
| --- | --- | --- |
| B1 | Trading equity | Cash plus holdings at market value, from the broker |
| B2 | Usable cash | Cash not already reserved for pending buys |
| B3 | Risk already reserved | The total from the positions tab, plus pending buys |
| A6 to F6 | Symbol, pivot, stop trigger, resistance, tick, signal close | From the chart. Leave resistance blank if there is none |
| G6 | Buy ceiling | `=FLOOR(MIN(B6*1.02, C6/0.95, IF(D6="", B6*1.02, (D6+2*C6)/3)), E6)` |
| H6 | Your buy limit | A price from the signal close up to the ceiling |
| I6 | Cost and slippage allowance | Rupees, estimated as below |
| J6 | Risk available | `=MIN(0.0025*$B$1, 0.005*$B$1-$B$3)` |
| K6 | Order quantity | `=IF(AND(C6>0, C6<H6, J6>I6), MAX(0, MIN(INT((J6-I6)/(H6-C6)), INT(MIN($B$2, 0.1*$B$1)/(H6*1.0012)))), 0)` |
| L6 | Verdict | `=IFERROR(IF(AND(C6>0, C6<B6, F6>B6, F6<=G6, H6>=F6, H6<=G6, K6>=1), "PLAN", "SKIP"), "SKIP")` |

K6 returns zero unless the stop is below the buy limit and the remaining risk exceeds the allowance. Without that guard, a stop typed above the limit and an exhausted risk budget are two negatives that divide into a positive quantity. L6 returns `SKIP` for any missing or invalid input. The formulas hold the **Stage 1** limits of 0.25% per trade, 0.50% in total, a 10% allocation and two positions. Change them only when the playbook’s [scaling table](swing-trading-playbook.md#6-practice-journal-and-earn-the-right-to-scale) moves you up a stage.

The `1.0012` covers buy-side STT, stamp duty and exchange fees at a zero-brokerage delivery broker. For the allowance in I6, estimate round-trip charges at about 0.23% of the position value plus about ₹16 for the demat charge on the sell, then add your slippage estimate.

On the positions tab, keep one row per holding.

| Value | Formula |
| --- | --- |
| R per share | `actual entry − original stop` |
| Session-five progress level | `entry + 0.5 × R` |
| Level that arms the trail | `entry + 2 × R` |
| Candidate trail stop | `five-day low − tick`, read from the lower Donchian band |
| New stop once armed | `MAX(current stop, candidate trail stop)` |
| Risk reserved | `MAX(0, (entry − current stop) × shares + cost allowance)` |

**Example.** With ₹1 lakh of trading equity, a ₹247 pivot, a ₹242 stop, ₹275 overhead resistance and an illustrative ₹0.05 tick, the calculator gives a ₹251.90 ceiling. If you choose a ₹250 buy limit and allow ₹45 for costs and slippage, the ₹250 trade risk budget allows `floor((250 − 45) ÷ 8) = 25` shares, assuming cash and portfolio room are available. The buy costs ₹6,250 before buy charges. Planned loss including the buffer is ₹245. The ₹45 is about ₹30 of charges and ₹15 of slippage. [Full worked trade](swing-trading-playbook.md#one-worked-trade)

## 5. Do one short next-session check

Protection comes before everything else. On any day you hold shares without DDPI, authorize them before the open, whether or not you plan to trade. Then handle existing exits. Check the new entry around **09:25 IST**. The evening signal is valid for the next regular session only.

1. Check the session open, live last price and best ask in your broker’s book. All three must be inside your entry range. The original stop must still be intact, and the spread and depth must be acceptable. If the open was outside the band, skip even if price returns to it. An unattended buy limit can still fill on that retracement.
2. Submit a **delivery buy limit** at the planned price. Use immediate-or-cancel if your broker supports it for the order, or cancel any unfilled balance within your check window. Confirm that the remaining order really is cancelled.
3. Protect **only the actual filled quantity**. If 12 of 25 shares fill, cancel 13 and verify sell protection for 12. Check the order or trigger status, quantity, validity and authorization before leaving the order screen. If a fill is below the entry range, price touches the stop before protection goes live, or protection cannot be established, cancel any remainder and work the exit as soon as executable. Resolve any order or protection issue before another entry.

If you miss the check, pass on new entries and keep managing existing holdings. Avoid replacing the check with an after-market order or a buy trigger. Either one can fill on a gap or a breakdown that the check would have skipped. [NSE order system](https://www.nseindia.com/products-services/equity-market-trading-system) · [Zerodha immediate-or-cancel orders](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/order/articles/what-does-ioc-in-the-order-window-mean)

### Verify protection on the broker you actually use

Zerodha’s sell GTT is one example of a broker-held trigger. It is free, stays active for up to 365 days, fires once, and places either a limit order or a market order with price protection. Verify how your broker handles fresh delivery fills, next-session validity and authorization. [Zerodha GTT rules](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/what-is-the-good-till-triggered-gtt-feature)

- **Entry day.** Shares bought today sit under positions until they settle the next trading day. On Zerodha a sell GTT can be created from that open position or attached in the buy order window. Open the GTT list afterward and confirm the trigger, quantity and status against your actual fill.
- **Authorization.** A DAY order expires at the end of the session. With Zerodha and CDSL TPIN authorization, customers without the applicable DDPI or POA setup must pre-authorize their holdings each trading day for a sell GTT to work. The authorization lasts one day and has to be made after 07:00 that morning, so it is a daily pre-open task for as long as you hold shares. Check this before relying on overnight protection. [Zerodha sell authorization](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/why-was-my-sell-gtt-order-rejected)
- **Gaps.** A stop limit can trigger and remain unfilled when the market gaps below its sell limit. A market order with price protection can also stop short in a large gap. Enable broker execution and rejection notifications. If protection triggers, is rejected or fills partially, check the actual shares still held and any working sell before replacing the exit. [Triggered orders that remain unfilled](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/why-did-my-gtt-order-trigger-but-was-not-executed)
- **The close.** Check the broker’s trigger hours. On Zerodha, GTTs and price alerts on stocks trigger until 15:30, and the exchange cancels unfilled stop-loss orders when continuous trading ends. Nothing fires during the closing auction, so a stock can close at or below your stop with the order untouched. The evening review catches it. [Zerodha closing-auction order behavior](https://support.zerodha.com/category/trading-and-markets/trading-faqs/general/articles/closing-auction-session)

## First 20 paper decisions

Run the same scans and broker check on paper before adding more tooling. Log signals that you skip and buys that do not fill. Record whether the 09:25 check fit your schedule, whether the chart and event checks were clear, and which tasks took the most time.

```text
Date | Symbol | Market gate | Pivot | Stop | Buy limit | Shares | Planned risk
Results date | Open and checked quote | Fill | Protected shares | Skip reason
Daily exit flag | Exit fill and costs | Net R | Followed the plan? | One lesson
```

## What to automate later

Add tooling only after the manual routine has run for a month.

- **Worth adding.** Chartink’s paid alerts can run Scan B on a schedule and send the results by email, SMS or webhook. Broker price alerts at each pivot cost nothing.
- **Keep manual.** Judging the chart, the 09:25 open check and approving every stop change. These are the decisions the method depends on.

If the routine fits, a later TradeQuest **Daily Desk** could accept a manually pasted shortlist and entered chart levels, calculate quantities and exit flags, and save the decision journal. The game already has entry-limit, sizing and trail calculations to build on. Start with manual input and broker approval. [TradeQuest swing calculations](tradequest/src/lib/engine/swing.ts)
