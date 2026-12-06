# Setup confirmation, conformance and entry

**Source update, 9 November:** this document preserves the earlier `DEP-DR-BASE-1` quiet-response comparator. Current post-reaction priority and source-specific corrections are in the [Hindi review](08-hindi-transcript-review.md), [Stockbee notes](09-stockbee-source-notes.md) and [Indian adaptation](10-indian-market-adaptation.md). Its numeric rules are not silently inherited by the new source-informed draft.

[Index](README.md). `DEP-DR-BASE-1` is the proposed first research profile. Every numeric threshold in this document is an experiment choice. The [JSON profile](research-profile.json) carries the same values; all calculations use only available, completed input bars.

<a id="dep-q13"></a>

## DEP-Q13 — What is a base in the first implementation?

Use the **five immediately preceding eligible regular-session bars**, not the prettiest five bars chosen after the breakout. For signal session `t`:

```text
base_sessions = t-5 ... t-1, all strictly after E0
BH = max(high over base_sessions)
BL = min(low  over base_sessions)
base_depth = (BH - BL) / BH
require base_depth <= 0.08
require every required bar valid and high > 0
require no observed low below low(E0) from E0+1 through t
```

The E0-low condition is deliberately strict, using lows rather than only closes. It is a proposed continuation gate, not a universal source rule. A breach ends this DR continuation. The base is recomputed on each eligible session until one signal arms; five-session width is only a measurable proxy for consolidation. Longer flags and undercuts are separate variants, not exception overrides.

<a id="dep-q14"></a>

## DEP-Q14 — Which indicators and context conditions are required?

Baseline calculations:

- `SMA20_t` and `SMA50_t`: arithmetic means of the last 20/50 valid regular-session closes, including t.
- `ATR20_prev`: arithmetic mean of true range for t-20 through t-1, with `TR_j=max(H_j-L_j,abs(H_j-C_prev),abs(L_j-C_prev))`. This is a simple-mean ATR, not Wilder smoothing.
- `require C_t > SMA20_t AND C_t > SMA50_t AND SMA20_t >= SMA20_(t-5)`.
- `require` DR bucket, valid event evidence, no invalidation and the selected account/research regime permission.

Use a consistent corporate-action basis and 60 valid prior bars; the t bar is additional. A missing history window blocks the feature. A market regime or subjective neglect label cannot silently replace the declared formula. Extra MA, RSI, VIX, sector-strength or contraction filters are experiments to register separately; they are not required simply because they are available.

<a id="dep-q15"></a>

## DEP-Q15 — What does conformance mean?

Run a reason-coded gate report in this order:

| Gate | Pass requirement | Failure state |
|---|---|---|
| Source/identity | Correct listing, authenticated material event and exact available revisions | `DATA_UNKNOWN` or `REVIEW_REQUIRED` |
| Variant | DR bucket, event age and valid continuation path | `OTHER_VARIANT`, `WAIT` or `EXPIRED` |
| Structure/context | Base, trend and market-permission rules | `WAIT` or `INVALIDATED` |
| Confirmation | Completed breakout/close/volume conditions | `WAIT` |
| Risk/execution | Valid structural stop, max fill, cash/capacity/budgets and protection route | `NOT_EXECUTABLE` |
| Current validity | Same evidence snapshot, fresh quote/reference/account state, valid phase | `REVALIDATE` or `INHIBITED` |

Display each gate separately. A strong catalyst cannot overrule a failed risk gate. “Almost passes” remains a failed gate. Human review may issue a versioned new proposal; it cannot silently change a formula on a winning chart.

<a id="dep-q16"></a>

## DEP-Q16 — What exactly confirms the breakout?

At the receipt of the finalized daily bar for t:

```text
T = ceil_to_tick(BH + tick)
CLV = (C_t - L_t) / (H_t - L_t)
Vbase = median(volume[t-20 ... t-1])
require C_t >= T
require H_t > L_t AND CLV >= 0.70
require Vbase > 0 AND volume_t >= 1.50 * Vbase
require all DEP-Q13/Q14 conditions
```

This combines price, closing position and whole-session share volume. It does not infer buyer identity. Equal-to-boundary cases use the inclusive comparisons shown. Volume includes the chosen canonical daily-session phases consistently on all compared days; a provider's continuous-only and official whole-day series cannot be mixed.

A signal exists only when the last required bar, validation and review are available. No fill at C_t is allowed merely because the final bar later confirms it. The volume filter is a contested source choice and must have a predeclared no-volume comparator.

<a id="dep-q17"></a>

## DEP-Q17 — When and how do we enter?

The primary entry is **next-session continuation after a confirmed daily signal**, not a resting stop-buy for an unconfirmed base. During the next eligible regular session:

1. Wait for the route's observed regular continuous phase and a fresh tradable quote. The profile proposes a window from two to thirty minutes after that phase begins; the actual session schedule is reference data.
2. Revalidate the signal, latest catalyst/eligibility, account, cash, sellability/protection and all risk/capacity gates.
3. Require bid and ask, `ask >= T`, `ask <= Emax`, acceptable spread/depth and no observed signal-low/stop failure since the signal. If the market opened below T, it may qualify on a later cross within this same window.
4. Reserve under account lock, then send one bounded **marketable buy limit** at `Emax`, or the verified equivalent. A limit caps price but does not guarantee a fill. Above-market buy limits are appropriate here only because the confirmation already exists and the current ask has qualified.
5. Protect confirmed partial fills; cancel/reconcile the unfilled remainder at the earlier of a proposed 30-second working-order timeout or the window end. Never resubmit an uncertain order merely because its timer expired.

The maximum quote age, spread, depth/participation and valid protection mechanism are DP05/DP08/DP09 choices and required before simulation of executable capacity or any order route. A pure historical daily-open study cannot claim to implement this quote-timed protocol.

<a id="dep-q18"></a>

## DEP-Q18 — What is the maximum fill, and how do we prevent chasing?

Compute the structural stop S as in [DEP-Q25](03-stops-risk-and-management.md#dep-q25). Freeze the signal t, T, S, `ATR20_prev` and signal close. The research maximum is:

```text
Emax_raw = min(C_t * 1.01,
               T + 0.25 * ATR20_prev,
               S / (1 - 0.06))
Emax = floor_to_tick(Emax_raw)
require S > 0 AND Emax > S AND Emax >= T AND signal_day_low > S
```

This limits the premium over the signal close, extension beyond the base, and structural stop width `(Emax-S)/Emax <= 6%`. Recompute all constraints after tick rounding. A large signal bar may fail this gate despite otherwise confirming: log `EXTENDED_SIGNAL`, do not relax Emax.

The signal and its price cap remain frozen through its one entry session. Refreshing a quote does not raise Emax. Corporate/reference revisions cancel the pending proposal; they require a new decision with explicit evidence rather than a silent higher price.

<a id="dep-q19"></a>

## DEP-Q19 — What if the next session gaps up, gaps down or opens locked?

If the ask is above Emax, wait without an order; it may return to `[T,Emax]` before expiry. A prior excursion above Emax does not itself invalidate the baseline; this choice must also be replayed. If the bid/ask is absent, stale, one-sided or unexecutable within capacity, no entry.

If any observed trade is at/below S or below the signal-day low after signal formation, invalidate the setup before entry; a separate reset is required. Prices below T but above those invalidation levels may recover within the one allowed entry window. Locked upper circuit with no offers is unfilled, not a simulated successful purchase. Any suspension, materially changed band/tick or unsupported phase requires revalidation. Do not assume an old quote is executable just because the daily high later passed T.

<a id="dep-q20"></a>

## DEP-Q20 — How long is a signal valid, and can we try it repeatedly?

One signal gets one next-regular-session window and at most one submitted entry intent. If no fill occurs, terminate it as unfilled/expired. A partial fill is a real attempt and remains managed after its remainder is canceled.

For `DEP-DR-BASE-1`, one submitted intent consumes the candidate's entry opportunity even if the order is conclusively rejected or unfilled. This conservative research rule avoids repeated opportunistic retries; transport-level recovery of the same command is not another entry. Later first-entry signals or post-exit re-entry are disabled for this event in version 1. Broker outage/rejection rates therefore affect reported opportunity capture rather than being erased from the denominator.

<a id="dep-q21"></a>

## DEP-Q21 — How should volume and range contraction be used?

The primary confirmation requires 1.5× the prior 20-session median **share volume** after the full session completes. Turnover and liquidity are separate features. This avoids comparing 10:00 cumulative volume with a full-day baseline. It does not establish that the chosen threshold adds economic value.

Record base average true range, prior-ten-session average true range, base volume versus baseline, spread and traded value. **No contraction threshold is a baseline gate**. Compare price-only confirmation and volume-confirmed confirmation with the same events and remaining rules. Register any future contraction filter before independent evaluation. The local sources disagree on the importance of RVOL; preserve the comparison rather than representing either view as proven.

<a id="dep-q22"></a>

## DEP-Q22 — Must the stop be selected before the entry?

Yes. Freeze the structure interval, BL, buffer, S, Emax, intended quantity and management package in the signal/order proposal. The risk engine evaluates the worst permitted fill Emax, not an optimistic quote midpoint.

An entry's stop belongs to the structure being traded. DR-BASE-1 uses the **base low**, not an automatic eventual entry-day low, fixed 2% stop or distant original event low. The E0 low is an eligibility floor for this continuation, not a substitute stop. All variants must keep these concepts separate. A revised structure after a stop-out is a new attempt under another enabled policy, not an edit to the old trade.

<a id="dep-q23"></a>

## DEP-Q23 — How do we rank simultaneous candidates?

First eliminate failed/unknown mandatory gates and calculate quantity-dependent feasibility. Use the [shared ranker](../04-rules-and-playbooks.md), with explicit unknown handling and stable event/listing-ID tie-breaks. Allocate feasible candidates sequentially under one account transaction/fenced writer, rechecking capacity after every reservation.

For the first DR-only release there is no competition with enabled Day-0 variants. If Day-0 or FT is later enabled, use the same account/issuer/theme ledger; never give every scanner its own independent capital allowance. A smallest-stop preference is an experiment, not a substitute for the shared capacity/risk ordering. DP06 specifies any delayed-specific ranking changes.

<a id="dep-q24"></a>

## DEP-Q24 — What must be on the final entry checklist?

The review tile must show: authenticated event and available revision; E0/t dates and bucket calculation; five base bars and BH/BL; SMA/ATR/volume/CLV values; all gate outcomes; T/S/Emax; signal/entry expiry; current quote age, spread and capacity; quantity and planned/stressed INR loss; event/issuer/theme/account exposure; selected management; valid protection route; and all unresolved requirements.

Use `RESEARCH_SIGNAL`, `REVIEW_REQUIRED`, `EXECUTABLE_PROPOSAL`, `WORKING`, `PART_FILLED`, `OPEN` and incident states explicitly. A green chart marker is not an order authorization. Store the displayed snapshot with the decision, including human review time. Required fields that are unavailable must visibly prevent an executable proposal.
