## 50. Tweetstorms: expectations, drawdown duration, and execution mistakes

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Only the embedded opening of each of the five threads could be read (the full threads returned 403 errors), so these answers rely on four short excerpt notes and supply the missing procedures as labelled defaults.

**Q795. How much time does equity spend below its previous peak, beyond maximum drawdown depth?**
*Taught (partly) + Default (test).* One excerpt discusses time spent below previous peaks (Q-TWEETS2021-R4). The full thread was unreadable, so the notes contain no figure. To measure it, count days underwater, i.e. days since the last equity high, and report the longest and the median underwater spell each year. Anurag's view is that drawdown is a feature, and the skill is getting out of one (DD P5-R32). As a planning hypothesis, expect underwater spells longer than one results season (~3 months).

**Q796. Does return planning account for unusually favourable opportunity years versus ordinary regimes?**
*Taught + Default (test).* One excerpt links return expectations to an unusually favourable opportunity year (Q-TWEETS2021-R3). The rest of that thread wasn't retrieved, so the notes don't say how large the effect was. Locally, Anurag targets 2–4 big winners a season for 20%+ a quarter (DD P5-R19), and seasons differ: in a "gap and trap" season EPs don't work (MC P5-R4). Default: plan on the median of your past seasons, not the best one, and report the best season separately.

**Q797. How are large public rupee or dollar losses converted into comparable equity percentages and R?**
*Default (test).* You need three numbers: the loss in ₹ or $, account equity just before the trade, and planned risk per trade. Then:
- loss % = loss ÷ equity before the trade;
- loss in R = loss ÷ planned R.

Example: a $1M loss on a $50M account with 0.5% planned risk is 2% of equity, or 4R. One excerpt recounts substantial trade losses (Q-TWEETS2021-R2), but the notes give no account size, so they can't be converted. The same applies to the Qullamaggie drawdown Anurag cites, 100M → 40–50M, which is his recollection and marked [?] (DD P5-R37, ~2:15).

**Q798. What prevents an exit order from reversing a position after its intended quantity is filled?**
*Inferred + India fact + Default (test).* One excerpt mentions an accidental execution (Q-TWEETS2021-R2), but the notes don't describe how it happened. India fact: a delivery (CNC) sell larger than your holdings is generally rejected, but an intraday (MIS) sell can open a short; check your broker's product rules. Anurag notes that ICICI rejects a stop-loss sell placed before the buy has filled (DD P5-R3). Default controls:
- place exits only as SL or SL-M orders for the exact quantity held, under CNC;
- cancel the resting stop whenever you exit manually;
- check the positions screen after every exit.

**Q799. What procedure governs a costly execution mistake before normal strategy trading resumes?**
*Default (test).* The notes don't say what Qullamaggie did after his accidental execution, because the thread was blocked. Procedure:
1. Flatten or correct the position at once; don't trade to win the money back.
2. Take no new entries for the rest of the session.
3. Write an incident note: what happened, the cost in ₹ and R, and the root cause.
4. Fix the control, e.g. an order template or a quantity lock.
5. Resume at half risk for 5 trades with zero errors.

Anurag's drill for a fearful trader (a smaller account and many small trades, DD P3-R37) fits step 5.

**Q800. Which parts of an embedded thread were actually retrieved before drawing conclusions from it?**
*Taught.* Only the embedded opening of each of the five threads:
- memorable trades (31 Dec 2020);
- trading concepts (26 Nov 2020);
- return expectations (31 Dec 2020);
- drawdowns (30 Mar 2021);
- edge and process (5 Jan 2021).

Twitter returned 403 Forbidden, attempts on X also failed, and the shortened links weren't verified (source register, "Linked thread access"). No conclusion beyond Q-TWEETS2021-R1–R4 is supported.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** accessible excerpts, loss denominator, account-equity history, and actual incident timeline.
- **Decision:** Drawdown depth and duration are separate measures. Public absolute P&L without an account/risk denominator cannot be compared with a local mandate.
- **Acceptance check:** Unavailable thread continuations remain unavailable evidence. Do not infer a recovery procedure or risk limit from an anecdote’s eventual profitable outcome.
