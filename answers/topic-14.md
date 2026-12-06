## 14. Tradable universe and Indian-market eligibility

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Trade NSE mainboard EQ-series stocks of ₹1,000 cr–₹2 lakh cr with daily turnover of at least ₹5–10 cr, and read price band, series and surveillance status from the exchange's own lists each day rather than inferring them from market cap.

**Q225. Are NSE, BSE, mainboard, and SME securities included, and which segments require separate rules?**
*Taught + India fact + Default (test).* The sources trade mainboard names only. Chirag's universe is ₹1,000 cr–₹2 lakh cr, no 5%-band stocks, turnover ≥₹5 cr (DD P2-R37 ~0:53:17). Anurag drops tiny and illiquid gappers (MC P4-R21–R23, P6-R46). SME platforms are never discussed. India fact: SME stocks (NSE Emerge, BSE SME) trade in fixed lots under separate rules, and trade-for-trade stocks settle by compulsory delivery. Default: include NSE EQ series plus BSE-only mainboard names that pass the same turnover floor. Exclude SME, trade-for-trade, GSM and ESM names. Give BSE-only names their own liquidity check.

**Q226. If a company trades on two exchanges, which venue provides the intended execution and reference data?**
*India fact + Taught + Default (test).* NSE carries most Indian cash-equity turnover, so use the NSE book for execution, the 9:08 gap sort and the previous close. Use BSE only when the stock is BSE-only or its BSE book is clearly deeper that morning. Keep BSE history as context: Chirag said Waaree RTL's earlier fall on BSE still counted, even though it didn't show on the NSE chart (MC P4-R26 ~1:35:26). Record which venue each gap and turnover figure came from.

**Q227. What minimum trading history is required, and how are recent IPOs studied separately?**
*Taught + Default (test).* No minimum is taught, and recent IPOs are welcomed. Listings within ~5 years (two bull cycles) are preferred, applied loosely (MC P2-R46, P2-R47). IPOs never in Stage 2 are "the biggest neglected stocks" (MC P3-R14). Rubicon, with no previous-quarter result, stayed on the list (MC P6-R59). Stockbee also hunts post-listing neglect (SB-YOUNG2025-R1). Default: require ≥20 sessions, so the ~20-day pre-EP window and a turnover baseline exist (MC P3-R26). Tag listings under 250 sessions as "young IPO" and report their results as a separate bucket.

**Q228. Are price and market-cap cutoffs genuine risk controls or merely rough proxies for liquidity?**
*Taught + India fact + Inferred.* They are proxies. Chirag chose ₹1,000 cr partly because stocks below it "probably" carry a 5% circuit, and his own sheet showed a small stock on a 20% band (MC P1-R41, P1-R42 ~0:29:09). India fact: the exchange sets each stock's band from surveillance criteria, not market cap. The real controls are turnover, band, series and surveillance status; Chirag adds turnover separately (DD P2-R37, P3-R10). No price floor is taught; very high prices only switch you to rupee stops (MC P6-R7). The floor is soft: Anurag called a ₹1,600 cr stock "very small" (MC P6 ~3:07:44; MC inconsistencies #16).

**Q229. Is free-float market value more relevant than total market value for this strategy's capacity?**
*Inferred + Default (test).* Free-float value can inform supply/capacity, but `market_cap*public_shareholding_fraction` is only a proxy: public holdings are not all immediately tradeable, and index investible-weight factors may use different adjustments. Store the definition, filing period, publication time, and any lock-in exclusions. Use executable turnover, depth, impact, and stressed exit capacity to size the account. A small-float ranking preference cannot override a liquidity or concentration limit.

**Q230. Which security series, settlement categories, or delivery restrictions make a candidate ineligible?**
*India fact + Default (test).* Ineligible: trade-for-trade series (NSE BE/BZ; BSE T and XT groups), where every buy settles by delivery and intraday exits don't net; BSE's Z group; SME series (SM/ST); stocks under GSM or ESM; suspended names. Also skip any stock whose band leaves too little room (Q234). NSE EQ is the default eligible series. ASM stages raise margins rather than block trading. Default: allow ASM stage 1 at half size and skip higher stages. Series and stage rules change, so check the current NSE/BSE circulars.

**Q231. How are trade-to-trade status and surveillance measures such as ASM or GSM checked for the intended trading date?**
*India fact + Default (test).* NSE and BSE publish lists of securities under ASM (short- and long-term), GSM, ESM and trade-for-trade, each with an effective date. Default: download them the evening before and again before 9:00, join on ISIN, and stamp each candidate card with its status for the trading date, not the publication date. Re-check any name whose status changed in the last 5 sessions. The videos don't cover this; Anurag only screens out 5%-circuit names (MC P4-R21).

**Q232. How is the actual price band or operating range verified rather than inferred from market cap?**
*India fact + Taught + Default (test).* Read it from the exchange. The NSE/BSE quote page shows the band (or none, for F&O stocks), and the exchanges publish security-wise band files and band-revision circulars. The broker's circuit display is a second check. Don't infer it from market cap: Chirag's sheet showed a sub-₹1,000 cr stock on a 20% band (MC P1-R41 ~0:29:09). Default: store band % and band limits on every candidate card at 9:00, and recompute room from the actual open.

**Q233. What distinguishes fixed daily price bands from dynamic operating-range mechanisms for eligible securities?**
*India fact.* Non-F&O stocks have a fixed daily band of 2%, 5%, 10% or 20% around the previous close. Orders outside it are rejected, and the stock can lock at the limit with only buyers or only sellers. F&O stocks have no fixed band; they trade inside a dynamic operating range that the exchange widens in steps when trading presses against the limit. Market-wide index circuit breakers sit above both. Check NSE's current circular for the exact steps.

**Q234. What happens when a circuit limit leaves too little tradable room above the proposed entry?**
*Taught + Default (test).* Skip it. Anurag doesn't take stocks opening at the 20% circuit (MC P6-R45) and drops 5%-circuit stocks (MC P4-R21). His pyramid test asks for room left in the day: at 8–9% up, an "~11–12% buffer" was enough (MC P4-R44). Default: room = (upper band − planned entry) ÷ entry. Require room ≥3× the planned stop (≥6% for a 2% stop) for a Day-0 entry, and ≥8% if you plan to pyramid that day. A 5%-band stock gapping 3% leaves 2%, so it fails.

**Q235. How are frequent one-sided circuits, repeated suspensions, or unreliable quotes treated?**
*Taught + Default (test).* The sources simply drop illiquid names, even with good bases (MC P4-R23, P6-R46). Default: skip a stock that closed locked at a band (either side) on ≥3 of the last 20 sessions, was suspended in the last 12 months, or had no trade in ≥10% of first-hour 1-minute bars on a normal day. A locked circuit means a stop can't execute, so treat it as gap risk, not only a liquidity problem.

**Q236. Are promoter concentration, pledged holdings, or unusually small public float reasons to reduce capacity or skip?**
*Default (test) + Taught + India fact.* The sources don't treat them as vetoes. A participant warns against stocks "already bought up by insiders", where only retail buying is left and the gap turns into a sell-off (MC P6-R55). DMart's low float appears only to explain a high P/E (MC P2-R20). Default: halve size if promoters have pledged >25% of their holding or public holding is below the 25% minimum-public-shareholding norm; skip if pledged >50%. India fact: pledge and shareholding data come from quarterly and SAST filings, so they lag.

**Q237. How are new listings, relistings, special sessions, and securities emerging from suspension handled?**
*Taught + India fact + Default (test).* Recent IPOs and relistings stay in the universe (MC P2-R46, P6-R59). Waaree RTL's prior BSE history counted as context (MC P4-R26), though participants disagreed whether it had an "IPO base" or was a relisting (MC inconsistencies #15). India fact: new listings and relisted or resumed securities open through a special call-auction session, so normal trading starts after 9:15, and small issues may begin in trade-for-trade. Default: no Day-0 entry on a listing day or the first session after a suspension; require 5 normal sessions first. Muhurat and other special sessions are never Day 0.

**Q238. Which checks depend on current exchange or broker rules and must be refreshed before use?**
*India fact + Taught + Default (test).* Refresh these:

- Price bands, ASM/GSM/ESM and trade-for-trade lists, series changes, and F&O membership (fixed vs dynamic band).
- The exchange holiday list, which Chirag uses for date matching (MC P1-R15).
- Pre-open timings, tick sizes and block-deal windows.
- Broker order types and margin handling: ICICI blocks double margin for a pre-placed stop, while Zerodha can attach a % stop that activates after the fill (DD P5-R3, P5-R4).
- Statutory charges.

Default: lists daily, broker rules and charges monthly, holidays each January.

**Q239. What source is authoritative when the scanner, broker, and exchange display different eligibility information?**
*Default (test) + India fact.* The exchange is authoritative for status: series, band, surveillance stage, corporate actions and previous close. The broker is authoritative for what you can actually do: order types, margin, and whether it accepts the order. A scanner or charting vendor (TradingView, Chartink, AmiBroker data) is only a convenience layer. When they disagree, apply the stricter reading and skip the trade that day. Log the mismatch and fix the vendor mapping.

**Q240. How are historical eligibility changes preserved so a backtest does not apply today's universe to the past?**
*Default (test) + Taught.* Store a point-in-time universe table per date: ISIN, symbol, series, market cap, 20-day median turnover, band, surveillance stage, F&O flag and listing date. Rebuild history from exchange archives (bhavcopies carry series; band and surveillance circulars are dated), and keep delisted names. Chirag warns that his Chartink pull suits only "the recent quarter", and liquidity or market-cap filters "need separate work" (MC P1-R21). Test: rerun one past quarter with today's universe and with the point-in-time one, and report the difference in event count and expectancy.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** venue token, ISIN, series, settlement mode, tick/lot, bands, surveillance status, and effective dates.
- **Decision:** Eligibility is a security/venue/date decision, not a company-name or market-cap decision. A research market-cap preference never substitutes for actual trading restrictions.
- **Acceptance check:** Surveillance is not a blanket exchange ban: encode actual restrictions separately from the strategy choice to exclude. Issuer-wide holdings aggregate across venue tokens.
