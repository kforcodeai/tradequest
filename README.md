# EP — Episodic Pivots knowledge base

Goal: an agent that knows every granular detail taught in these videos. Each video is stored in layers, from raw captions to structured notes. Every layer keeps timestamps, so any claim can be traced back to the exact moment in the video.

The public checkout contains the study notes, research documentation and code. Raw transcripts, source captures, local research databases and third-party checkouts are local inputs. For the transcripts and the market pilot, see the [ingestion commands](#adding-a-video) and [source collection instructions](implementation-plan/delayed-ep/research-database/06-running-the-pilot.md#explicit-network-collection).

## Blog research and setup questions

- [Blog notes](blogs/README.md): source-linked Stockbee and Qullamaggie notes, plus the accessible What Works in Trading preview. Publication dates, source differences, and access limitations are preserved.
- [Source register](blogs/source-register.md): articles reviewed, inspected scan screenshots, and unavailable thread or subscriber-only material.
- [Question bank](question-bank.md): granular questions spanning the trading system, with stable IDs, topic navigation, and an answer-record template.
- [Answers](answers/): all 1,006 questions answered for Indian EP swing trading, one file per topic (`topic-01.md` … `topic-65.md`). Topics 54–65 (Q815–Q1006) are added questions on the replays, each speaker's methods, the results calendar and NSE/BSE mechanics. Each answer is labelled *Taught*, *Inferred*, *India fact*, *Default (test)* or *Your call*, with citations (MC/DD rule IDs, blog note IDs). The rules are in [guides/answer-guide.md](guides/answer-guide.md). Shared doc: [EP Question Bank — Answers for Indian Markets](https://claude.ai/artifact/Y2idqduXrUWdbZMASemPhe).

**[Workflow](workflow/README.md):** [ep-workflow.md](workflow/ep-workflow.md) walks the masterclass's EP process in 15 stages (season database → evening prep → 9:08 screen → entry, stop, management, carry → follow-through → review). It poses each stage's decision questions (`W<stage>.<n>`) and answers them with citations, plus a live stage card, conflicts and gaps.

**[Small-account trading workflow](workflow/small-account-trading-workflow.md)** has a daily checklist for one swing setup and an opening VWAP alternative to test. The [cross-trader study](workflow/cross-trader-study.md) traces the decisions to the video and blog notes.

The [agent-focused answer index](answers/README.md) links all topics, the [decision contract](answers/agent-contract.md), the [dated Indian-market reference](answers/india-market-reference.md) and the [parameter register](answers/policy-parameters.json). These distinguish source teachings and research defaults from rules ready for execution. The enrichment is saved locally; the legacy shared-doc link above is not a synchronised copy of these changes.

## Videos

| Slug | Video | Length | Rules | Start here |
|---|---|---|---|---|
| `ep-masterclass` | [Episodic Pivots Masterclass: Complete EP Trading System for NSE/BSE](https://www.youtube.com/watch?v=okLjHxgiDqE) — TradeTM, 2025-11-28. Chirag Kedia (theory), Anurag Krishnan (live sims) | 3:31:07 | 362 | [notes.md](videos/ep-masterclass/notes.md) |
| `ep-unfiltered-deep-dive` | [Episodic Pivot Trading: The Unfiltered Deep Dive Indian Traders Need](https://www.youtube.com/watch?v=_ru5Z-DJkCA) — TradeTM, 2026-05-15. Round-table: Chirag Kedia, Anurag Krishnan; host Aishwarya | 2:18:11 | 213 | [notes.md](videos/ep-unfiltered-deep-dive/notes.md) |
| `nitin-ranjan-swing-trading` | [Swing Trading Masterclass](https://youtu.be/_G508yzwhWg) — Nitin Ranjan with Ankur Patel on market timing, setups, sizing and trade management | 3:05:47 | 54 | [notes.md](videos/nitin-ranjan-swing-trading/notes.md) |
| `manas-arora-trading-execution` | [Why Execution Beats Analysis in Trading](https://www.youtube.com/watch?v=ZxeaNvB6JNQ) — Ankur Patel interviews Manas Arora about continuation and reversal swing trades | 1:21:39 | 38 | [notes.md](videos/manas-arora-trading-execution/notes.md) |
| `kiran-bhosale-techno-funda-trading` | [Kiran Bhosale’s Techno Funda Trading Masterclass](https://youtu.be/QXve5QBA5jY) — Ankur Patel interviews Kiran Bhosale about screening, forward P/E and trading earnings and sector catalysts | 2:48:03 | 71 | [notes.md](videos/kiran-bhosale-techno-funda-trading/notes.md) |
| `ankur-patel-intraday-trade` | [How I Plan and Execute an Intraday Trade](https://youtu.be/CaZdeNq-n-4) — Ankur Patel on watchlist preparation, VWAP entries and intraday risk | 25:41 | — | [notes.md](videos/ankur-patel-intraday-trade/notes.md) |

### TradeTM study notes

| Video | Length | Study focus |
|---|---|---|
| [3 Kinds of Momentum Stocks](videos/momentum-stock-types/notes.md) | 21:03 | Persistent, burst and spiky momentum. Match the entry, stop and hold to the stock's behavior. |
| [How to Adapt Your Trading Strategy to Changing Markets](videos/adapting-to-changing-markets/notes.md) | 19:10 | News and gap discovery, expansion days, and the Jupiter Wagons first-minute trade. |
| [Qualcomm 1999 Bar-by-Bar Replay](videos/qualcomm-1999-replay/notes.md) | 1:21:11 | Plan for nine opening paths, enter extended momentum and decide how much of the trend to hold. |
| [The 30-Minute Trading Day](videos/opening-ep-execution/notes.md) | 54:50 | Rank opening earnings gaps, choose an anchor, manage stops and assess second entries. |
| [How to Find the Top 2% Stocks](videos/sector-rotation-top-down-scan/notes.md) | 1:02:38 | Rank sectors and themes, verify participation, and choose an entry that fits the holding period. |

## Layout per video — `videos/<slug>/`

| Path | Layer |
|---|---|
| `README.md` | Speakers (and how they were identified), part map, caveats |
| `notes.md` | **Main notes**: overview, chapter index with YouTube deep links, then all part notes in full |
| `notes/partN.md` | Exhaustive notes per part: chapters → sub-topics, atomic rules `P<part>-R<n>`, numbers table, case studies, quotes, terms, disagreements, unclear points |
| `parts/en-clean/partN.md` | **Source of truth**: complete English transcript with caption errors fixed, speaker labels and every timestamp. Not summarised. |
| `open-questions.md` | Garbled, unidentified and chart-dependent points, with deep links |
| `meta.json`, `transcript.raw.json`, `transcript.<lang>.md`, `parts/<lang>/` | Original metadata and captions |

## Guides — `guides/`
- `transcript-guide.md`: rules for `en-clean` transcripts, plus a seed glossary of terms and stocks
- `notes-guide.md`: rules and structure for exhaustive notes

## Scripts — `scripts/`

| Script | Does |
|---|---|
| `ingest.py <video_id> <slug>` | Fetches metadata and captions (manual English, then Hindi, then auto). Writes the transcript and ~25–40 min chapter-aligned parts. `--rebuild` works offline; `--groups 0-4,4-5,…` sets parts by chapter index |
| `check_coverage.py [slug]` | Checks that every caption timestamp appears in `en-clean`; reports the word ratio and rule count per part |
| `assemble.py [slug]` | Makes rule IDs unique (`P<n>-R<k>`), builds `notes.md` (adding `overview.md` if present) and `open-questions.md` |

## Adding a video

```sh
uv run --with youtube-transcript-api python -I scripts/ingest.py <video_id> <slug>
# then one agent per part: guides/transcript-guide.md → parts/en-clean/partN.md, guides/notes-guide.md → notes/partN.md
python3 -I scripts/check_coverage.py <slug>
# overview agent → videos/<slug>/overview.md, then:
python3 -I scripts/assemble.py <slug>
```

ep-masterclass used `--groups 0-4,4-5,5-6,6-9,9-12,12-16,16-18`. Run `assemble.py` before writing the overview, so rule IDs are already in `P<n>-R<k>` form.
