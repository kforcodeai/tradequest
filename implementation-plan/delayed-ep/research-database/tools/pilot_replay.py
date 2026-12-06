"""Restricted daily episode replay, pure Python; no broker or order routing.

Consumes completed daily OHLC and an explicit profile. Bar-level simulated stop
fills are assumptions, not recovered intraday executions. Selected examples are
illustrative and cannot validate a strategy.
"""
from __future__ import annotations
import math


def replay(seed, bars, profile, dividends=None, split_dates=None):
    dividends = dividends or {}
    split_dates = split_dates or set()
    rows = sorted(bars, key=lambda x: x["date"])
    result = {"event_id": seed["id"], "symbol": seed["symbol"], "event_date": seed["event_date"],
              "profile_id": profile["profile_id"], "classification": "DATA_MISSING", "trace": [],
              "trades": [], "base_count": 0, "quality_flags": [], "bars": rows}
    indices = [i for i, b in enumerate(rows) if b["date"] > seed["event_date"]]
    if not indices or indices[0] == 0:
        result["reason"] = "MISSING_RESPONSE_OR_PRE_EVENT_REFERENCE"
        return result
    d0 = indices[0]
    response = rows[d0]
    reference = rows[d0 - 1]
    result.update(response_date=response["date"], response_return=response["close"] / reference["close"] - 1,
                  opening_gap=response["open"] / reference["close"] - 1)
    if max(result["response_return"], result["opening_gap"]) < profile["positive_response"]["minimum_close_return_or_open_gap"]:
        result.update(classification="NO_SETUP", reason="INITIAL_RESPONSE_BELOW_PILOT_GATE")
        return result
    slip = profile["cost_model"]["adverse_slippage_bps_per_fill"] / 10000
    fee = profile["cost_model"]["charge_proxy_bps_per_side"] / 10000
    buffer = profile["stop"]["buffer_fraction"]
    base_n = profile["base"]["completed_sessions"]
    first = d0 + profile["confirmation"]["earliest_session_offset_from_response"]
    last = d0 + profile["confirmation"]["last_session_offset_from_response"]
    full_window = last < len(rows)
    for i in range(first, min(last, len(rows)-1) + 1):
        base = rows[i - base_n:i]
        high = max(b["high"] for b in base)
        low = min(b["low"] for b in base)
        depth = high / low - 1
        if depth > profile["base"]["maximum_high_low_depth"]:
            continue
        result["base_count"] += 1
        result["trace"].append({"date": rows[i]["date"], "kind": "WATCH", "base_high": high, "base_low": low,
                                "base_depth": depth, "close": rows[i]["close"], "base_dates": [b["date"] for b in base]})
        if rows[i]["close"] <= high:
            continue
        if i + 1 >= len(rows):
            result.update(reason="MISSING_NEXT_OPEN")
            return result
        entry_i = i + 1
        entry = rows[entry_i]
        fill = entry["open"] * (1 + slip)
        stop = low * (1 - buffer)
        bound = rows[i]["close"] * (1 + profile["entry"]["maximum_fill_above_confirmation_close"])
        result.update(confirmation_date=rows[i]["date"], base_high=high, base_low=low, base_depth=depth,
                      base_dates=[b["date"] for b in base], entry_candidate_date=entry["date"],
                      proposed_entry=fill, maximum_fill=bound, initial_stop=stop)
        if fill > bound:
            result.update(classification="BLOCKED", reason="NEXT_OPEN_EXCEEDS_MAXIMUM_FILL")
            return result
        if fill <= stop or (fill - stop) / fill > profile["entry"]["maximum_initial_stop_fraction"]:
            result.update(classification="BLOCKED", reason="STRUCTURAL_STOP_WIDTH_OR_INVALIDATION")
            return result
        qty = math.floor(min(profile["research_sizing"]["initial_risk_budget_inr"] / (fill - stop),
                             profile["research_sizing"]["max_notional_inr"] / (fill * (1 + fee))))
        if qty < 1:
            result.update(classification="BLOCKED", reason="SIZE_ROUNDS_TO_ZERO")
            return result
        risk = qty * (fill - stop)
        position = {"entry_date": entry["date"], "entry": fill, "qty": qty, "initial_stop": stop,
                    "initial_risk_inr": risk, "entry_charge": qty * fill * fee}
        result["trades"].append(position)
        result["trace"].append({"date": rows[i]["date"], "kind": "ENTER", "next_date": entry["date"],
                                "entry": fill, "stop": stop, "qty": qty, "base_dates": result["base_dates"]})
        cash_dividends = 0.0
        max_high = fill
        min_low = fill
        exit_i = None
        reason = None
        exit_price = None
        for j in range(entry_i, len(rows)):
            b = rows[j]
            if b["date"] in split_dates:
                result.update(classification="DATA_MISSING", reason="SPLIT_ACTION_RECONCILIATION_REQUIRED")
                return result
            # Held from preceding close: ex-date entitlement; not settled cash.
            if j > entry_i:
                cash_dividends += qty * dividends.get(b["date"], 0)
            holding_sessions = j - entry_i
            if holding_sessions >= profile["exit"]["maximum_completed_holding_sessions"]:
                exit_price, exit_i, reason = b["open"] * (1 - slip), j, "TIME_EXIT_NEXT_OPEN"
                break
            if b["low"] <= stop:
                ref = b["open"] if b["open"] <= stop else stop
                exit_price, exit_i, reason = ref * (1 - slip), j, "STOP_GAP_OPEN" if b["open"] <= stop else "STOP_BAR_MODEL"
                # Do not count a later high after a possible intrabar stop exit.
                max_high = max(max_high, b["open"])
                min_low = min(min_low, ref)
                break
            max_high = max(max_high, b["high"])
            min_low = min(min_low, b["low"])
            complete = j - entry_i + 1
            if complete >= profile["trail"]["minimum_completed_holding_sessions"]:
                new_stop = max(stop, min(x["low"] for x in rows[j-base_n+1:j+1]) * (1 - buffer))
                if new_stop > stop:
                    result["trace"].append({"date": b["date"], "kind": "TRAIL", "old_stop": stop,
                                            "new_stop": new_stop, "effective_next_session": True})
                    stop = new_stop
        if exit_i is None:
            result.update(classification="CENSORED", reason="OPEN_AT_END_OF_OBSERVED_HISTORY")
            return result
        exit_charge = qty * exit_price * fee + profile["cost_model"]["additional_exit_charge_inr"]
        gross = qty * (exit_price - fill)
        net = gross + cash_dividends - position["entry_charge"] - exit_charge
        position.update(exit_date=rows[exit_i]["date"], exit=exit_price, exit_reason=reason,
                        exit_charge=exit_charge, gross_pnl_inr=gross, dividend_receivable_inr=cash_dividends,
                        net_pnl_proxy_inr=net, net_r=net / risk, stop_at_exit=stop,
                        mfe_r_known_lower_bound=(max_high-fill)*qty/risk, mae_r_known=(min_low-fill)*qty/risk,
                        held_sessions=exit_i-entry_i+1)
        result["trace"].append({"date": rows[exit_i]["date"], "kind": "EXIT", "reason": reason,
                                "exit": exit_price, "timing_precision": "OPEN" if reason != "STOP_BAR_MODEL" else "DAILY_BAR_ONLY"})
        result.update(classification="WINNER" if net > 0 else "LOSER" if net < 0 else "BREAKEVEN", reason=reason)
        return result
    if not full_window:
        result.update(classification="DATA_MISSING", reason="INCOMPLETE_ENTRY_WINDOW")
        return result
    result.update(classification="NON_TRIGGER" if result["base_count"] else "NO_SETUP",
                  reason="NO_CLOSE_CONFIRMATION_BEFORE_EXPIRY" if result["base_count"] else "NO_BASE_WITHIN_DEPTH_LIMIT")
    return result


def ambiguous_sequence(seed, bars, profile):
    """Find an actual daily bar that cannot order a hypothetical trigger/stop."""
    rows = sorted(bars, key=lambda b: b["date"])
    response = next((i for i, b in enumerate(rows) if b["date"] > seed["event_date"]), None)
    if response is None:
        return None
    for i in range(response + 4, min(len(rows), response + 16)):
        base = rows[i-3:i]
        high = max(b["high"] for b in base)
        low = min(b["low"] for b in base)
        if high / low - 1 > profile["base"]["maximum_high_low_depth"]:
            continue
        trigger = high * (1 + profile["stop"]["buffer_fraction"])
        stop = low * (1 - profile["stop"]["buffer_fraction"])
        b = rows[i]
        # Open strictly between levels: both touch orders are genuinely ambiguous.
        if stop < b["open"] < trigger and b["high"] >= trigger and b["low"] <= stop:
            return {"event_id": seed["id"], "symbol": seed["symbol"], "event_date": seed["event_date"],
                    "profile_id": profile["missing_data_case_protocol"]["profile_id"], "date": b["date"],
                    "hypothetical_trigger": trigger, "hypothetical_stop": stop, "bar": b,
                    "base_dates": [x["date"] for x in base], "classification": "DATA_MISSING",
                    "reason": "INTRADAY_TRIGGER_STOP_SEQUENCE_UNRESOLVED", "trades": [], "trace": [], "bars": rows}
    return None
