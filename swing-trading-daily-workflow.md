# The part-time swing trading workflow

Use Chartink to find candidates, NSE to verify events, a spreadsheet to calculate the order, and your broker to place and reconcile it. Set aside **20 minutes after the close** and **5–10 minutes around 09:25 IST** on sessions when an order needs attention. The trader decides whether the chart qualifies and whether the order is still valid at the next-session check.

This guide applies the tight continuation breakout from the [End-of-Day Swing Trading Playbook](swing-trading-playbook.md). The thresholds are practice defaults to test on paper. Tool details were checked on 6 December 2026.

| Step | Let the tool do it | Check yourself |
| --- | --- | --- |
| Screen | Chartink filters the Nifty 500 by trend, liquidity and volume. | Check market direction. Shortlist up to two clean charts. |
| Plan the entry | A sheet calculates the highest acceptable buy limit. | Mark the pivot, stop and overhead resistance. Verify the results calendar. |
| Size | The sheet calculates whole shares and reserves cash and risk for pending orders. | Verify current trading equity, usable cash and working orders with your broker. |
| Enter and protect | A delivery limit caps the buy price. A supported broker trigger can protect confirmed holdings across sessions. | Check the open and quote, submit the buy, and verify the fill and active sell protection. |
| Exit | The broker handles the hard stop trigger. The sheet flags daily exits and calculates stop updates. | Verify actual exit fills and shares remaining. Approve and reconcile changes to sell orders. |

## 1. Screen after the close

Run one saved [Chartink scan](https://chartink.com/screener) around **18:30 IST**. Check that the date is the latest completed trading session. The free scanner uses delayed data and can be run manually. Scheduled scanner alerts are a premium feature. NSE’s revised closing auction for eligible cash equities takes effect on **7 December 2026**, so work from the finalized daily candle. [Chartink scanner FAQ](https://chartink.com/articles/scanner/stock-screener-faq/) · [NSE closing-auction circular](https://nsearchives.nseindia.com/content/circulars/CMTR77754.pdf)

Select the **Nifty 500** segment and set the scanner to match all conditions.

| Filter | What to enter |
| --- | --- |
| Stock above its trend | `Daily Close > Daily SMA(Close, 50)` |
| Trend is rising | `Daily SMA(Close, 50) > 10 days ago SMA(Close, 50)` |
| Near a 52-week high | `Daily Close ≥ 0.85 × Daily Max(252, High)` |
| Volume confirmation | `Daily Volume ≥ 1.5 × 1 day ago SMA(Volume, 20)` |
| Liquidity proxy | `Daily Close × Daily SMA(Volume, 20) ≥ 50,000,000` |

Put the **1 day ago** offset on the volume average so the signal day stays out of its own baseline. The ₹5 crore liquidity formula uses current price times mean volume as a shortcut. The full playbook uses median daily traded value across 20 sessions. The live spread and order-book depth still matter. [Chartink scanner guide](https://chartink.com/articles/scanner/scanner-user-guide/) · [NSE daily reports](https://www.nseindia.com/all-reports)

Before reviewing individual charts, check that the **Nifty 500 closed above its 50-day SMA** and that the average is higher than it was 10 sessions ago. If this market gate is off, manage existing holdings and keep building the watchlist. With the gate on, prioritize candidates whose 60-session price return exceeds the index’s return over the same dates. [Nifty Indices historical data](https://www.niftyindices.com/reports/historical-data)

Only shortlisted names need a full chart check. Confirm the stock had an advance, formed a tight shelf and finished above the shelf high in the **top third of the candle’s range**. Check the exchange results calendar. Skip entry if results are due from entry day through the end of the second trading session after entry, including intervening non-trading days. [NSE board meetings](https://www.nseindia.com/companies-listing/corporate-filings-board-meetings) · [NSE announcements](https://www.nseindia.com/companies-listing/corporate-filings-announcements)

## 2. Mark the chart and size the order

In one spreadsheet row, enter the **pivot** at the shelf high, the **initial sell-stop trigger** one permitted tick below the shelf low, the **signal close** and the nearest obvious overhead resistance. Record the permitted tick for the instrument. If the signal candle traded at or below the intended stop, retire the setup.

Have the sheet take the smallest of the following prices and round it down to the permitted tick.

| Calculation | Purpose |
| --- | --- |
| `Pivot × 1.02` | Cap the entry at 2% above the pivot. |
| `Stop ÷ 0.95` | Keep the stop within 5% of the buy limit. |
| `(Resistance + 2 × Stop) ÷ 3` | Leave at least twice the limit-to-stop distance before resistance. Omit this term if there is no visible overhead resistance. |

If the confirmed close exceeds this ceiling, skip. Otherwise, choose a buy limit at or above the close and within the ceiling. The intended fill range runs from **one tick above the pivot through the chosen buy limit**.

```text
Risk available = min(0.0025 × trading equity,
                     0.005 × trading equity − risk reserved for other positions and pending buys)
Cash available = min(usable unreserved cash, 0.10 × trading equity)
Shares by risk = floor((risk available − round-trip cost and slippage allowance)
                       ÷ (buy limit − stop))
Shares by cash = floor((cash available − estimated buy charges) ÷ buy limit)
Order quantity = max(0, min(shares by risk, shares by cash))
```

Require a positive buy limit and stop distance before calculating. Skip if the risk budget or cash is exhausted, the order quantity is zero, two slots are already taken, or the same sector or theme is already in the book. Count pending buys against both the risk and the cash limits. Use current account equity, including holdings marked to market. Broker charges and statutory levies still apply when the tools themselves are free. [NSE levies](https://www.nseindia.com/static/invest/first-time-investor-sebi-turnover-fees-stt-other-levies) · [Zerodha charge schedule](https://zerodha.com/charges)

**Example.** With ₹1 lakh of trading equity, a ₹247 pivot, a ₹242 stop, ₹275 overhead resistance and an illustrative ₹0.05 tick, the calculator gives a ₹251.90 ceiling. If you choose a ₹250 buy limit and allow ₹45 for costs and slippage, the ₹250 trade risk budget allows `floor((250 − 45) ÷ 8) = 25` shares, assuming cash and portfolio room are available. The buy costs ₹6,250 before buy charges. Planned loss including the buffer is ₹245. [Full worked trade](swing-trading-playbook.md#one-worked-trade)

## 3. Do one short next-session check

Handle existing exits first. Check the new entry around **09:25 IST**. The evening signal is valid for the next regular session only.

1. Check the session open, live last price and best ask in your broker’s book. All three must be inside your entry range. The original stop must still be intact, and the spread and depth must be acceptable. If the open was outside the band, skip even if price returns to it. An unattended buy limit can still fill on that retracement.
2. Submit a **delivery buy limit** at the planned price. Use immediate-or-cancel if your broker supports it for the order, or cancel any unfilled balance within your check window. Confirm that the remaining order really is cancelled.
3. Protect **only the actual filled quantity**. If 12 of 25 shares fill, cancel 13 and verify sell protection for 12. Check the order or trigger status, quantity, validity and authorization before leaving the order screen. If a fill is below the entry range, price touches the stop before protection goes live, or protection cannot be established, cancel any remainder and work the exit as soon as executable. Resolve any order or protection issue before another entry.

If you miss the check, pass on new entries and keep managing existing holdings. [NSE order system](https://www.nseindia.com/products-services/equity-market-trading-system) · [Zerodha immediate-or-cancel orders](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/order/articles/what-does-ioc-in-the-order-window-mean)

### Verify protection on the broker you actually use

Zerodha’s sell GTT is one example of a broker-held trigger. Verify how your broker handles fresh delivery fills, next-session validity and authorization. A DAY order expires at the end of the session. With Zerodha and CDSL TPIN authorization, customers without the applicable DDPI or POA setup must pre-authorize their holdings each trading day for a sell GTT to work. Check this before relying on overnight protection. [Zerodha GTT rules](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/what-is-the-good-till-triggered-gtt-feature) · [Zerodha sell authorization](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/why-was-my-sell-gtt-order-rejected)

A stop limit can trigger and remain unfilled when the market gaps below its sell limit. Enable broker execution and rejection notifications. If protection triggers, is rejected or fills partially, check the actual shares still held and any working sell before replacing the exit. Check the broker’s trigger hours, including how closing auctions are handled. [Triggered orders that remain unfilled](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/why-did-my-gtt-order-trigger-but-was-not-executed) · [Zerodha closing-auction order behavior](https://support.zerodha.com/category/trading-and-markets/trading-faqs/general/articles/closing-auction-session)

## 4. Make the evening exit review three flags

Keep **R per share** fixed at `actual average entry − original stop trigger`. Use the latest completed close and the last five completed daily lows. The hard stop remains active during the session.

| Flag | Rule | Action |
| --- | --- | --- |
| **Exit next session** | The close is at or below the pivot, or the fifth completed session closes below entry + 0.5R and the trail has never armed. Count entry day as session one. Also flag the deadline to be flat before scheduled results. | Work the exit in the next executable window, with an earlier planned window when needed for the results deadline. Reconcile any existing protective order and any fills. |
| **Raise stop** | A close at or above entry + 2R arms the trail. Once armed, the candidate stop is one tick below the lowest low of the last five completed sessions. | Update the broker stop only if the candidate raises it. Keep the trail armed. |
| **Hold** | The stop remains intact and no exit or raise rule applies. | Verify protection stays active and authorized for the next session. |

Handle any broker alert about a triggered or rejected stop with shares remaining as an execution issue. Keep broker-confirmed quantities current before acting on the sheet. Zerodha’s built-in trailing stop uses a fixed price gap. Calculate this playbook’s daily trail in the sheet and approve the stop update yourself. [Playbook exit rules](swing-trading-playbook.md#5-exit-the-trade-you-actually-took) · [Zerodha trailing stop](https://support.zerodha.com/category/trading-and-markets/charts-and-orders/gtt/articles/trailing-stop-loss)

## First 20 paper decisions

Run the same scan and broker check on paper before adding more tooling. Log signals that you skip and buys that do not fill. Record whether the 09:25 check fit your schedule, whether the chart and event checks were clear, and which tasks took the most time.

```text
Date | Symbol | Market gate | Pivot | Stop | Buy limit | Shares | Planned risk
Results date | Open and checked quote | Fill | Protected shares | Skip reason
Daily exit flag | Exit fill and costs | Net R | Followed the plan? | One lesson
```

If the routine fits, a later TradeQuest **Daily Desk** could accept a manually pasted shortlist and entered chart levels, calculate quantities and exit flags, and save the decision journal. The game already has entry-limit, sizing and trail calculations to build on. Start with manual input and broker approval. [TradeQuest swing calculations](tradequest/src/lib/engine/swing.ts)
