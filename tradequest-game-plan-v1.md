# TradeQuest — a trading practice game for beginners

Build a browser game where a beginner runs a simulated Indian equities desk for ten minutes. They read the news, compare three stocks, decide whether to trade, and manage whatever happens next. **A planned loss can earn a high score. A lucky profit can earn a low one.**

Start with long-only NSE cash equities, fictional money, and an untimed tutorial. Use earnings gaps and follow-through trades from the repo because they give players a concrete reason to pay attention to a stock, a clear decision to make, and a way to see when their idea has failed.

## 1. What a round feels like

The first mission opens with three stocks. One has credible results and a controlled pullback. One is running hard with a wide stop. One has an attractive chart, but the reason for the gap is unclear. The player has enough attention to follow one closely.

1. **Read the setup.** Inspect the announcement, prior chart, and opening move. Pick the stock worth watching and explain why.
2. **Make a plan.** Choose **Trade**, **Wait**, or **Pass**. A trade requires a trigger, a maximum entry price, an invalidation level, and a share count. A wait requires saying what would change the decision.
3. **Advance the market.** Reveal one bar at a time or jump to the next decision. An order can fill, go untouched, or become too expensive to take. After a stop-out, the player decides whether there is a genuinely new setup.
4. **Review the decision.** Show the information available when the player acted. Give one specific piece of feedback, then reveal the outcome and show how another reasonable choice would have played out under the same simulation assumptions.
5. **Run it again with a twist.** Give the player a similar-looking setup with a different outcome. The second attempt tests whether they learned the decision or memorized the chart.

The opening replay already supplies the central tension. The stock with the strongest momentum, the stock with the best entry, and the stock that needs attention immediately can be three different names. [Opening EP execution notes](videos/opening-ep-execution/notes.md)

## 2. What beginners learn, in order

| Chapter | What the player does | What it teaches |
|---|---|---|
| **Risk before entry** | Set a stop, size a position, and face a gap through the stop. | A stop identifies where the idea fails. Position size controls planned loss. Actual loss can exceed it. [Decision contract](answers/agent-contract.md) |
| **Find the reason for the move** | Compare earnings news, a company announcement, and an unexplained gap. | Check the catalyst and when it became known. Look at how the market reacts. [Jupiter Wagons case](videos/adapting-to-changing-markets/notes.md) |
| **Choose what to watch** | Rank steady, fast-bursting, and illiquid stocks competing for attention. | The stock’s behavior affects the entry, stop, and holding plan. [Momentum types](videos/momentum-stock-types/notes.md) |
| **Plan the next move** | Commit to a response before seeing the next bar. Later, plan for gap-up, flat, and gap-down opens. | Anticipation offers better location. Confirmation can cost room. Both need an invalidation level. [Qualcomm replay](videos/qualcomm-1999-replay/notes.md) |
| **Manage the position you planned** | Choose a quick trade or a longer hold before entry. Decide whether to trail, exit, or leave the stop alone as price moves. | Manage against the original thesis. Practice giving a winner room and accepting a small loss without moving the goalposts. [EP operating guide](workflow/operating-guide.md) |
| **Wait for a second chance** | Revisit a stock after the initial reaction. Work through losses, missed triggers, blocked entries, and missing data. | A missed trade can stay missed. A second attempt needs fresh evidence and remaining risk budget. [Delayed-EP casebook](implementation-plan/delayed-ep/research-database/05-pilot-casebook.md) |

Teach one decision at a time in short drills. Then combine them in **Desk Sessions**, where the player has several candidates, limited virtual cash, and an open position demanding attention. The capstone is a simulated results week that includes quiet sessions and days when passing is the best available decision.

## 3. How the game teaches mindset

Score the decisions the player could control. Keep net P&L and drawdown visible on a separate report.

| Score | Earned by |
|---|---|
| **30 · Reading the evidence** | Naming what supports the trade, what is unknown, and what would change the view. |
| **35 · Managing risk** | Sizing correctly, respecting the price limit, and budgeting for open orders and existing positions. |
| **25 · Following the plan** | Waiting for the trigger, handling a stop-out, and letting the chosen management approach play out. |
| **10 · Reviewing honestly** | Identifying one thing to repeat or change without rewriting the original reasoning. |

**Example.** The game gives the player a ₹500 risk budget, a ₹250 maximum entry, and a ₹245 stop. With a ₹0.50 per-share allowance for costs and slippage, the position fits at **90 shares** and **₹495 of planned risk**. If the next executable price after a gap is ₹242, the loss is **₹720 before costs**. The debrief gives credit for correct sizing and asks whether that scenario fit the overnight plan. [Position sizing and stress scenarios](answers/agent-contract.md)

Make the mental traps playable. After two losses, offer a mediocre setup that tempts the player to win the money back. After a profitable chase, ask them to inspect the risk they actually took. After a sound pass on a stock that rallies, show how little the later rally tells them about their earlier decision. Include valid trades that players need to recognize, so passing on everything cannot earn mastery.

## 4. What to build first

| Milestone | Deliverable | Done when |
|---|---|---|
| **1. One complete round** | Three fictional stocks, chart replay, an order ticket, virtual cash, a stop, and an end-of-round review. | A beginner can size, wait, pass, enter, and review a trade without help. |
| **2. A starter practice pack** | Eight short drills and three desk sessions covering a clean winner, a planned loss, a lucky chase, a non-trigger, a gap through a stop, and a blocked trade. | A sound loss outscores a lucky win, and repeating a chart gives way to a fresh test of the same skill. |
| **3. Historical case authoring** | A versioned scenario format with the available evidence, decision points, fill assumptions, grading rubric, and source links. Adapt the repo’s cases where data quality and redistribution rights support it. | Every decision can be replayed deterministically. A daily candle cannot invent the order of intraday events, and exchange mechanics use the rules applicable to the scenario. [NSE market timings](https://betanseapi.nseindia.com/static/market-data/market-timings) · [NSE price bands](https://betanseapi.nseindia.com/static/products-services/equity-market-price-bands) |
| **4. Beginner playtest** | Give players unseen scenarios before and after the practice pack. | Players size more accurately, make fewer risk-budget errors, and can explain when to wait, trade, or pass on unfamiliar charts. |

For the prototype, store scenarios as versioned files, use a deterministic replay engine for fills and scoring, and save progress locally. Write the coach feedback by hand for the first pack. That will show which explanations actually help before investing in a bigger content library.

**First deliverable:** one opening session where the flashy trade makes money, the well-planned trade loses, and the player can explain why the second decision deserved the better score.
