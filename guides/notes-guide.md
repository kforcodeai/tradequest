# Exhaustive study notes — rules

Goal: notes that capture **every** granular teaching point in a video part, so that a downstream agent (and the user) can answer any detailed question without rewatching. Be faithful to what the speakers actually say, and don't add generic trading knowledge they didn't say.

## Output
`videos/<slug>/notes/partN.md`. Use this structure:

```
# Part N [start–end] — <video title>

## [h:mm:ss] <Chapter title>
### <Sub-topic> (~h:mm:ss)
- bullets…  (attribute claims: "**Chirag:** …" when several speakers)
**Q:** … (who asked, ~h:mm:ss)
**A:** … (who answered)

… one ## section per chapter, in order …

## Rules & criteria
- R1: <atomic, testable rule / criterion / heuristic> — (~h:mm:ss, speaker)
- R2: …

## Numbers & thresholds
| Item | Value | Context | Time |

## Examples & case studies
### <Stock / situation> (~h:mm:ss)
- Setup/context → what was done → what happened → lesson

## Analogies & memorable lines
- "<quote in English>" — speaker, ~h:mm:ss — what it illustrates

## Terms used
- <term>: meaning as used by the speaker

## Disagreements / nuances
- Where speakers differ, or a rule has exceptions/conditions

## Unclear / needs the chart
- ~h:mm:ss — what is garbled, or which chart/table would resolve it
```

## Rules
1. **Completeness beats brevity.** Every definition, rule, condition, exception, number, time of day, stock name and what happened with it, mistake, analogy, and Q&A belongs in the notes. When in doubt, include it.
2. **Atomic rules.** Each `R` line is one standalone claim that makes sense on its own, with its conditions. Example: "Avoid buying the Day-0 gap when the stock ran up sharply in the 4–5 days before; trade it later as a follow-through or failure reset instead (~1:20:10, Presenter)".
3. **Timestamps.** Give every sub-topic, rule, example and Q&A an approximate `~h:mm:ss`.
4. **Attribution.** In multi-speaker videos, say who said what. Opinions differ, and the agent must know whose view it is.
5. Leave out greetings, logistics and promotion. Include anything about process, psychology, risk, sizing, routine, tools or data sources.
6. Dense bullets, not prose.
