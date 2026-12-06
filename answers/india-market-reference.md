# Indian-market mechanics and source register

**Checked: 8 November 2026.** Scope: long NSE/BSE cash-equity EP research. Source rules are effective-dated; a publication date alone does not make a change applicable. Do not treat a live website's generic schedule as a historical calendar or infer BSE-specific implementation from an NSE page.

<a id="sessions"></a>

## IN-SESSION — opening and closing phases

NSE's current regular pre-open page allows market and limit order activity during 09:00–09:05; thereafter only limit orders can be entered/modified/cancelled, with random closure during 09:08–09:10. Matching follows and a buffer precedes continuous trading. Stop-loss orders are excluded. Therefore a 09:08 quote remains potentially indicative, and an AMO instruction is not proof of execution at 09:15. [NSE pre-open](https://www.nseindia.com/static/products-services/equity-market-pre-open).

CAS applicability and continuous-session end depend on the security. The current Phase-1 description covers cash stocks with derivatives, with CAS 15:15–15:35; non-CAS stocks continue to 15:30. Stops do not carry into CAS as ordinary protection. [NSE CAS](https://www.nseindia.com/static/products-services/closing-auction-session).

The 15 October circular schedules revised CAS timings from **7 December 2026** and separate order-transition changes from **8 February 2027**. Those future rules must not be applied to November trades or older replays. [SEBI October circular, paragraphs 4 and 6](https://www.sebi.gov.in/sebi_data/attachdocs/oct-2026/1792079571420.pdf). Retain the [January framework](https://www.sebi.gov.in/sebi_data/attachdocs/jan-2026/1768576287344.pdf) as an earlier version. Generic [NSE timings](https://www.nseindia.com/static/market-data/market-timings) should be reconciled with the applicable session-specific circular.

**Agent application — proposed:** fetch a session profile by date, venue, security, and settlement mode; store auction result, first continuous trade, last continuous trade, and official close separately. Include auction volume consistently or separate it explicitly. Do not assume every cash session has 375 continuous minutes. Special/Muhurat sessions need their own profile.

For example, the specific [8 November 2026 Muhurat circular](https://nsearchives.nseindia.com/content/circulars/CMTR76941.pdf) sets pre-open from 14:05 and continuous opening at 14:20, with different continuous end times for CAS and non-CAS securities. An ordinary Monday–Friday holiday function misses this Sunday response session.

<a id="disclosures"></a>

## IN-DISCLOSURE — scheduled events versus received information

The [consolidated LODR text, last amended 15 October 2026](https://www.sebi.gov.in/legal/regulations/oct-2026/securities-and-exchange-board-of-india-listing-obligations-and-disclosure-requirements-regulations-2015-last-amended-on-october-15-2026-_105365.html) was retrieved as its linked 230-page PDF. Relevant provisions are regulations 29, 30 and 33, and Schedule III. Applicability and exceptions matter.

**Agent application — proposed:** maintain scheduled, occurred, published, received and processed timestamps separately. A legal deadline is not a synthetic release time. Financial-year end, issuer/segment, amendments, reschedules and special sessions belong in a deadline calculator; do not assume a universal March year-end or infer a Monday response solely from a Saturday meeting.

<a id="settlement"></a>

## IN-SETTLEMENT — settlement and deliverability

NSE documents T+1 and T+0 settlement modes and different shortage handling. Store the selected instrument's settlement type and actual calendar; do not infer sellability from a product nickname or a purchase appearing on a position screen. [NSE settlement cycle](https://www.nseindia.com/static/products-services/equity-market-settlement-cycle).

**Agent application — proposed:** distinguish settled holdings, unsettled purchases, pledged/blocked quantities, authorisation, pending sells, and residual deliverable quantity. Broker procedures determine whether a pledged holding can be sold directly or needs another step. A long cash position and its temporary reduction must not be modelled as an unborrowed overnight short.

<a id="eligibility"></a>

## IN-ELIGIBILITY — bands, security status, and liquidity

Fixed price bands and dynamic operating ranges are different mechanisms. Fetch the security's current series, limits, tick, status, surveillance category, and effective dates; market cap cannot substitute for those fields. [NSE price bands](https://www.nseindia.com/static/products-services/equity-market-price-bands).

Impact cost depends on executable quantity and prevailing orders, not merely the best quoted spread. [NSE impact cost](https://www.nseindia.com/static/products-services/indices-impact-cost). A turnover floor identifies a research universe; it does not prove sufficient capacity for an account's position or a stressed sale.

<a id="volatility"></a>

## IN-VOL — implied versus realised volatility

India VIX is an annualised options-implied measure referring to the next 30 calendar days. It is neither a direction signal nor a guaranteed NIFTY range. [NSE India VIX](https://www.nseindia.com/static/products-services/indices-indiavix-index).

**Agent application — proposed:** store VIX, index ATR%, realised volatility, overnight gaps, and breadth separately. Use only observations available before the decision. Compute historical percentiles against a stated trailing reference window; do not put today's observation into its own reference distribution. No universally favourable VIX band is established by this collection.

<a id="broker-adapters"></a>

## IN-BROKER — capabilities and confirmations

Kite's order and GTT APIs document different order and conditional-trigger resources. These are examples of a broker adapter, not a market-wide capability promise. [Kite orders](https://kite.trade/docs/connect/v3/orders/), [Kite GTT](https://kite.trade/docs/connect/v3/gtt/).

**Agent application — proposed:** record supported instruments/products/order types, trigger validation, validity, order-state semantics, authorisation, margin, rate limits, and cancellation behaviour per broker and version. Historical webinar claims about ICICI or Zerodha do not replace current capability checks. Treat a broker's accepted order, exchange acknowledgement, fill, and depository delivery as separate evidence.

<a id="retail-algo"></a>

## IN-ALGO — future API execution

The retail-algo framework addresses broker-mediated API execution, identification, and operational responsibilities. Its implementation timetable was revised to apply to all brokers from **1 April 2026**. [SEBI February framework](https://www.sebi.gov.in/sebi_data/attachdocs/feb-2025/1738665456458.pdf), [September implementation circular](https://www.sebi.gov.in/sebi_data/attachdocs/sep-2025/1759232056254.pdf).

**Agent application — proposed:** identify the broker-supported execution route and applicable exchange standards before connecting an automated order generator. Store the verified API/authentication, network-origin, strategy-identification, audit, and change-control requirements for that route. Do not infer that a low order count, a research notebook, or a natural-language label exempts automation. This register is not a legal eligibility determination for an unspecified account.

<a id="accounting"></a>

## IN-ACCOUNTING — charges and tax classification

Treat income classification separately from broker product labels and settlement. CBDT's listed-share guidance distinguishes investments from stock-in-trade and makes classification fact-specific; a short holding period alone does not settle it. [CBDT Circular 6/2016](https://incometaxindia.gov.in/communications/circular/circular-no-6.pdf) was accessible through indexed official text; direct PDF access returned 403 during this review.

**Agent application — proposed:** version the actual broker tariff and statutory charge schedule by effective date; accrue estimates, then reconcile against contract notes and the ledger. Record economic execution, holding period, delivery, and accounting classification independently. Income-tax assumptions require the applicable financial-year rules and the account's chosen treatment; this reference supplies no current tax rates.
