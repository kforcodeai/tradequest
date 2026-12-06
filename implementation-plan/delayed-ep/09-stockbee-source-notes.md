# Stockbee delayed-EP source notes

Retrieved/reviewed 9 November 2026. The four supplied posts contain **three embedded videos and one screenshot-based scanner article**. All three videos have retrieved English automatic captions. Spoken notes below are based on those captions; the videos' chart visuals were not inspected. Nine scanner screenshots were inspected at their available original resolution. Dates are post dates, not inferred video upload dates.

| ID | Post | Embedded video / material | Retrieval |
|---|---|---|---|
| SB01 | [1 September 2025 scanner article](https://stockbee.blogspot.com/2025/09/scans-irun-in-marketsurge-to-find.html) | No video in the post body; nine relevant screenshots plus a promotional image | Images and post metadata saved |
| SB02 | [3 May 2023 delayed entry](https://stockbee.blogspot.com/2023/05/episodic-pivots-delayed-entry.html) | [Rm9f2E-mygM](https://www.youtube.com/watch?v=Rm9f2E-mygM), captions through approximately 4:07 | 98 caption segments |
| SB03 | [15 May 2024 delayed reaction](https://stockbee.blogspot.com/2024/05/delayed-reaction-episodic-pivots.html) | [uW95Cj44cLk](https://www.youtube.com/watch?v=uW95Cj44cLk), captions through approximately 8:53 | 199 caption segments |
| SB04 | [20 August 2025 watchlist](https://stockbee.blogspot.com/2025/08/updated-delayed-reactions-ep-watchlist.html) | [uc32wHAQQtM](https://www.youtube.com/watch?v=uc32wHAQQtM), captions through approximately 5:57 | 137 caption segments |

Metadata and machine-readable captions are indexed in [the source manifest](sources/stockbee/manifest.json). These caption endpoints are currently accessible; auto-caption tickers, financial digits and missing sentence boundaries still need care. The captions are research inputs, not a verified record of trade executions.

<a id="sb01"></a>

## SB01 — Scanner screenshots

These are candidate-universe screens, not buy triggers. The common light-liquidity screen uses annual revenue ≥US$25m, price ≥US$1 and 50-session average volume ≥100,000 shares. The earnings-growth screen instead shows price ≥US$3 and volume ≥200,000.

| Screenshot | Additional visible criteria |
|---|---|
| [1](sources/stockbee/SB01/image-01-original.png) | Latest-quarter revenue growth ≥39%; two-quarter average ≥39%; capitalization ≤US$11bn; incorporation-date range truncated |
| [2](sources/stockbee/SB01/image-02-original.png) | Same growth/capitalization filters, but **IPO date**; range truncated |
| [3](sources/stockbee/SB01/image-03-original.png) | Latest-quarter and two-quarter-average revenue growth each ≥39% |
| [4](sources/stockbee/SB01/image-04-original.png) | Latest-quarter revenue growth ≥99% |
| [5](sources/stockbee/SB01/image-05-original.png) | EPS growth ≥39% for each of two displayed quarters; revenue growth/latest and two-quarter average ≥20% |
| [6](sources/stockbee/SB01/image-06-original.png) | Proprietary Growth 250 list; selection formula not displayed |
| [7](sources/stockbee/SB01/image-07-original.png), [8](sources/stockbee/SB01/image-08-original.png), [9](sources/stockbee/SB01/image-09-original.png) | Fund-holder counts ≥4,999 / ≥2,499 / ≥999 respectively |

The underlying provider's growth definitions and cut-off date endpoints remain unverified. Incorporation and IPO dates are distinct. Do not infer a nonblank surprise filter from the unused criterion editor.

<a id="sb02"></a>

## SB02 — 2023: primarily bearish delayed entries

[0:00–1:10](https://www.youtube.com/watch?v=Rm9f2E-mygM&t=0): negative earnings/news can produce a gap down followed by a rebound. The speaker mainly studies waiting for that rebound to fail instead of immediately shorting the first drop.

[1:10–3:10](https://www.youtube.com/watch?v=Rm9f2E-mygM&t=70): examples include next-day entries and several-day bounces/sideways pauses before another breakdown. Immediate gap-down shorting can face a recovery; the later structure can offer a more useful invalidation level.

[3:10–end](https://www.youtube.com/watch?v=Rm9f2E-mygM&t=190): the idea can also apply to longs, but this lesson does not provide a complete mirrored long strategy. Its assertions of lower risk remain practitioner claims.

**Still missing:** exact bounce/base boundaries, crossing rule, stop buffer, sizing, exits and short-borrow requirements. Reversing all signs in a long script would invent details that the lesson does not establish.

Captions: [timestamped text](sources/stockbee/Rm9f2E-mygM/transcript.md), [segments](sources/stockbee/Rm9f2E-mygM/captions.json).

<a id="sb03"></a>

## SB03 — 2024: separate the initial reaction and later opportunity

[0:00–3:10](https://www.youtube.com/watch?v=uW95Cj44cLk&t=0): the speaker describes large initial earnings moves that stall, consolidate or pull back. He attributes part of this to faster news processing; that explanation is not independently tested here.

[3:10–6:20](https://www.youtube.com/watch?v=uW95Cj44cLk&t=190): treat the initial reaction and subsequent opportunity as separate trades. Maintain a watchlist of credible catalysts/positive reactions, then wait for a later setup. Bearish examples are also discussed.

[6:20–end](https://www.youtube.com/watch?v=uW95Cj44cLk&t=380): many illustrated entries arise within roughly 10–15 days, while other examples take much longer. These are observations, not an exact expiry rule. A later entry may allow a more useful stop than a fast first-day entry, but the video supplies no comparative backtest.

**Still missing:** a complete breakout/pullback grammar, candidate retirement, stop/exit algorithm and reproducible fill model. It does not require a quiet first reaction or prescribe our old fixed five-session base.

Captions: [timestamped text](sources/stockbee/uW95Cj44cLk/transcript.md), [segments](sources/stockbee/uW95Cj44cLk/captions.json).

<a id="sb04"></a>

## SB04 — 2025: maintain a changing catalyst watchlist

[0:00–2:10](https://www.youtube.com/watch?v=uc32wHAQQtM&t=0): candidates have a recent catalyst followed by a minor pullback/consolidation; the illustrated list contains both directions. Individual entries include breakouts and an orderly-pullback continuation.

[2:10–5:10](https://www.youtube.com/watch?v=uc32wHAQQtM&t=130): the speaker considers actual financial performance, projections, turnaround cases and other catalyst types. This is a different selection emphasis from the Hindi speaker's personal reaction-only approach. Captioned projection digits are not reliable structured financial facts.

[5:10–end](https://www.youtube.com/watch?v=uc32wHAQQtM&t=310): the list is refreshed as opportunities change; triggered names leave the waiting list. Evening preparation is followed by session monitoring, with intraday updates also possible.

**Still missing:** exact refresh/cancellation criteria, price triggers, full risk/management rules and current-data availability. This dated US watchlist is teaching material, not a present Indian buy/short list.

Captions: [timestamped text](sources/stockbee/uc32wHAQQtM/transcript.md), [segments](sources/stockbee/uc32wHAQQtM/captions.json).

## How to use the notes

Apply the [Indian adaptation](10-indian-market-adaptation.md), including separate directional capabilities and discovery methods. Keep this dated source interpretation distinct from adopted research/account policy. Do not silently mix the Hindi RVOL rule, these fundamental screens and our old confirmation formula into one supposedly source-taught method.
