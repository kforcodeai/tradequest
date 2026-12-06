# S6 — Fundamental evidence module

**Source:** [workflow S6](../../workflow/ep-workflow.md#s6); [editable source](../../workflow/build/stages/stage-06.md). **Status:** planned, not implemented.

**Feasibility:** Structured numeric extraction is feasible with a gold set and review. Consistent interpretation across sectors, revisions and scanned PDFs needs substantial validation. True consensus surprise is unavailable unless contemporaneous expectations are procured.

**Inputs:** DS01, DS04, DS05, DS10, DS11, DS14 in the [data-source catalogue](../01-data-sources.md). All use the [canonical contracts](../03-data-contracts.md), quality states and availability clocks.

**Work packages:** WP03, WP05 in the [delivery roadmap](../09-delivery-roadmap.md).

**Open decisions:** [D04](../10-decisions.md#d04), [D20](../10-decisions.md#d20), [D31](../10-decisions.md#d31), [D32](../10-decisions.md#d32), [D33](../10-decisions.md#d33). Numeric choices and source variants remain proposals until resolved.

**Acceptance:** T01, T04, T05, T15, T16, T17, T18 in the [scenario catalogue](../07-accuracy-and-validation.md), plus the checks below. These are future test obligations, not a claim that the application passes them.

## Implement every stage-card check

The quoted workflow checks are mapped one-to-one below. The implementation text is this plan's engineering proposal. Event handoffs, invalidation and recovery follow the [synchronization contract](../05-orchestration-and-sync.md). Required unknowns block the dependent new action while valid existing protection remains monitored.

<a id="s06-c01"></a>

### S06-C01

**Workflow check:** Verify filing identity, period, receipt time, units and consolidated/standalone basis before comparing results.

**Implementation:** Resolve issuer, reporting period/length, consolidated/standalone basis, currency and units from the actual received filing. Preserve page/table evidence and original raw facts.

<a id="s06-c02"></a>

### S06-C02

**Workflow check:** Record raw revenue, operating profit, PAT and EPS; reconcile exceptional items, tax effects and share-count changes.

**Implementation:** Extract revenue, operating profit, PAT and EPS plus exceptional/tax/share-count bridges where applicable. Prefer structured data; PDF text and OCR produce draft facts with per-field validation.

<a id="s06-c03"></a>

### S06-C03

**Workflow check:** For positive comparable bases, compute QoQ and YoY; use sign-transition labels for zero/negative bases, not misleading growth percentages.

**Implementation:** Compute comparable positive-base QoQ/YoY growth deterministically. Preserve zero/negative bases as sign transitions and absolute values, and distinguish quarter from year-to-date/derived fourth quarter.

<a id="s06-c04"></a>

### S06-C04

**Workflow check:** Check like-quarter seasonality and sector-appropriate metrics; the industrial earnings chain does not fit every financial business.

**Implementation:** Use same-quarter history for seasonality and sector-specific schemas for financial/other businesses. Missing required comparable periods enter review rather than an invented growth value.

<a id="s06-c05"></a>

### S06-C05

**Workflow check:** Separate reported growth from surprise versus contemporaneous expectations; missing expectations remain unknown.

**Implementation:** Link pre-release guidance/consensus snapshots only when metric/period/basis match; otherwise surprise remains unknown. Price run-up is a separate context feature.

<a id="s06-c06"></a>

### S06-C06

**Workflow check:** Tag preferred, neutral, suspect or unknown with evidence. A source's allegation of window dressing is not a verified finding about an issuer.

**Implementation:** Emit preferred/neutral/investigate/unknown with fact-level evidence and reviewer provenance. Investigate means unresolved reconciliation, not an allegation of manipulation.

<a id="s06-c07"></a>

### S06-C07

**Workflow check:** Detailed fundamentals may be optional in a selected price-only variant; required earnings-catalyst evidence cannot be skipped for lack of time.

**Implementation:** Apply the selected variant's required evidence set. A price-only candidate can omit detailed analysis only within its own declared classification; earnings verification remains a separate fact.

<a id="s06-c08"></a>

### S06-C08

**Workflow check:** Feed the tag into the common ranker; illustrative growth percentages, P/E and IPO age are not automatic execution gates.

**Implementation:** Send financial components to the common ranker and bias card. P/E, listing age and illustrative growth chains stay preferences/experiments until a policy explicitly selects them.

## Question-by-question disposition

Status describes the source answer, not build completion. Each row below states what is already answered and what implementation or evidence is still required. Reference-only questions become teaching/review records rather than invented execution rules.

<a id="w6-1"></a>

### W6.1 — Do fundamentals qualify an EP?

**Conflict.** Fundamentals are preferences or optional in some source variants. [Source answer](../../workflow/ep-workflow.md#w6-1).

**Implementation / still needed:** Compile required authenticity separately from optional quality ranking; no missing-evidence downgrade to price-only without a distinct variant.

<a id="w6-2"></a>

### W6.2 — What is the earnings chain, and what numbers make a good sequence?

**Partial.** Revenue→operating profit→EPS chain is taught with illustrative numbers. [Source answer](../../workflow/ep-workflow.md#w6-2).

**Implementation / still needed:** Normalize comparable facts, derive growth only when meaningful and validate sector applicability; thresholds remain D32 research choices.

<a id="w6-3"></a>

### W6.3 — How is a broken sequence read (Cases A, B and C)?

**Partial.** Broken chains suggest investigation, not proven causal explanations. [Source answer](../../workflow/ep-workflow.md#w6-3).

**Implementation / still needed:** Create evidence-linked reconciliation flags; inspect tax/exceptional/share changes before assigning quality status.

<a id="w6-4"></a>

### W6.4 — How are one-offs, other income and window dressing spotted, and when is the PDF opened?

**Partial.** PDF review looks for one-offs; manipulation language is unverified. [Source answer](../../workflow/ep-workflow.md#w6-4).

**Implementation / still needed:** Extract line items and evidence, reconcile material differences, route uncertain facts to review; avoid labeling fraud from ratios.

<a id="w6-5"></a>

### W6.5 — Are there hard numeric cut-offs?

**Answered.** MC deliberately supplies no universal numeric cutoffs. [Source answer](../../workflow/ep-workflow.md#w6-5).

**Implementation / still needed:** Keep numbers as features until a versioned policy explicitly adopts thresholds and evaluates them independently.

<a id="w6-6"></a>

### W6.6 — Which counts more, QoQ or YoY growth?

**Conflict.** QoQ preference conflicts with simplistic seasonal comparison. [Source answer](../../workflow/ep-workflow.md#w6-6).

**Implementation / still needed:** Compute both on comparable periods; policy records which comparison is relevant and why; same-quarter seasonality remains visible.

<a id="w6-7"></a>

### W6.7 — How is a seasonal jump caught?

**Partial.** Repeated seasonal jumps must be distinguished from breakthrough growth. [Source answer](../../workflow/ep-workflow.md#w6-7).

**Implementation / still needed:** Use like-quarter history and period length; choose minimum history and missing-seasonality action before ranking.

<a id="w6-8"></a>

### W6.8 — Why are turnarounds and low bases preferred, and when is the EP window?

**Partial.** Turnarounds and low bases are preferred examples. [Source answer](../../workflow/ep-workflow.md#w6-8).

**Implementation / still needed:** Store profit sign transitions and raw levels; no percentage explosion at zero/negative denominator or inference of future profit certainty.

<a id="w6-9"></a>

### W6.9 — What counts as ATH EPS, and what setup goes with it?

**Open.** ATH EPS is used loosely with no exact history rule. [Source answer](../../workflow/ep-workflow.md#w6-9).

**Implementation / still needed:** Define rolling high/horizon and comparable EPS/share basis; missing history produces unknown rather than an ATH claim.

<a id="w6-10"></a>

### W6.10 — What is a double EP, and why does it rank below a base?

**Partial.** Double EP is a rare source example. [Source answer](../../workflow/ep-workflow.md#w6-10).

**Implementation / still needed:** Link sequential catalysts and prior perception evidence; model it separately from base/neglect entries, with no duplicated event count.

<a id="w6-11"></a>

### W6.11 — Why not chase great earnings in a strong uptrend?

**Conflict.** MC avoids powerful uptrends; DD favours some persistent momentum. [Source answer](../../workflow/ep-workflow.md#w6-11).

**Implementation / still needed:** Keep separate candidate variants and report results by regime/structure; do not blend contradictory gates.

<a id="w6-12"></a>

### W6.12 — What does an extreme P/E tell you, and what do you check?

**Reference.** Extreme P/E is an investigation clue. [Source answer](../../workflow/ep-workflow.md#w6-12).

**Implementation / still needed:** Use timestamped price/earnings basis and sector context; negative/near-zero earnings and one-offs invalidate simplistic valuation ranking.

<a id="w6-13"></a>

### W6.13 — Which themes and sectors are preferred, and which are a common mistake?

**Partial.** Theme/sector preferences are historical opinions. [Source answer](../../workflow/ep-workflow.md#w6-13).

**Implementation / still needed:** Dated theme registry with actual issuer economic linkage; no permanent technology preference or current-theme claim from old teaching.

<a id="w6-14"></a>

### W6.14 — Does a new business area or a margin change count?

**Partial.** New business and margin expansion can support a narrative. [Source answer](../../workflow/ep-workflow.md#w6-14).

**Implementation / still needed:** Distinguish reported segment economics, guidance and reviewer inference; verify capacity/capex dependencies before quality tagging.

<a id="w6-15"></a>

### W6.15 — How recent should the listing be, and what if there is no prior quarter?

**Partial.** Recent listings preferred; years and missing quarters uncertain. [Source answer](../../workflow/ep-workflow.md#w6-15).

**Implementation / still needed:** Use verified listing dates and as-filed prospectus/history; define short-history treatment, not invented growth comparisons.

<a id="w6-16"></a>

### W6.16 — Confusion → clarity or negative → turnaround: which is the better story?

**Reference.** Confusion-to-clarity and turnaround are narrative categories. [Source answer](../../workflow/ep-workflow.md#w6-16).

**Implementation / still needed:** Record the specific uncertainty and new evidence with time; no automatic position-size multiplier from narrative strength.

<a id="w6-17"></a>

### W6.17 — What else in the news and commentary should be weighed?

**Partial.** Orders/commentary need capacity and sustainability context. [Source answer](../../workflow/ep-workflow.md#w6-17).

**Implementation / still needed:** Extract binding status, economics, timing and constraints from primary disclosure; duplicate headlines cannot create new revenue or catalysts.

<a id="w6-18"></a>

### W6.18 — What does "lucrative" mean, and how do market cap and absolute profit size enter the read?

**Open.** Lucrative is undefined; growth and company size are context. [Source answer](../../workflow/ep-workflow.md#w6-18).

**Implementation / still needed:** Replace the adjective with reviewed component facts and explicit unknowns; choose any scoring through D32/D24.

<a id="w6-19"></a>

### W6.19 — What does the deep dive add on reading results?

**Partial.** DD tests subsequent quarters and business drivers. [Source answer](../../workflow/ep-workflow.md#w6-19).

**Implementation / still needed:** Create sector-specific metric templates and linked quarterly thesis reviews; carry across a new result invokes S12 and account checks.

