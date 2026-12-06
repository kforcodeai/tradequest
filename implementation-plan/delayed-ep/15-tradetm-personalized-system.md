# Personalized trading system: source notes and Indian implementation

Reviewed 9 November 2026. Source: [We Built A Personalized Trading System From Scratch | Full Uncut Session | TradeTM](https://www.youtube.com/watch?v=uAL_mrz95z4), TradeTM, published 5 June 2026 in public YouTube metadata; duration **2:30:29**. This is a coaching review for one trader, spanning goals, risk, scanning, entries, management and routine. It contributes workflow requirements; its aggressive account examples are not our account policy or a complete delayed-EP strategy.

## Retrieved evidence and limits

Archived **1,882 Hindi caption segments**: [timestamped transcript](sources/additional-videos/uAL_mrz95z4/transcript.md), [raw Hindi captions](sources/additional-videos/uAL_mrz95z4/captions.json), [public metadata](sources/additional-videos/uAL_mrz95z4/video.json) and [observation map](sources/additional-videos/uAL_mrz95z4/observations.json). The selected Hindi track is provider-labeled non-generated; both manual-labeled and automatic Hindi tracks were listed. There was no original English track. A YouTube English-translation request failed with `IpBlocked`; the [failed attempt](sources/additional-videos/uAL_mrz95z4/translation-attempt.json) is retained. No English translation is represented as retrieved.

All available Hindi caption text was reviewed, using a local Devanagari-to-Roman transliteration aid for most of the long track. Original-script passages were checked around liquidity (1:06:32), priority (1:24:40), order types (1:38:09), sizing/stop arithmetic (1:40:16), ambiguous R/time wording (1:42:37), opening protection (2:05:36), new losses versus giveback (2:17:02), trimming (2:21:02) and Indian gap risk (2:28:04). Transliteration changes script, not meaning; it does not independently correct recognition errors. Audio, chart visuals, the participant's plan, private spreadsheets, journal, scanner code and broker fills were not independently inspected.

The final raw cue ends at 9,030.88 seconds, approximately 1.88 seconds beyond integer metadata duration; preserve the discrepancy. Public watch-page metadata succeeded after oEmbed returned 401 with embedding disabled. The supplied description's later chapter labels do not reliably locate the captioned discussion, so all links below use actual caption times rather than chapter labels. Large return figures, anecdotes and success promises remain unverified. This is the same channel as the preceding TradeTM and existing MC/DD material, not independent performance corroboration.

## Timed observations and engineering consequences

The source column is a brief paraphrase. The implementation column contains our proposed design and audit; it is not a claim that the video supplies those complete rules.

| ID | Source observation / evidence | Proposed implementation or audit |
|---|---|---|
| <a id="ps-o01"></a>PS-O01 | An extra zero reportedly created a tenfold order. [2:20–3:57](https://www.youtube.com/watch?v=uAL_mrz95z4&t=140) | Validate units, quantity, notional and risk before submission; preserve the incident and reconcile actual fills. Source loss anecdotes are unverified. |
| <a id="ps-o02"></a>PS-O02 | Capital goals and average-loss figures are discussed and revised. [4:00–8:00](https://www.youtube.com/watch?v=uAL_mrz95z4&t=240) | Keep aspirations separate from account limits. Define metric population/denominator; do not turn ambiguous percentages into an adopted projection. |
| <a id="ps-o03"></a>PS-O03 | Risk changes should follow a system rather than recent excitement. [8:22–12:16](https://www.youtube.com/watch?v=uAL_mrz95z4&t=502) | Version any scaling rule before outcomes. Gains, confidence or a training milestone do not independently authorize higher risk. |
| <a id="ps-o04"></a>PS-O04 | Larger positions may be split across faster exits and a retained portion. [12:18–18:36](https://www.youtube.com/watch?v=uAL_mrz95z4&t=738) | Define tranche quantities, rules and precedence while retaining one physical position and protection ledger. |
| <a id="ps-o05"></a>PS-O05 | Personal allocation ranges and alternative examples are proposed. [18:37–24:09](https://www.youtube.com/watch?v=uAL_mrz95z4&t=1117) | Clarify NAV versus holding-fraction denominators; a minimum allocation cannot override structural risk or execution capacity. |
| <a id="ps-o06"></a>PS-O06 | A count of open-risk trades is offered to restrain overtrading. [25:06–26:50](https://www.youtube.com/watch?v=uAL_mrz95z4&t=1506) | Count, INR stress, exposure, funds and cumulative loss are separate constraints. A cost-stop holding still consumes capacity and gap risk. |
| <a id="ps-o07"></a>PS-O07 | High returns during favourable swings are framed as goals. [28:00–31:40](https://www.youtube.com/watch?v=uAL_mrz95z4&t=1680) | Retain as source coaching, not a forecast or trade quota. Net economics, joint portfolio feasibility and uncertainty need evidence. |
| <a id="ps-o08"></a>PS-O08 | Several setups are matched to different market situations. [35:07–38:05](https://www.youtube.com/watch?v=uAL_mrz95z4&t=2107) | Keep variant/direction/timeframe identifiers and capability gates. Similar principles do not make all families an earnings delayed EP. |
| <a id="ps-o09"></a>PS-O09 | Context and interpretation are preferred over a single breadth/MA cutoff. [38:05–41:45](https://www.youtube.com/watch?v=uAL_mrz95z4&t=2285) | Record the market opinion and its inputs without treating it as truth or permission; test declared context features separately. |
| <a id="ps-o10"></a>PS-O10 | The speaker describes adjustment work and inclusion of delisted stocks. [42:00–44:57](https://www.youtube.com/watch?v=uAL_mrz95z4&t=2520) | Qualify point-in-time universe, actions, missing/revised records and intended-use rights; this is a self-report, not an inspected dataset. |
| <a id="ps-o11"></a>PS-O11 | Historical cycles and clustered breakouts inform the market view. [44:57–47:45](https://www.youtube.com/watch?v=uAL_mrz95z4&t=2697) | Define labels and cluster dependence, retain failed cases and avoid treating a retrospectively obvious cycle as known at the time. |
| <a id="ps-o12"></a>PS-O12 | An AI-assisted calendar and morning alerts are described. [47:56–49:08](https://www.youtube.com/watch?v=uAL_mrz95z4&t=2876) | Use official dated sources, distinct event clocks, revision handling and idempotent delivery; no calendar task is created by this research. |
| <a id="ps-o13"></a>PS-O13 | Global/Indian indices and an AI-suggested composite enter a proposed brief. [49:08–52:38](https://www.youtube.com/watch?v=uAL_mrz95z4&t=2948) | Qualify units, transformations, synchrony and weights; generated code or a plausible narrative does not validate a predictive indicator. |
| <a id="ps-o14"></a>PS-O14 | Broad cycle, short swing and daily awareness are distinguished. [54:50–1:05:30](https://www.youtube.com/watch?v=uAL_mrz95z4&t=3290) | Version observation and forecast horizons. Awareness is advisory unless an exact permission rule has been adopted; examples are not fixed expiry. |
| <a id="ps-o15"></a>PS-O15 | A five-crore average-volume criterion and minute-chart spread check are mentioned. [1:06:30–1:07:00](https://www.youtube.com/watch?v=uAL_mrz95z4&t=3990) | Units/lookback remain unresolved; measure actual quotes and quantity-sensitive entry/exit capacity rather than inferring spread from candles. |
| <a id="ps-o16"></a>PS-O16 | A watchlist-cap change disrupts the workflow. [1:07:00–1:08:13](https://www.youtube.com/watch?v=uAL_mrz95z4&t=4020) | Treat as a historical source claim; measure actual plan capacity and audit export/import coverage without relying on the chart UI as canonical storage. |
| <a id="ps-o17"></a>PS-O17 | Context, gap, intraday scans and upcoming results serve different purposes. [1:08:13–1:11:30](https://www.youtube.com/watch?v=uAL_mrz95z4&t=4093) | Name each input universe, feature clock, schedule and destination; expected results are not actual published catalyst evidence. |
| <a id="ps-o18"></a>PS-O18 | A distributed prior advance and controlled pause form swing context. [1:11:31–1:14:18](https://www.youtube.com/watch?v=uAL_mrz95z4&t=4291) | Do not reconstruct undisclosed scanner code; freeze source-example return/volume features separately from exact entry and structural grammar. |
| <a id="ps-o19"></a>PS-O19 | Examples and deviations are accumulated while the plan is refined. [1:14:30–1:21:30](https://www.youtube.com/watch?v=uAL_mrz95z4&t=4470) | Archive evidence at decision time and version changes; a chart count, optimistic R target or detailed document is not statistical validation. |
| <a id="ps-o20"></a>PS-O20 | Intraday thresholds, confirmation, ADR/float and setup priority are discussed. [1:21:32–1:25:00](https://www.youtube.com/watch?v=uAL_mrz95z4&t=4892) | Treat ranking as conditional on feasibility. Exact ADR/float definitions and priority tie-breakers are still needed; no automatic quantity from visual confidence. |
| <a id="ps-o21"></a>PS-O21 | Return horizons, pause durations and entry anchors remain contextual. [1:25:00–1:30:00](https://www.youtube.com/watch?v=uAL_mrz95z4&t=5100) | Record competing examples rather than imposing a hard 10-bar cap; define clocks, maximum extension and invalidation before testing. |
| <a id="ps-o22"></a>PS-O22 | Focus lists and context/setup/entry readiness guide the next session. [1:30:00–1:34:10](https://www.youtube.com/watch?v=uAL_mrz95z4&t=5400) | Use versioned evidence-backed states; a good chart can remain untriggered or gap beyond a permitted fill. Watch membership is not an order. |
| <a id="ps-o23"></a>PS-O23 | An anticipatory recovery entry is discussed alongside missed liquidity review. [1:34:10–1:37:50](https://www.youtube.com/watch?v=uAL_mrz95z4&t=5650) | Do not waive capacity under opening workload. Initial low, reference, reversal evidence, stop and activation must exist on the chosen causal clock. |
| <a id="ps-o24"></a>PS-O24 | SL orders, market protection and MIS/MTF handling are debated. [1:38:00–1:40:10](https://www.youtube.com/watch?v=uAL_mrz95z4&t=5880) | Resolve garbled order semantics using qualified broker documentation; do not infer equal leverage, carry/conversion rights, funds or fills. |
| <a id="ps-o25"></a>PS-O25 | A 1.5% stop and 40% allocation imply about 0.6% gross account risk. [1:40:16–1:41:40](https://www.youtube.com/watch?v=uAL_mrz95z4&t=6016) | Keep this example separate from daily swing stops and other source numbers. Solve structure, size, costs and aggregate limits jointly. |
| <a id="ps-o26"></a>PS-O26 | De-risking alternatives and an unsuccessful entry are reviewed. [1:42:10–1:46:20](https://www.youtube.com/watch?v=uAL_mrz95z4&t=6130) | Ambiguous R/hour captions do not define a time rule. Preserve original R and accepted losses; do not fit a surviving stop to one hindsight winner. |
| <a id="ps-o27"></a>PS-O27 | Same-day/later adds are conditional on another setup. [1:46:40–1:51:00](https://www.youtube.com/watch?v=uAL_mrz95z4&t=6400) | Fresh combined risk/cash/capacity and protective-order reconciliation apply to each tranche; future visual examples do not authorize an add. |
| <a id="ps-o28"></a>PS-O28 | R milestones may start a trailing phase instead of an immediate partial sale. [1:51:00–1:57:20](https://www.youtube.com/watch?v=uAL_mrz95z4&t=6660) | Compare complete fixed-partial and threshold-then-trail packages prospectively; freeze tranche, rounding, activation and terminal failure branches. |
| <a id="ps-o29"></a>PS-O29 | IPO opportunities and management families depend on liquidity/product access. [1:57:20–2:00:25](https://www.youtube.com/watch?v=uAL_mrz95z4&t=7040) | Incomplete history and instrument-specific eligibility remain explicit; do not impute long MA/ADR history or funded permissions. |
| <a id="ps-o30"></a>PS-O30 | Reviews are simplified; monthly bars and opening stop handling are clarified. [2:00:25–2:06:10](https://www.youtube.com/watch?v=uAL_mrz95z4&t=7225) | Use effective-dated sessions and a sustainable routine. Distinguish held-position trail deferral from new-fill initial protection; never compile an unprotected-new-entry rule. |
| <a id="ps-o31"></a>PS-O31 | Alphabetical watchlist splits and a shorter routine are proposed. [2:07:10–2:12:10](https://www.youtube.com/watch?v=uAL_mrz95z4&t=7630) | Persist complete instrument manifests and correct global ranks; detect unbalanced, renamed, missing or duplicate members and failed partitions. |
| <a id="ps-o32"></a>PS-O32 | Excursions and quantity-weighted missed gains are proposed for review. [2:13:10–2:17:05](https://www.youtube.com/watch?v=uAL_mrz95z4&t=7990) | Use actual-time quantities and declared holding horizons; asynchronous trade peaks cannot be summed into an achievable portfolio peak. |
| <a id="ps-o33"></a>PS-O33 | The participant clarifies that later losing trades gave back realized gains. [2:17:00–2:20:00](https://www.youtube.com/watch?v=uAL_mrz95z4&t=8220) | Attribute the causal account sequence. Changing a closed winner exit does not directly prevent new-entry losses; evaluate open-risk/drawdown policy separately. |
| <a id="ps-o34"></a>PS-O34 | Portfolio trimming and daily/weekly loss restraints are suggested. [2:20:00–2:24:30](https://www.youtube.com/watch?v=uAL_mrz95z4&t=8400) | Define reference NAV, marked/realized basis, costs, actions and resumption. A count or drawdown rule is not a guaranteed maximum loss. |
| <a id="ps-o35"></a>PS-O35 | Small-account concentration and Indian gap risk receive reassurance. [2:26:20–2:29:55](https://www.youtube.com/watch?v=uAL_mrz95z4&t=8780) | No verified tail comparison is supplied. Keep full gap/circuit/liquidity stress and currency loss tolerance; cost stops and account size do not remove risk. |
| <a id="ps-o36"></a>PS-O36 | The session closes with encouragement and further refinement. [2:29:55–2:30:29](https://www.youtube.com/watch?v=uAL_mrz95z4&t=8995) | A detailed personalized plan and coaching promise are not measured profitability or authorization. Promote only on declared research/operational evidence. |

## What it answers for delayed EP

The source helps connect components already in our plan: discovery is different from setup readiness; readiness is different from an executable entry; position management depends on the intended holding package and actual size; reviewing an account needs both trade-level and portfolio-level attribution. It does **not** resolve which numeric post-reaction V04 profile to adopt. General momentum, Day-0 EP, intraday pullbacks, parabolic rebounds, shorts and IPO opportunities discussed here are separate families or capabilities.

| User question | Useful addition | What remains unanswered |
|---|---|---|
| Scanning | Name the purpose, input universe, refresh clock and destination of each scan; keep context, gap/event and intraday queues separate | Exact source formulas, lookbacks, liquidity units, ranking and coverage guarantees |
| Identifying | Review a strong prior advance and a controlled pause/pullback; retain visual examples and deviations | Mechanical reaction/base/pullback grammar and reliable earnings authentication for every candidate |
| Confirmation/conformance | Distinguish context-ready, setup-ready and entry-ready records; verify variant, evidence clock and capacity | Exact transition predicates, trigger, failure, inactivity and expiry rules |
| Entry | Prepare confirmation and anticipation as separate hypotheses with bounded execution; record missed/blocked cases | Reproducible anticipation rubric, maximum fill, session branch and latency/finality requirements |
| Stop loss | Separate initial structural invalidation, de-risking and later trailing; never resolve sizing pressure by inventing a tighter stop | Complete selected structural/buffer rule, R convention, gap/protection route and incident branches |
| Sizing/management | Use joint account constraints and explicitly assigned management tranches; record all adds/partials | Adopted allocation/risk/funding limits and complete velocity/hybrid/daily management packages |
| Automation | Connect a dated calendar/briefing service, reviewed candidate states, shared planner/risk, broker reconciliation and feedback | Qualified data rights, actual account/product capabilities, operators, budgets and promotion evidence |

## Scanning and identification: preserve the missing units

The following are **source examples to clarify or test**, not adopted thresholds:

| Captioned example | What can be recorded | What must be resolved |
|---|---|---|
| Average volume above “five crore” at 1:06:38 | Raw phrase with its source time | Shares versus INR turnover, averaging window, venues, session coverage and actual capacity; do not silently translate this to ₹5 crore ADV |
| Roughly 3–8% intraday filtering around 1:10 | An illustrative way to reduce the review queue | Return reference, observation time, inclusivity, lower/upper bounds and actual band eligibility; return size cannot identify a circuit class |
| Prior move of 15%+ in a week at 1:11:56, later discussion of 20–25% at 1:27:36 | Competing illustrative selection settings | Exact measurement window, initial advance versus advance-plus-pullback, split adjustment and chosen experiment |
| Consolidation volume below a 20-day reference at 1:14 | A candidate feature; the speaker treats visual price action as central | Completed/prior-session baseline, required fraction of bars and whether this is a filter, rank feature or comparator |
| Pause of about 4–10 bars, relaxed to about 15 at 1:28 | Duration examples whose boundaries are not rigid in the discussion | Bar clock, minimum/maximum, extension rules and whether expiry creates a new review version |
| Multiple return horizons and an “easy money” list | A general momentum discovery method | Exact horizons/formulas/order and proprietary code; a corrupt caption near 1:08 is insufficient to reconstruct it |

A lower-timeframe chart is not a bid/ask spread measurement. Use timestamped quotes, depth where licensed, quantity-sensitive participation and observed entry/exit capacity. High turnover can coexist with a wide spread. Small float or high ADR preferences cannot bypass liquidity, security-band, sellability or account constraints. Missing float/ADR definitions stay unknown rather than being filled with guessed values.

These scans feed the [two existing discovery pipelines](10-indian-market-adaptation.md#two-discovery-pipelines-one-shared-event-ledger). A generic momentum result remains generic until joined to an authenticated event and the selected delayed-entry structure. A calendar of expected earnings is preparation, not proof that a result has been published or that it qualifies.

### Capacity-limited watchlists

The source describes a historical watchlist-limit change and an alphabetical split. This does not verify today's TradingView plan limits. Treat the charting platform as a projection of our canonical instrument universe, not the universe database.

Store an immutable universe/export manifest with stable instrument IDs, expected membership, partition IDs, row counts, timestamp and checksum. Partition to the **measured** capacity; alphabetical ranges may become unbalanced after listings or renames. Reconcile the union against the full universe and detect missing, duplicated, rejected or truncated imports. Scan/merge all partitions before a global rank and account allocation. Two independently ranked local top lists are not automatically the global result, particularly when quotas or selection rules differ. A failed partition means incomplete coverage, not a complete empty scan.

## Entry, stop and sizing: check the package together

The source mixes fast execution and longer holds, often using the same demand/pause idea. Similar appearance does not establish interchangeable rules. Keep daily V04, V05 pullbacks and V06 reset hypotheses distinct; minute anticipation, minute ORB and a completed daily breakout require their own observable inputs, activation times and protection packages.

The 1:40 discussion links 40% notional allocation and a 1.5% price stop to roughly 0.6% account risk. That gross arithmetic is coherent **before costs and adverse execution**: `0.40 × 0.015 = 0.006`. It is a particular source example, not an approved risk budget. The same passage's other open-risk numbers and the earlier three/four-trade discussion do not define one unambiguous aggregate policy.

**Original cross-package check:** combining that illustrative 40% allocation with the earlier Hindi source's 4–6% swing-stop discussion would imply 1.6–2.4% gross account risk. If a hypothetical risk cap were 0.6% and structural distance 5%, maximum notional would be 12% of NAV before costs/capacity constraints. A 40% minimum allocation would then conflict. Resolve by skipping or selecting a separately reviewed profile; do not narrow a valid 5% structural stop to make the allocation fit. These are synthetic checks, not user settings or evidence that either package is profitable.

For each proposed entry freeze: variant, evidence version, confirmation clock, activation condition, structural invalidation, tick/buffer rules, maximum fill, expiry, worst permitted quantity and feasible protection. If anticipation lacks a reproducible rule, retain human-review status. After a stop-out, a fresh thesis uses a new attempt ID but the same event/issuer loss history. Review exercises must include unsuccessful attempts and opportunities that were untradeable because of funds, time or capacity.

### Orders, funding and opening protection

The source's SL/SL-M/market-protection discussion is partly garbled, including a reference to applying market protection to a limit order. The current Kite API documents `market_protection` for **MARKET and SL-M orders**. Resolve actual broker payload semantics and supported product/session combinations from official documentation and observed capability, not a guessed correction to the caption. Placement is not execution, and a triggered stop-limit can remain unfilled. [Official Kite order API](https://kite.trade/docs/connect/v3/orders/).

Source remarks comparing MIS and MTF do not establish equivalent leverage, charges, eligible instruments, carry rights or conversion support for this account. MTF includes funding and additional charges; qualify funding/maintenance/liquidation, sell authorization and cash availability separately. No tariff, leverage multiple or MTF permission is adopted. [Official Zerodha MTF cost explanation](https://support.zerodha.com/category/trading-and-markets/margins/margin-trading-facility/articles/interest-calculation-for-mtf).

At 2:05:36–2:06:08 the discussion explicitly corrects the scope of an opening-15-minute stop-handling statement: existing holdings versus new trades. This still does not define a safe operational policy. Keep initial protection, a deferred discretionary trail change and manual observation separate. Do not compile the passage into “leave new fills unprotected,” cancel pre-existing protection, or assume an alert can execute an exit. Unspecified or infeasible protection fails entry conformance.

Source reassurance about Indian versus US gap risk around 2:28 supplies no measured tail comparison. Preserve Indian gap/circuit/liquidity stress and current-mark equity exposure; a smaller INR account or a cost stop does not make a concentrated loss immaterial. A weekly loss threshold can stop further entries but cannot guarantee a maximum realized loss through a gap or failed exit.

## Management, feedback and account metrics

### Allocation bands and management tranches

The source discusses personal allocation bands such as 20/30/45 and alternatives for the participant, plus splitting larger holdings between a core and faster management. These percentages refer to different examples and denominators; they are not a universal mandate, and a retained core is not exempt from a mandatory exit. Freeze both the portfolio-allocation denominator and the fraction of a specific holding being managed.

Represent virtual management tranches with one shared physical position, fills and original-risk record. A partial-at-R package and a threshold-then-trail package are different experiments. Captions use words resembling “hour” where R may be intended near 1:42; do not encode a 30/60-minute rule or a 0.5R/1R trigger until the intended units and actions are independently resolved. Moving averages also need type, period, bar clock, confirmation and executable exit semantics.

Combined outstanding sells must not exceed the reconciled available quantity. A full invalidation/incident exit supersedes conflicting discretionary partials; cancellations and simultaneous fills require reconciliation. Each add reserves incremental and combined cash/risk/capacity before activation. A same-day add is not authorized solely by a green position, a target allocation or a surviving entry thesis. Preserve immutable R0 and current-mark stress after every fill and stop revision.

### Open risk and drawdown are different controls

The source's three/four-open-risk-trade example can be a separate count constraint once its exact definition is fixed. It cannot replace INR loss stress, gross exposure, cash/funding, correlated issuer/theme risk, outstanding orders or retry limits. Releasing a count slot when a stop reaches entry does not release the holding's gap or liquidation exposure. Fast cycling of slots can accumulate many realized losses even with a small simultaneous count.

Define any daily/weekly threshold before simulation: start-of-period NAV versus high-water drawdown, realized versus marked result, cost treatment, cash-flow adjustment, evaluation clock, triggered actions, outstanding entry cancellations, continued protection and resumption rules. A calendar rollover does not undo residual exposure or unresolved incidents. Keep actual values null until adopted.

### Diagnose the actual source of lost gains

At 2:13–2:17, an excursion review is proposed, then the participant clarifies that later **new losing trades** gave back earlier realized gains. These require different attribution. A tighter exit on an already-closed winner cannot prevent losses caused by later entries; account feedback, event budgets and drawdown controls are relevant to the latter.

Reconstruct fill-level realized P&L, open marked P&L, fees/funding and cash flows. For trade MFE, declare the holding horizon and quantity convention. Adds/partials require the quantity actually present at each observation; multiplying a future maximum by final size can invent an opportunity that never existed. Summing individual trades' peaks reached at different times does not produce a feasible portfolio peak. Reconstruct chronological NAV and exposure for portfolio giveback, while retaining per-trade MFE as a retrospective diagnostic. It is not a known future target or proof of an achievable exit.

Review selected failures to form hypotheses, then evaluate changes on the full sample and untouched periods. Fifty trades, a year of screenshots or a detailed journal may improve practice, but none is a universal statistical sufficiency threshold. Freeze changes and keep a trial register; repeatedly optimizing stops against the same sample creates leakage and selection risk.

### Arithmetic and performance claims

**Capital goals:** ₹20 lakh becoming ₹60 lakh is 3× ending capital, a **200% gain** before cash flows/costs; a +500% gain would mean 6× ending capital. Captions contain multiple goal figures without the underlying plan or reconciled model. Do not infer a certified return projection, timeframe or compounding method from those fragments.

**Portfolio trim:** with a hypothetical fully invested ₹100 starting NAV currently worth ₹115 and no cash flows or funding, an immediately executable proportional one-third trim would realize about ₹5 of the ₹15 gross gain, leaving about ₹76.67 marked exposure and ₹38.33 cash, before costs. It does not lock in the remaining ₹10 unrealized gain or guarantee the same result when positions move, fills differ or funding is present. The video's informal “15% becomes 5%/10%” discussion needs actual holdings and fill accounting.

Source growth goals, “risk-free” language, comparative percentile statements and assurances of success are coaching claims, not expectancy estimates or account instructions. Loss control is necessary for feasibility; it does not establish a profitable return distribution.

## Indian calendar, briefing and synchronization design

The video already concerns Indian markets. The transformation needed here is an executable, auditable workflow rather than currency conversion or copying another trader's aggression.

1. **Calendar service:** ingest official company notices, exchange sessions/holidays, relevant index reviews and policy events as immutable versions. Separate scheduled, announced, revised, cancelled, implemented and effective states; retain original timezone, UTC/IST conversion, source publication/receipt and actual event times. A 07:30 brief is a source routine example, not a newly scheduled user task.
2. **Evidence-backed brief:** deterministic jobs calculate qualified features and data freshness. An LLM can summarize linked observations, missing inputs and alternative scenarios. It cannot invent dates, reconstruct absent formulas, certify a macro composite or turn a discretionary market view into trading permission. Keep forecasts separate from facts and later outcomes.
3. **Candidate state:** scan adapters emit their universe/version/partition manifest. Merge into stable event/instrument identities and preserve discovery provenance. Reviewed context-ready, setup-ready and entry-ready states are projections of evidence, not independent order ledgers; corrections invalidate dependent proposals.
4. **Joint planner:** only a fully specified strategy version can become a signal. The shared risk service arbitrates across candidates, retries, existing positions, funding and reservations. Portfolio readiness or an available count slot cannot bypass feasibility constraints.
5. **Execution and reconciliation:** the qualified broker adapter owns order states, fills, cancellations, product/cash changes and protection. Virtual tranche decisions share that physical ledger. Unknown states block duplicate/additional risk while actual exposure remains managed.
6. **Feedback:** daily capture records fills, mistakes, skipped candidates and incidents; scheduled review attributes losses and tests prospective changes. Keep a short action checklist linked to the full specification, with time budgets and incident ownership. Simplifying the interface must not remove mandatory account/protection checks.

MSCI's official April 2026 clarification provides a concrete fixture: for Monday–Friday indexes, implementation was at the **29 May 2026 close**, with an **effective date of 1 June 2026**. It also describes holiday treatment. Treat announcement, implementation and effective dates separately; this does not establish the session's actual recording date or prove that rebalancing caused a particular price move. [Official MSCI clarification](https://app2.msci.com/webapp/index_ann/DocGet?format=html&lang=en&pub_key=ZNUhmAVuPSU%3D).

Use the [official FOMC calendar](https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm) as a policy-event source rather than accepting an AI-generated calendar. Meeting dates, decision releases and minutes are distinct events. Time conversion must honor the event's actual timezone and daylight-saving rules. Extend to RBI and other approved sources only after their adapters are qualified. Existing [Indian session/calendar requirements](14-tradetm-bar-by-bar-replay.md#indian-sessions-and-event-clocks) still apply, including special weekend sessions; hard-coded weekday counts or a fixed number of monthly bars are insufficient.

First implement the calendar/universe reconciliation fixtures, reviewed readiness workflow, fat-finger controls and fill/tranche attribution. Freeze one complete daily delayed-entry experiment before introducing intraday or funded routes. DP03/DP04 cover classification/rules, DP05/DP06 sizing and joint limits, DP07 management, DP08/DP09 route/timing, DP10 rights/costs, DP11 evaluation and DP12 operators. The [source-informed draft](source-informed-profile.json) remains incomplete and execution remains disabled.

## Additional planned acceptance scenarios

| ID | Scenario | Required result |
|---|---|---|
| PS01 | Quantity contains an extra zero or repeats an already-submitted action | Preview/units, quantity/notional/risk constraints and idempotent submission prevent unintended exposure; reconcile any actual fill |
| PS02 | Minimum allocation conflicts with structural stop, account loss cap or executable capacity | Joint solver resizes only if permitted or skips; no invented tighter stop or silent risk increase |
| PS03 | Stop reaches cost and count slot is reused while old holdings, reservations and correlated risk remain | Retain gross/current-mark/gap exposure and cumulative losses; cost stop is not guaranteed zero risk |
| PS04 | Daily/weekly threshold crosses during a gap, cash flow, partial fill or period rollover | Use declared NAV/peak/cost/clock conventions; block intended new risk, reconcile outstanding orders and protect residuals; no guaranteed loss ceiling |
| PS05 | Selected winners or failures define an ex-post optimal stop/exit | Diagnostic label only; prospective version and full-sample/untouched evaluation required |
| PS06 | Per-trade peaks are summed or final quantity is used before an add existed | Reconstruct time-aligned quantities/NAV; no fictitious attainable portfolio peak |
| PS07 | Calendar conflates announcement, implementation and effective dates, or gets a timezone/holiday wrong | Versioned official evidence and distinct clocks; MSCI May/June fixture and special-session scheduling reconcile |
| PS08 | Briefing uses stale inputs, fabricated dates, an undocumented composite or subjective prediction as permission | Evidence/freshness/unknown status visible; no mechanical signal from unsupported content |
| PS09 | “Five crore” lacks units/lookback or minute candles are used as measured spread | Reject unqualified threshold/quote claim; obtain actual field semantics and quantity-sensitive capacity |
| PS10 | Watchlist export truncates one partition, duplicates an instrument or ranks shards independently | Membership/checksum/count audit and correct global merge; incomplete scan cannot be declared complete |
| PS11 | Generic momentum, expected earnings or a move percentage is treated as authenticated delayed EP/circuit class | Keep provenance and event/state verification; no inferred filing, band or automatic earnings label |
| PS12 | Illustrative pause length, volume dryness or hoped-for 5R is compiled as an exact entry/expiry/target | Require complete chosen grammar and units; unresolved rule remains review-only |
| PS13 | Minute rule is reused for daily entry, R is confused with hours, or opening deferral leaves new fills unprotected | Enforce version/clock/unit/protection conformance; no silent policy inheritance |
| PS14 | SL/SL-M/limit/market protection, MIS/MTF conversion or available funds are assumed equivalent | Validate actual payload/product/cash/exit capability and costs; unknown capability prevents activation |
| PS15 | Partial tranche, discretionary trail and full protective exit race | Physical position and outstanding quantity reconcile; no duplicate sell/short residual or orphaned protection |
| PS16 | New pyramid/pilot is justified by unrealized profit, elapsed time or desired allocation alone | Fresh setup plus combined cash/risk/capacity/reservation checks; original R0 preserved |
| PS17 | Plan/MA/threshold is changed after seeing results, or a return quota encourages extra trades | Versioned prospective change/trial register; hard gates override goals; no guaranteed-success claim |
| PS18 | Prior gains were realized but later new trades lost money | Attribute loss to the new attempts/account sequence; do not claim a better exit on the closed winner would have prevented it |

These are future implementation obligations, not executed strategy tests. Archive, hash, timing, reference and Markdown checks establish documentation integrity; they do not validate profitability, a source return projection or a live broker route.
