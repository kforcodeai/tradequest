## 03. Granular classification and separate playbooks

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Tag each event once, on independent axes: catalyst, timing, structure, response, liquidity and objective. Only axes that change the entry, stop, size or exit earn a separate playbook. The named Stockbee variants (EP9, Sugar Babies, CATS, DOGS, Liquid) can't be built yet, because the Trade Factory deck that defines them isn't in this knowledge base.

**Q033. Which independent classification axes are needed: catalyst, timing, prior structure, price response, liquidity, and holding objective?**
*Inferred + Default (test).* Use seven axes, each with one value per event:
1. **Catalyst:** earnings, guidance or commentary, operating update, order, policy or theme, corporate action, unknown (DD P2-R11, MC P3-R19).
2. **Timing:** pre-open, post-close, intraday, holiday-shifted, delayed (MC P1-R5, MC P1-R14).
3. **Prior structure:** neglected base, mild uptrend, Stage 3 limbo, downtrend, extended (MC P3-R6).
4. **Price response:** gap band and first-bar colour (MC P6-R45, DD P4-R38).
5. **Liquidity:** market-cap and turnover band (DD P2-R37).
6. **Objective:** velocity, hybrid or magnitude (MC P5-R20).
7. **Context:** season state and market regime (MC P5-R4, DD P1-R12).

**Q034. How are earnings, guidance, operating updates, orders, policy changes, and other catalysts distinguished?**
*Inferred + India fact.* Use the exchange filing's own category.
- **Earnings:** the "Financial Results" filing (MC P1-R12).
- **Guidance:** the concall, investor presentation or management commentary, often days after results (MC P5-R50).
- **Operating update:** monthly business numbers, such as auto volumes that prop desks trade without waiting for results (MC ~2:03:51).
- **Orders:** order-win filings, capped by production capacity (MC P5-R53).
- **Policy:** budgets, regulation and government schemes (solar in the 2024 Budget, MC P2-R41; defence and FAME, DD P2-R13).
- **Other:** listings, a derivatives launch (BSE, MC ~0:59), restructuring (Suzlon).

Earnings react fast; theme moves start slowly but run further (DD P2-R12, DD P2-R13).

**Q035. How are pre-open, post-close, intraday, holiday, and delayed-response events classified?**
*Taught + India fact + Default (test).* Classify timing from exchange dissemination and actual receipt, using the security's effective-dated session profile. Record `released_at`, `published_at`, `received_at`, `first_response_at`, and `decision_at`. Distinguish before auction, during collection, after auction lock but before continuous trading, intraday, after close, and delayed response. A board-meeting date is not a publication timestamp. Do not use fixed 09:00 or 15:30 rules to force all events into two classes; auctions and special sessions matter. See [IN-SESSION](india-market-reference.md#sessions).

**Q036. How are neglected base breakouts, mild-uptrend EPs, trend revivals, and extended continuation gaps distinguished?**
*Taught + Default (test).*
- **Neglected base:** a flattish base of at least ~15 sessions, or a Stage 3 high "dangling" for 3 months to a year, never a strong Stage 2 (DD P2-R43, MC P4-R2, MC P3-R14).
- **Mild uptrend:** a slow Stage 1/2 rise that isn't stretched (MC P3-R9).
- **Trend revival:** a stalled momentum stock or sector restarted by fresh earnings or news (MC P3-R17; Mazagon after Cochin, DD P3-R44).
- **Extended continuation gap:** a strong uptrend or a steep 4–7-day run (MC P3-R2, MC P3-R32). These are follow-through trades only.

Default (test) definitions:
- base: 15–120 sessions within a 25% range;
- mild uptrend: a rising 50-DMA and a 20-day return of +5% to +15%;
- extended: a 5-day return above 10% or a 20-day return above 25%.

**Q037. How are profitable growth, loss-to-profit turnaround, cyclical recovery, and expectation-reset EPs tagged separately?**
*Taught + Default (test).*
- **Profitable growth:** profit in both periods, with revenue growing ~20–25% and operating profit and EPS growing faster (MC P2-R6).
- **Loss-to-profit turnaround:** a loss in the prior period and a profit now (MC P2-R16). Look before the turn, at it, and 1–2 quarters after (MC P2-R19).
- **Cyclical recovery:** futuristic, cyclical or policy-driven sectors (MC P2-R38) recovering toward an earlier earnings peak. Cement-type capacity jumps may be temporary (DD P3-R43).
- **Expectation reset:** ordinary or weak numbers, but commentary clears a doubt (MC P5-R46, MC P5-R50, MC P1-R39).

Default (test): assign one tag, testing in this order: turnaround, then expectation reset, then cyclical (EPS below its 5-year peak), else growth.

**Q038. How are clean gaps above a base, gaps into resistance, and gaps entirely inside a base classified?**
*Taught + Default (test).*
- **Clean gap above a base:** opens above the base high, ideally at an ATH or with a "void" up to old resistance (MC P3-R33, MC P3-R34).
- **Gap into resistance:** opens just under old supply or the 200 MA; "the 200 won't break in one go" (MC P6-R58).
- **Gap inside a base:** opens below the base high.

ATH and void rank stocks but don't disqualify them (MC P3-R35). Anurag adds that the gap negates old support and resistance (MC P5-R6, MC P5-R41). Default (test): "into resistance" means a prior swing high or the 200-DMA lies within 1 ADR above the open; "inside" means the open is below the base high.

**Q039. How are immediate gap-and-go, opening consolidation, pullback-and-reclaim, and gap-and-fade paths distinguished?**
*Taught + Default (test).* On the 1-minute chart:
- **Gap-and-go:** 5–6 straight green bars; usually missed (DD P5-R2).
- **Opening consolidation:** a strong first bar, then tight bars near the highs in minutes 2–4; bid at the first-bar high (MC P4-R29, MC P4-R30).
- **Red first bar:** a buy-stop at the first-bar high. This is Anurag's best open (DD P4-R38, MC P6-R2).
- **Pullback-and-reclaim:** a dip that buyers reclaim; raise stops only after the reclaim (MC P7-R16, MC P7-R21).
- **Gap-and-fade:** a huge rejection bar, or a tile "out of action" (MC P6-R11, MC P6-R4).

Default (test): tag the path at 9:30 by whether price is above the first-bar high and the open, and whether the low undercut the first-bar low.

**Q040. What separates a Day-0 entry from a Day-1 or Day-2 entry when different sources use different day numbering?**
*Default (test).* Use two clocks: `release_session_id` and `response_session_id`. Define event Day 0 as the first relevant response session under the chosen setup, while retaining the actual release timestamp and first measurable response. Define entry day separately. Follow-through, delayed first response, and failure reset must not be relabelled retrospectively. The videos' inconsistent day numbering is preserved as source metadata, with a translation to this canonical calendar (MC inconsistencies #1).

**Q041. What separates a follow-through breakout from an ordinary breakout unrelated to the original event?**
*Taught + Default (test).* A follow-through belongs to the event: a short base (base-and-break, ~1–20 days), an undercut base-and-break, or a short explosive flag after the EP (MC P3-R43, MC P3-R44). The ideal is a Day-2 cool-off and strong Days 3–5 (MC P6-R32). An ordinary breakout has no recent EP behind it. Default (test): count it as a follow-through only if it occurs within 20 sessions of Day 0 and no close has fallen below the gap-day low. Otherwise it's a failure reset (if it undercut) or an unrelated breakout.

**Q042. What separates a mild failure reset from a strong failure followed by a late surge?**
*Taught + Default (test).* Judge on the daily chart (MC P3-R45).
- **Mild failure:** an undercut followed by an immediate breakout, or an undercut base-and-break (MC P3-R46).
- **Strong failure:** the stock "largely failed", then surges at a later date (MC P3-R47).

Default (test): mild = closes below the gap-day low by less than 1 ADR and reclaims it within 3 sessions; strong = fills the gap (closes below the pre-gap close) and reclaims the gap-day high only after 5 or more sessions.

**Q043. What counts as a second EP: a new catalyst, another gap on the same catalyst, or a fresh quarterly earnings event?**
*Taught + Default (test).*
- **A new catalyst**, usually the next quarterly result, is a new EP; each result is a fresh test (DD P2-R1). Failed EPs often set up a good 2nd–4th attempt (MC P3-R18, DD P2-R16).
- **A double EP** is a much bigger earnings jump in a stock already at its ATH, e.g. EPS ₹3 → ₹8. It works but is rare (MC P4-R5).
- **Another gap on the same catalyst**, such as a Day-1 gap after a Day-0 upper circuit, is the same event (DD P3-R45–R47).

Default (test): open a new event ID only for a new dated filing.

**Q044. How are repeat EPs in an existing leader separated from the first EP in a neglected stock?**
*Taught (conflict) + Default (test).*
- **Chirag:** neglect is "the most important" element, so the first EP in a neglected stock is the core case (DD P1-R3).
- **Anurag:** Trent was never neglected after Feb 2023 yet kept reacting to results (DD P2-R7). Once results confirm the thesis, reactions become immediate (DD P2-R4), and these persistent stocks give the most pyramids (DD P2-R8).
- **Qullamaggie:** later repeat EPs can work but need different expectations (Q-EP2021-R4).

Default (test): tag an event "repeat" if the stock had a qualifying EP in the last 4 quarters and trades above a rising 50-DMA. Keep separate statistics for repeats and first EPs.

**Q045. Which management styles need separate testing: rapid stop protection, a hybrid approach, and longer holding for a larger move?**
*Taught.* At least five, plus one add-on:
1. **Velocity:** a tight stop, a fast trail, no capital at risk by ~11:00 (MC P6-R15, MC P6-R16, MC P6-R20).
2. **Anurag's win-rate hack:** a tight stop moved to cost-plus as fast as possible (DD P4-R32).
3. **Chirag's 1R breakeven trail** on a fixed ~1.5% rupee stop (DD P4-R16, DD P4-R24).
4. **Hybrid or magnitude:** the original stop, no partial exits, carried overnight (MC P6-R26, MC P4-R54).
5. **The refined trail:** under a reclaimed pullback (MC P7-R16, MC P7-R20).
6. Add-on for large carries: trading around a core with a hedge sale (DD P3-R48).

Test them on the same set of entries, so that only the management differs.

**Q046. Can one candidate receive several tags without being counted several times in the same event sample?**
*Default (test).* Yes. Give each event one ID: symbol + catalyst filing. Store the tags as fields on that row, so the event counts once in event-level statistics, however many tags it has. Store each entry (Day 0, follow-through, failure reset, re-entry) as a separate trade row linked to the event ID. To compare tags, filter rows; never add up across tags. Report trade-level and event-level results separately, because re-entries (DCB Bank, MC P6-R24) would otherwise inflate the sample.

**Q047. Which categories materially change entry, stop, size, or exit rules, and which add no useful distinction?**
*Inferred.*
- **Categories that change rules:** timing (an intraday release removes the Day-0 entry, MC P1-R6); pre-EP structure (a steep run-up moves the trade to follow-through, MC P4-R17); gap size (above 10% is deprioritised, MC P6-R45); share price (very high-priced stocks get rupee stops, MC P6-R7); liquidity (exclusion, MC P4-R23); bias and season (they allow open entries, MC P5-R15); objective (it sets management, MC P5-R20).
- **Probably no useful distinction at entry:** RVOL rank (MC P7-R27), delivery % (DD P3-R18) and, for Chirag, the catalyst subtype (DD P1-R4).

Catalyst type may still matter for the holding period (DD P2-R13). Test before assuming either way.

**Q048. What minimum evidence is required before a proposed subtype receives its own live playbook?**
*Taught + Default (test).* Chirag adds a factor only if data shows it cuts failed trades, checked against the full set of failed EPs, not the winners (DD P3-R17, DD P3-R19). He tests a rule on 20–50 trades, forward or backward (DD P4-R21). Bonde wants a setup that another trader can reproduce, with its frequency and abstain rules stated (SB-SETUP2014-R2, SB-SETUP2014-R3).

Default (test), all of:
- at least 30 events across at least 2 seasons;
- expectancy in R after costs better than the parent EP sample;
- the result holds in a later season that wasn't used to define the subtype;
- a written rule that another trader tags the same way at least 90% of the time.

**Q049. What distinguishes Bonde's classic EP from the wider family of high-volume event and story trades?**
*Taught + Inferred.* Bonde's externally linked [Trade Factory deck](https://impact.traders4acause.org/wp-content/uploads/2024/11/02-Pradeep-Trade-Factory-2.pdf) distinguishes classic and volume-led variants; absence of a local transcript is not absence of a public source. Classic selection combines catalyst and neglect, whereas broader variants include story and liquidity contexts. Public labels do not supply a complete executable specification. Keep these variants separate, record which details are actually documented, and do not fill missing entry/exit mechanics from another trader.

**Q050. What does the EP9 or “9 million” label measure in the cited version: shares, traded value, or something else?**
*Taught + Default (test).* The [Trade Factory deck](https://impact.traders4acause.org/wp-content/uploads/2024/11/02-Pradeep-Trade-Factory-2.pdf) describes an absolute share-volume screen above 8.9 million for its EP9 family. It is not a rupee-turnover or trade-count threshold. Intraday timing and full execution rules still need specification. For India, test share activity, rupee turnover, float turnover, and same-time participation independently; a nominal share count cannot establish an account's executable capacity.

**Q051. Is its volume condition an absolute daily threshold, an intraday threshold, or a projected daily figure?**
*Taught + Default (test).* The public slide gives an absolute volume screen but does not fully define when a live intraday signal becomes executable. Do not silently interpret a daily volume condition as a projection from the opening minutes. Store actual cumulative shares, session phase, observation time, and baseline separately; compare alternative timing rules as distinct hypotheses. The deck is linked in the bank; implementation remains incomplete.

**Q052. Is the volume threshold intended to identify attention, catalyst acceptance, tradability, or a combination?**
*Inferred.* Probably attention plus tradability, but the sources don't say. Chirag's critique treats it as an activity or liquidity gate and says rupee turnover does that job better (DD P3-R14, DD P3-R15). Volume can't show that the market accepted the catalyst, because failed EPs also had heavy early volume (DD P3-R6). In India, use a turnover floor for tradability (at least ₹5 cr, perhaps ₹10 cr; DD P2-R37) and price behaviour for acceptance. Use volume only as a contra signal, when price rises without it (DD P3-R8).

**Q053. What would be lost by copying a US absolute share-volume cutoff across Indian stocks with very different prices?**
*Taught.* The cutoff is price-blind. In 2014, GMR Infra and GVK Infra were ₹8–10 stocks trading 20–30 million shares a day, so they always passed, while MRF never would (DD P3-R14). Indian share prices run from single digits to over ₹1 lakh, so a share count admits penny stocks and excludes high-priced quality names. "The concepts will work, but the process won't" (DD P3-R16). Copying US processes also ignores that India has no pre-market or after-hours data.

**Q054. Would rupee turnover, free-float turnover, same-time RVOL, or a combination better express the underlying hypothesis in India?**
*Taught + Default (test).*
- **Rupee turnover** is what Chirag uses: at least ₹5 cr (maybe ₹10 cr), and he watches "turnover increases" (DD P2-R37, DD P3-R15).
- **Same-time RVOL** is rejected for selection by both teachers (DD P3-R3, MC P7-R27), though Chirag concedes "you can look at relative volume" (DD ~1:06:24).
- **Free-float turnover** isn't discussed.

Default (test): eligibility = 20-day median rupee turnover of at least ₹5 cr. Attention = Day-0 first-15-minute rupee turnover ÷ 20-day median daily turnover. Test the attention measure on the full set of failed EPs before giving it any weight.

**Q055. What separates an EP9 with a verifiable business catalyst from an EP9 driven by a speculative story?**
*Inferred + Default (test).*
- **Verifiable:** an NSE/BSE filing with a quantifiable effect, such as results or an order with a value and a timeline.
- **Speculative:** no filing; a social-media or TV story; an illiquid name with news (Permanent Magnets, MC ~2:24:50); or news "induced" for someone's benefit (MC P5-R52).

Theme moves can be real but are hard to quantify, so price swings between views (DD P2-R12). Default (test): if there's no filing by 9:15, treat the move as speculative: velocity only, half risk, no overnight carry.

**Q056. What qualifies a high-volume candidate as an institutionally tradable stock without pretending that volume proves institutional ownership?**
*Default (test) + India fact.* Use tradability gates, not ownership claims: market cap of ₹1,000 cr–₹2 lakh cr and turnover of at least ₹5 cr (DD P2-R37), and not in the 5% band, the trade-for-trade segment or ASM/GSM (MC P4-R21). Treat institutional presence as a separate, lagging fact, from the quarterly shareholding pattern (FII, MF and insurance %) and monthly mutual-fund portfolio disclosures. Volume never proves who bought. Anurag notes that even averagely liquid stocks are tradable on an EP day (DD ~0:05:12).

**Q057. What separates an EP9 delayed reaction from classic EP follow-through or a failure reset?**
*Default (test).* The sources don't define an "EP9 delayed reaction". Proposed tags:
- **Delayed reaction:** no qualifying Day-0 gap, then a high-turnover move on the same catalyst within 1–10 sessions (DD P1-R10, DD P1-R13).
- **Follow-through:** a Day-0 gap that held, then a base-and-break within ~20 days (MC P3-R43).
- **Failure reset:** a Day-0 gap that undercut or failed, then a breakout or a late surge (MC P3-R46, MC P3-R47).

What separates them is whether a Day-0 gap existed and whether it held.

**Q058. What precisely defines a Sugar Baby in the original source version being used, and what remains unspecified?**
*Default (test).* The sources can't answer this. "Sugar Baby" appears in no source in this knowledge base, and the Trade Factory deck hasn't been read. Record the exact slide wording, date and version. Then list every parameter the slide leaves unspecified (catalyst, growth threshold, volume, price, holding period). Until then, no scanner or rule should use the label.

**Q059. Are Sugar Babies managed for a shorter burst than a classic EP, and what evidence supports the distinction?**
*Default (test).* There is no evidence here: the sources never mention Sugar Babies or how long they are held. Don't assume a shorter burst. If the variant is defined later, test it by comparing Day 1–5 and Day 6–20 returns against classic EPs over at least 30 Indian events.

**Q060. What do source-specific labels such as CATS, DOGS, and Liquid actually mean before they are used in a scanner?**
*Default (test).* CATS, DOGS, and Liquid are source-specific classification labels mentioned in the linked public deck, but this collection does not establish their complete operational definitions. Preserve the raw labels with `definition_status=unknown`; do not invent their expansions, use them as risk permissions, or treat them as evidence of institutional ownership. A source locator and explicit missing fields are required before implementing a classifier.

**Q061. Which named variants are available only as partial public descriptions and therefore cannot yet support complete trading rules?**
*Inferred.* Partial specifications include EP9, Sugar Babies, and source-specific classification labels: some public descriptions exist, but complete triggers, invalidations, sizing, and exits are not established here. Follow-through and failure reset also need a chosen implementation. Record `source_exists`, `description_retrieved`, `mechanics_specified`, and `indian_validation` independently. Missing local notes do not justify claiming that a method is undocumented everywhere.

**Q062. Which classic-EP inputs, such as short interest, fund ownership, and analyst revisions, have reliable Indian equivalents?**
*India fact + Inferred.*
- **Short interest:** there's no published equivalent for cash stocks. SLB data and F&O open interest exist only for some names.
- **Fund ownership:** the quarterly shareholding pattern (FII, DII, MF) and monthly mutual-fund portfolios. Both lag.
- **Analyst revisions:** coverage is thin. Anurag says India's tracked universe is small, so expectations matter more than reported numbers (DD P2-R6), and paid consensus data mostly covers large caps.

Practical proxies: price action into results and prior guidance (MC P4-R13).

**Q063. How are overlap and repeated alerts prevented when the same stock qualifies as classic, high-volume, and delayed-response EP?**
*Default (test).* Raise one alert per event, keyed on symbol + catalyst filing. When a stock qualifies under several variants, attach all the labels to that one alert and rank it by a single priority order (e.g. classic gap > high-volume > delayed). Suppress any new alert for the same key for 20 sessions unless a new filing appears. Trades taken from later setups link back to the same event ID (see Q046).

**Q064. Which named variants are excluded from live trading until Indian data, execution, and downside behaviour have been examined?**
*Your call + Default (test).* Exclude until there is Indian data:
- EP9, Sugar Babies, CATS, DOGS and Liquid (undefined);
- the young-EP screens (no entry rule; SB-YOUNG2025-R5);
- delayed-reaction and theme EPs, until at least 30 Indian events are logged;
- open (anticipation) entries, until 4–5 EPs have worked that season (MC P5-R4).

Chirag's plain gap trading needs 2–3 quarters of EP experience first (DD P2-R46). Paper-trade, or use a ₹1–5 lakh account, to gather the evidence (DD P3-R36).

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** event_id, catalyst/timing/structure/response tags, management objective, and attempt IDs.
- **Decision:** Allow multiple descriptive tags but count an event once. Each enabled entry/management combination needs its own complete policy.
- **Acceptance check:** A new filing, delayed reaction, reset, or pyramid must preserve parent-event linkage and cumulative costs; classification must not reset a loss budget.
