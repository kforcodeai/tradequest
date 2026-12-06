# EP answers for an Indian-market agent

**Enriched: 8 November 2026.** This collection contains **1,006 answers across 65 topics**, matching Q001–Q1006 in the [question bank](../question-bank.md). The review revised 128 answer bodies and added topic-specific agent implementation notes to every topic. All question IDs and wording were preserved.

Start with the [agent decision contract](agent-contract.md), then the [Indian-market mechanics and source register](india-market-reference.md), and the [parameter register](policy-parameters.json). The topic answers provide source knowledge, research hypotheses and decision detail; they are not an already validated executable strategy.

## Using this knowledge in the agent

1. Retrieve the relevant question, source claim and complete EP variant. Keep catalyst, timing, structure, liquidity, trigger and management as separate attributes.
2. Attach publication, receipt, feature-as-of and decision timestamps. Keep revisions and the evidence available at that decision; later follow-through cannot justify an earlier entry.
3. Apply current exchange/security rules, actual broker capabilities and account constraints before strategy preferences. Historical 9:08 routines and source-specific stops remain attributed teachings.
4. Translate the selected variant into measurable inputs, deterministic gates, reason codes, missing-data actions and auditable state transitions. A language model may extract and explain; it cannot override numerical or execution limits.
5. Adopt parameters only through a named policy version with evidence and a mandate. Required null values in the register are unresolved. Numbers elsewhere in the answers do not fill them automatically.

Each topic ends with **Inputs**, **Decision** and **Acceptance check** notes. These are proposed engineering requirements. Provenance (*Taught*, *Inferred*, *India fact*, *Default (test)*, *Your call*) and validation status are separate: none of these labels alone establishes an Indian trading edge. A default remains a hypothesis even when the original answer uses imperative wording.

## What this review corrected

- **EP interpretation:** separated discovery from execution, source variants from universal definitions, and source-reported win rates from measured Indian base rates. Preserved disagreements instead of creating one blended teacher system.
- **India and information timing:** corrected indicative-auction assumptions, current versus future CAS rules, filing/meeting-date joins, special-session calendars, settlement and deliverability assumptions, and current versus historical regulatory applicability.
- **Risk and sizing:** distinguished marked NAV, available cash and risk headroom; corrected percentage and R arithmetic; included costs, rounding, liquidity, stressed exits and cumulative event losses. A stop at cost still leaves gap and current-NAV risk.
- **Order reliability:** distinguished intent, acknowledgement, trigger, working order, partial fill and exit. Added unknown-state reconciliation, resource reservations and safeguards against blind retries or oversized exits.
- **Research quality:** separated entry features from future outcome labels, required complete opportunities and chronological portfolio evaluation, and removed fixed-sample or best-in-sample shortcuts as automatic readiness criteria.

Primary sources support the mechanics in the dated source register. This review does not independently reproduce every historical case or verify every quoted performance claim. The inaccessible parts of secondary research remain gaps. No EP variant has been promoted by this enrichment; account risk settings, broker capability checks and Indian net-of-cost evidence remain to be supplied before deployment.

## Topic index

| Topic | Questions |
| --- | --- |
| [01. Definition, mechanism, and boundaries](topic-01.md) | Q001–Q016 |
| [02. Personal mandate, capital, and practical constraints](topic-02.md) | Q017–Q032 |
| [03. Granular classification and separate playbooks](topic-03.md) | Q033–Q064 |
| [04. Catalyst authenticity, materiality, and timing](topic-04.md) | Q065–Q080 |
| [05. Earnings surprise and change in expectations](topic-05.md) | Q081–Q096 |
| [06. Earnings quality, balance sheet, and sector interpretation](topic-06.md) | Q097–Q112 |
| [07. Non-earnings and theme-driven catalysts](topic-07.md) | Q113–Q128 |
| [08. Neglect, attention, and what is already priced in](topic-08.md) | Q129–Q144 |
| [09. Pre-event structure, supply, and price location](topic-09.md) | Q145–Q160 |
| [10. Overall market regime and permission to trade](topic-10.md) | Q161–Q176 |
| [11. Market breadth, sector breadth, and EP participation](topic-11.md) | Q177–Q192 |
| [12. NIFTY volatility, India VIX, and usable volatility ranges](topic-12.md) | Q193–Q208 |
| [13. Stock volatility, relative strength, and available movement](topic-13.md) | Q209–Q224 |
| [14. Tradable universe and Indian-market eligibility](topic-14.md) | Q225–Q240 |
| [15. Scanner design, data integrity, and alert logic](topic-15.md) | Q241–Q256 |
| [16. Liquidity, turnover, and realistic position capacity](topic-16.md) | Q257–Q272 |
| [17. Volume, RVOL, participation, and interpretation](topic-17.md) | Q273–Q288 |
| [18. Preparation, watchlists, and candidate prioritisation](topic-18.md) | Q289–Q304 |
| [19. Day-0 opening entries and opening-range construction](topic-19.md) | Q305–Q320 |
| [20. Alternative opening paths, pullbacks, and missed moves](topic-20.md) | Q321–Q336 |
| [21. Intraday announcements and delayed first responses](topic-21.md) | Q337–Q352 |
| [22. Follow-through entries after the initial EP](topic-22.md) | Q353–Q368 |
| [23. Failure resets, reclaims, and late surges](topic-23.md) | Q369–Q384 |
| [24. Initial stop logic and thesis invalidation](topic-24.md) | Q385–Q400 |
| [25. Stop execution, gap risk, and stop reliability](topic-25.md) | Q401–Q416 |
| [26. Per-trade risk, quantity, and position sizing](topic-26.md) | Q417–Q432 |
| [27. Portfolio exposure, correlation, and aggregate risk](topic-27.md) | Q433–Q448 |
| [28. Orders, Indian cash-market mechanics, and execution costs](topic-28.md) | Q449–Q464 |
| [29. Derivatives, short trades, and alternative implementations](topic-29.md) | Q465–Q480 |
| [30. EMAs, RSI, VWAP, and other indicators](topic-30.md) | Q481–Q496 |
| [31. Immediate post-entry management and feedback](topic-31.md) | Q497–Q512 |
| [32. Pyramiding, adding, and trading around a core](topic-32.md) | Q513–Q528 |
| [33. Overnight exposure, weekends, and event calendars](topic-33.md) | Q529–Q544 |
| [34. Profit-taking, trailing, and final exits](topic-34.md) | Q545–Q560 |
| [35. No-trade conditions, cancellation, and invalidation](topic-35.md) | Q561–Q576 |
| [36. Psychology, behavioural risk, and decision discipline](topic-36.md) | Q577–Q592 |
| [37. Event database, trade journal, and attribution](topic-37.md) | Q593–Q608 |
| [38. Backtesting, experiment design, and avoiding false discovery](topic-38.md) | Q609–Q624 |
| [39. Reliability, expectancy, and statistical uncertainty](topic-39.md) | Q625–Q640 |
| [40. Stress scenarios and concrete decision drills](topic-40.md) | Q641–Q656 |
| [41. Operational resilience, automation, and process controls](topic-41.md) | Q657–Q672 |
| [42. Drawdowns, losing streaks, compounding, and survival](topic-42.md) | Q673–Q688 |
| [43. Situational awareness and scenario-based adaptation](topic-43.md) | Q689–Q704 |
| [44. Cross-market context, sector spillovers, and opportunity cycles](topic-44.md) | Q705–Q720 |
| [45. Return measurement, accounting, and trading as a business](topic-45.md) | Q721–Q736 |
| [46. Expert disagreements, source quality, and transferring rules](topic-46.md) | Q737–Q752 |
| [47. Skill acquisition, replay, and procedural fluency](topic-47.md) | Q753–Q768 |
| [48. Completed playbook, decision hierarchy, and readiness to execute](topic-48.md) | Q769–Q784 |
| [49. Qullamaggie article: precise implementation checks](topic-49.md) | Q785–Q794 |
| [50. Tweetstorms: expectations, drawdown duration, and execution mistakes](topic-50.md) | Q795–Q800 |
| [51. Stockbee 2010: discovery versus selection and dated trade rules](topic-51.md) | Q801–Q804 |
| [52. Young EPs: screenshot fields and scan reproducibility](topic-52.md) | Q805–Q810 |
| [53. Secondary reconstructions: attribution and reproducible evidence](topic-53.md) | Q811–Q814 |
| [54. Masterclass replay: Waaree RTL step by step](topic-54.md) | Q815–Q830 |
| [55. Masterclass replays: Persistent, Thyrocare, DCB Bank, 3M India, Power India](topic-55.md) | Q831–Q846 |
| [56. Masterclass peak-day replay: the 14th — Ashapura, BDL, Muthoot, GIC, Rubicon, the tiles](topic-56.md) | Q847–Q862 |
| [57. Deep-dive case studies: Trent, Birlasoft, Bandhan → Thermax and the chart replays](topic-57.md) | Q863–Q878 |
| [58. Chirag Kedia's methods and positions](topic-58.md) | Q879–Q894 |
| [59. Anurag Krishnan's methods and positions](topic-59.md) | Q895–Q910 |
| [60. Building an Indian EP database: Excel, the Event Calendar, scanners](topic-60.md) | Q911–Q926 |
| [61. Reading Indian quarterly results for EPs](topic-61.md) | Q927–Q942 |
| [62. Indian results calendar and disclosure timing](topic-62.md) | Q943–Q958 |
| [63. NSE/BSE mechanics on EP days: pre-open, bands, circuits, surveillance](topic-63.md) | Q959–Q974 |
| [64. EP vocabulary as these traders use it](topic-64.md) | Q975–Q990 |
| [65. Analogies, warnings and memorable lessons from the videos](topic-65.md) | Q991–Q1006 |

The [answer guide](../guides/answer-guide.md) defines labels and citation conventions. MC/DD locators refer to the two local video collections; blog claim IDs refer to the [blog notes](../blogs/README.md). Read the linked source and its uncertainty before promoting a rule.

