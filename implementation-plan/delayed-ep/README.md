# Delayed EP implementation plan

Prepared 9 November 2026; latest source review 15 November 2026. This is the current planning priority requested by the user. The [full EP plan](../README.md) remains the shared engineering foundation.

**Visual walkthrough:** [six-step delayed-EP thread](18-delayed-ep-illustrated-thread.md), with six locally saved adapted illustrations covering identification, entry, initial protection/sizing, trailing, optional adds and exits. It explains a proposed daily base-breakout version; the original reference clipping is preserved separately.

**Research database and backtesting:** [implementation plan and populated pilot](research-database/README.md), including nine repository reviews, a persistent database and [ten illustrated historical cases](research-database/05-pilot-casebook.md)—two per outcome/data category. The latest release retains 44 earnings episodes, two data audits and 3,842 NSE daily bars. Historical simulations use explicit assumptions; no validated trading edge or actual broker fills are claimed.

**Two research-system versions:** [POC and full plans](research-system/README.md). Start with the [simple POC researcher](research-system/poc/README.md): reproduce existing rules, investigate all outcomes, test one improvement and keep a running log. The [full version](research-system/full/README.md) expands the same loop with funded replay, independent evaluation and measured operational scaling. The shared catalogue retains 48 research dimensions; neither version requires all of them before its first experiment. The new researcher versions are planned, not yet built.

**Research-agent handoff:** [copy-ready iterative backtesting prompt](research-database/07-research-agent-prompt.md) remains a worker brief within that system. It covers defining the mental model, building the case database, diagnosing failures and proposing bounded hypotheses; platform contracts control experiments and evaluation.

**Start here: [Stockbee video/scanner notes](09-stockbee-source-notes.md), [Hindi transcript review](08-hindi-transcript-review.md), then [Indian-market adaptation](10-indian-market-adaptation.md).** Three embedded videos now have retrieved English auto-captions; the fourth supplied page is a scanner article, whose nine relevant screenshots were inspected.

**Additional TradeTM lessons:**

| Notes | Scope | Retrieved captions |
|---|---|---|
| [Earnings execution masterclass](11-tradetm-earnings-masterclass.md) | Day-0 entries, stops, attention and adds; 18 observations / 8 planned cases | English and Hindi |
| [Beyond the Scanner](12-tradetm-stock-selection.md) | Selection, quality/capacity gates, watch tiers and next-open scenarios; 20 observations / 10 planned cases | English and Hindi |
| [Risk, returns and position sizing](13-tradetm-risk-returns-sizing.md) | Metric definitions, partial exits, capture, funding and scenario audit; 16 observations / 12 planned cases | English automatic; Hindi unavailable |
| [Bar-by-bar replay](14-tradetm-bar-by-bar-replay.md) | Multi-session context, failed moves, anticipation versus confirmation, inactivity and retries; 20 observations / 12 planned cases | English and Hindi |
| [Personalized trading system](15-tradetm-personalized-system.md) | Scan purposes, readiness, joint sizing, tranches, calendar/briefing, drawdown and feedback; 36 observations / 18 planned cases | Hindi; no original English track, translation request failed |
| [Exit rules versus discretion](16-tradetm-exit-rules-and-discretion.md) | Fixed/adaptive management, bounded review, opening delays and exit/re-entry; 18 observations / 10 planned cases | Hindi automatic; English not retrieved |
| [Anchors and entry timing](17-tradetm-anchors-and-entry-timing.md) | Next-session delayed EP, causal anchors, resting-order risk and timeframe alignment; 28 observations / 14 planned cases | English and Hindi |
| [Opening EP execution](19-tradetm-opening-ep-execution.md) | Finite attention, anchor/risk, circuit headroom, conviction, trail/add and time-window research; 24 observations / 12 planned cases / 6 untested questions | English and Hindi |

These lessons inform shared controls and research. They do not silently supply a complete delayed daily strategy, a return target or an account mandate.

The new sources clarify that delayed EP includes **a strong initial catalyst reaction followed by consolidation or a pullback and a later entry**. Our earlier quiet-response-only profile was too narrow to represent that teaching. Current research priority is the post-reaction continuation family, V04, with V05 pullbacks kept distinct. The [source-informed draft](source-informed-profile.json) records remaining specification gaps. The earlier [quiet-response profile](research-profile.json) is retained as an unvalidated comparator with its original version ID.

“Conformance” is covered in both senses: confirmation of the price setup and compliance with the chosen playbook, data, account and execution requirements.

## Practical answers

| Question | Initial proposal | Detailed specification |
|---|---|---|
| What do we scan? | Separate reaction-first and fundamentals-first queues, joined to authentic events; preserve no-gap events for complete research coverage | [Indian scanning pipelines](10-indian-market-adaptation.md#two-discovery-pipelines-one-shared-event-ledger) |
| How do we identify it? | Record initial response, later structure, direction and discovery method independently; quiet first reaction is not mandatory | [Source correction](08-hindi-transcript-review.md#the-main-correction) |
| What confirms it? | A new, timestamped base/pullback structure under a named variant; exact automatic grammar remains a decision | [Confirmation and entry](10-indian-market-adaptation.md#confirmation-entry-and-stop-placement) |
| When do we enter? | A selected bounded breakout/confirmation protocol after risk checks; no hindsight fill at an observed close | [Entry choices and missing details](10-indian-market-adaptation.md#confirmation-entry-and-stop-placement) |
| How early can delayed EP begin? | The latest source includes opportunities from the next eligible session; timing alone does not qualify the entry | [Day-2 clarification](17-tradetm-anchors-and-entry-timing.md#main-source-clarification-delayed-ep-can-begin-on-day-2) |
| Where is the stop? | At the chosen structure's invalidation; study the Hindi 4–6% discussion without replacing structure with a forced percentage | [Indian stop template](10-indian-market-adaptation.md#confirmation-entry-and-stop-placement) |
| How do we automate? | Event archive → two discovery queues → reviewed/mechanical structure → versioned planner → shared risk → replay/shadow → verified route | [Automation additions](10-indian-market-adaptation.md#automation-plan-and-remaining-decisions) |
| Can we short it? | Bearish research/alerts first; a multi-day short requires a separately qualified instrument/borrow/product route | [Directional constraints](10-indian-market-adaptation.md#indian-instrument-band-and-directional-constraints) |
| What remains open? | Source-specific signal/stop/expiry/management grammar, data rights/history and actual account/capacity/route settings | [Draft profile](source-informed-profile.json), [decisions](06-evidence-and-decisions.md#open-decisions) |

## Keep four opportunities distinct

| Code | Meaning | Treatment |
|---|---|---|
| `DR` | Earlier plan's quiet-initial-response bucket; not a universal definition of delayed EP | V09 / `DEP-DR-BASE-1`, retained comparator |
| `FT` | Initial EP/catalyst reaction followed by a later base/breakout | Current source-informed V04 research priority |
| `PB` | A pullback after an initial advance | V05; separate touch/reclaim and stop specification required |
| `FR` | Breakdown/failure followed by a reclaim | V06; separate reset rules and fresh attempt required |

Same-day late entries are another clock and are outside this initial daily setup. A stock bought late solely because its price has risen is not a defined delayed-EP entry. A chart cannot establish that institutions caused the move.

## What is delivered

- Eleven indexed videos: three Stockbee English caption sets, five TradeTM English/Hindi sets, one TradeTM English-only set and two TradeTM Hindi-only sets; nine inspected scanner images, dated notes and an Indian-market transformation plan. The latest opening-minute review informs both researcher versions without changing the executable daily baseline.
- A full Hindi source archive, 43 reference paragraphs and 30 individually located claims with conflicts/remaining questions.
- Sixty earlier hypothesis questions, `DEP-Q01`–`DEP-Q60`, with [source-update traceability](question-map.json). Documents 01–05 retain the earlier DR comparator's exact rules; the source updates above take precedence for current priority.
- The earlier complete numeric [DR hypothesis](research-profile.json) and the separate, intentionally incomplete [source-informed draft](source-informed-profile.json).
- Thirty-two legacy DR scenarios, twelve source/India scenarios, eight execution scenarios, ten selection scenarios, twelve risk/metric scenarios, twelve bar-replay scenarios, eighteen personalized-system scenarios, ten exit-review scenarios, fourteen anchor/timing scenarios, twelve opening-EP research scenarios, twelve unresolved delayed-EP decisions, and a scoped delivery sequence. These are planned engine obligations, not passed strategy tests.
- A [mapping of all fifteen original workflow stages](07-workflow-integration.md), including all 29 inherited account-policy fields.

The user's choice of delayed EP establishes the planning focus; it does not endorse any numeric threshold. Neither an anecdote nor a captioned projection is backtest evidence. The separately named offline pilot above supplies a restricted research simulator; the source-informed strategy remains incomplete, actual account values remain unset and live execution remains disabled.

## First release and later extensions

Deliver the event ledger, licensed daily/reference adapter, response/volume features, two discovery queues, reviewed post-reaction structure workspace and immutable signal archive first. Freeze a complete source-informed profile before mechanical strategy replay; use the earlier DR profile only as its separately named comparator. Add portfolio replay when research account assumptions are fixed, then forward alerts/shadow operation. Actual orders require shared G4 evidence.

Daily preparation reduces opening-signal pressure. Any selected execution protocol still needs timely data, account/risk checks and actual protection. Overnight exposure, circuits and absent liquidity can produce losses beyond the analytical stop.

## Documentation verification

From the repository root:

```sh
python3 -I implementation-plan/tools/build_plan.py --check
python3 -I implementation-plan/tools/validate_plan.py
```

The validator checks traceability, source archives, planning-only profile state, stage/policy mappings and local links. These checks do not test a strategy or broker. Results are recorded in [the verification record](../verification.md).

To re-collect the four requested public posts and available captions, with network access:

```sh
uv run --with youtube-transcript-api python implementation-plan/tools/collect_delayed_sources.py
```

For any additional video, collect its original available tracks separately from the four-post batch. For example:

```sh
uv run --with youtube-transcript-api python implementation-plan/tools/collect_delayed_sources.py --video oE3m5JR-9T0 --include-hindi
```

Re-collection can change source snapshots; review differences before replacing evidence used in an experiment.
