# S0 — Study database

**Source:** [workflow S0](../../workflow/ep-workflow.md#s0); [editable source](../../workflow/build/stages/stage-00.md). **Status:** planned, not implemented.

**Feasibility:** Feasible for daily event research once history is licensed. Exact historical opening execution remains conditional on intraday/auction availability. The narrated spreadsheet cannot be reproduced exactly without its original formula, fields and feed.

**Inputs:** DS01, DS02, DS03, DS04, DS06, DS14 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP01, WP02, WP03, WP04, WP09 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D04](../10-decisions.md#d04), [D05](../10-decisions.md#d05), [D07](../10-decisions.md#d07), [D13](../10-decisions.md#d13), [D31](../10-decisions.md#d31), [D34](../10-decisions.md#d34). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T01, T02, T03, T04, T05, T06, T07, T13, T37 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s00-c01"></a>

### S00-C01

**Workflow check:** Choose the discovery population and thresholds before inspecting outcomes; retain all qualifying events, failures and untradeable names (W0.4, W0.13).

**Implementation:** Create an immutable cohort specification before loading outcomes: venue/universe, event kinds, gap bands, dates and exclusions. Store every discovery row and rejection, including failures and names untradeable for the selected account.

<a id="s00-c02"></a>

### S00-C02

**Workflow check:** Export meeting dates for discovery, then verify each actual filing and its publication/receipt time. A meeting-date match alone is not a confirmed earnings catalyst.

**Implementation:** Ingest board schedules as discovery records and actual announcements as evidence. Preserve reschedules, both-exchange copies, attachment hashes and revisions; ambiguous issuer/period matches enter a review queue.

<a id="s00-c03"></a>

### S00-C03

**Workflow check:** Map receipt time to the applicable exchange/security session calendar, including special sessions; keep during-session and delayed responses separate.

**Implementation:** Resolve publication/receipt against the effective security session calendar. Store first possible response and actual observed response separately; retain during-session and delayed-response cohorts.

<a id="s00-c04"></a>

### S00-C04

**Workflow check:** Store official open, comparable previous close and adjustment basis. Preserve indicative gaps separately; exclude mechanical corporate-action gaps from earnings labels.

**Implementation:** Normalize official open and comparable prior close with explicit corporate-action basis. Keep raw prices, indicative observations and special-auction/no-match flags so a mechanical gap cannot qualify silently.

<a id="s00-c05"></a>

### S00-C05

**Workflow check:** Build a study list with stable issuer/event IDs, revisions and provenance; log missing data and sample exclusions.

**Implementation:** Build event/candidate records keyed by issuer, listing, event and revision; emit a dataset manifest with source hashes, coverage counts and unresolved records. Optional CSV/watchlist exports point back to canonical IDs.

<a id="s00-c06"></a>

### S00-C06

**Workflow check:** Compute outcome labels only after their observation horizon completes; feed matured outcomes to S1.

**Implementation:** Run label jobs only after horizon sessions complete and required prices arrive. Save maturity/availability, missing/censored status and deterministic same-time ordering; publish matured labels to S1.

<a id="s00-c07"></a>

### S00-C07

**Workflow check:** Replay the full candidate population and portfolio constraints, then compare source variants separately (operating guide §§1, 7).

**Implementation:** Run portfolio replay from frozen manifests through the shared strategy engine and simulated adapter; compare source variants separately and export coverage/fill-assumption reports to S14.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w0-1"></a>

### W0.1 — Why build a database at all, and is it for study or for live trading?

**Answered.** Database is a study/replay asset, distinct from live discovery. [Source answer](../../workflow/ep-workflow.md#w0-1).

**Implementation / still needed:** Implement immutable study cohorts and separate live projections; validate that replay never depends on today's watchlist.

<a id="w0-2"></a>

### W0.2 — Which EPs go into the database, and why only those?

**Partial.** MC studies post-close earnings gaps; other populations are omitted. [Source answer](../../workflow/ep-workflow.md#w0-2).

**Implementation / still needed:** Define cohort predicates and retain during-session, news and delayed-response cohorts separately; D34 chooses inclusion.

<a id="w0-3"></a>

### W0.3 — What does the gap scanner qualify, and on what software?

**Open.** AmiBroker and Excel are shown; feed, full columns and exploration code are absent. [Source answer](../../workflow/ep-workflow.md#w0-3).

**Implementation / still needed:** Build a canonical scanner over DS06; qualify provider and schema instead of claiming reproduction of the unseen exploration.

<a id="w0-4"></a>

### W0.4 — Why 3%, and is it a hard line?

**Conflict.** 3%, 2.5% and 2% belong to different descriptions/defaults. [Source answer](../../workflow/ep-workflow.md#w0-4).

**Implementation / still needed:** Version gap bands and market-condition rules; persist below-threshold controls and compare without changing thresholds after outcomes.

<a id="w0-5"></a>

### W0.5 — Where do the results dates come from, and what date window is pulled?

**Partial.** Event calendar supplies scheduled result dates for an illustrated season. [Source answer](../../workflow/ep-workflow.md#w0-5).

**Implementation / still needed:** Ingest calendar revisions and actual filings through DS03/DS04; choose historical window and issuer fiscal-year handling.

<a id="w0-6"></a>

### W0.6 — Which board-meeting purposes are deleted, and how is the event list cleaned?

**Partial.** Teaching deletes non-result purposes and retains symbol/date. [Source answer](../../workflow/ep-workflow.md#w0-6).

**Implementation / still needed:** Preserve raw rows and reschedules; classify purpose without deleting evidence; test canceled and moved meetings.

<a id="w0-7"></a>

### W0.7 — How is a gap matched to its result (the EP Qualifier sheet)?

**Conflict.** Date lookup is described; contract requires actual availability. [Source answer](../../workflow/ep-workflow.md#w0-7).

**Implementation / still needed:** Join stable issuer plus filing/revision to session response; multiple filings produce explicit ambiguous associations, not arbitrary VLOOKUP matches.

<a id="w0-8"></a>

### W0.8 — How are exchange holidays handled, and what did the 2025 season need?

**Conflict.** Manual holiday offsets miss special sessions. [Source answer](../../workflow/ep-workflow.md#w0-8).

**Implementation / still needed:** Compile effective venue/security calendars; test holiday weekends and Muhurat before generating response dates.

<a id="w0-9"></a>

### W0.9 — How are during-market EPs caught, and what does that filter miss?

**Partial.** Same-day net-change scan misses delayed reactions. [Source answer](../../workflow/ep-workflow.md#w0-9).

**Implementation / still needed:** Track actual announcement and subsequent response windows; keep gap versus close-to-current return distinct.

<a id="w0-10"></a>

### W0.10 — What happens to the qualified list, and what do you study in it?

**Answered.** Replay day by day and include failures. [Source answer](../../workflow/ep-workflow.md#w0-10).

**Implementation / still needed:** Export cohort-linked watchlists and immutable replay manifests including rejected/untradeable names; TradingView import is optional presentation.

<a id="w0-11"></a>

### W0.11 — How does live trading differ from the database?

**Answered.** Live discovery scans the eligible universe rather than historical study rows. [Source answer](../../workflow/ep-workflow.md#w0-11).

**Implementation / still needed:** Implement separate live universe scan sharing identity/features; preserve discoveries already held or present on a watchlist.

<a id="w0-12"></a>

### W0.12 — How often is the deep dive repeated, and how long does it take?

**Partial.** Quarterly cadence is taught; build effort is guessed. [Source answer](../../workflow/ep-workflow.md#w0-12).

**Implementation / still needed:** Use resumable batch ingestion and report actual processing/review time; do not promise one-day rebuild before measuring data access.

<a id="w0-13"></a>

### W0.13 — What does the database structurally miss?

**Answered.** Known sample omissions are explicitly enumerated. [Source answer](../../workflow/ep-workflow.md#w0-13).

**Implementation / still needed:** Publish cohort coverage/exclusion report for news, intraday, delayed, subthreshold and non-gapping responses.

<a id="w0-14"></a>

### W0.14 — What does DD say about Chirag's scan and database, and does it match?

**Conflict.** DD extends practice to any gap day. [Source answer](../../workflow/ep-workflow.md#w0-14).

**Implementation / still needed:** Maintain earnings-verified and price-only datasets/playbooks; no performance pooling without stratification.

