## 62. Indian results calendar and disclosure timing

*Agent use:* follow the [shared contract](agent-contract.md) and [current Indian-market reference](india-market-reference.md). Source teachings and proposed defaults are not automatically executable policy.

Disclosure deadlines anticipate workload; actual publication and receipt determine what the agent can know. Resolve applicable LODR provisions and exceptions by effective date. The source's 60–65% late-season concentration is a reported observation to measure, not a calibrated forecast for every season.

**Q943. What are the results deadlines for each quarter, with this year's dates?**
*India fact.* For a March year-end, the ordinary 45-day quarterly/60-day annual limits imply 14 August, 14 November, 14 February and 30 May. Reg 33 contains exceptions, including an IBC provision that excludes approval in the final quarter. Verify issuer/FY applicability and any extensions; a Saturday deadline does not establish the actual filing time or first response session. [Current LODR, reg 33](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html).

**Q944. How skewed toward the deadline is a results season, according to the videos, and how do you measure it for your own season?**
*Taught + Inferred + Default (test).* Anurag: 60–65% of results come in the last ~10 days, and the first 20–30 days hold only about a third; "a lot gets collated together at the same time" (MC P5-R9). The replay shows the shape: only ~2–5 results a day around 6–7 Oct and two gap-ups on 13 Oct, then 266 results on "the 13th" of the peak week, feeding ~15–20 gap-ups (MC P4 ~1:32:17, P6 ~2:54:22). That 13th's month isn't stated; a mid-November peak would fit the 14 Nov deadline (inferred). Default (test): download the season's CSV from [NSE's Event Calendar](https://www.nseindia.com/companies-listing/corporate-filings-event-calendar), count Financial Results rows per date, and record the share that lands in the last 10 calendar days before the deadline.

**Q945. Anurag says the earnings season covers ~120–150 days a year. How does that square with the LODR windows?**
*Taught + India fact + Inferred.* Anurag: earnings season runs roughly 120–150 days a year, when the top momentum stocks are earnings, news and theme winners (DD P1-R18). The legal windows are longer: 45 + 45 + 45 + 60 = 195 calendar days (Reg 33(3)). The first weeks of each window are thin (MC P5-R9), so the active stretch is about 30–40 days a quarter, which matches his figure (inferred). Chirag fills the time between seasons by trading plain gap days all year (DD P2-R49).

**Q946. What should you expect in the first 20–30 days of a season?**
*Taught.* Few results, and no read on whether EPs are working. The replay skipped 6–7 Oct because there were "hardly about 2–5 results" a day. It started on 13 Oct, "a very light day" with two gap-ups, used as a trial day (MC P4 ~1:32:17). You won't know how the season is working until about mid-season (MC P5-R8), and open entries need 4–5 EPs to have worked first (MC P5-R4). Sector reads appear early, though: BFSI was "a very easy catch early in the season" (MC P5-R10). Use the light days to practise execution (MC P4-R40).

**Q947. How much notice must a company give of its results board meeting, and what does that mean for the evening list?**
*India fact + Default (test).* Current reg 29(1) requires at least two working days' notice, excluding notice and meeting dates; reg 29(2) was omitted in May 2024. Refresh upcoming meetings and reschedules daily, then verify actual results separately. The schedule cannot establish publication. [Current LODR, reg 29 and footnotes](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html).

**Q948. What happens to the date match when a results meeting is rescheduled or runs over two days?**
*Taught + Inferred + India fact.* Chirag keeps only Financial Results rows and deletes purposes such as "meeting rescheduled" (MC P1-R12). If a reschedule row carries the new date, deleting it can leave only the stale date, and the real gap then tags "No" (inferred; the row format isn't shown). For a meeting held over more than one day, results must come out within 30 minutes, or three hours (Q950), of the close of the meeting on the day they are considered (Reg 30(6) proviso, [SEBI LODR](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html)). Default (test): before deleting, scan the rescheduled rows for your universe and carry their new dates into the list.

**Q949. How fast must results reach the exchange after the board meeting, and what does that mean for a meeting that ends during market hours?**
*India fact + Taught.* The outcome of a board meeting that considers financial results is a deemed material event (Schedule III, Part A, Para A(4)(h)), and Reg 30(6)(i) requires disclosure within 30 minutes of the meeting's close ([SEBI LODR](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html)). A meeting ending at 13:00 must be on the exchange by 13:30, inside the session. That makes it a during-market EP: the masterclass doesn't trade it that day, but later as a follow-through or failure reset (MC P1-R6). It enters the study only through the +4%/+6% net-change list (MC P1-R18). The text read doesn't fix the hour of the meeting itself; check the current circular.

**Q950. What changed for meetings that end after the close, and how should "late-night" results be logged?**
*India fact + Taught + Default (test).* Since 13 Dec 2024, a meeting that closes after normal trading hours, but more than three hours before the next session's normal trading hours begin, may disclose within three hours (Reg 30(6) proviso, [SEBI LODR](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html)). With normal hours of 9:15–15:30, a meeting ending at 18:00 must disclose by 21:00, one ending at 23:30 by 02:30, and one ending at 07:00 falls back to 30 minutes, by 07:30 (inferred from the text). So results can land after midnight. Anurag's point fits: institutions don't go from "results at 12" to a 9 AM buy order, which is why delayed EPs form (DD P1-R13). Default (test): retain the meeting date and actual post-midnight publication/receipt timestamps independently. Map the first eligible response from receipt and the effective session calendar; do not overwrite the filing date to force a match.

**Q951. Can results come on a Saturday, and how do Saturday results and a Saturday deadline enter the morning list?**
*Taught + India fact + Inferred.* Yes. Anurag's 13 Oct 2025 list was built from Friday 10 Oct post-market results plus two results declared on Saturday 11 Oct (MC P4 ~1:32:17, P4-R20). The LODR clock runs from the meeting's close, not from trading days (Reg 30(6), [SEBI LODR](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html)), so Saturday results may reach the exchange that day; their first response is the next applicable session, including any special Sunday session. In Chirag's formula a Saturday adds 2 (inferred from Friday +3; MC P1-R14). In 2026 the 14 Nov deadline falls on a Saturday, so expect a heavy Saturday and a crowded list for Monday 16 Nov.

**Q952. What are the disclosure rules for earnings calls, and how do they bear on delayed reactions?**
*India fact + Taught.* Under Schedule III, Para A(15) ([SEBI LODR](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html)):
- the schedule of an analyst or institutional-investor meet is filed at least two working days ahead, excluding the dates of the notice and the meet;
- the audio of a post-earnings call goes on the website before the next trading day or within 24 hours, whichever is earlier;
- video, if any, within 48 hours;
- the transcript goes on the website and to the exchanges within five working days.

So the full transcript can arrive a week after Day 0. That fits the delays the sources describe: over-tracked companies wait for management guidance (DD P1-R11), and most EPs that worked had a growth doubt cleared by management commentary (MC P5-R50).

**Q953. When must an investor presentation be public, and what did Persistent's September gap show about presentation-driven moves?**
*India fact + Taught + Default (test).* Since 13 Dec 2024, presentations prepared for analyst or investor meets and post-earnings calls must be filed with the exchanges before the event begins (Schedule III, Para A(15)(a)(ii), [SEBI LODR](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html)). On Persistent's chart, a participant (Anish?) tied a ~10–15 Sept gap of two or three green candles to an early analyst presentation; it went back down (MC P5 ~2:17:40). Default (test): tag presentation-only gaps separately from results gaps and compare their follow-through before treating them as EPs.

**Q954. Which NSE pages show the results calendar and the filings, and what does each give you?**
*India fact.*
- [Event Calendar](https://www.nseindia.com/companies-listing/corporate-filings-event-calendar): Equity and SME tabs; Company and Purpose; preset periods (Today, Next 1 Week, Next 15 Days … Last 24 Months) plus Custom; an "All Forthcoming-F&O Securities" option; CSV download. This is Chirag's source (MC P1-R11).
- [Board Meetings](https://www.nseindia.com/companies-listing/corporate-filings-board-meetings): Company Name, NSE Symbol, Meeting Date and Details; forthcoming and past periods; CSV download.
- [Financial Results](https://www.nseindia.com/companies-listing/corporate-filings-financial-results): the filed results, with a "Period Ended" filter.
- [Corporate Announcements](https://www.nseindia.com/companies-listing/corporate-filings-announcements): the company filings feed.

The same Corporate Filings menu lists "Integrated Filing – Financials". BSE has its own announcement and board-meeting pages; its site refused access during this check, so verify them yourself.

**Q955. Lay out one company's disclosure timeline in the current season, from notice to transcript, and mark where an EP trader acts.**
*India fact + Inferred.* An example built on the LODR rules above (Q947–Q953), with 20 Oct 2026 an NSE holiday:
1. Thursday 22 Oct: notice of a results meeting on Tuesday 27 Oct (Friday 23 and Monday 26 sit between) and of a call on Wednesday 28 Oct at 11:00. Add it to the next-week list.
2. Tuesday 27 Oct: the meeting closes at 17:00, so results are due by 20:00. Do the evening read: the chain, quality, technical context.
3. Wednesday 28 Oct is Day 0. Use the current auction state and confirmed price discovery for the final sort, then the selected continuous-session trigger; a 9:07–9:08 snapshot remains potentially indicative (see Q959–Q960). The presentation must be filed before the 11:00 call.
4. Audio before the next session (Thursday) at the latest; video by about noon Friday 30 Oct; transcript within five working days, by Wednesday 4 Nov.

The deadline can extend to response-session Day 5, overlapping Anurag's follow-through assessment (MC P7-R35); the actual transcript becomes usable only when received. This is an illustrative timeline, not an observed company filing.

**Q956. Which disclosure rules changed recently, and why does that matter for a backtest built on older seasons?**
*India fact + Default (test).* From the footnotes of the current [LODR text](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html):
- Notice of a results meeting: at least five days (excluding the notice and meeting dates) until 17 May 2024; two working days since.
- The three-hour window for after-hours meetings, the multi-day proviso and presentations-before-the-call all apply from 13 Dec 2024.
- Call recordings and transcripts became mandatory on 1 Apr 2022 (voluntary from 1 Apr 2021); video got its own 48-hour line on 13 Dec 2024.

Chirag's 2017–2022 research (MC P1 ~0:07:52) ran under the older rules, with longer calendar lead times and 30-minute releases at all hours. Default (test): tag each event with its rule regime and compare gap behaviour across regimes before pooling them.

**Q957. Which non-results disclosures can gap a stock during the season, and how fast must they come out?**
*India fact + Taught.* Reg 30 sets disclosure clocks for material events, with board-meeting, internal/external-origin and event-specific provisions. Do not assign every news item a universal 30-minute deadline. Orders, funding and monthly operating updates need separate event classification; the sources also trade non-results gaps (MC P5 ~2:04:07; DD P2-R47–R49). Actual receipt determines agent knowledge. [Current LODR, reg 30 and Schedule III](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html).

**Q958. A company listed on 5 November. When are its first results due, and why does that matter to an EP trader?**
*India fact + Taught.* After listing, a company files results for the period following the one in its offer document within the normal deadline (45 or 60 days) or within 21 days of listing, whichever is later (Reg 33(3)(j), [SEBI LODR](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html)). If its offer document ran to 30 June, the September-quarter results are due by the later of 14 Nov and 26 Nov (5 Nov + 21 days), so 26 Nov, after the main cluster. Chirag prefers EPs in stocks listed within about the last 5 years (MC P2-R46), so new listings can produce EPs outside the usual window. Check each new listing's own due date.

### Agent implementation notes — 8 November 2026

*Inferred + Default (test).* Proposed system requirements; no strategy validation is implied.

- **Inputs:** effective disclosure-rule version, issuer/FY applicability, board schedule, actual dissemination and receipt times.
- **Decision:** Use deadlines to anticipate workload, never to fabricate publication. Compute readiness from the information actually received; absent or late filings remain unknown.
- **Acceptance check:** A Saturday deadline does not guarantee a Monday gap, and an analyst transcript cannot enter a decision before receipt. Review exceptions and amendments before using a regulatory deadline calculator.
