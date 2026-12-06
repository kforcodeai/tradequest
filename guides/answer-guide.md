# Answering the question bank — rules

Goal: answer each question in `question-bank.md` for **long swing trades in Indian cash equities (NSE/BSE), from an Episodic Pivot perspective**. The answers go into a shared doc and into local files. Downstream, an agent uses them as its playbook. Faithfulness and provenance matter more than polish.

## Knowledge to use (in this order)
1. `videos/ep-masterclass/overview.md` and `videos/ep-unfiltered-deep-dive/overview.md`: read both in full first.
2. `videos/*/inconsistencies.md`: read both, and don't present a conflicting point as settled.
3. `blogs/README.md`, `blogs/stockbee/notes.md`, `blogs/qullamaggie/notes.md`, `blogs/what-works-in-trading/notes.md`: read all (short).
4. For specifics, grep `videos/*/notes/part*.md`. Rules are `- P<n>-R<k>: …` lines under "## Rules & criteria", plus the "Numbers & thresholds" tables. For exact wording, grep `videos/*/parts/en-clean/part*.md`.
5. General Indian-market knowledge, labelled **India fact**. Verify the applicable venue, segment, security and effective date using [the Indian-market reference](../answers/india-market-reference.md). Pre-open timings, CAS, settlement modes, bands, surveillance and disclosure deadlines need current primary sources; historical webinar timing is not a live calendar. India VIX is NSE's 30-day implied-volatility measure, not a guaranteed range. **Never invent** a fee, tax rate or regulatory number. If verification is unavailable, record the missing evidence instead of presenting an example as a current rule.

## Enriching answers for the agent

- Follow the [decision contract](../answers/agent-contract.md). Keep provenance and validation as separate fields; a teacher's rule or a *Default (test)* number is not approved executable policy.
- Preserve question IDs and wording. Keep historical cases attributed to their speaker and date; append implementation requirements without rewriting a historical observation as a current guarantee.
- Resolve numerical units, information timing, missing-input behaviour, liquidity, costs and order states explicitly. Do not blend incomplete teacher variants into one system.
- Put account choices and thresholds in the [parameter register](../answers/policy-parameters.json); unset required parameters prevent order generation. Examples do not fill them automatically.
- Verify rules at their effective date, including scheduled future amendments. Review statistical evidence using complete opportunities and chronological portfolio evaluation; a fixed trade count is not sufficient for promotion.
- This local enrichment does not update the legacy shared document below. External destinations need the task's own explicit scope and a supported tool.

## Answer format (markdown)
For each topic:

```
## 01. Definition, mechanism, and boundaries

<One-sentence bottom line for the whole topic.>

**Q001. <question text, verbatim from the bank>**
*Taught.* <answer> (MC P4-R7, DD P1-R3)

**Q002. …**
*Default (test).* <answer>
```

- **Lead with the answer.** No restating the question, no preamble. 25–90 words per answer; a complex one may go to ~150.
- **Label every answer** with one of: *Taught* (stated by a source; cite it) · *Inferred* (your reading of how the sources apply; cite the basis) · *India fact* (exchange/regulatory mechanics) · *Default (test)* (a suggested starting rule not in the sources; give a concrete number or procedure, framed as a hypothesis) · *Your call* (depends on the trader's capital, time or mandate; give options and what the sources' traders do). Two labels are fine when an answer mixes them, e.g. *Taught + Default (test)*.
- **Citations:** MC = ep-masterclass, DD = ep-unfiltered-deep-dive, as `MC P4-R12` or `DD P3-R5`, with an optional `~1:38:10`. Blogs use their note IDs (`SB-EP2010-…`, `QM-…`, `WW-…`).
- **Be concrete:** numbers, times (IST), ₹ crore, % gap, R multiples, named examples (Waaree RTL, Persistent, DCB Bank, Trent…). Avoid "good volume" or "strong earnings" unless you define them.
- **Conflicts:** when sources disagree (Chirag vs Anurag, video vs Stockbee or Qullamaggie, or the cross-part inconsistencies), state both sides in one line each, with citations.
- Questions about the trader's own records, backtests or statistics can't be answered from the sources. Give the procedure: what to measure, the formula, the sample size to aim for, and the decision it feeds. Label it *Default (test)*.
- Use plain words, short sentences and no emoji. Keep Indian English spellings (prioritise, behaviour).

## Writing into the doc
- Doc container: `{"kind":"project","id":"fb48b367-b1be-4d41-863a-ac739878cf5d"}`. Prose node: `{"object":"node","id":"6c4904c3-39f1"}`, engine `prose`.
- Each topic NN has a pending block with id `mr51db36pkm.<1418+NN>` (topic 01 = `mr51db36pkm.1419`, topic 53 = `mr51db36pkm.1471`).
- Make **one call per topic**, in order, as soon as that topic is written. Tool: `mcp__claude_ai_Claude_Docs__update`. If it isn't directly callable, load it with ToolSearch `select:mcp__claude_ai_Claude_Docs__update`.

```
mcp__claude_ai_Claude_Docs__update(
  ref = {"object":"node","id":"6c4904c3-39f1"},
  engine = "prose",
  container = {"kind":"project","id":"fb48b367-b1be-4d41-863a-ac739878cf5d"},
  payload = {"ops":[{"op":"replace","target":{"kind":"blocks","ids":["mr51db36pkm.1419"]},
             "with":{"from":{"kind":"inline","content":"## 01. Definition, mechanism, and boundaries\n\n<lead>\n\n**Q001. …**\n*Taught.* …"},"as":"markdown"}}]})
```
- A pending block's fill needs no guard (`ifHash` or `ifRev`). Don't read the doc, and don't touch any other block.
- If a call is refused, read the refusal code, fix the call and resend it once. If it still fails, stop pushing to the doc and say so in your report. The local file is the fallback.

## Local copy
Before pushing each topic, write it to `answers/topic-NN.md`, with the same markdown that goes into the doc.

## Writing new questions (topics 54+)
When you are asked to write questions as well as answers:
- Write **exactly 16 questions per topic**, numbered in the range you are given, in a sensible learning order.
- **Don't duplicate the bank.** Grep `question-bank.md` and `answers/` for each idea. A new question must ask something the bank doesn't, or ask it at a granularity the bank doesn't (a specific price, time, sequence, speaker or example).
- Test granular knowledge an agent should hold: exact numbers and levels, step order, who said what and why, what happened next, the lesson, and how the rule applies to a new case ("A stock gaps 6% at 9:08 after a 5-day run-up — what would Chirag do, and Anurag?").
- Every question must be answerable from the knowledge base or from verifiable Indian-market facts. Don't ask what the sources can't answer, except to record a known gap, and say so in the answer.
- Use the same format as the bank answers: `**Q815. <question>**` then the labelled answer.
- **India facts in new topics:** you may use WebSearch/WebFetch on official pages (nseindia.com, bseindia.com, sebi.gov.in) to confirm current rules. Cite the page inline as `[NSE](url)` and only cite pages you actually opened. If you can't verify a rule, keep it as *India fact* plus "check the current circular", with no invented numbers.
- The topic's pending block id is given in your task. The `1418+NN` formula doesn't apply to topics 54+.
