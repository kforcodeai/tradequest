# Clean English transcript — rules

Goal: a **lossless** English version of a video part. It is the source of truth for a downstream agent that must know every granular detail. It is a full transcript, not a summary.

## Input
`videos/<slug>/parts/<lang>/partN.md` holds the YouTube captions split into ~60-second paragraphs. Each paragraph starts with `[h:mm:ss]`, and chapters are marked `## CHAPTER [h:mm:ss] Title`.
- `hi`: auto-generated Hindi captions. Speakers talk Hinglish, and English words are written in Devanagari (e.g. "स्टॉप लॉस" = stop loss, "कन्विक्शन" = conviction, "आरवॉल" = RVOL). Recognition errors are frequent.
- `en`: English captions, usually translated from Hinglish. They have errors such as "AP" for "EP", "94510" for "9:45–10", and misheard stock names.

## Output
`videos/<slug>/parts/en-clean/partN.md`

```
# Part N [start–end] — <video title>

## [h:mm:ss] <Chapter title>

[h:mm:ss] **Speaker:** text…
```

## Rules
1. **Translate or clean every sentence.** Do not summarise, merge away, or skip content. You may drop pure filler ("right?", "okay?", "you know", false starts). Keep repetition when it adds emphasis or nuance.
2. **Keep every timestamp.** Write one output paragraph per input paragraph, with the same `[h:mm:ss]` marker, in the same order. Keep the chapter headings.
3. **Keep every number, price, percentage, time, date, count and name exactly.** Normalise their form: "9:15", "₹1,230", "4%", "Q2 FY26".
4. **Fix recognition errors** when context makes the intended word clear. When you are unsure, write your best guess followed by `[?]`, or `[unclear: "<original>"]` if you can't guess.
5. **Speakers.** Start a new paragraph with `**Name:**` whenever the speaker changes, using names stated in the video. Otherwise use **Presenter**, **Host**, **Participant**, or **Participant (Q)** for questions. If a speaker changes mid-paragraph, split it under the same timestamp.
6. **On-screen references.** When the speaker points at a chart, table or sheet ("this candle", "here"), keep the wording. Add a bracketed note only when you can infer the referent, e.g. `[chart: Waaree RTL 1-min, first bar]`. Don't invent prices.
7. **Stock and company names** use the canonical form from the glossary below. Add the ticker the first time if you know it.
8. **Tone:** natural English that keeps the speaker's voice and analogies. Translate idioms and give the original in brackets if it carries flavour, e.g. "choose your poison".

## Glossary seed (extend as needed)
EP = Episodic Pivot · Day 0 = the EP/gap day · Day 1/2… = the days after · follow-through (FT) entry · failure reset · neglect / neglected stock · Stage 1–4 (Weinstein/Minervini stages) · ATH = all-time high · ADR = average daily range · RVOL = relative volume · cost / breakeven · velocity management vs hybrid vs conviction holding · pyramiding · tiling = arranging several charts in a grid on screen · 5% circuit (price band) · pre-open 9:00–9:08, market open 9:15 · results season · QoQ / YoY · EBITDA / operating profit / EPS · Stage 2 · 10/20/50/200 MA · VCP

Stocks seen so far: Waaree Renewable Technologies (Waaree RTL), Waaree Energies, Persistent Systems, Thyrocare, DCB Bank, 3M India, Power India (Hitachi Energy India — confirm from context), Ashapura Minechem, Bharat Dynamics (BDL), Rubicon, Muthoot Finance, GIC Re, Mazagon Dock, Cochin Shipyard, NDTV, Netweb Technologies, BSE Ltd, Paytm, TNPL, Macrotech (Lodha), HAL, Mahindra & Mahindra, Tata Motors.
