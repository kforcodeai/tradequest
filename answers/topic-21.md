## 21. Intraday announcements and delayed first responses

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The sources mostly don't trade intraday announcements as they happen. Chirag says a during-market EP is usually traded later, as a follow-through or failure reset. Aishwarya tracks EP-day names all day. Delayed reactions are explained (informed buyers, awaited guidance, weak markets, committees, themes) but never timed.

**Q337. How is an intraday catalyst detected quickly enough to matter without relying on unverified social media?**
*India fact + Taught + Default (test).* India fact: companies file results and material events on the NSE and BSE corporate-announcement pages, each with an exchange timestamp and an attachment. That filing is the only verified source. The taught detection method is price-first: a net-change scan of +4% or +6% on the board-meeting date replaces the gap filter (MC P1-R18). Chirag says Chartink is fine for the recent quarter (P1-R21). Default (test): run a price and turnover alert every minute. When a name triggers, open its exchange announcements before acting. Social media is a prompt to check, never a trigger.

**Q338. What was the stock doing immediately before the publication timestamp?**
*Default (test).* Record from 1-min data:
- % change from the previous close at the filing timestamp;
- the session range so far;
- the change over the previous 30 minutes and the previous 5 sessions.

Chirag reads a change in behaviour before the event as insider action: mild is good, steep is bad (MC P3-R31, P3-R32). A participant warns about names insiders have already bought up (MC P6-R55). Default (test): if the stock was already up by at least half of its eventual session move before the timestamp, tag it “pre-moved” and study it separately.

**Q339. How is the first catalyst-response price distinguished from a price already reflecting the information?**
*Default (test).* Use the last traded price before the exchange timestamp as the reference (P_ref). The first response price is the first trade after the timestamp, and the response is (price − P_ref) ÷ P_ref. If the move before the timestamp (from the previous close) is larger than the move after it, the price already reflected the information, through a leak or anticipation. Chirag's requirement is that the driver must not be priced in already (DD P1-R5). Keep the pre- and post-timestamp moves as separate journal fields.

**Q340. What discovery scan captures an intraday surge that produces no next-day opening gap?**
*Taught + Default (test).* Taught: a net-change filter of +4% (or +6%) on the result date catches same-day EPs (MC P1-R18). Day-2 and Day-3 reactions need a stock-by-stock check of the results list (P1-R19). Stockbee's US intraday scan uses a gain above 4% with volume above 3× the 50-day average (SB-FLOW2014-R2). Chirag prefers turnover to volume multiples (DD P3-R10, P3-R15). Default (test): after each close, scan all results filed in the last 3 sessions for:
- a close at least 4% above the close before the result;
- turnover of at least ₹5 cr (DD P2-R37);
- a close in the top 30% of the day's range.

**Q341. Is there adequate time to verify the filing before an executable entry appears?**
*Taught + Your call.* Usually not. The morning gap routine has ~7 minutes from 9:08 (MC P1-R24), but an intraday spike gives no such buffer. Chirag says during-market EPs usually can't be traded that day (MC P1-R6). He also trades gaps on price alone and calls the catalyst the “least important” factor (DD P1-R4, P2-R47), so for him verification is optional. Two options:
- trade on price only, at smaller size;
- Default (test): allow 3–5 minutes to open the filing and read revenue → operating profit → EPS (MC P2-R5). If the setup triggers before then, skip it and look for a Day-1+ setup.

**Q342. Does the selected strategy permit same-session entry, or require waiting for the next session?**
*Taught + Your call.* The sources conflict. Chirag: “you usually can't trade a during-market EP during market hours that day”, so trade it later as a follow-through or failure reset (MC P1-R6). Aishwarya tracks EP-day stocks all day and takes positions, including stocks that don't gap and still reach the upper circuit (DD P2-R34). Anurag keeps looking from 9:30 (DD P2-R33). Default (test): allow same-session entries only if you watch the screen full-time and have a written variant for them (Q343). Part-timers trade only the first 5–15 minutes (DD P4-R14) and should wait for the next session.

**Q343. How are an event-response range and its breakout defined when no opening range is relevant?**
*Default (test).* Treat the filing timestamp like a 9:15 open.
- Event-response range (ERR): the high and low from the first trade after the timestamp until the first 5-min bar that fails to make a new high.
- Trigger: once at least 3 one-minute bars consolidate near the top, a buy-stop just above the ERR high. This copies the opening pattern (MC P4-R29–R31).
- Stop: the consolidation low or 2%, whichever is tighter (MC P7-R29).

If the ERR is more than 3× the stop distance, wait for a higher-low pivot inside it. Test this as a separate variant.

**Q344. What initial pause or retracement is required after a news-driven vertical spike?**
*Taught + Default (test).* After a strong opening impulse, Anurag's group waits for “a couple of small bars” near the highs rather than chasing (MC P4-R29). Five or six straight green 1-min bars are the hardest entries, so expect to miss them (DD P5-R2). An extended move needs a long consolidation before a buy (MC P7-R11). Default (test): before any bid, require a pause of at least 3 one-minute bars that stays above the spike's 50% retracement, with no later bar below the pause low. If the spike is at least 1.5× the stock's ADR, require a 30-minute base instead.

**Q345. How do late-afternoon releases change liquidity, decision time, and overnight exposure?**
*India fact + Taught + Default (test).* India fact: the market closes at 15:30, and NSE's closing price is a weighted average of the last 30 minutes. A release after ~14:30 leaves little time, thin follow-up trading, and any entry carried overnight into a new pre-open auction. Taught: most EP action happens in the first hour (MC P7-R25). Anurag plans next-day scenarios in advance for open positions (DD P3-R46, P3-R47). Default (test): no same-day entry on releases after 14:30. Treat the next session as Day 0, as for a post-market result (MC P1-R5).

**Q346. What if the announcement arrives during a trading halt or when the stock is already at its upper band?**
*India fact + Taught.* India fact: a single stock isn't halted at its band. Trades print at the band price and buy orders queue, so a fill is unlikely. A stock with a fixed price band (non-F&O) can't trade beyond it that day. F&O stocks have dynamic bands that can widen during the session; check the current NSE circular. Market-wide halts come only from index circuit breakers. Taught: stocks that open at the 20% circuit aren't taken (MC P6-R45). After an upper-circuit Day 0, plan the next day by scenario (DD P3-R47). Default (test): don't join the queue at the band. The first entry is a structure in the next session.

**Q347. How are the announcement date, first reaction date, and entry date recorded separately?**
*Default (test).* Use three date-time fields and one derived field:
1. Announcement: the exchange filing timestamp (date and IST time), tagged pre-market, during-market or post-market, as in Chirag's results sheet (MC P1-R5).
2. First-reaction date: the first session after the filing with a gap of at least 3% or a close-to-close move of at least 4% (MC P1-R7, P1-R18).
3. Entry date and time.
4. Derived: the entry's day number, counting the first-reaction date as Day 0.

The videos number days inconsistently (MC inconsistency 1, DD inconsistency 1), so store dates and derive the day numbers from them.

**Q348. What defines a delayed first response rather than follow-through from a response already underway?**
*Default (test) + Taught.* A delayed first response is the first session that meets the reaction threshold (a gap of at least 3% or a close at least 4% up) when no earlier session since the filing has met it. That session becomes Day 0. Follow-through is any later setup after a qualifying Day 0 already exists (MC P3-R43). The taught causes of delay:
- informed buyers wait for day-one emotion to fade (DD P1-R10);
- the market waits for management guidance (P1-R11);
- a weak market stalls the move (P1-R12);
- institutional committees take time (P1-R13).

Chirag's same-day filter misses Day-2 and Day-3 reactions (MC P1-R19).

**Q349. How many sessions after a catalyst can a new entry remain linked to it without requiring fresh evidence?**
*Taught + Default (test).* Anurag says an earnings EP shouldn't be delayed much unless the stock is very under-tracked or over-tracked (DD P2-R14). Theme and news moves can start later and run further (P2-R11, P2-R13, P2-R15). An earnings EP buys about one quarter of momentum (P2-R9). Default (test): a delayed first response stays linked to its catalyst for up to 3 sessions for earnings and up to 10 for a policy or theme catalyst. Follow-through setups stay linked for up to ~20 sessions (MC P3-R43), and never past the next result date.

**Q350. What if the market initially ignores good news and only reacts after a conference call or clarification?**
*Taught + Inferred.* Taught: in over-tracked companies, participants may wait for management direction before acting (DD P1-R11). Most EPs that worked were ones where management commentary cleared doubts about growth (MC P5-R50), the “confusion → clarity” case (P5-R46–R48). Inferred: treat the concall or clarification as the effective catalyst. Day 0 is the first session that reacts to it, linked to that quarter's result. Record both timestamps, and apply the normal Day-0 gap and entry rules from that session.

**Q351. How does the scanner avoid repeatedly alerting on recycled headlines from the same event?**
*Default (test).* Key each alert on symbol, exchange filing ID and event type, and alert once per filing ID. Later items, such as the investor presentation, concall transcript, press release or media articles, attach to the same event without a new alert. A new filing ID with new information (an order win, a guidance change, a rating) is a new event. After the first alert, re-alert only on price (a new reaction threshold), never on the number of headlines. Also suppress alerts for names already tagged “failed – removed” (Topic 23).

**Q352. Which risks make intraday-news EPs unsuitable for the trader's current skill or technology?**
*Your call + Taught.* Intraday-news EPs aren't suitable for you if any of these apply:
- you trade from a phone or a single screen (DD P3-R32);
- you can't enter an order within 15–30 seconds (DD P4-R41, P3-R31);
- you have less than ~2–3 quarters of EP screen time (DD P3-R34);
- you can't watch the market mid-session (DD P4-R14);
- your broker only accepts a stop after the fill, and you can't place one at once (DD P5-R3);
- you have no real-time feed of exchange filings.

The sources' own default for during-market EPs is to wait for later setups (MC P1-R6). Build skill on Day-0 opens first, with a ₹1–5 lakh account (DD P3-R36).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** receipt-to-price latency, market phase, first measurable response, halt state, and remaining session time.
- **Decision:** Intraday-news and delayed-response variants need their own trigger and confirmation clock; the opening-range template cannot be reused automatically.
- **Acceptance check:** If publication follows the apparent price jump, causality is uncertain. Archive the discrepancy and prohibit a backtest entry before the information was received.
