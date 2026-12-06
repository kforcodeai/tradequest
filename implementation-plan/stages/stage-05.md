# S5 — Technical context module

**Source:** [workflow S5](../../workflow/ep-workflow.md#s5); [editable source](../../workflow/build/stages/stage-05.md). **Status:** planned, not implemented.

**Feasibility:** Numeric features are feasible; fully automated neglect/shape classification is not yet specified or validated. Start with a documented review rubric and measured reviewer agreement, then test transparent feature-based rules.

**Inputs:** DS01, DS06, DS08, DS10, DS14 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP05, WP06, WP09 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D15](../10-decisions.md#d15), [D16](../10-decisions.md#d16), [D17](../10-decisions.md#d17), [D24](../10-decisions.md#d24), [D31](../10-decisions.md#d31). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T06, T07, T18, T19, T36 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s05-c01"></a>

### S05-C01

**Workflow check:** Use prior completed bars for pre-event context; record data time, lookback and corporate-action adjustment.

**Implementation:** Read only bars whose completed intervals and receipts precede the requested as-of time. Pin corporate-action basis, listing-history treatment and lookback endpoints.

<a id="s05-c02"></a>

### S05-C02

**Workflow check:** Classify neglect/base, mild trend and steep recent run-up/downtrend using the selected definitions; source adjectives alone are not executable thresholds.

**Implementation:** Compute return/slope/range/turnover features and collect reviewed neglect/base/trend labels. Require explicit definitions for steepness and missing/short-history behaviour.

<a id="s05-c03"></a>

### S05-C03

**Workflow check:** Apply the chosen Day-0 variant's exclusions; retain deferred candidates for later S13 evaluation.

**Implementation:** Apply selected variant exclusions with separate reject/defer/unknown outcomes; route eligible deferrals to family research without claiming their later trade will succeed.

<a id="s05-c04"></a>

### S05-C04

**Workflow check:** Treat ATH, overhead room, MA position and base depth as recorded context unless policy explicitly makes them gates.

**Implementation:** Calculate ATH, causal pivot/supply distances, base depth and MA position as components. Treat them as ranking context unless the selected manifest explicitly makes them gates.

<a id="s05-c05"></a>

### S05-C05

**Workflow check:** Keep the strong-run-up exception as a separately tested variant; do not invent an exception after price runs.

**Implementation:** Represent run-up/surprise exceptions as separately identified experiments using contemporaneous expectations. A later rally cannot create an exception retroactively.

<a id="s05-c06"></a>

### S05-C06

**Workflow check:** Record daily versus intraday MA timeframe and type. The pyramid discussion around the daily 10 MA is distinct from the 1-minute trail.

**Implementation:** Version each indicator's period/type/timeframe/warm-up and comparison clock. Keep daily ten-period add context independent of minute-ten-period trailing features.

<a id="s05-c07"></a>

### S05-C07

**Workflow check:** Use operating guide §4 for ranking; remove duplicate binary scores and do not let an unknown feature become zero.

**Implementation:** Return a feature bundle and documented context grade to the shared ranker; do not create a second binary score or convert unknown indicators into favourable zeros.

<a id="s05-c08"></a>

### S05-C08

**Workflow check:** Preserve debated cases and skip reasons for review, including Muthoot-type misses.

**Implementation:** Archive reviewed ambiguous cases and rejected opportunities with chart/data snapshots. Use blinded evaluation to investigate missed Muthoot-like cases, not to relabel prior decisions.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w5-1"></a>

### W5.1 — What does this check decide, and which questions does it ask of each gap?

**Partial.** Technical check has full evening and short morning forms. [Source answer](../../workflow/ep-workflow.md#w5-1).

**Implementation / still needed:** Use one context evaluator with depth-of-review flags; cache prior-close features and record what was actually reviewed at each time.

<a id="w5-2"></a>

### W5.2 — Which trends are avoided, and why?

**Partial.** Strong trends are avoided, but strength lacks thresholds. [Source answer](../../workflow/ep-workflow.md#w5-2).

**Implementation / still needed:** D16 freezes trend windows/normalization/cutoffs; compare exclusions with an unchanged discovery cohort.

<a id="w5-3"></a>

### W5.3 — Which long-term contexts are preferred, and where do they sit in the stage cycle?

**Partial.** Preferred cycle locations are described, not mechanically defined. [Source answer](../../workflow/ep-workflow.md#w5-3).

**Implementation / still needed:** Store base/trend observations independently of source stage labels; choose a reproducible rubric before automated classification.

<a id="w5-4"></a>

### W5.4 — What is neglect, and how is it read?

**Partial.** Neglect concerns momentum/attention rather than price level alone. [Source answer](../../workflow/ep-workflow.md#w5-4).

**Implementation / still needed:** D15 combines separate observed features and human labels; high/low location alone cannot qualify neglect.

<a id="w5-5"></a>

### W5.5 — Can a stock be neglected at an all-time high?

**Answered.** ATH and neglect are compatible in the source. [Source answer](../../workflow/ep-workflow.md#w5-5).

**Implementation / still needed:** Allow a flat base at ATH; distinguish repeated breakout momentum using prior bars, not later success.

<a id="w5-6"></a>

### W5.6 — What makes a stock not neglected: hype, popularity, a running theme, a run since June?

**Conflict.** Hype, theme and long run-up judgements differ. [Source answer](../../workflow/ep-workflow.md#w5-6).

**Implementation / still needed:** Keep popularity/theme/price metrics distinct; calibrate evidence-based flags or leave unknown without licensed attention data.

<a id="w5-7"></a>

### W5.7 — Why is Stage 3 among the best contexts, and what is "limbo"?

**Reference.** Stage-3 limbo is a preferred narrative context. [Source answer](../../workflow/ep-workflow.md#w5-7).

**Implementation / still needed:** Retain descriptive label and measurable base evidence; do not infer exhausted supply or investor intent as fact.

<a id="w5-8"></a>

### W5.8 — How do earlier results and earlier EP attempts change the context?

**Conflict.** Repeated failure may support neglect or warn of hype. [Source answer](../../workflow/ep-workflow.md#w5-8).

**Implementation / still needed:** Link prior events with point-in-time outcomes; test conditional hypotheses rather than blanket positive/negative scoring.

<a id="w5-9"></a>

### W5.9 — Is a large base Stage 2 or Stage 3, and does it matter?

**Conflict.** Large bases are called both Stage 2 and Stage 3. [Source answer](../../workflow/ep-workflow.md#w5-9).

**Implementation / still needed:** Canonicalize base boundaries and measurements; preserve both source labels as aliases without changing eligibility implicitly.

<a id="w5-10"></a>

### W5.10 — How long and how deep should the base be?

**Open.** Base duration/depth varies by source; no complete MC rule. [Source answer](../../workflow/ep-workflow.md#w5-10).

**Implementation / still needed:** D17 chooses causal base boundaries and duration/depth features; DD fifteen-day floor remains a separate trial.

<a id="w5-11"></a>

### W5.11 — Why is a mild uptrend "one of the finest contexts", and what approach shape is wanted?

**Conflict.** Flattish approaches preferred, but V-shaped Persistent was accepted. [Source answer](../../workflow/ep-workflow.md#w5-11).

**Implementation / still needed:** Define approach-shape features and reviewed exceptions before outcome; do not silently relax the gate for a named example.

<a id="w5-12"></a>

### W5.12 — What does the ~20-trading-day window before results check?

**Partial.** Rough twenty-session change is described as insider action. [Source answer](../../workflow/ep-workflow.md#w5-12).

**Implementation / still needed:** Compute observed return/turnover windows only; label insider attribution unsupported without independent filings.

<a id="w5-13"></a>

### W5.13 — What run-up just before the gap rules out buying it on Day 0, and what do you do instead?

**Conflict.** Sharp run windows vary between four and seven sessions. [Source answer](../../workflow/ep-workflow.md#w5-13).

**Implementation / still needed:** Freeze exact lookback and steepness metric; deferred Day-0 candidates enter S13 with reason and expiry.

<a id="w5-14"></a>

### W5.14 — When can a gap after a run-up still work (Anurag's exception)?

**Partial.** Surprise-over-surprise exception is a hypothetical explanation. [Source answer](../../workflow/ep-workflow.md#w5-14).

**Implementation / still needed:** Require pre-event expectation evidence and a separately enabled rule; absent expectation cannot justify overriding run-up rejection.

<a id="w5-15"></a>

### W5.15 — What steep decline rules a stock out, and what do you wait for?

**Open.** Steep declines rejected; flattened large declines left unresolved. [Source answer](../../workflow/ep-workflow.md#w5-15).

**Implementation / still needed:** Define flattening/no-new-low and warm-up rules; keep ambiguous context under human review until D16/D17 close.

<a id="w5-16"></a>

### W5.16 — How do ATH, void and overhead supply rank a stock, and why does the approach to the ATH matter more?

**Partial.** ATH/void/supply are ranking preferences with subjective levels. [Source answer](../../workflow/ep-workflow.md#w5-16).

**Implementation / still needed:** Compute causal historical levels, distances and age; choose pivot confirmation and unknown-history handling; no future-drawn resistance.

<a id="w5-17"></a>

### W5.17 — Does the gap erase the earlier chart: noise, slams, old support and resistance?

**Conflict.** One source discounts old structure while another ranks by supply. [Source answer](../../workflow/ep-workflow.md#w5-17).

**Implementation / still needed:** Version context variants; archive old levels rather than erasing them when a gap appears.

<a id="w5-18"></a>

### W5.18 — What role do moving averages play?

**Open.** Key EMA periods/type are unspecified except 200 reference. [Source answer](../../workflow/ep-workflow.md#w5-18).

**Implementation / still needed:** D17 specifies exact SMA/EMA/timeframe/warm-up and comparison clock; separate daily levels from minute management.

<a id="w5-19"></a>

### W5.19 — How is "extended" judged?

**Open.** Extension relative to ADR lacks a taught cutoff. [Source answer](../../workflow/ep-workflow.md#w5-19).

**Implementation / still needed:** Record distinct pre-event, opening and intraday extensions with units; select thresholds through registered experiments.

<a id="w5-20"></a>

### W5.20 — How do listing history and IPO bases count?

**Conflict.** IPO, relisting and earlier BSE history can be confused. [Source answer](../../workflow/ep-workflow.md#w5-20).

**Implementation / still needed:** Resolve issuer/listing histories; do not concatenate venue prices blindly or treat missing NSE history as new-company neglect.

<a id="w5-21"></a>

### W5.21 — Which revival cases show a neglected or exhausted stock coming back?

**Reference.** Revival examples have uncertain catalysts/identities. [Source answer](../../workflow/ep-workflow.md#w5-21).

**Implementation / still needed:** Preserve case provenance and verify original announcements/charts before adding measured labels or test prices.

<a id="w5-22"></a>

### W5.22 — How much context does the Day-0 trade need?

**Conflict.** Speakers disagree on how much Day-0 context matters. [Source answer](../../workflow/ep-workflow.md#w5-22).

**Implementation / still needed:** Compare fully specified rich-context and minimal-context variants on the same discovered population and capacity model.

