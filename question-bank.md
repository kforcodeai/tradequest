# Episodic Pivot question bank — Indian swing trading

This is a research and execution questionnaire for building an Episodic Pivot (EP) trading playbook for Indian equities. It covers identifying the event, deciding whether it is tradable, executing it, managing the position, and proving whether the approach has an edge. The objective is precise, repeatable decisions under uncertainty; answering every question cannot guarantee an outcome.

Use this bank in three passes: establish the setup's definitions; answer each relevant question separately for each tradable variant; then compress the validated answers into a short live trading checklist. The complete bank is for preparation and review, not for reading during the opening minutes.

For every proposed rule, record:

- **Decision:** the exact action it changes, and whether it is a mandatory condition, ranking preference, trigger, risk limit, or reason to skip.
- **Measurement:** the formula, units, lookback, timeframe, data source, and information actually available at the decision time.
- **Conditions:** the EP variant, market regime, liquidity category, account constraints, and exceptions to which the answer applies.
- **Evidence:** supporting examples, failed examples, sample size, costs, and validation on data not used to create the rule.
- **Falsification:** what would show the rule is wrong, when to review it, and what to do while the answer remains unknown.
- **Provenance:** distinguish a speaker's teaching, your interpretation, an untested hypothesis, and a result supported by your own records. Include a source and timestamp where relevant.

Avoid answers such as “good volume,” “strong earnings,” “healthy breadth,” “tight stop,” or “high conviction” unless you can define how they change a decision. Treat numeric cutoffs as hypotheses to test, rather than universal EP rules.

**Scope and terminology:** The default context is long swing trades in Indian cash equities. Short trades, derivatives, and leveraged implementations require their own rules. “R” means the initial planned monetary risk of a trade; actual losses can exceed it. Day 0 must be defined explicitly, particularly when the announcement and the first price response occur on different days. Classification labels below are research categories to resolve, not a claim that one universally accepted EP taxonomy exists.

The questions incorporate issues raised in the local [masterclass](videos/ep-masterclass/parts/en-clean/) and [unfiltered deep dive](videos/ep-unfiltered-deep-dive/parts/en-clean/), including neglect, earnings expectations, Day-0 entries, follow-through, failure reset, and different management styles. The wider research includes [Stockbee's Methods and philosphy](https://stockbee.blogspot.com/p/methods-and-philosphy.html), its linked [system-development framework](https://stockbee.blogspot.com/2014/06/how-to-develop-your-own-trading-system.html), and [Qullamaggie's own EP study article](https://qullamaggie.com/how-to-master-a-setup-episodic-pivots/). Questions also draw on broader risk, execution, psychology, and research considerations; inclusion does not imply that any one speaker taught or endorsed a rule.

Two distinctions matter throughout: India VIX is an annualised options-implied measure of expected NIFTY volatility over the next 30 calendar days, whereas realised volatility measures past moves ([NSE](https://www.nseindia.com/static/products-services/indices-indiavix-index)). A stop order does not guarantee its execution price or even execution under all conditions; a stop at entry does not make a position risk-free ([SEBI risk disclosure](https://www.sebi.gov.in/legal/circulars/sep-2003/risk-disclosure-document_15959.html)).

The [blog notes](blogs/README.md) provide dated source cards and an access register. Their rule IDs identify the source's position; they do not mark a question as answered or a rule as validated.

**Navigation: 1,006 questions across 65 areas.** Areas 54–65 (Q815–Q1006) were added on 8 November 2026. They test the videos' case studies, each speaker's methods, and Indian-market specifics.

| Area | Questions |
| --- | --- |
| [01. Definition, mechanism, and boundaries](#topic-01) | Q001–Q016 |
| [02. Personal mandate, capital, and practical constraints](#topic-02) | Q017–Q032 |
| [03. Granular classification and separate playbooks](#topic-03) | Q033–Q064 |
| [04. Catalyst authenticity, materiality, and timing](#topic-04) | Q065–Q080 |
| [05. Earnings surprise and change in expectations](#topic-05) | Q081–Q096 |
| [06. Earnings quality, balance sheet, and sector interpretation](#topic-06) | Q097–Q112 |
| [07. Non-earnings and theme-driven catalysts](#topic-07) | Q113–Q128 |
| [08. Neglect, attention, and what is already priced in](#topic-08) | Q129–Q144 |
| [09. Pre-event structure, supply, and price location](#topic-09) | Q145–Q160 |
| [10. Overall market regime and permission to trade](#topic-10) | Q161–Q176 |
| [11. Market breadth, sector breadth, and EP participation](#topic-11) | Q177–Q192 |
| [12. NIFTY volatility, India VIX, and usable volatility ranges](#topic-12) | Q193–Q208 |
| [13. Stock volatility, relative strength, and available movement](#topic-13) | Q209–Q224 |
| [14. Tradable universe and Indian-market eligibility](#topic-14) | Q225–Q240 |
| [15. Scanner design, data integrity, and alert logic](#topic-15) | Q241–Q256 |
| [16. Liquidity, turnover, and realistic position capacity](#topic-16) | Q257–Q272 |
| [17. Volume, RVOL, participation, and interpretation](#topic-17) | Q273–Q288 |
| [18. Preparation, watchlists, and candidate prioritisation](#topic-18) | Q289–Q304 |
| [19. Day-0 opening entries and opening-range construction](#topic-19) | Q305–Q320 |
| [20. Alternative opening paths, pullbacks, and missed moves](#topic-20) | Q321–Q336 |
| [21. Intraday announcements and delayed first responses](#topic-21) | Q337–Q352 |
| [22. Follow-through entries after the initial EP](#topic-22) | Q353–Q368 |
| [23. Failure resets, reclaims, and late surges](#topic-23) | Q369–Q384 |
| [24. Initial stop logic and thesis invalidation](#topic-24) | Q385–Q400 |
| [25. Stop execution, gap risk, and stop reliability](#topic-25) | Q401–Q416 |
| [26. Per-trade risk, quantity, and position sizing](#topic-26) | Q417–Q432 |
| [27. Portfolio exposure, correlation, and aggregate risk](#topic-27) | Q433–Q448 |
| [28. Orders, Indian cash-market mechanics, and execution costs](#topic-28) | Q449–Q464 |
| [29. Derivatives, short trades, and alternative implementations](#topic-29) | Q465–Q480 |
| [30. EMAs, RSI, VWAP, and other indicators](#topic-30) | Q481–Q496 |
| [31. Immediate post-entry management and feedback](#topic-31) | Q497–Q512 |
| [32. Pyramiding, adding, and trading around a core](#topic-32) | Q513–Q528 |
| [33. Overnight exposure, weekends, and event calendars](#topic-33) | Q529–Q544 |
| [34. Profit-taking, trailing, and final exits](#topic-34) | Q545–Q560 |
| [35. No-trade conditions, cancellation, and invalidation](#topic-35) | Q561–Q576 |
| [36. Psychology, behavioural risk, and decision discipline](#topic-36) | Q577–Q592 |
| [37. Event database, trade journal, and attribution](#topic-37) | Q593–Q608 |
| [38. Backtesting, experiment design, and avoiding false discovery](#topic-38) | Q609–Q624 |
| [39. Reliability, expectancy, and statistical uncertainty](#topic-39) | Q625–Q640 |
| [40. Stress scenarios and concrete decision drills](#topic-40) | Q641–Q656 |
| [41. Operational resilience, automation, and process controls](#topic-41) | Q657–Q672 |
| [42. Drawdowns, losing streaks, compounding, and survival](#topic-42) | Q673–Q688 |
| [43. Situational awareness and scenario-based adaptation](#topic-43) | Q689–Q704 |
| [44. Cross-market context, sector spillovers, and opportunity cycles](#topic-44) | Q705–Q720 |
| [45. Return measurement, accounting, and trading as a business](#topic-45) | Q721–Q736 |
| [46. Expert disagreements, source quality, and transferring rules](#topic-46) | Q737–Q752 |
| [47. Skill acquisition, replay, and procedural fluency](#topic-47) | Q753–Q768 |
| [48. Completed playbook, decision hierarchy, and readiness to execute](#topic-48) | Q769–Q784 |
| [49. Qullamaggie article: precise implementation checks](#topic-49) | Q785–Q794 |
| [50. Tweetstorms: expectations, drawdown duration, and execution mistakes](#topic-50) | Q795–Q800 |
| [51. Stockbee 2010: discovery versus selection and dated trade rules](#topic-51) | Q801–Q804 |
| [52. Young EPs: screenshot fields and scan reproducibility](#topic-52) | Q805–Q810 |
| [53. Secondary reconstructions: attribution and reproducible evidence](#topic-53) | Q811–Q814 |
| [54. Masterclass replay: Waaree RTL step by step](#topic-54) | Q815–Q830 |
| [55. Masterclass replays: Persistent, Thyrocare, DCB Bank, 3M India, Power India](#topic-55) | Q831–Q846 |
| [56. Masterclass peak-day replay: the 14th — Ashapura, BDL, Muthoot, GIC, Rubicon, the tiles](#topic-56) | Q847–Q862 |
| [57. Deep-dive case studies: Trent, Birlasoft, Bandhan → Thermax and the chart replays](#topic-57) | Q863–Q878 |
| [58. Chirag Kedia's methods and positions](#topic-58) | Q879–Q894 |
| [59. Anurag Krishnan's methods and positions](#topic-59) | Q895–Q910 |
| [60. Building an Indian EP database: Excel, the Event Calendar, scanners](#topic-60) | Q911–Q926 |
| [61. Reading Indian quarterly results for EPs](#topic-61) | Q927–Q942 |
| [62. Indian results calendar and disclosure timing](#topic-62) | Q943–Q958 |
| [63. NSE/BSE mechanics on EP days: pre-open, bands, circuits, surveillance](#topic-63) | Q959–Q974 |
| [64. EP vocabulary as these traders use it](#topic-64) | Q975–Q990 |
| [65. Analogies, warnings and memorable lessons from the videos](#topic-65) | Q991–Q1006 |

<a id="topic-01"></a>

## 01. Definition, mechanism, and boundaries

- **Q001.** What is an EP in one sentence that can be applied before the subsequent move is known?
- **Q002.** What minimum observable conditions distinguish an EP candidate from an ordinary strong day?
- **Q003.** Is a verified catalyst required, or can unusual price action qualify while its cause remains unknown?
- **Q004.** Is an opening gap required, or can a catalyst-driven intraday repricing qualify?
- **Q005.** What distinguishes an EP from a conventional breakout, post-earnings drift, reversal, short squeeze, or speculative news spike?
- **Q006.** Which part of the proposed edge comes from new information, changed expectations, urgent demand, or delayed participation?
- **Q007.** Why might the market continue repricing the stock after the initial response rather than complete the adjustment immediately?
- **Q008.** What evidence distinguishes a genuine change in business expectations from temporary attention?
- **Q009.** Can excellent results produce no tradable EP, and what would explain that outcome?
- **Q010.** Can weak reported results produce an EP because expectations were worse, and how would that be recognised?
- **Q011.** Which observations about buyers can be established from data, and which are stories inferred from a chart?
- **Q012.** Does the setup seek immediate velocity, a move over several days, or a business rerating over several quarters?
- **Q013.** What must remain true for each of those holding objectives to be valid?
- **Q014.** What observable evidence would invalidate the EP thesis before the protective stop is reached?
- **Q015.** Which similar-looking setups are explicitly outside this playbook?
- **Q016.** What uncertainty will remain even after the setup has been fully specified?

<a id="topic-02"></a>

## 02. Personal mandate, capital, and practical constraints

- **Q017.** What portion of capital is allocated to this strategy, and what money must remain available for other obligations?
- **Q018.** Is performance evaluated on total account equity, allocated strategy capital, or margin used?
- **Q019.** What holding period is permitted, and when does a swing trade become a different investment mandate?
- **Q020.** Can the trader monitor and execute during the opening minutes, or must the implementation work with limited screen time?
- **Q021.** Which EP variants remain practical if the trader cannot watch the open?
- **Q022.** How many simultaneous candidates can the trader assess without delaying stop placement on existing fills?
- **Q023.** What account drawdown would force a reduction, pause, or redesign of the strategy?
- **Q024.** What rupee loss is financially tolerable per trade, per event, per day, and per results season?
- **Q025.** What position size can the trader execute calmly without changing the planned rules?
- **Q026.** Are delivery, leverage, shorting, futures, or options permitted under the mandate?
- **Q027.** What broker, software, data, and connectivity limitations constrain the strategy?
- **Q028.** What preparation and review time can be maintained throughout a busy earnings season?
- **Q029.** Are capital preservation, income stability, or aggressive growth the primary objective, and how does that alter trade management?
- **Q030.** What opportunity cost is acceptable while capital waits in a slow EP position?
- **Q031.** What conditions require the trader to remain in cash even when a qualifying setup appears?
- **Q032.** Which constraints are permanent, and which could change after evidence of execution skill?

<a id="topic-03"></a>

## 03. Granular classification and separate playbooks

- **Q033.** Which independent classification axes are needed: catalyst, timing, prior structure, price response, liquidity, and holding objective?
- **Q034.** How are earnings, guidance, operating updates, orders, policy changes, and other catalysts distinguished?
- **Q035.** How are pre-open, post-close, intraday, holiday, and delayed-response events classified?
- **Q036.** How are neglected base breakouts, mild-uptrend EPs, trend revivals, and extended continuation gaps distinguished?
- **Q037.** How are profitable growth, loss-to-profit turnaround, cyclical recovery, and expectation-reset EPs tagged separately?
- **Q038.** How are clean gaps above a base, gaps into resistance, and gaps entirely inside a base classified?
- **Q039.** How are immediate gap-and-go, opening consolidation, pullback-and-reclaim, and gap-and-fade paths distinguished?
- **Q040.** What separates a Day-0 entry from a Day-1 or Day-2 entry when different sources use different day numbering?
- **Q041.** What separates a follow-through breakout from an ordinary breakout unrelated to the original event?
- **Q042.** What separates a mild failure reset from a strong failure followed by a late surge?
- **Q043.** What counts as a second EP: a new catalyst, another gap on the same catalyst, or a fresh quarterly earnings event?
- **Q044.** How are repeat EPs in an existing leader separated from the first EP in a neglected stock?
- **Q045.** Which management styles need separate testing: rapid stop protection, a hybrid approach, and longer holding for a larger move?
- **Q046.** Can one candidate receive several tags without being counted several times in the same event sample?
- **Q047.** Which categories materially change entry, stop, size, or exit rules, and which add no useful distinction?
- **Q048.** What minimum evidence is required before a proposed subtype receives its own live playbook?

### Named Stockbee variants and adapting them to India

These questions use the variant names in Bonde's [Trade Factory presentation](https://impact.traders4acause.org/wp-content/uploads/2024/11/02-Pradeep-Trade-Factory-2.pdf), especially slides 15–23, as prompts for investigation. A label or a slide's performance claim is not sufficient evidence that its implementation has an edge in India.

- **Q049.** What distinguishes Bonde's classic EP from the wider family of high-volume event and story trades?
- **Q050.** What does the EP9 or “9 million” label measure in the cited version: shares, traded value, or something else?
- **Q051.** Is its volume condition an absolute daily threshold, an intraday threshold, or a projected daily figure?
- **Q052.** Is the volume threshold intended to identify attention, catalyst acceptance, tradability, or a combination?
- **Q053.** What would be lost by copying a US absolute share-volume cutoff across Indian stocks with very different prices?
- **Q054.** Would rupee turnover, free-float turnover, same-time RVOL, or a combination better express the underlying hypothesis in India?
- **Q055.** What separates an EP9 with a verifiable business catalyst from an EP9 driven by a speculative story?
- **Q056.** What qualifies a high-volume candidate as an institutionally tradable stock without pretending that volume proves institutional ownership?
- **Q057.** What separates an EP9 delayed reaction from classic EP follow-through or a failure reset?
- **Q058.** What precisely defines a Sugar Baby in the original source version being used, and what remains unspecified?
- **Q059.** Are Sugar Babies managed for a shorter burst than a classic EP, and what evidence supports the distinction?
- **Q060.** What do source-specific labels such as CATS, DOGS, and Liquid actually mean before they are used in a scanner?
- **Q061.** Which named variants are available only as partial public descriptions and therefore cannot yet support complete trading rules?
- **Q062.** Which classic-EP inputs, such as short interest, fund ownership, and analyst revisions, have reliable Indian equivalents?
- **Q063.** How are overlap and repeated alerts prevented when the same stock qualifies as classic, high-volume, and delayed-response EP?
- **Q064.** Which named variants are excluded from live trading until Indian data, execution, and downside behaviour have been examined?

<a id="topic-04"></a>

## 04. Catalyst authenticity, materiality, and timing

- **Q065.** What is the original source of the catalyst, and can the actual exchange filing be retrieved?
- **Q066.** What are the announcement time, exchange publication time, data-provider time, and first observed price-response time?
- **Q067.** Was the information public before the entry decision, or would using it introduce hindsight?
- **Q068.** Is a board-meeting date being mistaken for the actual results-release timestamp?
- **Q069.** How are postponements, amended filings, corrected results, and withdrawn announcements handled?
- **Q070.** What exactly is new relative to the company's previous disclosures?
- **Q071.** Is the catalyst financially material relative to existing revenue, profit, market value, or capacity?
- **Q072.** Is the announcement binding and actionable, or preliminary, conditional, or promotional?
- **Q073.** What conditions must be satisfied before the expected financial benefit can occur?
- **Q074.** Does the catalyst affect the listed entity directly, a subsidiary, or another company with a similar name?
- **Q075.** If several announcements coincide, how is the likely driver distinguished without pretending certainty?
- **Q076.** Is the catalyst company-specific, sector-wide, or part of a general market rebound?
- **Q077.** What public expectations existed before the announcement, and how reliable is that record?
- **Q078.** If a rumour precedes a filing, what evidence is required before the candidate becomes tradable?
- **Q079.** What is the maximum acceptable information gap when the catalyst cannot be verified before the open?
- **Q080.** When does a clarification or contradictory filing require immediate reassessment of an open position?

<a id="topic-05"></a>

## 05. Earnings surprise and change in expectations

- **Q081.** Are reported revenue, operating profit, profit after tax, and earnings per share all being examined separately?
- **Q082.** Which comparison matters for this business: year-on-year, quarter-on-quarter, trailing annual, or a seasonally matched period?
- **Q083.** What did analysts, management guidance, and the prior price action imply before the release?
- **Q084.** When formal consensus is unavailable, what observable proxy is used for expectations, and how uncertain is it?
- **Q085.** What distinguishes strong absolute growth from a positive surprise relative to expectations?
- **Q086.** How large is the improvement in revenue versus the improvement in operating margins?
- **Q087.** Is profit growth coming from operating leverage, reduced financing costs, lower tax, or exceptional income?
- **Q088.** Does earnings-per-share growth differ from profit growth because the share count changed?
- **Q089.** Is this the first meaningful acceleration after several weak quarters?
- **Q090.** Is the company reaching record operating earnings, and is the comparison economically meaningful?
- **Q091.** How are percentage-growth calculations treated when the prior period was near zero or loss-making?
- **Q092.** What differentiates a durable loss-to-profit turnaround from a single marginally profitable quarter?
- **Q093.** Are large growth percentages merely recovering to an earlier earnings level?
- **Q094.** How many preceding quarters are needed to understand seasonality and the direction of the business?
- **Q095.** What forward guidance changes the next several quarters rather than only describing the reported quarter?
- **Q096.** What would make a seemingly exceptional earnings release unsuitable for a Day-0 trade?

<a id="topic-06"></a>

## 06. Earnings quality, balance sheet, and sector interpretation

- **Q097.** Are consolidated and standalone results being compared on a consistent basis?
- **Q098.** Have acquisitions, disposals, accounting changes, or segment reclassifications distorted comparability?
- **Q099.** How much reported profit comes from exceptional items, asset sales, tax credits, or other income?
- **Q100.** Do cash flows broadly support reported profit, or are receivables and inventory absorbing the improvement?
- **Q101.** Are revenues recognised before cash collection or delivery in a way that changes the catalyst's quality?
- **Q102.** Does margin expansion reflect improved economics or a temporary input-cost or currency benefit?
- **Q103.** Could the apparent turnaround reverse when temporary subsidies or unusually favourable prices disappear?
- **Q104.** Are leverage, refinancing, or working-capital requirements likely to constrain growth?
- **Q105.** What management commentary supports the sustainability of the earnings change?
- **Q106.** Are there qualifications, restatements, auditor concerns, or governance issues that alter tradability?
- **Q107.** Which operating metrics matter for this sector, such as bank credit costs, retailer same-store growth, or manufacturer utilisation?
- **Q108.** What would constitute a misleading comparison if a generic EPS-growth rule were applied across sectors?
- **Q109.** Is a high valuation reflecting prospective earnings, a depressed denominator, or unrealistic expectations?
- **Q110.** Could a low valuation reflect peak cyclical earnings rather than cheapness?
- **Q111.** Which checks are mandatory before trading, and which deeper checks can wait without undermining the selected style?
- **Q112.** If there is insufficient time to assess a material earnings-quality issue, what is the default decision?

<a id="topic-07"></a>

## 07. Non-earnings and theme-driven catalysts

- **Q113.** For an order announcement, what is its size relative to annual revenue and the existing executable order book?
- **Q114.** Is the order firm, a framework agreement, a letter of intent, or a tender opportunity?
- **Q115.** Over what period is the order executable, and what margins and working capital might it require?
- **Q116.** For a policy catalyst, is the change enacted, proposed, subject to consultation, or dependent on implementation?
- **Q117.** Is the company a direct beneficiary, an indirect beneficiary, or merely associated with the theme?
- **Q118.** For capacity expansion, when can production begin and when could meaningful revenue follow?
- **Q119.** For product launches or approvals, what commercial hurdles remain after the headline announcement?
- **Q120.** For a merger, acquisition, or stake sale, what approvals, financing, dilution, and execution risks remain?
- **Q121.** Does a buyback, dividend, split, or bonus create new business value or only change how price is displayed?
- **Q122.** Could index inclusion, passive flows, or a block transaction explain the move without a new earnings trajectory?
- **Q123.** For monthly business updates, how is ordinary seasonality separated from an unexpected inflection?
- **Q124.** What distinguishes a sustainable sector theme from a short-lived reaction to a headline?
- **Q125.** Is leadership broadening across the sector, or are low-quality laggards only imitating an established leader?
- **Q126.** How is a theme-driven delayed response distinguished from an unrelated breakout several weeks later?
- **Q127.** Which catalyst types have materially different failure, gap, and holding-period risks?
- **Q128.** Which non-earnings catalysts are excluded because their implications cannot be assessed reliably?

<a id="topic-08"></a>

## 08. Neglect, attention, and what is already priced in

- **Q129.** What does “neglected” mean in observable terms rather than simply “has not risen recently”?
- **Q130.** Is neglect measured through price inactivity, turnover, analyst coverage, ownership, news frequency, or another variable?
- **Q131.** Can a stock near an all-time high still be neglected, and what evidence would support that classification?
- **Q132.** Can a popular leader generate a fresh EP even when it is clearly not neglected?
- **Q133.** How is a long consolidation distinguished from distribution or deteriorating business expectations?
- **Q134.** How much did price rise before the event, and over which pre-specified lookbacks?
- **Q135.** Is the pre-event rise mild accumulation, a sharp speculative run, or ordinary movement for the stock?
- **Q136.** How is that rise normalised for the stock's typical volatility and the market's movement?
- **Q137.** Has the market already rewarded several quarters of the same improvement?
- **Q138.** Is the current event extending a known story or changing the story substantially?
- **Q139.** What signs suggest a crowded trade or unrealistic expectations before the release?
- **Q140.** How do prior failed earnings gaps influence the current candidate's ranking?
- **Q141.** Is apparent pre-event accumulation being described without unsupported claims about insider activity?
- **Q142.** What evidence would justify overriding a neglect preference for a strong continuation EP?
- **Q143.** What evidence would prevent a beaten-down stock from being treated automatically as an attractive neglected opportunity?
- **Q144.** Does adding a neglect measure improve results after controlling for trend, liquidity, market cap, and catalyst type?

<a id="topic-09"></a>

## 09. Pre-event structure, supply, and price location

- **Q145.** What is the stock's weekly and daily structure immediately before the event?
- **Q146.** How are a base, mild uptrend, strong uptrend, distribution range, and strong downtrend defined consistently?
- **Q147.** Is the event beginning a new advance, reviving a stalled advance, or arriving late in an extended move?
- **Q148.** How long and how deep is the base, and how sensitive is the classification to the chosen lookback?
- **Q149.** Is the stock approaching the event through a flat structure, gradual recovery, or sharp V-shaped rebound?
- **Q150.** How large was the move during the last several sessions compared with earlier pre-event behaviour?
- **Q151.** Where are prior highs, failed breakouts, breakdown levels, and heavily traded price areas?
- **Q152.** Does the gap clear those areas, open directly into them, or leave substantial supply immediately overhead?
- **Q153.** How much space exists between the intended entry and the next relevant supply area?
- **Q154.** Is that space sufficient after accounting for the planned stop, spread, and slippage?
- **Q155.** Is an all-time-high or 52-week-high preference adding useful information beyond trend and relative strength?
- **Q156.** Are historical highs adjusted correctly for splits, bonuses, dividends, demergers, and other corporate actions?
- **Q157.** What observations distinguish a meaningful long base from an arbitrarily drawn chart rectangle?
- **Q158.** Does a strong catalyst justify trading against an unfavourable prior structure, and what evidence supports that exception?
- **Q159.** When prior structure is unfavourable, should the stock be skipped entirely or tracked for follow-through or failure reset?
- **Q160.** What technical information matters for ranking but should not delay a valid live trigger?

<a id="topic-10"></a>

## 10. Overall market regime and permission to trade

- **Q161.** Which benchmark best represents the opportunity universe: NIFTY 50, a broader index, or a size-specific index?
- **Q162.** How are uptrend, downtrend, range, recovery, and unstable transition regimes defined before trades are selected?
- **Q163.** Does the market filter use price, moving-average slope, swing structure, breadth, volatility, or a fixed combination?
- **Q164.** What is the strategy's measured expectancy in each market regime?
- **Q165.** Does the setup need broad market support, or can selected catalysts work independently?
- **Q166.** What evidence is required to trade a long EP during a declining market?
- **Q167.** How does an index gap down change a stock-specific gap-up decision?
- **Q168.** What if NIFTY is rising while the trader's small-cap universe is falling?
- **Q169.** How does a failed market breakout or repeated intraday reversal affect new entries?
- **Q170.** Are recent EP failures an independent market signal or simply evidence of poor selection?
- **Q171.** How are market conditions classified early in a results season before enough EP outcomes are available?
- **Q172.** What permission levels are used: full size, reduced size, selected variants only, or no new trades?
- **Q173.** What exact observations change permission during the session?
- **Q174.** Which market events require a temporary pause regardless of the stock's apparent strength?
- **Q175.** How does the permission framework avoid changing after each isolated win or loss?
- **Q176.** What evidence would show that the market filter removes too many of the strategy's best trades?

<a id="topic-11"></a>

## 11. Market breadth, sector breadth, and EP participation

- **Q177.** What is the breadth universe, and does it match the stocks actually being traded?
- **Q178.** Is breadth equal-weighted, capitalisation-weighted, or based on a fixed point-in-time stock list?
- **Q179.** Which measures are used: advances versus declines, new highs versus new lows, or shares above selected moving averages?
- **Q180.** How are unchanged stocks, suspended stocks, new listings, and missing quotes treated?
- **Q181.** What exact formula is used for an advance-decline ratio, line, or percentage?
- **Q182.** What is the difference between breadth level, breadth momentum, and breadth divergence in the playbook?
- **Q183.** How many sessions of breadth improvement are required before risk can be increased?
- **Q184.** What does the strategy do when index price improves while breadth deteriorates?
- **Q185.** How is breadth measured specifically for the candidate's sector and market-cap group?
- **Q186.** Are breakouts holding, or are most new highs failing within a defined number of sessions?
- **Q187.** What proportion of recent qualifying EPs has followed through, and how is follow-through defined?
- **Q188.** Are stopped entries, failed events, and stocks that eventually recover being counted separately?
- **Q189.** Does intraday breadth add useful information beyond the prior day's closing breadth?
- **Q190.** What happens if market breadth is strong but sector breadth is weak, or vice versa?
- **Q191.** How are breadth thresholds selected without seeing the subsequent trades used to evaluate them?
- **Q192.** What action follows each breadth state, and does that action improve net expectancy or drawdown?

<a id="topic-12"></a>

## 12. NIFTY volatility, India VIX, and usable volatility ranges

- **Q193.** Which risk is the volatility filter intended to control: opening gaps, intraday whipsaws, overnight shocks, or broad market stress?
- **Q194.** Are India VIX, NIFTY ATR as a percentage of price, and realised return volatility treated as different measures?
- **Q195.** What formula, lookback, sampling frequency, and annualisation convention define realised volatility?
- **Q196.** What formula and lookback define NIFTY's average true range and ATR percentage?
- **Q197.** How are overnight gaps measured separately from intraday high-low ranges?
- **Q198.** Are volatility conditions measured at the prior close, before entry, or continuously during the trade?
- **Q199.** Is an absolute volatility band useful, or are historical percentiles more stable across market regimes?
- **Q200.** Which exact volatility buckets will be compared, and why were those boundaries chosen?
- **Q201.** What are win rate, expectancy, drawdown, and stop slippage in each bucket?
- **Q202.** Does the direction or speed of change in India VIX matter more than its level?
- **Q203.** How does low but rapidly rising volatility differ from high but declining volatility?
- **Q204.** What if India VIX appears calm while mid-cap and small-cap realised volatility is elevated?
- **Q205.** Is there a lower volatility region where insufficient follow-through makes the setup unattractive?
- **Q206.** Is there an upper volatility region where gap and execution risks overwhelm the expected edge?
- **Q207.** Which combinations of volatility and breadth justify full size, reduced size, alternative entries, or no trade?
- **Q208.** How often must any proposed favourable NIFTY volatility range be revalidated, and what would invalidate it?

<a id="topic-13"></a>

## 13. Stock volatility, relative strength, and available movement

- **Q209.** How are average daily range and average true range defined, and how do their treatments of overnight gaps differ?
- **Q210.** What stock-volatility lookbacks are used, and are they calculated using only pre-event data for selection?
- **Q211.** Is today's gap ordinary or exceptional relative to the stock's normal movement?
- **Q212.** How much has the stock already travelled from the prior close and from the open before entry?
- **Q213.** How is that movement compared with typical range without assuming that a historical average caps today's move?
- **Q214.** Is the proposed stop tighter than the stock's normal short-term noise?
- **Q215.** Does the stock have enough expected movement to justify the stop width and transaction costs?
- **Q216.** What defines excessive extension from the entry trigger, VWAP, or selected moving average?
- **Q217.** How is relative strength measured against the relevant index over multiple horizons?
- **Q218.** Is the relative-strength line improving before the event, breaking out with it, or still deteriorating?
- **Q219.** Is relative strength due to genuine resilience or simply a falling benchmark?
- **Q220.** How does the candidate compare with other stocks reacting to the same catalyst or theme?
- **Q221.** Do low-volatility large caps require different entry and management rules from volatile smaller companies?
- **Q222.** How are one-off spikes prevented from dominating the volatility estimate?
- **Q223.** Can a stock's volatility regime change after the EP, and how does management adapt without hindsight?
- **Q224.** Which stock-volatility and relative-strength filters add independent value after liquidity and price structure are considered?

<a id="topic-14"></a>

## 14. Tradable universe and Indian-market eligibility

- **Q225.** Are NSE, BSE, mainboard, and SME securities included, and which segments require separate rules?
- **Q226.** If a company trades on two exchanges, which venue provides the intended execution and reference data?
- **Q227.** What minimum trading history is required, and how are recent IPOs studied separately?
- **Q228.** Are price and market-cap cutoffs genuine risk controls or merely rough proxies for liquidity?
- **Q229.** Is free-float market value more relevant than total market value for this strategy's capacity?
- **Q230.** Which security series, settlement categories, or delivery restrictions make a candidate ineligible?
- **Q231.** How are trade-to-trade status and surveillance measures such as ASM or GSM checked for the intended trading date?
- **Q232.** How is the actual price band or operating range verified rather than inferred from market cap?
- **Q233.** What distinguishes fixed daily price bands from dynamic operating-range mechanisms for eligible securities?
- **Q234.** What happens when a circuit limit leaves too little tradable room above the proposed entry?
- **Q235.** How are frequent one-sided circuits, repeated suspensions, or unreliable quotes treated?
- **Q236.** Are promoter concentration, pledged holdings, or unusually small public float reasons to reduce capacity or skip?
- **Q237.** How are new listings, relistings, special sessions, and securities emerging from suspension handled?
- **Q238.** Which checks depend on current exchange or broker rules and must be refreshed before use?
- **Q239.** What source is authoritative when the scanner, broker, and exchange display different eligibility information?
- **Q240.** How are historical eligibility changes preserved so a backtest does not apply today's universe to the past?

<a id="topic-15"></a>

## 15. Scanner design, data integrity, and alert logic

- **Q241.** Which separate scans identify pre-event candidates, opening gaps, intraday reactions, follow-through, and failure resets?
- **Q242.** What exact formula defines gap percentage, and which previous closing or reference price is used?
- **Q243.** Are opening-gap percentage, open-to-current return, and previous-close-to-current return stored as distinct fields?
- **Q244.** How are ex-date adjustments prevented from creating false gaps and false volume comparisons?
- **Q245.** What thresholds define the broad discovery scan, and which belong only in the later execution filter?
- **Q246.** Could a strict discovery filter exclude a valid delayed or non-gap EP before context is reviewed?
- **Q247.** Which liquidity fields can the scanner measure directly, and which require a separate depth or broker check?
- **Q248.** Can the scan combine pre-event median turnover, current turnover, spread, and a position-capacity estimate?
- **Q249.** Are data fields live, delayed, revised, estimated, or available only after the close?
- **Q250.** Does the historical scan accidentally use the final daily high, close, delivery percentage, or full-day volume for a morning decision?
- **Q251.** How frequently does the scan refresh, and what delays occur between the exchange, vendor, alert, and trader?
- **Q252.** What happens when a stock has no pre-open match or opens after the rest of the market?
- **Q253.** How are symbols, ISIN changes, duplicate listings, and renamed companies matched across data sources?
- **Q254.** What tests confirm that logical AND/OR conditions, units, and lookbacks match the intended scan?
- **Q255.** How are candidate counts, missed qualified events, false positives, and alert delivery failures audited?
- **Q256.** What fallback process identifies opportunities when the scanner or its data feed fails?

<a id="topic-16"></a>

## 16. Liquidity, turnover, and realistic position capacity

- **Q257.** What liquidity is needed to enter the planned quantity and to exit it under less favourable conditions?
- **Q258.** Is liquidity assessed in traded shares, rupee turnover, spread, depth, impact cost, and trading frequency separately?
- **Q259.** What historical mean and median daily rupee turnover are measured before the EP?
- **Q260.** Is turnover calculated from actual traded value or approximated using a price times volume, and how large can that error be?
- **Q261.** How much does a single unusually active day distort the average-liquidity estimate?
- **Q262.** Does an apparently liquid stock have continuous trading or only intermittent large transactions?
- **Q263.** How is the bid-ask spread expressed as a percentage of price and as a fraction of planned per-share risk?
- **Q264.** How many shares can be executed across available price levels before estimated slippage becomes unacceptable?
- **Q265.** Does visible depth replenish during trades, or disappear when orders approach it?
- **Q266.** What participation limit applies to recent intraday volume, ordinary daily volume, and rupee turnover?
- **Q267.** How long would it take to liquidate the position using a conservative participation assumption?
- **Q268.** If EP-day turnover falls back to its pre-event level tomorrow, is the proposed position still manageable?
- **Q269.** How is buy-side impact estimated separately from stressed sell-side impact for the intended order size?
- **Q270.** What liquidity deterioration requires cancelling an unfilled order, reducing an existing position, or skipping the trade?
- **Q271.** What absolute liquidity floor and account-specific capacity cap belong in the scan, and what evidence supports them?
- **Q272.** At what account size does the current EP universe become too small to support the same strategy?

<a id="topic-17"></a>

## 17. Volume, RVOL, participation, and interpretation

- **Q273.** What question is volume intended to answer: attention, conviction, liquidity, exhaustion, or confirmation?
- **Q274.** What distinguishes unusually high share volume from unusually high rupee turnover?
- **Q275.** Is relative volume calculated against whole-day volume or against cumulative volume at the same time of day?
- **Q276.** What lookback and averaging method define the RVOL baseline?
- **Q277.** Are the event day and other exceptional days excluded from the baseline where appropriate?
- **Q278.** Does the calculation separate opening-auction volume from continuous-session volume consistently?
- **Q279.** How are late openings, special sessions, holidays, and incomplete trading days handled in volume comparisons?
- **Q280.** How misleading can projected full-day volume be during the first few minutes?
- **Q281.** What minimum observation window makes an intraday volume estimate useful for this particular trigger?
- **Q282.** Does requiring a volume confirmation improve outcomes enough to offset later entries and missed trades?
- **Q283.** Can high volume reflect distribution, churn, passive flows, or a block deal instead of directional accumulation?
- **Q284.** Is a rising price with high turnover followed by sustained demand, or by repeated rejection at the same level?
- **Q285.** Does delivery data add useful end-of-day context, and how is it prevented from leaking into morning decisions?
- **Q286.** When two EP candidates have different RVOL values, does that comparison improve ranking after liquidity is controlled?
- **Q287.** Can a valid entry be taken using price alone while volume is used only for eligibility and capacity?
- **Q288.** Which conclusions about institutional buying, delivery accumulation, or beneficial ownership cannot be established from volume alone?

<a id="topic-18"></a>

## 18. Preparation, watchlists, and candidate prioritisation

- **Q289.** What is done after the prior close, before pre-open, during pre-open, and immediately before continuous trading?
- **Q290.** Which results, filings, and conference calls are scheduled over the next several sessions?
- **Q291.** How is the next trading day determined using actual announcement time, weekends, holidays, and special sessions?
- **Q292.** Which candidates can be analysed in advance, and which must be assessed from the morning gap list?
- **Q293.** What information must fit on a candidate card before an order can be placed?
- **Q294.** What ranking separates catalyst quality, technical context, execution quality, and available risk budget?
- **Q295.** Which factors are vetoes rather than points in a composite score?
- **Q296.** How is the ranking updated when the actual opening price differs substantially from the indication?
- **Q297.** What is the maximum number of candidates that can remain on the active execution screen?
- **Q298.** How are existing positions protected while new candidates compete for attention?
- **Q299.** What determines which of several simultaneous valid triggers receives the first order?
- **Q300.** Is a familiar stock receiving priority because of evidence or merely because its name is recognisable?
- **Q301.** What order, quantity, stop, and maximum acceptable fill price can be prepared without assuming a fill?
- **Q302.** When must an inactive candidate be moved off the live screen but retained for later review?
- **Q303.** What alternative plan exists if every priority candidate opens too far above its intended entry?
- **Q304.** How are skipped candidates recorded so the prioritisation process can be evaluated later?

<a id="topic-19"></a>

## 19. Day-0 opening entries and opening-range construction

- **Q305.** What conditions permit an immediate opening entry rather than waiting for a defined price structure?
- **Q306.** How are indicative pre-open prices distinguished from executable prices and the actual opening print?
- **Q307.** Is an auction entry available and suitable for the chosen broker, order type, and security?
- **Q308.** What exact event defines the opening range: elapsed seconds, a completed bar, or a specified sequence of trades?
- **Q309.** Is the trigger based on the first trade above a level, a sustained trade, or a completed candle close?
- **Q310.** How do one-minute, five-minute, and longer opening ranges change entry price, stop width, and missed-trade frequency?
- **Q311.** What makes a first red candle a usable demand anchor rather than a sign of genuine selling pressure?
- **Q312.** What qualifies as a tight opening bar relative to price, spread, and the stock's normal movement?
- **Q313.** Is the entry above the first-bar high, above an inside range, or above a later pivot, and when is each allowed?
- **Q314.** What price or tick buffer applies to the trigger, and why?
- **Q315.** How long may a trigger remain valid before the context becomes stale?
- **Q316.** If the first bar is exceptionally wide, what alternative entry can restore acceptable risk geometry?
- **Q317.** If the stock rises through several bars without an anchor, when must the trade be accepted as missed?
- **Q318.** What is the maximum acceptable slippage or extension beyond the trigger before the order must be cancelled?
- **Q319.** How are the stop and quantity recalculated from the actual fill rather than the intended price?
- **Q320.** What exact price behaviour immediately after the fill confirms or contradicts the opening-entry thesis?

<a id="topic-20"></a>

## 20. Alternative opening paths, pullbacks, and missed moves

- **Q321.** What defines gap-and-go, gap-and-hold, gap-and-fade, and gap-fill behaviour before the session is complete?
- **Q322.** How much of the opening gap can be retraced while the chosen long-entry thesis remains valid?
- **Q323.** What evidence distinguishes a normal opening pullback from sustained distribution?
- **Q324.** Does the pullback need to hold the opening price, an intraday pivot, VWAP, or another pre-specified reference?
- **Q325.** What qualifies as a reclaim: one trade, a close above the level, or acceptance followed by a higher low?
- **Q326.** How is the depth and duration of a pullback measured relative to the initial impulse?
- **Q327.** What is the entry rule for an opening consolidation that forms after the initial move was missed?
- **Q328.** When is a later high-of-day breakout still an EP entry rather than a chase?
- **Q329.** Does a filled gap automatically disqualify the candidate, or only particular entry variants?
- **Q330.** What if the stock opens inside its prior base despite a substantial percentage gap?
- **Q331.** What if the opening gap clears resistance but the first pullback falls back inside the base?
- **Q332.** What if the stock opens at a circuit limit with no meaningful two-sided trading?
- **Q333.** If an opening spike is followed by a long sideways period, what new evidence is needed before reactivation?
- **Q334.** What remaining movement and risk-reward justify a late entry after most of the initial repricing has occurred?
- **Q335.** Which opening paths should be studied as separate variants rather than handled through discretionary exceptions?
- **Q336.** What is the explicit no-chase rule after missing the planned entry?

<a id="topic-21"></a>

## 21. Intraday announcements and delayed first responses

- **Q337.** How is an intraday catalyst detected quickly enough to matter without relying on unverified social media?
- **Q338.** What was the stock doing immediately before the publication timestamp?
- **Q339.** How is the first catalyst-response price distinguished from a price already reflecting the information?
- **Q340.** What discovery scan captures an intraday surge that produces no next-day opening gap?
- **Q341.** Is there adequate time to verify the filing before an executable entry appears?
- **Q342.** Does the selected strategy permit same-session entry, or require waiting for the next session?
- **Q343.** How are an event-response range and its breakout defined when no opening range is relevant?
- **Q344.** What initial pause or retracement is required after a news-driven vertical spike?
- **Q345.** How do late-afternoon releases change liquidity, decision time, and overnight exposure?
- **Q346.** What if the announcement arrives during a trading halt or when the stock is already at its upper band?
- **Q347.** How are the announcement date, first reaction date, and entry date recorded separately?
- **Q348.** What defines a delayed first response rather than follow-through from a response already underway?
- **Q349.** How many sessions after a catalyst can a new entry remain linked to it without requiring fresh evidence?
- **Q350.** What if the market initially ignores good news and only reacts after a conference call or clarification?
- **Q351.** How does the scanner avoid repeatedly alerting on recycled headlines from the same event?
- **Q352.** Which risks make intraday-news EPs unsuitable for the trader's current skill or technology?

<a id="topic-22"></a>

## 22. Follow-through entries after the initial EP

- **Q353.** What minimum initial response must exist before a later trade is labelled EP follow-through?
- **Q354.** Does the original catalyst remain economically relevant when the later setup appears?
- **Q355.** What distinguishes orderly consolidation from a stalled move with deteriorating demand?
- **Q356.** How many sessions may the consolidation last before it belongs to another setup category?
- **Q357.** What is the maximum permissible depth of the consolidation for each follow-through variant?
- **Q358.** Which levels must hold: event-day low, breakout level, gap midpoint, or a later swing low?
- **Q359.** What defines a flag, base-and-break, inside-day cluster, or undercut-and-reclaim in testable terms?
- **Q360.** Is a Day-1 or Day-2 opening-range breakout allowed if the stock is already extended from Day 0?
- **Q361.** When does waiting for a later base provide better execution than entering early in the continuation?
- **Q362.** What role, if any, do contracting range and volume during consolidation play?
- **Q363.** Where is the entry trigger, and what is the latest acceptable fill price?
- **Q364.** Does the initial stop belong below the new structure or the original event-day low, and why?
- **Q365.** If the event-day stop is too distant, is size reduced, a tighter structure required, or the trade skipped?
- **Q366.** How are follow-through trades ranked against fresh Day-0 opportunities competing for capital?
- **Q367.** How are first entries and pyramid additions distinguished even when they use the same price trigger?
- **Q368.** What invalidates the follow-through setup while leaving the stock eligible for a later failure reset?

<a id="topic-23"></a>

## 23. Failure resets, reclaims, and late surges

- **Q369.** What precisely failed: one intraday entry, the Day-0 price response, the breakout structure, or the business thesis?
- **Q370.** How is a mild failure distinguished from a strong failure using observable daily price action?
- **Q371.** Which reference was undercut, and why is that reference relevant to trapped supply or renewed demand?
- **Q372.** What time limit defines an immediate reclaim after an undercut?
- **Q373.** What separates a tradable failed breakdown from an ordinary bounce inside a continuing downtrend?
- **Q374.** Must price reclaim the event-day low, original trigger, base high, or a newly formed pivot?
- **Q375.** What evidence shows that sellers have been absorbed rather than temporarily paused?
- **Q376.** Is fresh volume required for the reclaim, and does that requirement improve results?
- **Q377.** Does the original catalyst remain intact, or has a new catalyst created a different trade?
- **Q378.** What defines a late surge after a strongly failed EP, and how long can the linkage remain credible?
- **Q379.** What structure must form before a late surge becomes actionable?
- **Q380.** Where are the trigger and stop for each reset variant, and what prevents arbitrarily widening the stop?
- **Q381.** How many attempts may be made on the same stock and catalyst before the event risk budget is exhausted?
- **Q382.** What extra confirmation is required after multiple failed reclaims?
- **Q383.** How is a deliberate reset entry distinguished from revenge trading or buying back solely because a stop was hit?
- **Q384.** When must a failed EP be removed from the opportunity list entirely?

<a id="topic-24"></a>

## 24. Initial stop logic and thesis invalidation

- **Q385.** Is the stop based on a structural level, a fixed percentage, volatility, or an explicit combination?
- **Q386.** What hypothesis does each proposed stop protect: immediate momentum, an intraday structure, or a multi-day advance?
- **Q387.** When is the first-bar low meaningful, and when is it merely an arbitrary consequence of the chart interval?
- **Q388.** When does a breakout-bar low provide a better invalidation level than the low of the day?
- **Q389.** When is the event-day low appropriate, and when does its distance make the entry unattractive?
- **Q390.** What buffer is needed for tick size, spread, ordinary noise, and the intended trigger condition?
- **Q391.** How is the stop assessed against the stock's typical adverse movement before successful follow-through?
- **Q392.** If a fixed-percentage stop is used, what evidence shows that it works across price and volatility categories?
- **Q393.** Can a stop be so tight that the resulting larger position increases gap and execution risk?
- **Q394.** What maximum stop distance is permitted for each entry variant, and what happens when it is exceeded?
- **Q395.** What minimum stop distance prevents insignificant quote noise from defining the trade?
- **Q396.** Is an intraday breach, a completed bar, or a daily close required for each type of exit?
- **Q397.** If the price thesis fails before the hard stop is reached, what rule permits an earlier exit?
- **Q398.** What prevents moving a protective stop farther away after the position starts losing?
- **Q399.** Does a longer holding objective require a different entry and initial size instead of a later stop expansion?
- **Q400.** How are competing stop methods compared on the same event sample using net results and actual fill assumptions?

<a id="topic-25"></a>

## 25. Stop execution, gap risk, and stop reliability

- **Q401.** Is protection exchange-resident, broker-resident, conditional, or dependent on the trader's device remaining connected?
- **Q402.** Which stop order types are actually supported for this instrument, product, and broker?
- **Q403.** What happens when the stop trigger is reached but available liquidity is insufficient for the full quantity?
- **Q404.** What is the trade-off between execution uncertainty with a stop-limit order and price uncertainty with a market-style exit?
- **Q405.** How far apart are trigger and limit prices, and what failure scenarios does that spacing create?
- **Q406.** How is a resting stop handled if the stock opens below both the trigger and limit?
- **Q407.** What happens if price reaches a lower circuit with no buyers or trading is halted?
- **Q408.** Does a multi-session conditional order remain active after an unfilled trigger, rejection, or expiry?
- **Q409.** Is the protective quantity updated automatically after partial entries, partial exits, and pyramid additions?
- **Q410.** What prevents an old stop from selling more shares than remain after a manual exit?
- **Q411.** What monitoring confirms that a stop was accepted and remains valid rather than merely submitted?
- **Q412.** What backup action follows a rejected stop, broker outage, disconnection, or delayed order acknowledgement?
- **Q413.** What distribution of realised loss relative to planned R has occurred, including gaps and operational errors?
- **Q414.** How often do stops fail to fill near the intended price in ordinary conditions versus stressed conditions?
- **Q415.** What additional reserve or size cap is needed when the plausible adverse exit is much worse than the stop price?
- **Q416.** How will the trader communicate and measure residual risk after moving a stop to entry instead of calling the trade risk-free?

<a id="topic-26"></a>

## 26. Per-trade risk, quantity, and position sizing

- **Q417.** What account-equity measure is used to calculate the trade's permitted rupee risk?
- **Q418.** Is risk fixed in rupees, a fraction of current equity, volatility-adjusted, or scaled by validated setup quality?
- **Q419.** How are entry price, stop price, expected slippage, and costs combined into estimated monetary risk per share?
- **Q420.** What exact formula converts the risk budget into a share quantity before rounding?
- **Q421.** How is quantity rounded down to a valid trading unit without exceeding risk limits?
- **Q422.** What changes if the actual fill is worse than the price used in the quantity calculation?
- **Q423.** What separate position-value cap prevents an extremely tight stop from producing excessive concentration?
- **Q424.** What quantity cap follows from available cash, margin, liquidity participation, and stressed exit capacity?
- **Q425.** Is final quantity the minimum allowed by all relevant risk, capital, concentration, and capacity constraints?
- **Q426.** How does sizing differ between a volatile low-priced stock and a high-priced stock with similar rupee turnover?
- **Q427.** What happens when the smallest executable unit already exceeds the risk budget?
- **Q428.** How much smaller should an opening entry be if its execution and gap uncertainty are materially higher?
- **Q429.** Does “high conviction” permit more risk, and what objective evidence qualifies it for that treatment?
- **Q430.** How are initial and added positions allocated within a single event-level risk budget?
- **Q431.** What would the position lose under an adverse gap scenario independent of the intended stop?
- **Q432.** Can the full calculation be performed correctly before a fast trigger without improvising size?

<a id="topic-27"></a>

## 27. Portfolio exposure, correlation, and aggregate risk

- **Q433.** What is the total planned loss if every open protective stop executes at its intended price?
- **Q434.** What is the total plausible loss if several positions gap through their stops together?
- **Q435.** How are risk to original capital and potential giveback of unrealised profit recorded separately?
- **Q436.** Does a profitable position with a stop above entry still create material account-equity risk?
- **Q437.** What maximum gross exposure, net exposure, leverage, and single-stock concentration are permitted?
- **Q438.** What caps apply to a sector, theme, business group, catalyst type, and reporting date cluster?
- **Q439.** Are several apparently different EPs actually one correlated bet on policy, commodities, interest rates, or risk appetite?
- **Q440.** How is correlation assessed during stress rather than only during calm historical periods?
- **Q441.** How does adding a new position change the portfolio's estimated loss under a market shock?
- **Q442.** What cash and margin reserves remain available for adverse gaps, changing margins, and new opportunities?
- **Q443.** What is the event-level loss limit across repeated entries in the same stock?
- **Q444.** What daily or weekly limit includes realised losses, open losses, and operational mistakes?
- **Q445.** What happens when several valid triggers arrive after the aggregate risk budget is already committed?
- **Q446.** Can a winner be reduced to fund a new EP, and what evidence justifies the rotation?
- **Q447.** How are risks aggregated across multiple brokers, accounts, and overlapping strategies?
- **Q448.** What exact actions follow a portfolio-risk breach, and in what order are positions reduced?

<a id="topic-28"></a>

## 28. Orders, Indian cash-market mechanics, and execution costs

- **Q449.** Which order type is used for each entry and exit, and what execution risk is being accepted?
- **Q450.** What is the maximum permissible difference between the decision price and the eventual fill price?
- **Q451.** When is a marketable limit order preferable, and what happens if price moves beyond its protection limit?
- **Q452.** How are partial fills, cancelled remainders, and changed average entry prices reconciled with the protective stop?
- **Q453.** What happens if an order is pending when the entry setup becomes invalid?
- **Q454.** How are tick size, permitted quantity, applicable price bands, and broker risk controls verified before submission?
- **Q455.** Does the selected product support the intended overnight holding period without a forced square-off?
- **Q456.** What cash, collateral, settlement, or authorisation requirements could prevent an intended delivery sale?
- **Q457.** How are purchases not yet settled treated when evaluating the feasibility and risks of an early exit?
- **Q458.** Which current settlement rules, short-delivery risks, and auction obligations apply to the intended implementation?
- **Q459.** What brokerage, exchange charges, STT, GST, stamp duty, regulatory charges, and depository charges apply?
- **Q460.** How do charges differ between intraday and delivery execution, and between partial and complete exits?
- **Q461.** How large are total expected round-trip costs as a fraction of the planned R?
- **Q462.** How does a sequence of small scratches or repeated re-entries change net profitability after all charges?
- **Q463.** How is execution shortfall measured from the decision price, including spread, slippage, delay, and unfilled quantity?
- **Q464.** What daily reconciliation confirms positions, holdings, cash, orders, charges, and the broker's contract notes agree?

<a id="topic-29"></a>

## 29. Derivatives, short trades, and alternative implementations

- **Q465.** Is there evidence that futures or options improve this EP implementation after all additional risks and costs?
- **Q466.** Which underlying stocks have eligible and sufficiently liquid contracts for the intended holding period?
- **Q467.** How does exchange-defined contract lot size differ from a discretionary cash-equity share quantity?
- **Q468.** What is the rupee loss per futures lot at the intended stop, including a gap-and-slippage allowance?
- **Q469.** What happens when one futures lot already exceeds the permitted trade or portfolio risk?
- **Q470.** What margin and cash buffers are needed for variation margin, changing requirements, and adverse gaps?
- **Q471.** Could a position be forcibly reduced before the underlying reaches the intended invalidation level?
- **Q472.** How do futures basis, expiry, roll costs, and restrictions on new positions affect execution?
- **Q473.** For options, how do delta, gamma, time decay, and implied-volatility changes alter the exposure after the event?
- **Q474.** Is an options stop triggered by the underlying price or the option premium, and why?
- **Q475.** Could post-event implied-volatility contraction produce a loss despite a correct directional view?
- **Q476.** What spread, depth, open interest, and executable size are required in the chosen strike and expiry?
- **Q477.** What delivery or settlement obligations can arise near expiry under the current contract rules?
- **Q478.** If bearish EPs are included, which lawful shorting or borrowing mechanism supports the intended overnight exposure?
- **Q479.** How do borrow availability, recall, fees, corporate actions, and squeeze risk change a bearish EP's sizing?
- **Q480.** Which implementation-specific risks require a distinct backtest and playbook instead of reusing the cash-long rules?

<a id="topic-30"></a>

## 30. EMAs, RSI, VWAP, and other indicators

- **Q481.** What decision does each indicator change that raw price, volume, and risk information do not already resolve?
- **Q482.** Which moving averages are used, and are they exponential or simple on daily, weekly, or intraday data?
- **Q483.** Does the rule depend on price above a moving average, its slope, alignment, or distance from it?
- **Q484.** Can an EP qualify if the gap carries price above several averages that were unfavourably aligned yesterday?
- **Q485.** When is an average overhead a useful supply reference, and when is it only a lagging consequence of old prices?
- **Q486.** How much extension from a moving average is acceptable, and is it normalised for volatility?
- **Q487.** Are moving averages selection filters, entry triggers, trailing exits, or different tools for different phases?
- **Q488.** How are insufficient history and unstable moving averages handled for recent listings?
- **Q489.** Is RSI used for momentum strength, exhaustion, ranking, or an entry veto?
- **Q490.** Does an “overbought” RSI filter remove profitable momentum EPs, and what does a controlled comparison show?
- **Q491.** What RSI period and timeframe are used, and are thresholds fixed before evaluation?
- **Q492.** Does RSI divergence have incremental predictive value for this setup after trend and extension are considered?
- **Q493.** Is session VWAP or an event-anchored VWAP used, and what trading session and volume data define it?
- **Q494.** Does a VWAP reclaim require subsequent acceptance, and what invalidates it?
- **Q495.** Do volume profile, MACD, ADX, Bollinger Bands, or other additions improve decisions enough to justify their complexity?
- **Q496.** What remains of the strategy's performance when each indicator is removed one at a time?

<a id="topic-31"></a>

## 31. Immediate post-entry management and feedback

- **Q497.** How soon should the expected response begin for each variant, and how is that expectation measured?
- **Q498.** What maximum adverse movement is normal among historical winners entered by the same trigger?
- **Q499.** What early strength is required before the initial stop can be tightened?
- **Q500.** Is stop advancement triggered by R gained, a completed pullback, a reclaim, elapsed time, or a combination?
- **Q501.** What is gained and lost by moving to entry after one favourable impulse?
- **Q502.** How are stop-to-entry decisions evaluated separately for immediate-velocity and longer-holding styles?
- **Q503.** Does “breakeven” include both entry and exit costs plus expected slippage?
- **Q504.** What happens if the stock repeatedly revisits entry while the larger structure remains intact?
- **Q505.** When does a lack of progress trigger a time exit rather than waiting for the price stop?
- **Q506.** What measurable feedback justifies reducing size without closing the entire position?
- **Q507.** If demand strengthens after a normal pullback, what evidence permits retaining the remaining risk?
- **Q508.** Can intraday noise be ignored while the position is still managed against its original higher-timeframe thesis?
- **Q509.** What exact event changes the trade from opening execution mode to multi-day management mode?
- **Q510.** Is a management decision based on the stock's behaviour or on discomfort with the unrealised profit figure?
- **Q511.** Which management adjustments are permitted discretion, and how is each override recorded?
- **Q512.** What prevents a weak opening trade from being relabelled a high-conviction swing to avoid taking the planned loss?

<a id="topic-32"></a>

## 32. Pyramiding, adding, and trading around a core

- **Q513.** What evidence must exist before a first add is permitted?
- **Q514.** Are adds allowed only to profitable positions, and how is a profitable position defined after costs?
- **Q515.** What exact new trigger supports each add rather than simply a desire for more exposure?
- **Q516.** Is an add close to the original entry attractive because risk is controlled or because price has failed to progress?
- **Q517.** Does each add have its own stop or share a common thesis-level stop?
- **Q518.** What is the aggregate rupee loss if all tranches exit at their intended protective levels?
- **Q519.** What is the aggregate equity loss if the enlarged position gaps through those levels?
- **Q520.** How does weighted average cost change after each add, and can ordinary noise now threaten the whole position?
- **Q521.** What caps the number, size, and timing of adds?
- **Q522.** Is a large original gain being used to justify an add with poor prospective risk-reward?
- **Q523.** How are realised profits, unrealised profits, and fresh capital treated when calculating the risk budget for an add?
- **Q524.** When should a failed add be removed while the original position remains intact?
- **Q525.** What evidence supports trimming and buying back around a core compared with simply holding?
- **Q526.** What re-entry or buyback rule prevents a temporary trim from permanently missing the intended larger move?
- **Q527.** How are increased charges, taxes, attention demands, and execution errors included when evaluating active management around a core?
- **Q528.** How is pyramid performance attributed so a good initial entry does not hide consistently poor additions?

<a id="topic-33"></a>

## 33. Overnight exposure, weekends, and event calendars

- **Q529.** What must be true at the close to carry an opening EP trade overnight?
- **Q530.** Does close location within the day's range change the carry decision, and what evidence supports that rule?
- **Q531.** Is the stock holding its relevant breakout structure or merely closing above the purchase price?
- **Q532.** Is enough ordinary liquidity likely to remain after the exceptional event day?
- **Q533.** What company, sector, domestic, and global events can occur before the next session?
- **Q534.** How does an upcoming conference call, clarification, regulatory decision, or management interview change overnight exposure?
- **Q535.** Are weekend and long-holiday holds sized differently from ordinary overnight holds?
- **Q536.** What adverse opening gap could occur without any trade being possible near the intended stop?
- **Q537.** How much total account equity is exposed to that gap across correlated overnight positions?
- **Q538.** What if fresh negative information arrives after the close but before the protective order can execute?
- **Q539.** What is the plan if the next session begins with a gap below the stop, an opening halt, or a lower circuit?
- **Q540.** If the stock gaps favourably beyond the planned profit-taking zone, how is the opening decision made?
- **Q541.** Is holding through the next earnings release permitted, or does that create an entirely new event bet?
- **Q542.** What verified change in the original catalyst requires reducing exposure before a price-based exit appears?
- **Q543.** Are all protective orders valid for the next session, or must they be recreated and checked?
- **Q544.** How does the overnight position limit differ from the intraday limit, and why?

<a id="topic-34"></a>

## 34. Profit-taking, trailing, and final exits

- **Q545.** Is the exit objective a fixed reward multiple, partial realisation plus a runner, or a trail for a large trend?
- **Q546.** What evidence supports that exit style for each EP subtype and market regime?
- **Q547.** What initial R denominator remains fixed when partial exits and stop adjustments occur?
- **Q548.** When are partial profits taken, and what fraction of the original position is sold?
- **Q549.** Does taking early partials improve psychological execution while reducing the strategy's rare large winners?
- **Q550.** What is the expected distribution of gains surrendered between the maximum favourable price and the actual exit?
- **Q551.** Which trailing reference is used: swing lows, a moving average, volatility, elapsed time, or another defined level?
- **Q552.** Is the trailing exit based on an intraday breach or a closing-price condition?
- **Q553.** How does a daily-close exit handle the gap risk between the decision and next executable session?
- **Q554.** What distinguishes healthy consolidation from deterioration that warrants closing the runner?
- **Q555.** How are climax behaviour, accelerating extension, heavy-volume reversal, and failed continuation assessed objectively?
- **Q556.** What exit applies when a price target is reached but new information strengthens the longer-term thesis?
- **Q557.** What time exit applies when the position remains valid but produces insufficient progress?
- **Q558.** Can the trader exit early because a better opportunity exists, and how is the opportunity comparison documented?
- **Q559.** What would justify an exit override, and what prevents the same discretion from becoming inconsistent profit-taking?
- **Q560.** How is exit quality evaluated across many trades without assuming the best possible historical selling price was attainable?

<a id="topic-35"></a>

## 35. No-trade conditions, cancellation, and invalidation

- **Q561.** Which missing piece of information is serious enough to prohibit entry rather than merely lower ranking?
- **Q562.** What catalyst uncertainty, accounting concern, or contradictory disclosure requires a skip?
- **Q563.** Which market, breadth, or volatility conditions veto this particular variant?
- **Q564.** What spread, depth, turnover, or exit-capacity condition makes the stock untradable for the planned size?
- **Q565.** What extension or stop-distance condition makes a good stock an unacceptable entry?
- **Q566.** What remaining distance to a circuit or major supply area makes the prospective trade unattractive?
- **Q567.** What pre-event rise or fall is disqualifying for Day 0 but still worth tracking for another variant?
- **Q568.** When do repeated false breaks or failed reclaims exhaust the event's permitted attempts?
- **Q569.** What operational problem requires cancelling every pending entry immediately?
- **Q570.** What if the stop cannot be placed or monitored reliably after a fill?
- **Q571.** Does insufficient available capital ever justify using an unsuitable leveraged implementation?
- **Q572.** What personal condition makes the trader unfit to execute even when the market setup qualifies?
- **Q573.** What rule applies if a valid trigger appears after the trader's permitted execution window?
- **Q574.** What would cause a candidate to be demoted, removed, or restored to the watchlist?
- **Q575.** How are profitable trades that violated a no-trade rule recorded so the violation is not rewarded retrospectively?
- **Q576.** How are well-justified skipped trades evaluated when they later become large winners?

<a id="topic-36"></a>

## 36. Psychology, behavioural risk, and decision discipline

- **Q577.** What observable signs show that the trader is calm enough to execute the plan today?
- **Q578.** Which personal triggers lead to chasing, revenge entries, premature exits, or refusal to take a stop?
- **Q579.** How is fear of missing the season's largest winner affecting current position size?
- **Q580.** What changes in behaviour typically follow a large win, a losing streak, or a breakeven stop before a later rally?
- **Q581.** Is financial pressure or a need for trading to validate personal worth distorting otherwise small risk decisions?
- **Q582.** What precommitted routine interrupts impulsive trading before another order is submitted?
- **Q583.** What is the response to a missed entry that runs without providing another valid setup?
- **Q584.** What distinguishes informed conviction from attachment to a stock, a narrative, or a previous purchase price?
- **Q585.** Can the trader accept a good decision producing a loss without changing the system after one outcome?
- **Q586.** Can the trader identify a poor decision that made money and still treat it as a process failure?
- **Q587.** When does watching unrealised profit cause management to depart from the selected holding objective?
- **Q588.** What personal loss or stress level requires reduced size, a break, or a return to simulation?
- **Q589.** How do sleep, illness, distraction, and outside responsibilities affect allowed complexity and exposure?
- **Q590.** What evidence separates a behavioural problem from a strategy that lacks an edge in the current conditions?
- **Q591.** Which past examples of good execution reveal habits that can be deliberately repeated?
- **Q592.** What accountability process catches repeated rule violations without turning review into self-punishment or hindsight criticism?

<a id="topic-37"></a>

## 37. Event database, trade journal, and attribution

- **Q593.** What unique identifiers connect the company, catalyst, event date, setup variant, entry attempt, and position tranches?
- **Q594.** Are all discovered candidates recorded, including skipped trades, unfilled orders, and complete failures?
- **Q595.** What point-in-time filing, chart, quote, breadth, and volatility snapshots are saved before decisions?
- **Q596.** Can the record reconstruct what was visible at the actual entry time without later information?
- **Q597.** Are intended entry, actual fills, intended stop, stop changes, and actual exit fills timestamped separately?
- **Q598.** How are partial fills, additions, trims, re-entries, and remaining holdings represented without losing the event-level picture?
- **Q599.** Are gross P&L, all trading costs, financing costs, and net P&L recorded consistently?
- **Q600.** How are maximum adverse excursion and maximum favourable excursion measured over the actual holding period?
- **Q601.** Are alternative post-exit paths tracked separately so later price action is not mistaken for risk actually held?
- **Q602.** What tags capture market regime, sector, catalyst quality, liquidity, gap size, prior structure, and management style?
- **Q603.** What records explain why a valid candidate was skipped: capital, attention, execution, uncertainty, or a rule-based veto?
- **Q604.** How is a loss attributed among selection, trigger, sizing, execution, management, and unavoidable uncertainty?
- **Q605.** What distinguishes an event that never followed through from an entry stopped before the stock later succeeded?
- **Q606.** How are discretionary overrides and their stated reasons preserved before the outcome is known?
- **Q607.** What review identifies systematic differences between the written plan and what the broker records show happened?
- **Q608.** Can another person reproduce the reported results from the underlying event and fill records?

<a id="topic-38"></a>

## 38. Backtesting, experiment design, and avoiding false discovery

- **Q609.** What hypothesis is being tested, and what result would reject it before the data is examined?
- **Q610.** Does the historical sample include failed, delisted, suspended, renamed, and illiquid stocks as well as surviving winners?
- **Q611.** Are the stock universe, filings, expectations, and tradability conditions reconstructed as they existed at each date?
- **Q612.** What intraday resolution is needed to model the actual trigger, stop, and sequence of price movements?
- **Q613.** If a bar contains both entry and stop prices, how is their unknown ordering handled conservatively?
- **Q614.** How are unfilled limits, spread, partial execution, market impact, and gaps through stops represented?
- **Q615.** Does the simulation respect simultaneous signals, limited capital, margin, attention, and the chosen prioritisation order?
- **Q616.** How many alternative rules, thresholds, indicators, and subtype definitions have been tried on the same data?
- **Q617.** How are selection bias and repeated experimentation accounted for before declaring a successful configuration?
- **Q618.** Are training, validation, and final evaluation periods separated chronologically in a way appropriate to the experiment?
- **Q619.** How are overlapping trades, repeated events in the same stock, and sector-wide episodes prevented from leaking across evaluation groups?
- **Q620.** Does the rule work across nearby parameter values, or only at one unusually precise setting?
- **Q621.** What happens when one market regime, one results season, or one exceptionally profitable stock is removed?
- **Q622.** What simple benchmark and simpler version of the strategy must the more complicated version outperform?
- **Q623.** What forward paper-trading and small live-trading evidence is required after historical testing?
- **Q624.** Which conclusions remain provisional because the available data cannot model the intended execution accurately?

<a id="topic-39"></a>

## 39. Reliability, expectancy, and statistical uncertainty

- **Q625.** Does “reliable” mean a high win rate, positive net expectancy, predictable execution, limited drawdown, or reproducible decisions?
- **Q626.** What are net expectancy, average winner, average loser, median outcome, and the full distribution of R outcomes?
- **Q627.** How are scratches classified when costs turn a nominally breakeven exit into a small loss?
- **Q628.** Is win rate measured per entry attempt, completed trade, catalyst event, or entire position sequence?
- **Q629.** Can a high reported win rate coexist with negative expectancy because losses are much larger than wins?
- **Q630.** Can a low reported win rate remain viable because a few large winners dominate the payoff?
- **Q631.** What fraction of profits comes from the largest one, five, or ten events?
- **Q632.** How much of the apparent edge remains if the largest winners are missed or their fills worsen?
- **Q633.** What uncertainty interval surrounds expectancy and win rate given the number of reasonably independent observations?
- **Q634.** How are dependence within a sector, stock, trading day, or results season reflected in uncertainty estimates?
- **Q635.** What is the difference between the probability of an initial stop-out and the probability of a net losing event?
- **Q636.** What are typical and adverse holding periods, time to first favourable movement, and capital tied up per unit of return?
- **Q637.** How do results vary by subtype, liquidity group, market regime, and catalyst without splitting the sample too finely?
- **Q638.** What evidence shows a filter improves outcomes rather than merely identifying a fortunate historical subset?
- **Q639.** What economic and statistical deterioration would justify concluding that the edge has weakened?
- **Q640.** What claim about reliability is justified by the evidence, and what stronger claim would exceed it?

<a id="topic-40"></a>

## 40. Stress scenarios and concrete decision drills

- **Q641.** A strong result produces a large gap after a sharp pre-event run; what decides between Day 0, waiting, and skipping?
- **Q642.** A neglected stock gaps above its base but opens with a wide red bar; what exact development makes it actionable?
- **Q643.** A candidate passes turnover filters but its spread consumes much of the planned risk; what quantity or no-trade decision follows?
- **Q644.** Two equally ranked sector peers trigger together while only one fits the risk budget; what breaks the tie?
- **Q645.** Three existing EP positions and a new candidate all depend on the same policy theme; how is aggregate exposure assessed?
- **Q646.** The first entry is stopped, price immediately reclaims, and the original catalyst remains intact; what permits another attempt?
- **Q647.** An entry gains 1R, stops near cost, and later trends strongly; how is that outcome reviewed under the chosen management style?
- **Q648.** Price rises immediately but the protective order is rejected; what is the required next action and maximum acceptable delay?
- **Q649.** The broker reports a partial fill while the screen price runs away; how are quantity, stop, and outstanding orders reconciled?
- **Q650.** A stop-limit triggers without filling and the stock keeps falling; what executable contingency applies?
- **Q651.** An overnight position opens far below its stop with no buyers at the lower band; how is the loss and response handled?
- **Q652.** An apparently poor earnings release gaps up and holds while an excellent result gaps up and fails; what evidence governs each decision?
- **Q653.** NIFTY rises while small-cap breadth and the EP watchlist deteriorate; which regime takes precedence for the active universe?
- **Q654.** India VIX rises sharply before a major event while the candidate remains strong; what changes in size or holding permission?
- **Q655.** After several small losses the season's best candidate appears; what prevents both revenge sizing and unjustified avoidance?
- **Q656.** A daily chart suggests an ideal historical entry that could not be filled in real time; how is that discrepancy represented in research?

<a id="topic-41"></a>

## 41. Operational resilience, automation, and process controls

- **Q657.** What checks confirm that market data, exchange timestamps, device clocks, and alerts are functioning before trading starts?
- **Q658.** What backup internet, device, broker access, and emergency contact route are available?
- **Q659.** If the chart freezes while orders continue to execute, how is the actual position verified?
- **Q660.** What happens when the order-entry platform and the broker's position page disagree?
- **Q661.** Which actions may be automated, and which require judgement that cannot yet be specified reliably?
- **Q662.** What prevents an automated alert from submitting duplicate orders after a reconnect or retry?
- **Q663.** How are maximum quantity, maximum notional, permissible instrument, and price bounds checked before submission?
- **Q664.** What protects against trading the wrong symbol, exchange, product, side, or account?
- **Q665.** What happens if the entry fills while the protective-order request times out with an unknown status?
- **Q666.** How is cancel-and-replace handled without leaving a position unintentionally unprotected or double-covered?
- **Q667.** What kill switch stops new orders, and what separate procedure manages existing positions?
- **Q668.** How are broker API limits, authentication expiry, session resets, and order-status delays monitored where automation is used?
- **Q669.** What changes in exchange rules, broker risk controls, or data definitions require updating the system?
- **Q670.** How are credentials, backups, and journal data protected against loss without disrupting emergency access?
- **Q671.** What post-incident review identifies the root cause, loss, and required correction before normal trading resumes?
- **Q672.** What manual fallback can actually be executed under pressure rather than merely described in a document?

<a id="topic-42"></a>

## 42. Drawdowns, losing streaks, compounding, and survival

- **Q673.** What counts as a drawdown: realised balance decline, marked-to-market equity decline, or loss relative to a previous peak?
- **Q674.** What depth and duration of drawdown are plausible given the strategy's payoff distribution and clustered opportunities?
- **Q675.** What losing streak remains unsurprising when trades are dependent and the estimated win rate is uncertain?
- **Q676.** How does the account behave if the next season contains no large winners?
- **Q677.** What happens if a large adverse gap arrives before the strategy has built any profit buffer?
- **Q678.** How do fixed-rupee risk and fixed-fractional risk change exposure during gains and losses?
- **Q679.** How does repeated percentage loss change the percentage recovery needed to regain the prior equity peak?
- **Q680.** What definition of ruin matters: insolvency, margin failure, breach of a tolerable drawdown, or inability to continue?
- **Q681.** What assumptions underlie any simulation of ruin probability, and how are fat tails and correlated losses represented?
- **Q682.** What risk-reduction schedule is precommitted, and how is it tested against the danger of missing the recovery?
- **Q683.** What evidence permits risk to be restored after a drawdown rather than increasing size to recover faster?
- **Q684.** Can unrealised gains be used as a risk buffer without ignoring that they are already part of current equity?
- **Q685.** If a Kelly-style sizing calculation is considered, how sensitive is it to uncertain edge, tails, and estimation error?
- **Q686.** How do withdrawals, capital additions, and changing liquidity capacity alter the intended compounding path?
- **Q687.** What equity floor and operating reserve must remain intact for the strategy to continue?
- **Q688.** Which outcomes trigger a temporary pause, a research review, or permanent retirement of a variant?

<a id="topic-43"></a>

## 43. Situational awareness and scenario-based adaptation

- **Q689.** What concise statement describes today's market environment before individual candidates are reviewed?
- **Q690.** Which observations explain that assessment, and which are assumptions rather than facts?
- **Q691.** Is demand broadening, concentrating in a few leaders, rotating, or withdrawing from risk?
- **Q692.** Are today's likely opportunities immediate breakouts, pullbacks, selective catalysts, or no new exposure?
- **Q693.** What do the most recent comparable EPs reveal about opening follow-through and the speed of feedback?
- **Q694.** Which leading stocks are holding their gains, and which are showing failed continuation or distribution?
- **Q695.** Is the market early in an expansion, extended after a sustained advance, or recovering from a liquidation?
- **Q696.** What are the base case, favourable case, and adverse case for the next few sessions?
- **Q697.** What observable event would disprove today's market bias?
- **Q698.** What precise changes in trade selection, size, entry patience, holding period, and profit-taking follow from the assessment?
- **Q699.** What alternative plan is ready if the opening behaviour contradicts the pre-market scenario?
- **Q700.** Which scheduled catalysts could change the environment over the next several sessions?
- **Q701.** What intraday observations justify adapting tactics, and which are too noisy to outweigh the prior assessment?
- **Q702.** How is the market assessment logged before the outcome so situational awareness can be evaluated honestly?
- **Q703.** Does adapting to the environment improve results compared with an unchanged baseline strategy?
- **Q704.** What prevents situational awareness from becoming an unfalsifiable explanation for every missed or losing trade?

<a id="topic-44"></a>

## 44. Cross-market context, sector spillovers, and opportunity cycles

- **Q705.** Which global equity, rates, currency, commodity, or credit developments have a plausible link to the candidate's business or flows?
- **Q706.** Does a global peer's earnings surprise create an Indian opportunity, and what company-specific evidence is still required?
- **Q707.** Can the best tradable beneficiary be a sector peer rather than the company that announced the original catalyst?
- **Q708.** What distinguishes a legitimate read-through from a weak sympathy move with no economic link?
- **Q709.** How do rupee moves, crude prices, yields, and input costs affect the particular sector rather than markets in general?
- **Q710.** Are foreign and domestic flow reports timely and specific enough to inform this decision, or mostly retrospective context?
- **Q711.** Could index rebalancing, expiry, month-end flows, or a large offering temporarily distort the observed volume and price?
- **Q712.** Which budget, RBI, election, policy, or geopolitical events can change the candidate's expected earnings or risk appetite?
- **Q713.** Does the stock react independently to those risks, or is it simply another high-beta market exposure?
- **Q714.** Is the theme producing genuine leaders, a healthy second wave, or speculative late-stage laggards?
- **Q715.** Are favourable earnings surprises clustered within a sector, and does that improve or reduce surprise for later reporters?
- **Q716.** How does opportunity frequency change across results season and the quieter periods between releases?
- **Q717.** What is the minimum quality maintained when few setups appear, so inactivity does not lead to weaker trades?
- **Q718.** How is capital reserved when a dense cluster of potentially important releases is approaching?
- **Q719.** Does adding each macro or flow variable improve decisions, or merely increase the amount of information consumed?
- **Q720.** What context belongs on the daily dashboard, and what should remain background research until a defined trigger makes it relevant?

<a id="topic-45"></a>

## 45. Return measurement, accounting, and trading as a business

- **Q721.** Is the strategy evaluated against cash, a relevant Indian equity benchmark, or another realistic use of the same capital?
- **Q722.** Are comparisons adjusted for exposure, leverage, volatility, drawdown, and time spent invested?
- **Q723.** What is the difference between return on total equity and return on the smaller amount temporarily committed to trades?
- **Q724.** How are deposits and withdrawals separated from investment performance?
- **Q725.** When are time-weighted and money-weighted returns useful, and which is being reported?
- **Q726.** Are open positions marked consistently so unrealised losses cannot disappear from the performance record?
- **Q727.** What annual data, platform, research, hardware, and financing costs must be earned before the strategy is economically worthwhile?
- **Q728.** What is the return on preparation and execution time compared with a simpler implementation?
- **Q729.** How are delivery trades, intraday trades, and derivatives kept distinct for accounting and the applicable current tax treatment?
- **Q730.** What records are required to reconcile broker statements, realised gains, charges, and tax reporting accurately?
- **Q731.** How much cash must be reserved for taxes and expenses rather than treated as freely riskable capital?
- **Q732.** What evidence is required before strategy profits are treated as a dependable source of withdrawals?
- **Q733.** How do fixed living expenses and irregular EP opportunities interact with the capital required to continue trading?
- **Q734.** At what account size do extra operating complexity and reduced liquidity outweigh the benefit of scaling further?
- **Q735.** What costs or risks arise from changing brokers, adding accounts, or splitting orders across venues?
- **Q736.** What precommitted criteria would justify keeping, simplifying, expanding, or shutting down this trading activity?

<a id="topic-46"></a>

## 46. Expert disagreements, source quality, and transferring rules

- **Q737.** What is the primary source, publication date, market, and holding objective behind each borrowed rule?
- **Q738.** Is a statement an exact trading rule, a ranking preference, an illustrative example, or a retrospective explanation?
- **Q739.** Does a rule come from the expert directly, a moderator, a commenter, a summary site, or an unverified attribution?
- **Q740.** Is an older public description still the version being adopted, and what evidence documents later revisions?
- **Q741.** How do Stockbee's and Qullamaggie's definitions differ from the Indian-market definitions in the local material?
- **Q742.** Should a larger-gap definition used in one market be tested unchanged, scaled for volatility, or treated as another subtype?
- **Q743.** What evidence resolves the difference between prioritising strong volume confirmation and using price alone for the live trigger?
- **Q744.** What evidence resolves the difference between a low-of-day stop and a tight fixed-percentage or breakout-bar stop?
- **Q745.** What holding objective explains differing advice on quick breakeven protection versus giving a position more room?
- **Q746.** What is lost when an entry rule from one trader is combined with the stop and exit rules of another?
- **Q747.** Are performance claims independently verifiable, or are they self-reported experience and selected examples?
- **Q748.** What complete sample would be needed to test a claim that most gaps fail or that a specific win rate is achievable?
- **Q749.** Are US extended-hours entries, volume units, short-interest data, and ownership measures available or comparable in India?
- **Q750.** What evidence is required before a local adaptation is presented as tested rather than attributed to the original expert?
- **Q751.** When credible sources disagree, can both be conditionally correct because their objectives and constraints differ?
- **Q752.** How will unresolved disagreements be retained as explicit research questions rather than silently choosing the most appealing answer?

<a id="topic-47"></a>

## 47. Skill acquisition, replay, and procedural fluency

- **Q753.** Which single EP variant should be mastered first given the trader's time, capital, and execution constraints?
- **Q754.** Can the trader identify both qualifying examples and near-misses without seeing the right side of the chart?
- **Q755.** How is a chart library balanced across winners, failures, scratches, unfilled trades, and different regimes?
- **Q756.** What is learned by studying large historical winners, and what cannot be estimated from that winner-selected sample?
- **Q757.** Can the trader reconstruct the actual filing and intraday sequence behind each teaching example?
- **Q758.** What replay exercise tests recognition, ranking, entry, sizing, stop placement, and management together?
- **Q759.** How are chart replay and simulation adjusted for unrealistically easy fills and the absence of real financial pressure?
- **Q760.** What maximum decision time is acceptable before a trigger becomes practically untradeable?
- **Q761.** Can quantity and risk be calculated correctly across different prices, stop widths, and account sizes under time pressure?
- **Q762.** Can the trader explain why two similar charts require different decisions because the context differs?
- **Q763.** What deliberate exercise addresses the most frequent execution mistake rather than repeatedly reviewing comfortable examples?
- **Q764.** What daily, weekly, and quarterly study routine builds and refreshes familiarity with the setup?
- **Q765.** What evidence of rule adherence and execution competence is required before progressing from replay to small live risk?
- **Q766.** What evidence permits increasing complexity, adding another variant, or increasing risk?
- **Q767.** How does another reviewer's independent classification reveal ambiguity in the definitions?
- **Q768.** Can the trader reproduce the process without relying on an expert's current watchlist, tips, or hindsight commentary?

<a id="topic-48"></a>

## 48. Completed playbook, decision hierarchy, and readiness to execute

- **Q769.** Can the entire setup be stated as a coherent chain from eligible universe to catalyst, context, trigger, risk, management, and exit?
- **Q770.** Does every included EP variant have its own explicit entry, initial stop, sizing, cancellation, and exit rules?
- **Q771.** Are all mandatory conditions separated from ranking preferences and optional supporting information?
- **Q772.** If several rules conflict, is the order of precedence explicit before the trade occurs?
- **Q773.** Does each vague adjective in the playbook have an observable definition and a stated consequence?
- **Q774.** Is each threshold tied to a source, a hypothesis, or a documented test rather than an unexplained number?
- **Q775.** Are formulas, units, lookbacks, bar boundaries, session times, and announcement-time conventions unambiguous?
- **Q776.** Can the live checklist be completed quickly without omitting protective-order verification or aggregate-risk checks?
- **Q777.** Does the playbook specify what to do after no fill, a partial fill, immediate failure, a missed trigger, or a gap through the stop?
- **Q778.** Are no-trade conditions and alternative scenarios as explicit as the preferred entry scenario?
- **Q779.** Which unanswered questions are material enough to block live use, and which can remain labelled research items?
- **Q780.** What constitutes a pass on historical evidence, forward observation, small live execution, and operational readiness?
- **Q781.** Could another competent trader execute the documented process without asking the author to supply missing judgement?
- **Q782.** What version is approved for use, and how are rule changes prevented during an active trade or evaluation period?
- **Q783.** Who reviews the system, how often is it reviewed, and what evidence triggers an extraordinary review?
- **Q784.** What final evidence would make the trader decide that this variant is not worth trading at all?

<a id="topic-49"></a>

## 49. Qullamaggie article: precise implementation checks

The [2021 article](https://qullamaggie.com/how-to-master-a-setup-episodic-pivots/) motivates these additional checks. Its numeric conditions are source-specific hypotheses for Indian testing.

- **Q785.** How would a 10% gap filter change Indian candidate coverage across volatility and circuit-band categories?
- **Q786.** How is reaching an ordinary full day's volume within 15–20 minutes distinguished from high same-time RVOL?
- **Q787.** Which pre-event volume baseline is used when testing that early-session participation condition?
- **Q788.** What precisely defines a 60-minute opening range on the Indian charting platform, including session-alignment effects?
- **Q789.** How is an initial stop limited to 1–1.5 ADR or ATR calculated without mixing rupees and percentages?
- **Q790.** How are high-sales-growth companies without profits evaluated separately from profitable earnings-surprise candidates?
- **Q791.** What evidence supports trading a sector-led gap when no company-specific announcement can be found?
- **Q792.** How is insufficient historical intraday or catalyst data recorded without inventing an entry or explanation?
- **Q793.** When a one-minute entry is followed by a five-minute add, what caps their combined adverse-gap exposure?
- **Q794.** What predeclared test separates a genuine benchmark-independent catalyst effect from broad-market beta in the chosen examples?

Related bank sections: [earnings](#topic-05), [neglect](#topic-08), [volume](#topic-17), [opening entries](#topic-19), [stops](#topic-24), [sizing](#topic-26), [research design](#topic-38), [source disagreements](#topic-46), and [deliberate study](#topic-47).

<a id="topic-50"></a>

## 50. Tweetstorms: expectations, drawdown duration, and execution mistakes

[Source notes](blogs/qullamaggie/notes.md#q-tweets2021) · [Original page](https://qullamaggie.com/some-good-tweetstorms/). Questions extend the accessible excerpts; inaccessible thread continuations are not assumed.

- **Q795.** How much time does equity spend below its previous peak, beyond maximum drawdown depth?
- **Q796.** Does return planning account for unusually favourable opportunity years versus ordinary regimes?
- **Q797.** How are large public rupee or dollar losses converted into comparable equity percentages and R?
- **Q798.** What prevents an exit order from reversing a position after its intended quantity is filled?
- **Q799.** What procedure governs a costly execution mistake before normal strategy trading resumes?
- **Q800.** Which parts of an embedded thread were actually retrieved before drawing conclusions from it?

<a id="topic-51"></a>

## 51. Stockbee 2010: discovery versus selection and dated trade rules

[Source notes](blogs/stockbee/notes.md#sb-ep2010) · [Original article](https://stockbee.blogspot.com/2010/02/what-are-episodic-pivots-and-how-to.html). Keep the body and dated author replies distinguishable.

- **Q801.** How are dollar-change and percentage-change scan branches tested separately instead of being conflated with opening gaps?
- **Q802.** What explains the difference between a broad scan and the tiny subset actually traded?
- **Q803.** Which dated entry context supports a two-session pre-entry low rather than an event-day stop?
- **Q804.** What precise tranche rules are missing from the historical four-part exit description?

<a id="topic-52"></a>

## 52. Young EPs: screenshot fields and scan reproducibility

[Source notes](blogs/stockbee/notes.md#sb-young2025) · [Original article](https://stockbee.blogspot.com/2025/09/find-young-episodic-pivots.html). Both scan images were inspected; truncated fields remain unspecified.

- **Q805.** Are incorporation date and IPO date separate scan fields?
- **Q806.** Does the two-quarter average test require each quarter individually to pass?
- **Q807.** How are annual revenue and average-volume floors translated into Indian units?
- **Q808.** Which exact date endpoints are unreadable in the screenshots?
- **Q809.** Which market-cap boundary is being tested when prose and screenshots differ?
- **Q810.** Is the resulting growth watchlist a discovery universe or an entry signal?

<a id="topic-53"></a>

## 53. Secondary reconstructions: attribution and reproducible evidence

[Preview notes](blogs/what-works-in-trading/notes.md#ww-ep2026) · [Original post](https://whatworksintrading.substack.com/p/kristjan-qullamaggie-and-stockbee). Full testing details were not accessible.

- **Q811.** Which reconstructed rule can be traced to an author, article section, and date?
- **Q812.** Was partial profit-taking transferred from breakout instructions into the EP reconstruction?
- **Q813.** Which categorical catalyst exclusions conflict with the original authors' broader descriptions?
- **Q814.** Which unseen code, assumptions, data, and results remain necessary before evaluating the claimed test?

<a id="topic-54"></a>

## 54. Masterclass replay: Waaree RTL step by step

Answers: [answers/topic-54.md](answers/topic-54.md)

- **Q815.** On the 13 Oct replay morning, which results fed the screen, which filters were applied, and why was Waaree RTL the only stock left in focus?
- **Q816.** What pre-open context did Shubham, Chirag and Anurag give for Waaree RTL, and where do the sources disagree about its listing history?
- **Q817.** How large was the gap, how was it measured, and what did Shubham and Priyanshu want to see after the first 1-minute bar?
- **Q818.** What happened at 9:16, where exactly did the bid go, and at what price was the entry?
- **Q819.** Why did Anurag want the bid in between 9:16 and 9:17, and how does “flat mathematics” make that possible?
- **Q820.** Which stop options were proposed after the ₹1,231 entry, and what does each do to position size at 0.5% risk?
- **Q821.** What was Anish's scale-in alternative, step by step, and how did Anurag respond?
- **Q822.** Once filled, when did Shubham say it was “too early” to raise the stop, and what thesis was the stop protecting?
- **Q823.** At the pullback near the highs, what numbers made Anurag say there was room to pyramid, and how do they fit together?
- **Q824.** What did Shubham do at the small breakdown bar, and what exact event made him raise the stop to ₹1,219?
- **Q825.** What trigger did Aditya want for the ₹1,219 stop, why, and how did Anurag challenge it?
- **Q826.** At about 1R, where did the stop go next, then where, and how did the trade end?
- **Q827.** In the review, was managing a “magnitude” objective velocity-style a mismatch, and what would Shubham change?
- **Q828.** What was Vishwa's 9:15 alternative on Waaree RTL, what did it need, and how did Anurag classify it?
- **Q829.** What did Waaree RTL do in the days after the gap, and how did the ₹1,178 gap-low stop and Anurag's conviction rule fare?
- **Q830.** Replay Waaree RTL with a pre-formed bias: what changes at each step, and what is the lesson?

<a id="topic-55"></a>

## 55. Masterclass replays: Persistent, Thyrocare, DCB Bank, 3M India, Power India

Answers: [answers/topic-55.md](answers/topic-55.md)

- **Q831.** On the Persistent replay morning, what did Anurag check first, and why were only two charts tiled?
- **Q832.** What did Avinash and Anurag say about Persistent's daily chart, and which checklist did Anurag put to everyone?
- **Q833.** Why did a participant want a gap above the 200 MA or a retest, and how did Anurag answer the “noise” objection?
- **Q834.** Why did Chirag call Persistent's Stage 3 “limbo”, and why did Anurag rate limbo above a downtrend?
- **Q835.** Thyrocare looked good the evening before; what changed at 9:15, and what did Mayank later see in its base?
- **Q836.** How did Persistent open, and what entry did Avinash plan, and when?
- **Q837.** Day low or second-bar low: which stop did the group prefer for Persistent, how tight could it have been, and what size does each allow?
- **Q838.** When a participant asked about his flat “5% risk, 2% stop”, what did Anurag mean by a “bracket”, rupee stops and the “middle stop”?
- **Q839.** How did Avinash trail Persistent after the breakout, and what made him move to breakeven?
- **Q840.** What did Anurag do with Thyrocare once it opened, and why didn't the low-cheat or green-bar entry work?
- **Q841.** Persistent and Waaree RTL got the same execution: what did each do, and what did Anurag draw from the contrast?
- **Q842.** What happened in the DCB Bank replay, and what trade-off did Anurag draw from it?
- **Q843.** With DCB, what would Shubham-style management have done at 144–148, and when would Anurag have carried it instead?
- **Q844.** Mayank asked about a Day-2 ORB after a missed Day 1: what did Anurag say about extension and follow-through quality?
- **Q845.** What is actually said about 3M India's follow-through, and what follow-up entry did a participant draw from it?
- **Q846.** What is known about Power India, and if a ~₹30,000 stock gaps 4% with a ₹450 red first bar, how would you set and size the stop?

<a id="topic-56"></a>

## 56. Masterclass peak-day replay: the 14th — Ashapura, BDL, Muthoot, GIC, Rubicon, the tiles

Answers: [answers/topic-56.md](answers/topic-56.md)

- **Q847.** Which day is the “14th” peak-day replay, and what counts did Anurag give for results, gap-ups and the final list?
- **Q848.** What exactly was the 9:07 screen allowed to decide, and what was it not for?
- **Q849.** Which names survived the aye-or-nay pass on the 14th, which were dropped, and why?
- **Q850.** Why did Akshay say no to Ashapura, and how did Anurag and the others push back?
- **Q851.** What was Mayank's base-depth hypothesis, and how did Anurag, Jitin and Vivek answer it?
- **Q852.** How did Muthoot go from “actual uptrend” to “extended” to “mini bias” across Parts 6 and 7?
- **Q853.** What did the six tiles show after the first bar, and what did Vivek, Akshat and Anurag do with it?
- **Q854.** Why did Anurag say the early GIC and Muthoot entries were easy to miss, and what did margin and “get your first bias” change?
- **Q855.** Which three entries triggered, which two did Anurag take, and what did he say about the Ashapura entry?
- **Q856.** What initial stops went on Ashapura and BDL, what do they imply about price and size, and what doesn't fit?
- **Q857.** Why would Anish move Ashapura's stop to cost only above ₹710, and what happened to Ashapura?
- **Q858.** How was BDL lost, what did Anurag say about the failure, and how does it sit with the “no capital at risk by 11:00” rule?
- **Q859.** Why wasn't GIC taken, what would have happened, and with margin for one more at 9:20, what would you do?
- **Q860.** What were Anurag's peak-day takeaways about workload and timing?
- **Q861.** Asked whether first-minute RVOL could rank Ashapura, BDL and GIC, and how many tiles to run, what did Anurag say?
- **Q862.** After the 14th, where did Anurag's conviction in Ashapura come from, and why does he still value the Day-0 entry?

<a id="topic-57"></a>

## 57. Deep-dive case studies: Trent, Birlasoft, Bandhan → Thermax and the chart replays

Answers: [answers/topic-57.md](answers/topic-57.md)

- **Q863.** In Trent's February 2023 EP, what did the stock do in the days after the gap, and what reason does Anurag give for the stall?
- **Q864.** What price levels does Anurag give for Trent from May 2023 to the October 2024 top, and which figures need a flag?
- **Q865.** At Trent's November 2023 result, what three checks did Anurag run, on which drivers, and what changed in how the stock reacted?
- **Q866.** What was Birlasoft's path from the EP to Anurag's exit and beyond, with the prices and months he gives?
- **Q867.** What does “I was trading my ego” mean in the Birlasoft story, and which rules does Anurag draw from it?
- **Q868.** In the Bandhan Bank → Thermax trim, what were the position size, the trigger, the cut and Anurag's own review question?
- **Q869.** On Chirag's 9:08 Total Universe sort, why did Thermax qualify, and how did he judge the other names on that screen?
- **Q870.** In the cement-stock replay (“Simro” [?]), what was the Day-0 context, and which four Day-1 scenarios did Anurag map before the open?
- **Q871.** What were the orders and timings in the cement replay's Day-1 hedge, from the sale to the resting buyback?
- **Q872.** Recompute the cement replay's risk-to-profit arithmetic from ~₹740 to ₹837.5 on a 1.5% stop. What does it show about Anurag's rounded figures and the hedge's cost?
- **Q873.** In the ~₹4,400 “good case” replay, what made the open Anurag's “best possible scenario”, and how was the entry order placed?
- **Q874.** After the fill in the ~₹4,400 replay, where did the stop go, and how did Anurag trail it through the 9:25 bar?
- **Q875.** Is the ~₹4,400 replay stock Thermax, and how should an agent label it?
- **Q876.** In the Nippon India [?] “bad case” of 28 April, how did the trade lose a full −1R, and how did Anurag answer Nakul's third-bar question?
- **Q877.** In the “Lock” [?] case, what did the entry look like on the 1-minute chart, what happened live, and what did Chirag add?
- **Q878.** Place each replay in Anurag's 100-trade distribution. What does each teach about the next trade?

<a id="topic-58"></a>

## 58. Chirag Kedia's methods and positions

Answers: [answers/topic-58.md](answers/topic-58.md)

- **Q879.** What are Chirag's three parts of an EP, how does he rank them, and what clarity test does he set?
- **Q880.** How does Chirag define neglect, and which examples and exceptions does he give?
- **Q881.** What universe filters and 9:08 gap cut-offs does Chirag use, and which of them are tentative?
- **Q882.** Which chart structures does Chirag accept or reject at the 9:08 shortlist?
- **Q883.** How much weight does Chirag put on earnings and catalyst type?
- **Q884.** Why does Chirag think EP reactions come late, and what is his “earlier failures” example?
- **Q885.** What exactly does Chirag say about RVOL and volume, and what concessions does he make?
- **Q886.** What test does Chirag require before an extra factor (delivery %, a volume threshold) enters the process, and how would you run it?
- **Q887.** How does Chirag enter at the open, and what does he cut to be fast?
- **Q888.** How does Chirag set his initial stop and size, and what does delinking the stop from the chart unlock?
- **Q889.** What are the steps of Chirag's data-driven search for the breakeven-trail level?
- **Q890.** What is Chirag's “devil”, and how mechanical is his move to breakeven?
- **Q891.** What does Chirag do after he sells, and which management tools in the deep dive are Anurag's rather than his?
- **Q892.** Which psychology lines are Chirag's, and what does each instruct?
- **Q893.** Which practice routines does Chirag recommend, and what do they cost in time?
- **Q894.** Scenario: a stock gaps 6% at 9:08 after a sharp 5-day run-up, its first 1-min bar closes slightly red, and you are fully invested. What would Chirag do?

<a id="topic-59"></a>

## 59. Anurag Krishnan's methods and positions

Answers: [answers/topic-59.md](answers/topic-59.md)

- **Q895.** How does Anurag define an EP, and why does he value the Day-0 entry?
- **Q896.** Why does Anurag reject the US neglect-and-growth screen for India, and what replaces it?
- **Q897.** How does Anurag grade catalysts, and when does he expect a delayed reaction?
- **Q898.** What universe and selection rules does Anurag state, and where is his universe left unstated?
- **Q899.** What is Anurag's opening entry trigger, and how does he execute it?
- **Q900.** How wide is Anurag's initial stop, where does it go, and how does “flat” square with his “bracket”?
- **Q901.** What is Anurag's “win-rate hack”, why does he use it, and what does it cost?
- **Q902.** How does Anurag trail after entry, and where do his deep-dive and masterclass trails disagree?
- **Q903.** What does Anurag's 100-trade EP distribution say, and which parts of it can't be verified?
- **Q904.** Under what conditions does Anurag hedge-sell part of a winner, and how does that differ from taking partial profits?
- **Q905.** How does Anurag handle a winner that stalls while new EPs fire, and how does he build the conviction to carry?
- **Q906.** What is Anurag's position on RVOL, volume and “institutional buying”?
- **Q907.** Which decision-psychology lines are Anurag's, and what does each instruct?
- **Q908.** What does the “drawdown is a feature, not a bug” segment argue, and how certain is its attribution to Anurag?
- **Q909.** Which execution drills and work habits does Anurag prescribe?
- **Q910.** Same scenario as Q894: a 6% gap at 9:08 after a sharp 5-day run-up, a slightly red first 1-min bar, and a fully invested book. What would Anurag do, and where does he differ from Chirag?

<a id="topic-60"></a>

## 60. Building an Indian EP database: Excel, the Event Calendar, scanners

Answers: [answers/topic-60.md](answers/topic-60.md)

- **Q911.** In what order does Chirag build his quarterly EP deep dive, what does he settle first, and what is deliberately left out?
- **Q912.** Why does the database hold only post-market EPs, and what does that choice leave out?
- **Q913.** In Chirag's AmiBroker exploration, which column qualifies a row, what are the other columns for, and what does the second scanner add?
- **Q914.** What are the exact steps for pulling results dates from the Event Calendar into Excel?
- **Q915.** How does the EP Qualifier sheet join the two lists, and what key should the lookup use?
- **Q916.** What formula turns a board-meeting date into an expected gap date, and what does it add for each weekday?
- **Q917.** Which NSE holidays fell inside the 2025 window, and what holiday number does each need?
- **Q918.** In the current 2026 season, where does Chirag's 0/1/2 holiday rule break?
- **Q919.** When does the "Yes" match fail for a gap that really was results-driven?
- **Q920.** What happens to the matched list, and what replaces the database in the live market?
- **Q921.** How does Chirag capture during-market results EPs, and would his method catch this case: a Tuesday 13:30 result, the stock closes +2.8%, then rises 7% on Wednesday?
- **Q922.** What columns does the shared results sheet carry, which one is filled by hand, and why does that one matter?
- **Q923.** How did Chirag cut the results sheet down to a tradable list, and what did his ₹263 cr, ₹400 cr, "RV" and Ather calls show?
- **Q924.** Should the study database use the same 3% cut-off as the live sort, and how should it store the bands the sources argue about?
- **Q925.** A ₹1,450 cr stock in the 20% band, with ₹3.2 cr median daily turnover, gaps 6% after a Friday-evening result. Does it make the Monday list?
- **Q926.** What can't be reproduced from the masterclass alone, and how do you close those gaps?

<a id="topic-61"></a>

## 61. Reading Indian quarterly results for EPs

Answers: [answers/topic-61.md](answers/topic-61.md)

- **Q927.** What exactly does Chirag do on the screener for a 9:08 gapper, and when does he open the results PDF?
- **Q928.** What numeric rules of thumb does Chirag give for a good result, and how firm are they?
- **Q929.** Classify three results using Chirag's sequences: (a) revenue +18%, operating profit +9%, PAT +55% with an exceptional gain; (b) revenue +2%, operating profit +28%, EPS +31%; (c) revenue +1%, operating profit −4%, EPS +48% on higher other income.
- **Q930.** Chirag says numbers can drive a new narrative. Under what condition, and how does it change what you prioritise?
- **Q931.** In Chirag's Paytm illustration, what are the numbers, and where are the three EP windows?
- **Q932.** EPS is ₹14 this quarter; the record was ₹15 eleven quarters ago, and the last four quarters were ₹6–8. Is this Chirag's "ATH earnings"?
- **Q933.** What is Chirag's double EP, with numbers, and why does he still prefer bases?
- **Q934.** A fertiliser company's September-quarter EPS is up 180% QoQ but only 12% YoY, and it gaps 5%. Which number counts?
- **Q935.** How does Chirag use P/E on a gapper, and what does his OpenAI example add? Apply it to two gappers at P/E 3.8 and 160.
- **Q936.** Two gappers post identical results: a cement maker, and a chemical maker that has finished capex to supply EV-battery materials. How does Chirag's theme lens rank them?
- **Q937.** Which of Chirag's listing-year examples are wrong, and does that weaken his listing-age rule?
- **Q938.** A stock gaps 4% on a weak result (revenue flat, EPS −10% YoY) after 20 days of quiet strength. Does Chirag's Case C "avoid" apply?
- **Q939.** Which recent management-narrative examples did the participant (Anish?) give in Part 5, and what is his "art movie" point?
- **Q940.** A mid-cap IT company clears doubts about deal wins with strong guidance; a debt-laden company posts its first profit after a restructuring. Which is confusion → clarity, and how should each be handled?
- **Q941.** Management says a strong quarter won't repeat. How should that change the read?
- **Q942.** A company's standalone EPS is up 40%, but consolidated EPS is down 5% because of a loss-making subsidiary. Which does Chirag read, and what then?

<a id="topic-62"></a>

## 62. Indian results calendar and disclosure timing

Answers: [answers/topic-62.md](answers/topic-62.md)

- **Q943.** What are the results deadlines for each quarter, with this year's dates?
- **Q944.** How skewed toward the deadline is a results season, according to the videos, and how do you measure it for your own season?
- **Q945.** Anurag says the earnings season covers ~120–150 days a year. How does that square with the LODR windows?
- **Q946.** What should you expect in the first 20–30 days of a season?
- **Q947.** How much notice must a company give of its results board meeting, and what does that mean for the evening list?
- **Q948.** What happens to the date match when a results meeting is rescheduled or runs over two days?
- **Q949.** How fast must results reach the exchange after the board meeting, and what does that mean for a meeting that ends during market hours?
- **Q950.** What changed for meetings that end after the close, and how should "late-night" results be logged?
- **Q951.** Can results come on a Saturday, and how do Saturday results and a Saturday deadline enter the morning list?
- **Q952.** What are the disclosure rules for earnings calls, and how do they bear on delayed reactions?
- **Q953.** When must an investor presentation be public, and what did Persistent's September gap show about presentation-driven moves?
- **Q954.** Which NSE pages show the results calendar and the filings, and what does each give you?
- **Q955.** Lay out one company's disclosure timeline in the current season, from notice to transcript, and mark where an EP trader acts.
- **Q956.** Which disclosure rules changed recently, and why does that matter for a backtest built on older seasons?
- **Q957.** Which non-results disclosures can gap a stock during the season, and how fast must they come out?
- **Q958.** A company listed on 5 November. When are its first results due, and why does that matter to an EP trader?

<a id="topic-63"></a>

## 63. NSE/BSE mechanics on EP days: pre-open, bands, circuits, surveillance

Answers: [answers/topic-63.md](answers/topic-63.md)

- **Q959.** What does each part of NSE's regular pre-open (9:00–9:15) do now, and how does that differ from the schedule the videos were recorded under?
- **Q960.** Anurag reads the gap list at “9:00/9:01, depending on the portal” or at 9:07; Chirag waits for 9:08. Which read is reliable, and when should an agent read now?
- **Q961.** Which order types are allowed in the regular pre-open, and what does that mean for Vishwa's open entry, Anurag's first-bar order and a 2% stop?
- **Q962.** You place a pre-open limit buy at +8% on a stock whose auction clears at +6%. What do you pay, and what happens to the unfilled part?
- **Q963.** How do NSE's fixed price bands map onto the videos' gap rules: 3–10% preferred, 20%-circuit opens skipped, 5%-circuit names dropped?
- **Q964.** On an F&O stock, how does the price band flex on a big EP day, and what does it mean for a large-cap gap?
- **Q965.** Anurag said a stock 8–9% up still had “about 11–12% buffer left for the day” for a pyramid. What band does that assume, and how much room would other bands leave?
- **Q966.** A results stock opens locked at its 20% upper circuit. What can a buyer actually do, and what do the sources say about such opens?
- **Q967.** What is NSE's short-term ASM test, and why are stocks with the pre-results run-up Chirag skips likely to be in it?
- **Q968.** How do long-term ASM and GSM stages change trading in a stock, and which should an EP agent treat as hard skips?
- **Q969.** Why does Chirag's ₹1,000 cr floor also keep him out of NSE's ESM framework, and what does ESM do to a stock?
- **Q970.** What does trade-for-trade settlement do to a velocity day trade or a Day-0 stop-out?
- **Q971.** Are SME-platform stocks (NSE Emerge, BSE SME) usable for EP trades, and what is different about them?
- **Q972.** A stock you carry as an EP enters the F&O ban period. What changes for the cash position and for any futures?
- **Q973.** How does the special pre-open for IPOs and relistings work, and how should it shape a Waaree RTL-type “relisting” or a fresh IPO?
- **Q974.** What tick size applies to Waaree RTL at ₹1,230, Ashapura at ₹664, the ~₹4,400 deep-dive replay stock and 3M India at ~₹30,000, and why does it matter?

<a id="topic-64"></a>

## 64. EP vocabulary as these traders use it

Answers: [answers/topic-64.md](answers/topic-64.md)

- **Q975.** When a speaker says “Day 1”, which session is meant in “This was your pure Day 1”, Ixigo's “upper circuit on Day 1”, the deep dive's Day-1 replay, and Chirag's “Day One entries in popular stocks”?
- **Q976.** What is the “EP family”, who uses the term, and how is it meant to be traded?
- **Q977.** “Follow-through” has two meanings in the videos. What are they, and how should an agent tag them?
- **Q978.** How do “failure reset” (mild and strong), “re-entry” and “EP pullback” differ?
- **Q979.** What are the “two kinds” of neglect in the masterclass, and how do the deep dive's definitions differ?
- **Q980.** How are Stages 1–4 used, where does the usage conflict, and what is “limbo”?
- **Q981.** What do “cost”, “breakeven”, “cost-plus” and “risk-free” mean in the sources, and what is never defined?
- **Q982.** How is “R” used, and how should an agent read “1R”, “full −1R”, “partial loss” and “8.5R”?
- **Q983.** What do “velocity”, “hybrid” and “magnitude” mean, and where do the sources contradict themselves?
- **Q984.** How do the speakers use “conviction” and “bias”, and how do the two differ?
- **Q985.** What does “differential management” mean, and what about the “Differential SL” in a chapter title?
- **Q986.** What is “tiling”, and what is it not?
- **Q987.** What is “the 9:08 window”, what may be decided in it, and how firm are its times?
- **Q988.** What is Anurag's “win-rate hack”, and do his own numbers support the claimed win rate?
- **Q989.** What does Anurag mean by “PEAD”, and how does it relate to EP as Chirag defines it?
- **Q990.** What is a “focus list” versus a “priority list”, and how do the meanings shift?

<a id="topic-65"></a>

## 65. Analogies, warnings and memorable lessons from the videos

Answers: [answers/topic-65.md](answers/topic-65.md)

- **Q991.** Who invokes Newton's law, where, and which trading rules does it support?
- **Q992.** What does “there's never one cockroach” mean, who said it, and how does it sit with Anurag's “test of fire”?
- **Q993.** Who compares Waaree to “Suryakumar Yadav getting out at zero”, which Waaree does each mean, and what rule does each version support?
- **Q994.** Chirag's other cricket line is “name me a single cricketer who has never scored a duck”. What does it argue, and how is it different from the Suryakumar line?
- **Q995.** In Chirag's Shah Rukh Khan versus Amitabh Bachchan analogy, which chart does each actor stand for, what is “KBC”, and which rules follow?
- **Q996.** What are Anurag's two “poisons”, which trade prompted the line, and what rule follows?
- **Q997.** What did Anurag mean by “how big of an idiot I am choosing to be”, when did he say it, and what rule does it support?
- **Q998.** “Missed is missed” and “missing the first 15 minutes doesn't mean I missed the next six hours”: who said each, and do they conflict?
- **Q999.** “Drawdown is a feature, not a bug”: who said it, with which numbers, and what does it license, and not license?
- **Q1000.** What does Chirag mean by wisdom being “the elimination of unnecessary information”, and what does he eliminate in practice?
- **Q1001.** What is the chess “Law of Elimination” as Chirag uses it, and how would you apply it to choosing a gap cut-off between 2% and 5%?
- **Q1002.** What are the “two laddus”, who used the image and when, and what does it tell a trader with stuck capital?
- **Q1003.** “Winning horses never come back to the gate” versus “the entry has failed, but your stock has not”: which rule wins when a winner does come back?
- **Q1004.** What does “we take a bucket out of the ocean and think we hold the ocean” warn against, and which routine replaces the bucket?
- **Q1005.** What does Anurag mean by buying “at the bottom of the pole … in sync with the institution”, and which other lines in the sources pull against it?
- **Q1006.** Which memorable line applies to each case, and what should you do? (a) A hyped stock that failed three EPs gaps 5% again. (b) A stalled winner you trimmed gaps up the next morning. (c) Your 9:20 entry was stopped at cost and the stock is up 12% by 14:00. (d) Early in the season the first two EPs failed, and a third gaps 4% while you have no bias.

## Selected external sources and how to use them

The bank is an original synthesis of research questions. These are starting points for answering them, not evidence that every question already has an established answer. Expert methods, self-reported outcomes, exchange mechanics, and statistical research serve different purposes and should be assessed accordingly. Sources were consulted on 8 November 2026; historical descriptions need their original context, and operational rules need verification for the date of implementation.

| Source | Relevant parts of this bank | Why consult it |
| --- | --- | --- |
| [Stockbee — Methods and philosphy](https://stockbee.blogspot.com/p/methods-and-philosphy.html) | Definitions, complete-system design, learning | User-supplied index for locating Bonde's original writing; follow individual articles for the actual argument. |
| [Stockbee — How to develop your own trading system](https://stockbee.blogspot.com/2014/06/how-to-develop-your-own-trading-system.html) | Mandate, selection, entries, exits, risk, completed playbook | Framework for examining how the components work together rather than treating an entry pattern as the entire system. |
| [Stockbee — What should a well defined setup tell you](https://stockbee.blogspot.com/2014/09/what-should-well-defined-setup-tell-you.html) | Scope, trade frequency, conditions, readiness | A completeness check for the questions a replicable setup description should resolve. |
| [Stockbee — My process flow for Episodic Pivots](https://stockbee.blogspot.com/2014/07/my-process-flow-for-episodic-pivots-ep.html?m=1) | Scanning, catalyst checks, announcement timing | A US workflow to interrogate and adapt; its session structure and numeric scan conditions need separate Indian validation. |
| [Stockbee — How I control my risk](https://stockbee.blogspot.com/2014/08/how-i-control-my-risk.html) | Quantity, concentration, stop assumptions, changing risk | Position-risk arithmetic and its dependence on achievable exits; reported personal outcomes are not transferable expectations. |
| [Stockbee — How I get the Market Monitor Numbers](https://stockbee.blogspot.com/2014/08/how-i-get-market-monitor-numbers.html) | Breadth, scans, situational awareness | Concrete breadth definitions to investigate, including data-platform and volume-unit differences. |
| [Stockbee — Develop Situational awareness skills](https://stockbee.blogspot.com/2019/03/develop-situational-awareness-skills.html) | Market permission, scenario planning | Prompts for connecting an environmental assessment to a specific tactical change. |
| [Stockbee — Episodic Pivots, February 2007](https://stockbee.blogspot.com/2007/02/episodic-pivots.html) | Non-earnings events, sector spillovers | An example of considering related companies rather than restricting attention to the announcing stock. |
| [Stockbee — How to develop an enduring edge](https://stockbee.blogspot.com/2013/12/how-to-develop-enduring-edge.html) | Replay, practice, reproducibility | Questions about turning setup knowledge into reliable execution skill. |
| [Pradeep Bonde — Trade Factory presentation](https://impact.traders4acause.org/wp-content/uploads/2024/11/02-Pradeep-Trade-Factory-2.pdf) | Named variants, deliberate study, differing opportunity types | Primary presentation for the variant labels; slides 15–23 are especially relevant. Labels and claims require operational definitions and validation. |
| [Qullamaggie — How to master a setup: Episodic Pivots](https://qullamaggie.com/how-to-master-a-setup-episodic-pivots/) | EP definitions, volume, opening ranges, stops, research | The author's own EP description and study approach; useful for explicit comparison with other implementations. |
| [Qullamaggie — Some good Tweetstorms](https://qullamaggie.com/some-good-tweetstorms/) | Expectations, drawdown duration, execution errors | Embedded excerpts reviewed; full linked threads were inaccessible. |
| [Stockbee — What are Episodic Pivots and how to find them](https://stockbee.blogspot.com/2010/02/what-are-episodic-pivots-and-how-to.html) | Discovery, selection, historical stop and exit variants | Read the dated author replies separately from the article body. |
| [Stockbee — Find the young Episodic Pivots](https://stockbee.blogspot.com/2025/09/find-young-episodic-pivots.html) | Company age, growth, scan translation | Text and scan screenshots reviewed; exact field interpretation matters. |
| [Ney Torres H — Qullamaggie and Stockbee on EPs](https://whatworksintrading.substack.com/p/kristjan-qullamaggie-and-stockbee) | Attribution, rule reconstruction, methodology | Public preview only; its full tests and results were unavailable. |
| [Qullamaggie — 3 TIMELESS setups](https://qullamaggie.com/my-3-timeless-setups-that-have-made-me-tens-of-millions/) | Setup boundaries, risk, entry and holding objectives | Keep the breakout, EP, and parabolic sections distinct when attributing rules. |
| [Adam Grimes — My Philosophy](https://www.adamhgrimes.com/my-philosophy/) | Uncertainty, risk, discretion, evidence | A probabilistic framework for asking what constitutes a defensible edge. |
| [Brett Steenbarger — Psychological Risk Management](https://traderfeed.blogspot.com/2007/03/psychological-risk-management.html?m=1) | Behaviour, personal pressure, sustainability | Questions about psychological exposure that is not captured by the monetary size of a position. |
| [Brett Steenbarger — Answering Traders' Questions](https://traderfeed.blogspot.com/2025/03/answering-traders-questions.html?m=0) | Drawdown planning, behavioural triggers, broader market context | Material for examining how preparation and state of mind affect decisions. |
| [NSE — India VIX Index](https://www.nseindia.com/static/products-services/indices-indiavix-index) | NIFTY volatility and measurement | Official definition of the implied-volatility measure; it does not establish a profitable EP volatility band. |
| [NSE — Impact Cost](https://www.nseindia.com/static/products-services/indices-impact-cost) | Liquidity, quantity, execution shortfall | Execution cost depends on order size and available depth, beyond the best quoted spread. |
| [NSE — Price Bands](https://www.nseindia.com/static/products-services/equity-market-price-bands) and [Operating Range Flex FAQs](https://www.nseindia.com/static/trade/price-band-operating-range-flex-faqs) | Eligibility, circuit risks, orders | Official starting points for checking the relevant security's trading constraints. |
| [NSE — Pre-open session](https://www.nseindia.com/static/products-services/equity-market-pre-open) | Auction versus continuous trading | Official context for separating indicative opening information from executable session behaviour. |
| [SEBI — Risk Disclosure Document](https://www.sebi.gov.in/legal/circulars/sep-2003/risk-disclosure-document_15959.html) | Liquidity, spreads, stop and system risks | Historical regulatory disclosure explaining why risk-reducing orders cannot assure a particular outcome. |
| [Bailey, Borwein, López de Prado and Zhu — The Probability of Backtest Overfitting](https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf) | Repeated testing, selection bias, research design | Research on why selecting a strong historical configuration can create misleading evidence. |

## Answer record template

Use one record for each question and applicable variant. Mark an item not applicable only with a reason; do not silently drop an unresolved risk.

```text
Question ID:
EP variant and holding objective:
Answer status: unknown / hypothesis / source-described / tested / not applicable
Direct answer:
Decision affected:
Rule role: eligibility / ranking / trigger / sizing / management / exit / veto
Formula, units, lookback, timeframe, and session convention:
Information available at the decision time:
Source link, date, and timestamp or page where relevant:
Market, sector, liquidity, and account conditions:
Supporting cases and counterexamples:
Sample size, independent event count, and validation period:
Execution assumptions, costs, and adverse-gap assumptions:
Uncertainty and confidence in the conclusion:
Exceptions and rule precedence:
What would falsify this answer:
Default action while unresolved:
Next test or evidence needed:
Playbook version and review date:
```

An answer is ready for execution only when it leads to a clear action, uses information available at that time, fits the account's risk and liquidity constraints, and states what to do when the expected scenario fails.
