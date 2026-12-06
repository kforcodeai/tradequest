# Workflow review — 8 November 2026

The 236-question document is a detailed teaching reference. Its original stage cards and proposed defaults did not form a consistent execution specification. This review preserves the question IDs and source walkthrough, replaces all fifteen cards with proposed operational checks, and adds an [operating guide](operating-guide.md) that applies the existing [agent contract](../answers/agent-contract.md).

## Material findings and changes

| Priority | Finding in the original workflow | Change and evidence |
|---|---|---|
| Critical | S9 handed off an “order and fill” before S10 risk validation; S3 also allowed pre-market orders outside that route | Corrected diagram/state map; all entry orders, including conditional and auction entries, require S8–S10 checks and reservations first. [S9](ep-workflow.md#s9), [S10](ep-workflow.md#s10) |
| Critical | W11.18 allowed carry at cost “since only profit is at risk”; S7/S11 cards said to stop watching cost-stop positions | Removed that carry rationale; require funding, portfolio stress and protection checks. Keep exposure and incident monitoring. [W11.18](ep-workflow.md#w11-18), [S12](ep-workflow.md#s12) |
| High | Meeting-date arithmetic was treated as confirmation of an earnings catalyst | Preserve it as teaching; operational research uses actual filing/revision availability and a dated session calendar. [W0.7](ep-workflow.md#w0-7) |
| High | Season defaults differed: four closes above the open versus four of ten Day-5 successes, without maturity rules | Use one explicit workflow experiment and only fully matured outcomes. Q187 uses the same Day-5 success definition with a different twenty-event sample/bands; it remains a separate proposal. Speaker-reported failure rates are not a measured baseline. [W1.5](ep-workflow.md#w1-5) |
| High | S2, S5 and S7 proposed different rankers; simultaneous triggers preferred the tightest stop | One proposed ranking order, with execution capacity separated from stop width. No ranking rule is claimed validated. [Operating guide §4](operating-guide.md#4-screen-first-rank-only-feasible-candidates) |
| High | Cards blended flat stops, day-low stops, fast cost trails and reclaimed-pullback trails; hybrid inherited a no-partials rule despite missing source support | Separate entry/management variants; missing policy means watch-only. Preserve source disagreements. [S8](ep-workflow.md#s8), [W10.4](ep-workflow.md#w10-4), [W11.9](ep-workflow.md#w11-9) |
| High | Sizing used frictionless division; adds could force a stop move to fit risk; event limits summed R without a fixed denominator | Apply maximum fill, exit allowance, costs and all account constraints. Freeze attempt R0; use a fixed rupee event budget. Reduce/skip an add if it does not fit. [Operating guide §5](operating-guide.md#5-size-and-reconcile-the-whole-account) |
| High | Close-based carry/exit/pullback rules could use the final close and assume a fill at that same close | Distinguish provisional pre-close features from completed-close signals and next executable fills. [W12.3](ep-workflow.md#w12-3), [W12.13](ep-workflow.md#w12-13), [W13.4](ep-workflow.md#w13-4) |
| High | A gap-low breach deleted watchlist candidates even though failure resets need failed structures | Separate continuation rejection, reset eligibility and event expiry; a new result does not abandon an existing position's management. [S13](ep-workflow.md#s13) |
| Medium | Earnings growth comparisons omitted zero/negative bases, sector comparability and the difference between growth and surprise | Added raw-level/sign-transition handling, reporting-basis checks and explicit unknown expectations. [S6](ep-workflow.md#s6) |
| Medium | Small diagnostic samples and fewer failures were presented as enough to change rules | Require versioned, chronological evaluation of net outcomes, tail risk, resource contention and rare-winner sensitivity. [W14.13](ep-workflow.md#w14-13) |
| High — build | The assembler printed problems but returned success and wrote output even with missing stages; labels were accepted by substring | Validation errors now return nonzero before any generated file changes. Added strict label parsing, required content, question/source/blog/range/link checks and freshness checking. [Assembler](build/assemble.py) |
| Medium — evidence | “Exact” quote counts came from normalised fragments searched across a merged corpus | Quote checking is now explicitly advisory: it is not word-for-word audio, speaker, timestamp or claim-support verification. Search stays within individual transcript parts; unmatched quotes are reported. [Quote checker](build/check_quotes.py) |

## Source checks and upstream repairs

Targeted high-impact passages were compared with part notes, cleaned transcripts and relevant raw captions: stop/size arithmetic, stop-to-cost language, the ambiguous stop-order prices, and the daily versus one-minute MA discussion. The raw captions do not resolve the disputed spoken numbers; uncertainty is retained.

- Corrected the [masterclass overview](../videos/ep-masterclass/overview.md): MC P6-R15 concerns the one-minute 10 MA; MC P6-R33 occurs in a multi-day discussion, so the daily timeframe is an **inference**, with MA type unstated.
- Updated [Q306/Q307](../answers/topic-19.md), [Q848](../answers/topic-56.md), and the timing note in [MC inconsistency 2](../videos/ep-masterclass/inconsistencies.md). Current NSE order entry may close randomly during 09:08–09:10; the auction result follows. The source is the [official NSE pre-open page](https://www.nseindia.com/static/products-services/equity-market-pre-open), checked 8 November 2026.
- Verified the current [NSE CAS page](https://www.nseindia.com/static/products-services/closing-auction-session) and the [15 October SEBI circular](https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1792079571420.pdf). The operating guide uses effective-dated session rules; future December/February changes are not applied to November or historical replays.
- Kept Waaree RTL's Day-2/Day-3 reversal ambiguity consistently, including where the earlier summary had reverted to a definite Day 2. A described price crossing does not prove an actual stop fill.

## Conflict disposition

| Source tension | Treatment in the revised workflow |
|---|---|
| MC day-low entry versus DD avoidance of the day low | Separate variants; no invented DD exception |
| No capital risk by 11:00 versus waiting for a reclaimed pullback | Separate management experiments; no automatic blended rule |
| Largest gaps preferred versus the 3–10% working band | Explicit variant band; an evening-list name or tight first bar cannot bypass it |
| Hybrid/magnitude terminology, no partials and DD hedge sale | Specify management fields directly; no-partials remains source-specific |
| MC neglect/earnings-first versus DD price-only/momentum emphasis | Preserve different candidate populations and source dates |
| Low versus high win rate, scratches and reported quarterly returns | Retain as unverified source descriptions with unreconciled definitions |
| Continuation above gap low versus failure reset after an undercut | Different states linked to one catalyst and its remaining budget |

## Verification and limits

Run the reproducible checks documented in [README](README.md). The builder checks structural integrity and reference existence, and regression tests exercise rejection paths and preservation of generated output. They do not verify whether a valid citation supports every sentence. Quote matching is a search aid over cleaned text; short quotes, nested quotations, translation edits and speaker attribution still need manual review.

This was a targeted trading/engineering review of the workflow, all stage cards and proposed decision boundaries, with detailed checks of the material issues above. It was not a new word-for-word audit of every historical quotation or the full Q001–Q1006 answer bank. The wider answer collection can contain other experimental defaults; the selected policy and operating guide take precedence for workflow execution. Original video charts/audio, contemporaneous filings, representative historical data, fill modelling and broker integration are still needed to validate a strategy. No backtest, profitability claim, live deployment or trade was performed.
