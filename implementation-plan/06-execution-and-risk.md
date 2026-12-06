# Risk allocation, order lifecycle and exposure

This specifies a future adapter and simulator. No live connection or trade is part of this planning task. The [agent contract](../answers/agent-contract.md) controls; remaining account choices are D10, D19 and D25–D30.

## Account state and allocation

Maintain separate marked NAV, cash, settlement-available cash, broker buying power, tax/charge reserve, reserved entry cash, settled/unsettled/blocked holdings, working entries/exits and planned/stressed loss. Import manual/external activity. Broker buying power is not proof of delivery funding.

For each long candidate, require finite positive price data, valid tick/lot, `maximum_fill E > invalidation S`, adverse exit allowance `g >= 0`, and an effective cost function:

```text
planned_loss(q) = q * (E - S + g) + round_trip_costs(q)
purchase_need(q) = q * E + entry_costs(q)
```

Calculate the largest permitted lot-aligned integer quantity satisfying attempt risk, remaining event allowance, cash, issuer/theme notional, portfolio planned loss, joint stress and executable/liquidation capacity. Use monotonic search only where every constraint/cost function is proved monotonic; otherwise evaluate valid breakpoints/quantities. Check the final quantity independently. Round trigger/limit/stop to valid ticks in the direction that preserves hard limits and solve again.

Proposed event accounting: `remaining_event_allowance = frozen_budget - cumulative_realized_losses_and_charges - reserved_risk - open_planned_risk`, with nonnegative-loss convention and gains not replenishing allowance unless explicitly selected. Define exactly how realized P&L, estimated open-trade costs and eventual actual fees avoid double counting. When entry fills, transfer its reservation to open exposure and remaining working-order reservation atomically. A stop reduction frees only the chosen planned-risk metric after broker confirmation; it does not remove stressed exposure.

Original attempt `R0_rupees` needs a fixed partial-fill convention: finalize once the entry campaign ends (filled/cancelled) from its initial protection/cost plan; display a provisional denominator before that. Preserve the original authorized budget separately. Subsequent stop moves and adds do not rescale historical R. Event and account results remain in rupees independently of per-attempt R.

## Transaction boundary

```text
begin transaction
  lock account allocation row; lock event/issuer rows in fixed order
  read latest reconciled account version and relevant reservations
  validate health, session, policy and signal snapshot/expiry
  recompute quantity and all constraints
  insert unique intent and reservation; increment account version
  insert outbox dispatch event
commit
```

The dispatcher rechecks expiry and required external freshness before sending. If invalid and definitely unsent, mark abandoned and release resources transactionally. If sending may have happened, enter unknown state and retain the reservation. Do not perform the broker call inside a DB transaction that may retry.

## Broker adapter contract

Required capabilities: authenticate/refresh; list instruments; fetch positions, holdings, cash, orders, trades and conditional triggers; submit/modify/cancel where supported; subscribe to updates; query by broker order ID and correlate local intent. Persist native payloads with sensitive fields redacted from ordinary logs. Make session/product/capability differences explicit.

Kite documentation confirms that placement is not execution and that its order book is transient for the day. Therefore archive our own events and reconcile trades, rather than reconstructing a past attempt from a later positions screen. This is a design inference for the candidate adapter. [Kite orders](https://kite.trade/docs/connect/v3/orders/). GTT is a separately managed trigger resource; its status is not a completed exit. [Kite GTT](https://kite.trade/docs/connect/v3/gtt/).

## State transitions

| State / event | Required action | Resource and protection effect |
|---|---|---|
| Valid intent, definitely unsent | Dispatch once under fenced ownership | Reservation held |
| Broker accepted / exchange acknowledged | Save IDs and status; await fills | Do not create shares from acknowledgment |
| Timeout after possible send | `ORDER_STATE_UNKNOWN`; query order/trade history and correlate | Reservation retained; no blind retry |
| Explicit rejection with no fills | Record reason, reconcile and close attempt's unsent exposure | Release confirmed unused reservation |
| Partial fill | Deduplicate trade, update exact residual and working remainder | Protect confirmed quantity; adjust cash/risk transfers |
| Full fill | Finalize entry campaign and initial R0 convention | Confirm protection for entire residual exposure |
| Cancel requested | Await confirmation and reconcile trades | No capacity released merely on request |
| Cancel acknowledged with late fill | Incorporate fill and correct residual before declaring terminal state | Protection and retained resources follow actual exposure |
| Stop modification pending/rejected | Old verified stop remains the effective protection where still working | Do not book risk reduction until confirmed |
| Stop triggered, unfilled | Exit order working or incident; inspect executable route | Exposure remains; trigger is not P&L |
| Exit partial/full | Deduplicate sells; reconcile other exits and protective residual | Release only confirmed exited quantity; prevent over-selling |
| Session transition / day expiry | Query validity, execute declared supported replacement or exit branch | No assumed persistence through auction/overnight |
| Manual trade / unexplained holding | Import external exposure; discrepancy review | Freeze new risk until account state coherent |

If a timeout cannot be uniquely resolved by available broker identifiers/history, escalate and leave it unknown. A matching tag/price/time is evidence, not assumed server idempotency. Do not resend to improve availability at the cost of a possible duplicate.

## Protection and competing exits

Track `desired_stop`, `verified_working_protection`, `triggered_exit` and `confirmed_exit_qty` separately. After every fill, determine confirmed long residual, open entry remainder and all active sell/conditional quantities. A single coordinator serializes stop changes, discretionary exits, partials and emergency reduction for the same account/listing.

Prefer broker-supported modify/OCO/reduce-only semantics only if verified for this exact route. Otherwise declare a tested cancel/reconcile/replace protocol and its unavoidable exposure interval. Never assume cancellation succeeded before a competing sell. Do not place an additional full-size stop just because the first acknowledgement is delayed. If neither safe replacement nor emergency reduction can be established, inhibit new risk and escalate with actual residual exposure rather than claiming protection.

Protection latency is a measured engineering metric from confirmed fill receipt to verified valid protection. Proposed alerts are in [operations](08-operations.md); no arbitrary minutes of unprotected trading are permitted by the source examples. Broker-hosted protection reduces dependence on the application but does not promise liquidity or execution price.

## Management, adds and carry

Adds require new S8–S10 validation, per-tranche stop/risk, all issuer/event totals and current session capability. Do not raise a valid core stop solely to fit a proposed add. A partial long sale reduces inventory and realizes P&L; an independent short overlay needs a separate scope and is not implemented under long-cash assumptions.

S12 runs before a security-specific cutoff with a declared action if no exit can fill. Funding, settlement/sell authorization, upcoming events, multi-session locked markets and joint sector shocks all affect carry. A daily-close trigger becomes actionable after the close arrives; use the next actual execution opportunity. No backtest fills at a close it had to observe first.

Retain protection/management of old holdings when a new filing creates a linked catalyst. New-event budgets cannot erase old account exposure or be created repeatedly to evade issuer limits.

## Incident response priorities

1. Establish actual exposure and which orders are still valid; inhibit new risk.
2. Preserve verified risk-reducing orders, cancel/reconcile unwanted new entries when possible.
3. Restore protection or reduce verified residual under the declared broker/session route.
4. Escalate locked/halted/unreachable cases; continue valuation and monitoring without inventing fills.
5. Resume new risk only after account reconciliation, feed/session health and incident closure predicates pass.

Kill controls should distinguish `DISABLE_NEW_RISK`, `CANCEL_PENDING_ENTRIES`, `REDUCE_EXPOSURE` and `FLATTEN_WHEN_EXECUTABLE`. An unconditional cancel-all can remove the only stop. “Flatten” is an intent with remaining exposure, never a guarantee. Use tested emergency channels and record human action afterward if the normal service is unavailable.
