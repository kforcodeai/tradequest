## 41. Operational resilience, automation, and process controls

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The sources give few operational rules: pre-placed orders, a fixed two-screen layout, and how two brokers handle stop orders. So most answers here are defaults to test. Automate the arithmetic and the record-keeping, never the EP judgement that the speakers say can't be coded.

**Q657. What checks confirm that market data, exchange timestamps, device clocks, and alerts are functioning before trading starts?**
*Default (test).* Check timezone-aware clock alignment, feed source timestamps, freshness/coverage, venue identity, current session profile, corporate-action references, broker session health, reconciled positions, and cash/risk reservations. A static 09:08 snapshot no longer proves auction completion. Test alerts without submitting a live order; distinguish exchange event time from receipt time. Any unknown required execution input inhibits new risk while existing exposure remains under the verified protection/incident procedure. [IN-SESSION](india-market-reference.md#sessions).

**Q658. What backup internet, device, broker access, and emergency contact route are available?**
*Default (test) + Taught.* Keep:
- two internet paths: wired broadband, plus a mobile hotspot on a different carrier;
- a second charged device, already logged in;
- the broker's web and app logins, tested weekly;
- the broker's call-and-trade number and your client ID, written on paper.

Anurag says never to trade EPs from a phone (DD P3-R32), so keep the phone for exits and stops only. Keep the screen layout the same every day (DD P3-R33).

**Q659. If the chart freezes while orders continue to execute, how is the actual position verified?**
*Default (test).* The broker's order book, trade book and positions page are the truth, not the chart. If the chart freezes:
1. Within 30 seconds, open your positions on the second device.
2. Confirm every fill and the status of each stop.
3. If that fails within 60 seconds, call the broker's dealer desk and ask for positions and pending orders, symbol by symbol.

Place no new entries until the position is confirmed.

**Q660. What happens when the order-entry platform and the broker's position page disagree?**
*Default (test).* Assume the worse case: the larger position, with no stop.
1. Refresh both screens.
2. Check the trade book (fills confirmed by the exchange) and the day's contract-note entries.
3. Place no new orders on that symbol until the two agree.
4. If they still conflict after 2 minutes, call the broker.

Meanwhile, put a stop on the quantity the positions page shows, and cancel any order that could double the exit.

**Q661. Which actions may be automated, and which require judgement that cannot yet be specified reliably?**
*Taught + Default (test).* Automate:
- pulling the event calendar and matching results dates (MC P1-R11–R16);
- the 9:08 gap sort (DD P2-R35) and the universe filters (DD P2-R37);
- position size = rupee risk ÷ rupee stop (DD P4-R25, MC P4-R33);
- placing the stop after the fill (DD P5-R4);
- the journal and alerts.

Keep manual: neglect, context, bias, conviction, and "how big a rejection is too big". Anurag says EP is "deliberately impossible to code", and no coded system has made much money from it at scale (DD P1-R21). Automate a judgement only after it passes the topic 38 tests.

**Q662. What prevents an automated alert from submitting duplicate orders after a reconnect or retry?**
*Default (test).* Use a durable decision/intent ID, transactional outbox, resource reservation, and a single writer for each account/instrument. Broker tags aid reconciliation but are not assumed to enforce idempotency. A timed-out submit becomes `ORDER_STATE_UNKNOWN`; query orders and fills before any retry. Reusing a tag alone does not prevent a duplicate order. Reconnect recovery must reconstruct cumulative fills, open orders, reserved capacity, and valid protection before new entries resume.

**Q663. How are maximum quantity, maximum notional, permissible instrument, and price bounds checked before submission?**
*Default (test).* Check each order before submitting it:
- **Quantity:** no more than (0.5% × equity) ÷ stop distance (MC P4-R36), and within the depth cap.
- **Position value:** within the 25% planned size, and never above 30% of equity (Qullamaggie's overnight cap, Q-SETUPS2021-R2).
- **Instrument:** on today's whitelist: EQ series, passing the universe filters.
- **Price:** within the day's price band and within 2% of the last traded price.
- **Total risk:** open capital risk within the daily cap.

If any check fails, the order is rejected. No overrides in the first 15 minutes.

**Q664. What protects against trading the wrong symbol, exchange, product, side, or account?**
*India fact + Default (test).* The common traps are:
- EQ vs BE (trade-for-trade) series;
- NSE vs BSE symbols;
- intraday (MIS) vs delivery (CNC) product;
- buy vs sell;
- the wrong client ID.

The broker squares off an MIS position automatically near the close, which would end a planned overnight carry. Before 9:15, prepare a filled-in order ticket for each tile (DD P4-R41), with delivery as the default product for swing trades. Read back the symbol, exchange, side and quantity before every submit.

**Q665. What happens if the entry fills while the protective-order request times out with an unknown status?**
*Default (test).* Mark protection state unknown and inhibit new risk. Query broker order history and trades, including in-flight changes, to establish confirmed shares and valid remaining exits. Do not blindly resubmit, cancel/recreate, or assume protection absent solely because a response timed out. Apply the predeclared emergency procedure to verified residual exposure. If the broker cannot be reached, use the documented alternate contact route; successful flattening cannot be guaranteed during an outage, halt, or locked circuit.

**Q666. How is cancel-and-replace handled without leaving a position unintentionally unprotected or double-covered?**
*Default (test) + India fact.* A modification can fail or race with execution; it does not guarantee exactly one valid protective order. Serialise operations, await acknowledgement, then reconcile cumulative fills and remaining quantity. Before replacement, establish whether cancellation is confirmed or the order has traded. Reduce-only behaviour must be an actual verified broker capability, not an assumed property of a cash product. Record every intermediate state and inhibit adds during uncertainty. [IN-BROKER](india-market-reference.md#broker-adapters).

**Q667. What kill switch stops new orders, and what separate procedure manages existing positions?**
*Default (test).* Separate `disable_new_risk` from `reduce_existing_exposure`. The first blocks entries/adds and cancels risk-increasing orders with acknowledgement; it does not indiscriminately cancel existing protection. The second reconciles positions and executes configured risk-reducing actions where feasible. Broker account/segment kill switches may have different effects, so verify their semantics. Loss, stale-data, order-state, and connectivity triggers need explicit policy values and recovery conditions; no arbitrary waiting period should be inferred as universally safe.

**Q668. How are broker API limits, authentication expiry, session resets, and order-status delays monitored where automation is used?**
*India fact + Default (test).* Many Indian broker APIs need a fresh login token each day, and impose rate limits and caps on orders per second. Check your broker's documentation and the current SEBI circular on retail algorithmic trading. Monitor:
- token validity, checked at 8:50;
- a heartbeat every 5 seconds;
- order-status delay, logged for every order, with an alert if any status takes more than 3 seconds.

After a session reset, reconcile positions before sending anything.

**Q669. What changes in exchange rules, broker risk controls, or data definitions require updating the system?**
*India fact + Default (test).* Review these before each results season (Chirag repeats his deep dive every quarter, MC P1-R4):
- price-band changes, ASM/GSM lists and trade-for-trade lists;
- F&O inclusions, which bring dynamic price bands;
- broker margin and stop-order rules, e.g. which stop types are allowed (DD P5-R3);
- charges;
- results deadlines (45 days after quarter end; 60 for Q4);
- data-vendor adjustments for splits and bonuses;
- screener definitions, e.g. the gap measured from the previous close (MC P4-R27).

Log each change with its date.

**Q670. How are credentials, backups, and journal data protected against loss without disrupting emergency access?**
*Default (test).*
- **Credentials:** in a password manager, with app-based 2FA. No passwords on paper.
- **Journal and research data:** three copies on two kinds of media, one off-site (e.g. local disk, external drive, cloud). Back up weekly and before each season.
- **Emergency card:** holds only the broker's helpline and call-and-trade number, your client ID and the emergency steps.

Test a restore once a quarter.

**Q671. What post-incident review identifies the root cause, loss, and required correction before normal trading resumes?**
*Default (test).* Within 24 hours, record:
- a minute-by-minute timeline;
- the loss in ₹ and in R;
- the root cause: keep asking "why" until you reach a gap in the process;
- the type of cause: human, broker, data or connectivity.

Write the fix as a checklist change or a pre-trade check (Q663). Return to full size only after the fix passes a dry run, and trade at 0.5× for the next 5 trades. Anurag's journal rule applies: record process lessons, not regret (DD P2-R26).

**Q672. What manual fallback can actually be executed under pressure rather than merely described in a document?**
*Taught + Default (test).* A fallback is real only if you have timed it. Run a monthly drill:
1. From the backup device, flatten a dummy position and place stops within 2 minutes.
2. Call the dealer desk and time the call.

Build typing and order-entry speed with Anurag's reverse-alphabet drill (DD P3-R35), and practise on small size (DD P3-R36, DD P3-R37). Keep the layout fixed so the routine becomes procedural memory (DD P3-R33). If a drill fails, cut overnight carry until it passes.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** durable intent ledger, broker events, source clocks, account permissions, and reconnect snapshots.
- **Decision:** Reserve, submit, acknowledge, reconcile, and recover explicitly. Use persistent deduplication plus a single writer; tags and retries alone are insufficient.
- **Acceptance check:** Unknown order status stops new risk while valid protection remains. The future execution adapter must satisfy the applicable retail-algo route and preserve the complete audit trail.
