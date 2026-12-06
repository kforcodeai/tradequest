# Delayed EP adapted for Indian-market research and implementation

Prepared 9 November 2026 from the [Hindi transcript review](08-hindi-transcript-review.md) and [four Stockbee source notes](09-stockbee-source-notes.md). **The recommendations and formulas here are proposed Indian implementation choices, not claims of validated returns or a verbatim Stockbee system.**

## Correct the strategy model first

Use delayed EP as a timing umbrella: a later opportunity linked to a known catalyst. Store independent fields for direction, initial response, later structure, discovery method and holding package. A large first reaction does not disqualify a delayed entry. In our catalogue, post-reaction base/flag continuation is V04, a pullback is V05, and a failed structure/reclaim is V06. Keep the earlier quiet-response V09 as a separate experiment.

Current research priority is a **long post-reaction continuation** with a reviewed base; study pullbacks separately. The [source-informed draft](source-informed-profile.json) records what is supported and what remains undefined. It intentionally cannot compile as an executable policy until its missing entry/stop/management choices are resolved. The old [fully numeric DR hypothesis](research-profile.json) remains available for comparison, with its original ID and assumptions.

## Two discovery pipelines, one shared event ledger

### Reaction-first pipeline

1. Ingest authentic results and material company announcements from an entitled exchange/authorized source. Keep source publication, first receipt, identity validation and later human review as separate clocks.
2. Observe candidate reactions on the correct venue/session. Calculate close-to-previous-close return, opening gap, true range/ATR, traded value, share volume and a prior-50-completed-session volume ratio. That ratio definition is an **engineering proposal**; the Hindi source does not settle denominator inclusion or scaling.
3. Join reaction candidates back to actual event evidence. A price mover without a verified catalyst remains `DRIVER_UNKNOWN`, not automatically an earnings EP.
4. Review pre-event context, extension, reaction quality and subsequent structure. Keep the speaker's optional fundamental analysis separate from event authentication.
5. Place accepted events in a multi-session watch queue. The initial gap size is a measured feature, not the only discovery route. Preserve all actual results, including no-response/negative/unknown cases, for coverage and comparator research.

Useful scanner pseudocode, not a completed rule:

```text
all_results_or_verified_events
  -> comparable listing/session observations
  -> return / range / volume / liquidity features
  -> selected response rule OR recorded human response review
  -> event watch
  -> base OR pullback review under a named variant
  -> trigger, structural invalidation, price bound and expiry
  -> account/capacity/protection gates
```

The Hindi approximate move/volume filters are candidate-generation experiments. A move greater than 6.5% neither identifies the actual price band nor proves exit liquidity. Do not combine its 50-day volume suggestion with the old 20-day median rule under the same version ID.

### Fundamentals-first pipeline

Build an independent as-of queue of growth/turnaround candidates using original comparable filings. Map the screenshot concepts into Indian fields, then require a separately observed catalyst/reaction/setup before a trade proposal. A stock passing a financial screen is not a ready order.

| Concept | Indian implementation proposal | Required decision/check |
|---|---|---|
| Revenue growth | Same quarter a year earlier, same reporting scope/period, normalized units | Provider's original field semantics need reconciliation; bank/insurer metrics require their own schema |
| Repeated growth | Store latest two quarterly YoY values and their arithmetic mean as an explicit new feature | Do not mistake the prior quarter's YoY rate for sequential QoQ growth |
| Earnings growth | Comparable diluted/basic EPS chosen consistently; record PAT and exceptional items separately | Positive base, zero base and loss-to-profit are different cases; no misleading percentage across negative bases |
| Turnaround | Sign-transition/history tags plus reviewed source evidence | Specify how many periods and what constitutes recurring improvement |
| Forecasts | Timestamped pre-decision guidance or entitled analyst estimates | Missing projections remain unknown; no future actuals substituted for past estimates |
| Young company | Separate incorporation age and listing/IPO age as-of decision | No inferred end date from the truncated screenshot; newly listed history/capacity still apply |
| Capitalization | Dated share count × comparable price, in INR, with free-float context | Do not convert a US-dollar cut-off mechanically and call it an Indian eligibility rule |
| Liquidity | Median traded value, spreads, order participation and feasible liquidation size | US share counts and price floors are not Indian capacity limits |
| Institutional participation | Point-in-time shareholding disclosures and properly defined holder/group counts where available | US fund-count thresholds cannot be equated with Indian fund houses, schemes or FPI ownership percentages |

The displayed growth percentages can be retained as **separate benchmark cohorts** after metric definitions are reconciled; they are not automatically adopted account gates. The proprietary Growth 250 list has no faithfully reproducible local equivalent from the screenshot alone.

NSE's shareholding portal distinguishes reporting date, submission, revision and broadcast time. Our proposed ownership features must become available at publication/receipt, not automatically at quarter-end. Never infer that today's holders bought on the event day. [NSE shareholding disclosures](https://www.nseindia.com/companies-listing/corporate-filings-shareholding-pattern).

## Indian instrument, band and directional constraints

Use the effective listing/series, corporate-action basis, tick, settlement, suspension/surveillance state, session and broker product. Keep NSE and BSE bars/volume/routing separate; aggregate issuer exposure independently.

Read actual upper/lower price bounds and current operating-range state. Fixed cash bands differ by security; derivative-eligible securities have distinct dynamic-range mechanics. This source context does not certify today's individual security restrictions. [NSE price bands](https://www.nseindia.com/static/products-services/equity-market-price-bands), [operating-range FAQ](https://www.nseindia.com/static/trade/price-band-operating-range-flex-faqs).

Calculate executable headroom as `upper_bound / proposed_entry - 1`. Hypothetically, a ₹100 reference, ₹120 upper bound and ₹114 entry leave **5.26%**, not 6% return from entry. Keep overnight continuation potential separate from same-day headroom and from guaranteed realizable profit.

The 2023 bearish lesson cannot become an unattended multi-day Indian cash short merely by changing buy to sell. SEBI's framework prohibits naked short selling and requires settlement delivery; NSE's SLB mechanism has instrument, tenure and operational requirements. [SEBI framework](https://www.sebi.gov.in/sebi_data/attachdocs/jan-2024/1704466451731.pdf), [NSE SLB features](https://www.nseindia.com/static/products-services/slbs-features).

**Proposed initial scope:** long cash-delivery research and bearish watchlist/alerts only. A later short route must separately qualify eligible securities, actual borrow availability/fee/recall/return, settlement, broker permissions, margin, protection and gap stress. Futures/options require distinct contract/lot/expiry/basis/payoff models; they are not interchangeable replicas of the cash-short examples. Current route-specific rules remain a deployment qualification task.

## Confirmation, entry and stop placement

Before entry, require a timestamped `structure_review` or a fully specified detector: type, start/end bars, boundary, low, contraction evidence, invalidation and available-at. Watchlist membership alone never means `READY`.

For base continuation, the proposed structural template is:

```text
trigger = valid_tick_above(selected_base_high)
stop    = valid_tick_below(selected_base_low - declared_buffer)
entry   = bounded executable price under one selected trigger clock
size    = constrained quantity using maximum entry, stop, costs and gap stress
```

The choice of buffer, exact base grammar, quote/close confirmation, maximum fill and expiry is still required. A daily close confirmation cannot execute retrospectively at that close. An intraday crossing uses only the already-formed base and live evidence, without hindsight full-day volume. Keep these as separate experiment IDs.

The Hindi 4–6% discussion informs a stop-width comparison, not a rule to put every stop exactly 4% or 6% away. If structural invalidation is too distant for the chosen policy, reduce/skip according to that policy; do not invent an interior stop. If the valid structure is narrower, do not widen it solely to reach 4%. For pullbacks, identify the actual pullback invalidation; do not reuse the base-breakout stop automatically.

The old SMA20/SMA50 entry filter, first possible E0+6 signal, 1.5×/20-median confirmation, mandatory untouched E0 low, one-opportunity rule and fixed price-cap formula are **legacy experiment choices**, not new source facts. The new draft does not inherit them silently. Conversely, keeping a gap-filled name on watch never waives a stop on an actual holding.

## Holding, event age and watchlist maintenance

Choose a complete management version before simulated or real risk. The intended longer swing in the Hindi discussion conflicts with treating the old SMA10/30-session package as source-endorsed. Compare complete fast and wider/reclaim packages, including initial protection, trailing confirmation, partials, time/new-result exits, incidents and residual handling. An unnamed “hold for the big move” is incomplete.

Record event age as a feature and define a near-term and extended-review cohort prospectively. The videos' examples do not establish a universal 15- or 20-session expiry. Longer monitoring needs periodic catalyst/structure revalidation and new-result linkage; it does not justify assuming a catalyst remains valid indefinitely.

Re-evaluate after validated daily data arrive, before the next entry window, and after material news/reference/account changes. Use `WATCH`, `STRUCTURE_FORMING`, `REVIEW_REQUIRED`, `ARMED`, `TRIGGERED`, `EXPIRED` and `INVALIDATED` with reasons. Remove a triggered name from the waiting view while retaining its complete event/attempt/position history. Never delete protection because a watchlist row disappeared.

## Automation plan and remaining decisions

Build: event/evidence adapters → comparable feature snapshots → two discovery queues → reviewed structure service → versioned trigger/stop planner → shared risk reservations → replay/shadow adapter → optional verified execution/protection → journal. Reuse existing [architecture](../02-architecture.md), [sync](../05-orchestration-and-sync.md) and [account controls](../06-execution-and-risk.md).

Required additions are `discovery_method`, `initial_response_class`, `structure_type`, `source_version`, `financial_metric_basis`, `forecast_as_of`, `ownership_available_at`, `rvol_numerator/baseline/scale`, `watchlist_status` and `direction_route_capability`. AI extraction can draft evidence; deterministic code controls prices, quantities, timestamps and orders.

DP03 must separate source authenticity from the selected discretionary/fundamental gate; DP04 must freeze the first post-reaction structure/entry profile; DP07 must choose full management; DP05/DP06/DP08/DP09 still govern capacity, account, route and timing. First implement qualified data capture, feature/rule fixtures and a reviewed watchlist. No broker activation follows from reading these sources.

The [bar-by-bar replay adaptation](14-tradetm-bar-by-bar-replay.md#answers-for-the-indian-workflow) adds versioned thesis/alternative/inactivity fields, anticipation-versus-confirmation experiments and event-level retry accounting. It also identifies a concrete calendar fixture: NSE cash traded on Sunday, 1 February 2026. Do not use weekday-only session arithmetic or compile a spoken “limit near the high” into an unspecified activation mechanism. Its twelve planned scenarios supplement the cases below; exact daily rules and account values remain open.

The [personalized-system implementation](15-tradetm-personalized-system.md) adds watchlist-partition reconciliation, evidence-backed readiness, calendar/briefing versions, joint allocation/structural-stop constraints and shared physical-position management for virtual tranches. It distinguishes new losing trades from unrealized winner giveback, and rejects silent inheritance of personal return goals, MTF use, ambiguous liquidity units or unprotected opening entries. Its eighteen planned scenarios add engineering obligations without completing the daily strategy or setting account parameters.

The [anchor/timing workshop](17-tradetm-anchors-and-entry-timing.md) explicitly includes delayed opportunities from the next session. Resolve that session from actual event availability and the exchange calendar, then apply the selected structural/clock rules; there is no universal two-week wait or automatic Day-2 trade. Its fourteen planned cases also cover unchanged triggers with changed structural risk, unattended orders and daily/intraday MA lookahead. The [exit-rules discussion](16-tradetm-exit-rules-and-discretion.md) adds ten cases for prospective management comparisons, bounded review and exit/re-entry reconciliation; no discretionary override may silently suppress adopted protection.

## Additional planned acceptance scenarios

Further implementation evidence is scoped in [the stock-selection lesson](12-tradetm-stock-selection.md) and [the risk/returns lesson](13-tradetm-risk-returns-sizing.md). Generic momentum screens do not authenticate earnings events; discretionary watch buckets do not authorize adds. The risk lesson supplies review topics, not utilization/leverage mandates or certified spreadsheet returns. Their additional scenario catalogues supplement the twelve cases below without changing an account policy.

These supplement the legacy DR scenarios and are not tests already executed against an engine.

| ID | Input | Required result |
|---|---|---|
| ST01 | Large initial reaction, later valid reviewed structure | Remains eligible for post-reaction research; quiet-first gate not imported |
| ST02 | Same candidate found by reaction and financial screens | Shared event with distinct discovery provenance; no duplicate account risk |
| ST03 | Screen's incorporation date differs from IPO date; end date truncated | Distinct fields; unknown endpoint preserved |
| ST04 | Indian ownership filing arrives after quarter-end or is revised | Feature only usable after its known receipt; no borrowed US holder-count rule |
| ST05 | Displayed RVOL is corrupt or uses an unknown scale | Recompute/quarantine; no numeric zero or forced ratio interpretation |
| ST06 | Bearish signal without qualified borrow/short capability | Watch/alerts only; no overnight cash-short order |
| ST07 | Gap fills while a held position has working protection | Reassess watch candidate; protect/manage actual holding independently |
| ST08 | Forecast/financial revision becomes available after entry | No backdating; superseding evidence and new-event review |
| ST09 | A three-session or much later setup is shown by a source | No silent conversion of illustrative duration into universal bounds |
| ST10 | Close/volume confirmation arrives after the closing session | No fill at the already-observed close; next permitted execution model |
| ST11 | Fast source exit, long-hold teaching and old profile disagree | Separate complete versions; no cherry-picked mixed exit history |
| ST12 | Update removes a triggered name from the waiting list | Event, orders, residual position and audit remain intact |
