## 48. Completed playbook, decision hierarchy, and readiness to execute

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

The sources describe several Day-0 approaches; the chain below is a research synthesis. Use the shared contract and topic-specific refinements to resolve conflicting variants before adopting any operational policy.

**Q769. Can the entire setup be stated as a coherent chain from eligible universe to catalyst, context, trigger, risk, management, and exit?**
*Inferred + Default (test).* Yes, as a specification: verified event and receipt time → current instrument/session eligibility → chosen variant/context → live trigger → deterministic cash/risk/capacity checks → reserved order intent → confirmed fills → verified protection → objective-specific management → executable exit and reconciliation. The [shared contract](agent-contract.md) defines the interfaces. The local and US source methods supply hypotheses and examples, not one already validated chain; their filters and stop styles must not be silently blended.

**Q770. Does every included EP variant have its own explicit entry, initial stop, sizing, cancellation, and exit rules?**
*Inferred + Default (test).* Not yet as a validated production policy. Each enabled Day-0, follow-through, reset, or add variant needs exact available-data conditions, trigger, initial invalidation, sizing/capacity, expiry/cancellation, execution recovery, and exit rules. A named chart pattern or generic 5% stop does not close those gaps. Keep incomplete variants research-only, with missing fields and candidate experiments explicit. A source describing an entry does not certify the broker workflow or its expected profitability.

**Q771. Are all mandatory conditions separated from ranking preferences and optional supporting information?**
*Default (test).* Store each condition with `role=eligibility|veto|ranking|trigger|risk|management|exit`, its variant scope, missing-data action, and provenance/validation status. Exchange eligibility and account limits are hard gates. A 3% gap, neglect, or volume requirement is mandatory only if the selected policy adopts it. Unused optional indicators stay disabled rather than implicitly passing. Keep unresolved source conflicts explicit; one trader's preference cannot silently become another variant's universal veto.

**Q772. If several rules conflict, is the order of precedence explicit before the trade occurs?**
*Default (test).* Apply effective market/account constraints, verified broker capabilities, hard risk limits, selected variant rules, then ranking. Conflicts within a strategy need a declared choice in its versioned policy. Fast cost protection, a reclaimed-pullback trail, and retaining the original stop are separate management experiments; do not invent an 11:00 fallback by combining teachers. Incident overrides may reduce exposure but must be logged and must not rewrite the entry objective or erase losses.

**Q773. Does each vague adjective in the playbook have an observable definition and a stated consequence?**
*Default (test).* Define each adjective through measurable fields and a consequence: neglect uses stated return/attention windows; extension names its reference and volatility unit; liquidity names intended size and executable capacity; a dead signal has explicit expiry; conviction names evidence and permitted actions. Threshold candidates remain in a parameter register with test status. Do not sum overlapping pre-event and opening returns or infer business conviction from a future Day-5 outcome unavailable at entry.

**Q774. Is each threshold tied to a source, a hypothesis, or a documented test rather than an unexplained number?**
*Taught + Default (test).* Source thresholds retain their source/variant IDs; proposed values retain `unverified` status. The caption's 5% ambiguity is not an alternative risk mandate: the 25%-position/2%-stop arithmetic implies 0.5% before costs (MC inconsistencies #8). Record definition, units, scope, candidate value, effective policy value, source, validation sample, and adoption status for every parameter. None of the account's trading thresholds is promoted merely because this collection supplies a number.

**Q775. Are formulas, units, lookbacks, bar boundaries, session times, and announcement-time conventions unambiguous?**
*Default (test) + India fact.* Adopt the [shared contract](agent-contract.md): timezone-aware timestamps; actual release/receipt/response clocks; effective-dated session profiles; separate indicative auction price, matched opening, first continuous trade, and official close. Store rates as fractions internally, money in INR, turnover in rupees with crore conversion only for display, and ATR in rupees separately from ADR%. Window endpoints and corporate-action adjustment must be explicit. A holiday-aware calendar replaces weekday arithmetic. [Current session reference](india-market-reference.md#sessions).

**Q776. Can the live checklist be completed quickly without omitting protective-order verification or aggregate-risk checks?**
*Default (test).* The live checklist is a sequence of gates, not an eight-check speed target: current session/instrument and data verified; event evidence frozen; chosen variant qualified; trigger still valid; broker capabilities confirmed; cash and risk reserved; order tracked; fills reconciled; residual protection verified. Candidates triggering together require atomic reservations. Missing an entry is preferable to bypassing a required gate. Broker-specific order states replace assumptions that a particular UI label or attached percentage stop proves protection.

**Q777. Does the playbook specify what to do after no fill, a partial fill, immediate failure, a missed trigger, or a gap through the stop?**
*Default (test).* Specify separate transitions for expired signal, no fill, part fill, confirmed cancel, immediate failure, stop trigger without fill, adverse gap, and locked exit. Use confirmed residual quantity for every recovery action. Actual loss can exceed −1R even on an immediate failure. Re-entry needs a fresh valid trigger and remaining event budget. An opening exit is an intent, not a guaranteed fill. Match session and broker capabilities to the procedure. See [contract §6](agent-contract.md).

**Q778. Are no-trade conditions and alternative scenarios as explicit as the preferred entry scenario?**
*Taught + Default (test).* The sources' no-trade list:
- EPs not yet working this season, for 9:15 open entries (MC P5-R4, P5-R8);
- a gap above 10–15%, or a circuit open (MC P6-R1, P6-R45);
- a steep move in the last 4–7 days (MC P3-R32);
- a gap into the 200 MA (MC P6-R58);
- a huge rejection bar (MC P6-R11);
- margin already full (MC P7-R17);
- an illiquid stock (MC P5-R56).

For alternatives, Anurag maps four scenarios for the day after an upper circuit (DD P3-R47). Default: at 9:08, write three lines per candidate. If it works: the pyramid point. If it fails at once: −1R. If it stalls: cost by 11:00, or carry if that was the objective.

**Q779. Which unanswered questions are material enough to block live use, and which can remain labelled research items?**
*Inferred + Default (test).* Unspecified account mandate, critical data, calendar/eligibility, entry/stop logic, sizing, resource reservations, order recovery, and exits block execution of the affected variant. An undefined follow-through stop cannot remain a harmless research question if follow-through is enabled. Optional indicators may remain untested only while disabled or governed by an explicit missingness policy. The inferred 0.5% arithmetic is not evidence authorising a 5% alternative. Historical uncertainty remains recorded without becoming a runtime choice.

**Q780. What constitutes a pass on historical evidence, forward observation, small live execution, and operational readiness?**
*Default (test).* Treat sample sizes as planning targets, not a readiness certificate. Require an operationally complete policy, point-in-time data, net-cost chronological evidence, dependence-aware uncertainty, and robustness to execution/tail scenarios. Forward records must include rejected and missed candidates. Execution checks must cover partial fills, rejected protection, timeouts, reconnects, and resource contention. Hard risk-control breaches cannot be excused by 90% average adherence. No variant is promoted by this enrichment; mandate and broker conditions remain explicit prerequisites.

**Q781. Could another competent trader execute the documented process without asking the author to supply missing judgement?**
*Taught + Inferred.* Not from the sources as they stand. Anurag says the EP is "deliberately impossible to code" (DD P1-R21). Key terms are never defined: velocity, hybrid, magnitude, EMA periods, ADR cut-offs (MC overview, Gaps). Much rests on "bias" (MC P5-R15, P6-R12). Bonde's standard is that another trader should be able to reproduce a setup from its description (SB-SETUP2014-R3). To test it, have a second trader run 30 replays from the written playbook alone. Their agreement with your decisions must reach a kappa of at least 0.6.

**Q782. What version is approved for use, and how are rule changes prevented during an active trade or evaluation period?**
*Default (test) + Taught.* Put a version number and date on the playbook. Change rules only between seasons, after the quarterly deep dive (MC P1-R4), never during a session. Fix each trade's objective before entry and don't switch it mid-trade (MC P5-R25, P5-R26, P6-R27). Freeze the rules for an evaluation block of ≥30 trades or one season, whichever is longer. Log every proposed change in the disagreement register (topic 46, Q752).

**Q783. Who reviews the system, how often is it reviewed, and what evidence triggers an extraordinary review?**
*Default (test).* Reviews:
- **Daily:** self-review on a higher timeframe (MC P7-R26).
- **Quarterly:** the deep dive (MC P1-R4), plus a peer reviewer, since the masterclass group caught classification differences one person would miss (MC P6-R51).

Trigger an extraordinary review on any of these: a drawdown beyond the planned maximum, any trade without a stop in place, three execution errors in a month, 10 straight full −1R losses, or a broker or exchange rule change such as new price bands.

**Q784. What final evidence would make the trader decide that this variant is not worth trading at all?**
*Default (test).* After ≥100 trades or 3 seasons, whichever comes later, drop the variant if any of these holds:
- expectancy after costs is ≤0, with the 95% upper bound below +0.1R;
- returns are positive but below the cash or benchmark hurdle per hour of work (topic 45, Q728);
- adherence stays below 80% for structural reasons, e.g. you can't be at the screen at 9:15.

Don't decide on fewer than ~40 trades: Anurag says 3–6 of his 30–40 trades make the year (DD P5-R20).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** complete policy manifest, unresolved requirements, evidence ledger, broker capabilities, and acceptance cases.
- **Decision:** Compile the shared contract plus one chosen variant into a reviewable specification. Unspecified critical fields prevent that variant’s execution rather than receiving plausible invented defaults.
- **Acceptance check:** Promotion is per policy version and account route. These enrichments do not constitute a trading mandate, a live deployment, or measured strategy performance.
