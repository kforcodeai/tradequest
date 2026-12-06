# Identification and scanning

**Source update, 9 November:** this document preserves the earlier `DEP-DR-BASE-1` quiet-response comparator. Current post-reaction priority and source-specific corrections are in the [Hindi review](08-hindi-transcript-review.md), [Stockbee notes](09-stockbee-source-notes.md) and [Indian adaptation](10-indian-market-adaptation.md). Its numeric rules are not silently inherited by the new source-informed draft.

[Index](README.md). The source supports watching the EP family after the first response, but does not supply a complete delayed-reaction scanner. The definitions below are engineering/research proposals. Source and uncertainty boundaries are in [evidence](06-evidence-and-decisions.md).

<a id="dep-q01"></a>

## DEP-Q01 — What exactly is a delayed EP?

A catalyst is known before the actionable demand/breakout develops. For the first experiment, narrow the catalyst to authenticated quarterly/annual earnings results. Discover the **event first**, then inspect subsequent price structure. Do not start from a list of future winning charts.

The operational DR label is a quiet initial price-response bucket followed by a separately confirmed base breakout. It describes measured price behaviour; it does not prove delayed institutional buying or that the earnings caused every later move. Follow-through after a strong initial response belongs to FT, not DR. See original W0.2/W0.9 and W13.1–W13.4.

<a id="dep-q02"></a>

## DEP-Q02 — How do we distinguish delayed reaction, follow-through, pullback and reset?

Record the initial response before classifying the later structure. For research version 1:

```text
Ppre = last completed regular-session close strictly before event_available_at
E0   = first eligible regular session whose continuous opening is strictly
       after event_available_at
r0   = close(E0) / Ppre - 1
g0   = open(E0) / comparable_previous_close(E0) - 1

NEGATIVE = r0 <= -0.04
DR       = abs(r0) < 0.04 AND abs(g0) < 0.03
FT       = NOT NEGATIVE AND (r0 >= 0.04 OR g0 >= 0.03)
OTHER    = remaining valid observations
UNKNOWN  = required identity, price, session or event evidence unavailable
```

The thresholds are **proposed bucket boundaries**, not published India-wide EP definitions. An intraday release's `r0` can span the release session and the next full session; it is a standardized close-response proxy, not an isolated event-return estimate. Record `AFTER_CLOSE`, `BEFORE_OPEN` or `INTRADAY` and report them separately. No E0 candle is used before it completes and arrives.

`PB` and `FR` describe the later path, not an alternative calculation of `r0`. For DR-BASE-1, a later low below the E0 low ends this continuation candidate and moves it to reset research. It does not automatically authorize FR. Classifier boundary cases are DT03/DT04 in [validation](05-validation-and-delivery.md).

<a id="dep-q03"></a>

## DEP-Q03 — Which day is Day 0, and how long is the event eligible?

Use **E0** above to avoid confusing the announcement date, source “Day 1”, a later gap day and the entry date. Count **regular sessions**, not calendar days. The initial prototype excludes special sessions for signal/entry generation but still records any trading, announcements and position risk during them.

The candidate's signal window is E0+6 through E0+20 inclusive: five base sessions must fit entirely after E0, and the signal is a separate sixth session. A signal on E0+20 may have one next-regular-session execution window. No new signals after E0+20. Missing bars do not compress the counter; halt/suspension makes the required interval invalid. This finite window is a research choice, narrower than the source's broader “until the next result” reset discussion.

For E0, `event_available_at` means first durable source receipt plus identity/authenticity validation, not completion of the later materiality review. Materiality review gates action but never resets E0 or extends event age. A review completed after a would-be signal cannot authorize that earlier signal. Tag late source discovery separately and report/exclude it from claims about genuine market-delay timing. In historical work choose an explicit review/delivery-delay model; never pretend today's manual review was completed at publication. Retain exchange publication and the initial market-response interval independently.

<a id="dep-q04"></a>

## DEP-Q04 — What data do we need, and where should it come from?

| Input | Candidate source and shared contract | Qualification question / failure action |
|---|---|---|
| Original results, attachments, corrections, publication and receipt times | Exchange/authorized corporate feed; DS03/DS04/DS05 | Are originals, revisions and all pages recoverable? Missing authenticity/material facts → review/watch |
| Eligible historical/current listings, identity, ticks, bands, trading status and sessions | Exchange/reference supplier plus broker restrictions; DS01/DS02/DS09 | Inactive names, symbol changes, special sessions and effective dates? Unknown → no new entry |
| Daily raw OHLCV/turnover and corporate actions | Licensed daily feed; DS06 | Does a “day” contain the same phases as the canonical session? Are adjustments causal and reproducible? Bad interval → no signal |
| Intraday quote/trades and finalized official daily data | Qualified live/EOD supplier; DS07/DS08 | Freshness, receipt timestamps, corrections, spread and executable size? Daily data alone cannot establish a live fill |
| Prior reporting periods, guidance and financial/sector context | Original filings, reference data and optional licensed expectations; DS05/DS10/DS11 | Comparable scope/units/period? No consensus → surprise remains unknown |
| Account, orders, fills, costs, sellability and conditional triggers | Verified broker route and actual tariff; DS12/DS13 | Consistent snapshots and supported protection? Unknown → alerts/simulation only |

The DS identifiers refer to the [shared data catalogue](../01-data-sources.md); that catalogue remains authoritative for each exact DS scope. This table groups related inputs rather than replacing its per-ID definitions. Market-data and corporate-data access are separate purchases/permissions. Provider choice and prices remain DP01/DP02/DP10; there is no assumed free production API.

<a id="dep-q05"></a>

## DEP-Q05 — What is the actual scanner pipeline?

Use two queues, `EVENT_WATCH` and `SETUP_READY`:

```text
received results
  -> identity/authenticity/revision validation
  -> materiality review and eligibility evidence
  -> event watch row even when gap == 0
  -> E0 complete: initial-response bucket
  -> after each subsequent complete regular session:
       event still valid + data complete + age in window
       DR bucket + no E0-low breach + five-session base
       trend/context gates + completed breakout confirmation
  -> timestamped signal + entry/stop/max-fill proposal
  -> fresh next-session account/capacity checks
```

Persist a row for every discovered event, including rejected/unknown events and reasons. The derived ready queue can be regenerated from those rows. A gap scan is an additional diagnostic; it cannot be the only ingress because that would remove non-gapping delayed reactions.

<a id="dep-q06"></a>

## DEP-Q06 — Which catalysts qualify, and how do we authenticate them?

Initially, a result must have an issuer/period match, an official dissemination record, its original financial evidence and a completed review with `materiality=CONFIRMED`. Calendars and meeting notices create pending events but do not authenticate an earnings release. Cross-exchange copies link to one catalyst; receipt history remains separate.

The reviewer must state the economic change in plain language, supported by comparable facts: for example operating growth, guidance change or a documented turnaround. `CONFIRMED` is a required recorded judgment in version 1; it is not generated by an invented “AI confidence” score. DP03 must set an auditable rubric and evaluate reviewer agreement before automatic acceptance. Non-earnings and sector stories can be collected in another cohort but cannot enter this baseline.

<a id="dep-q07"></a>

## DEP-Q07 — Are earnings growth, surprise, neglect and market strength hard filters?

Baseline hard inputs: authenticated/materiality-reviewed earnings, required trend/price structure, data quality and permitted market context. Retain comparable revenue/profit, sign transitions, prior returns, sector and guidance evidence as explanatory fields. No universal percentage-growth or consensus-surprise threshold is assumed.

When consensus is absent, use `UNKNOWN`, not zero surprise or a synthetic estimate derived from the price move. Loss-to-profit is a sign transition, not ordinary percentage growth. Neglect and “institutional quality” remain reviewed descriptors until a repeatable rubric exists. Market permission is the inherited `market_context_permission` policy; historical per-share reports can stratify regimes, but portfolio simulation/order promotion requires its explicit rule or explicit no-filter selection. DP03/DP04 close these choices.

<a id="dep-q08"></a>

## DEP-Q08 — How do we catch no-gap, intraday and delayed-discovery cases?

Ingest all in-scope results rather than filtering by the result day's gap. Schedule results-pending reconciliation, then revisit every active event on each complete regular session. For an intraday release, retain its partial-session history and use the next full E0 under the declared proxy; do not claim the full day's price move occurred after the release.

A release first found days later has `first_received_at` at discovery, not its historical publication time. It is visible in coverage/missed-event reports; its hypothetical earlier opportunity is separate from an executable forward decision. A market-wide price-mover diagnostic may reveal a missed result, but the candidate needs authentication and cannot receive a backdated entry.

<a id="dep-q09"></a>

## DEP-Q09 — Which securities and liquidity filters apply?

Proposed research universe: effective-dated NSE mainboard ordinary cash equities, one execution venue, delivery-long only. Record exclusions for SME, non-ordinary series, insufficient history, suspension and unsupported settlement/product. This is an initial scope proposal; actual restrictions come from dated reference and account evidence, not symbol heuristics.

Require 60 valid prior regular-session bars before evaluating the signal. Minimum turnover, order-size participation, spread, exit capacity and notional limits are account/capacity decisions, not a strategy definition of “good company.” Show median 20-session traded value and order-size-sensitive participation. DP05 must choose ceilings before portfolio replay/entry; until then the tool may show research candidates without presenting them as executable. Do not hard-code today's liquid survivors into historical scans.

<a id="dep-q10"></a>

## DEP-Q10 — What happens when data are missing, stale, corrected or split-adjusted?

Unknown required data produces `DATA_UNKNOWN` and a reason; it never becomes a numeric zero. A no-trade day, suspension and feed outage are different states. Do not forward-fill OHLCV to manufacture a tight base or volume contraction.

Use raw prices for executable orders and a corporate-action-consistent price basis for features. If an action occurs between the event and entry, version 1 cancels the candidate and requires review rather than guessing the transformed base/stop. An action on an existing position goes through the shared position/protection reconciliation process. Corrected historical prices create a new dataset version; they cannot rewrite a past forward decision.

<a id="dep-q11"></a>

## DEP-Q11 — When do scans run, and how do the queues stay synchronized?

Ingestion is continuous within entitlement; a session-completion event triggers the daily scan after required official bars are received and validated. Run a pre-entry reconciliation in the next regular session and a background reconciliation against official release counts. Exact provider polling/finality/quote-age budgets are measured under DP09.

Use the effective security session profile, not a permanent 15:30 cron assumption. An EOD file received at 20:00 cannot produce an earlier same-day signal. The candidate snapshot contains the event revision, bar set, reference version, reviewer decision and profile hash. New evidence supersedes the snapshot and queues only dependent recomputation. See [automation](04-automation-and-sync.md).

<a id="dep-q12"></a>

## DEP-Q12 — When do we remove a stock or invalidate its catalyst?

Expire the setup after the signal window; mark its history, do not delete it. Disable pending entries on contradictory corrected results, materially new catalysts requiring reclassification, loss of eligibility, corporate action, base/stop failure, E0-low breach, exhausted event budget or unresolved data/order incidents. A new result creates a linked new event and supersedes old **new-entry** eligibility.

An old position remains managed under its opening version and current risk controls. A new result cannot reset issuer/event losses or remove working protection. A failed DR continuation can be sent to FR research, but FR remains disabled until its complete rules and shared-budget handling are defined.
