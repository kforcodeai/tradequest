import type { Bar, DayScenario } from '../types'
import { HOUSE, RISK_BUDGET } from '../playbook'
import { floorTick } from '../format'
import { checkBuy, checkStop, type StopType } from './orders'
import { costs, plannedRisk, sizeFor } from './sizing'
import { isPauseBar } from './house'

export type Objective = 'day' | 'carry'

export interface OrderInput {
  trigger: number
  maxEntry: number
  stop: number | null
  stopType: StopType
  qty: number
  objective: Objective
}

export interface WorkingOrder extends OrderInput {
  armedAt: number
  triggered: boolean
  R0: number
}

export interface Position {
  qty: number
  avg: number
  entry: number
  entryIdx: number
  stop: number | null
  initialStop: number | null
  stopType: StopType
  restingStop: boolean
  objective: Objective
  R0: number
  plan: OrderInput
  attempt: number
}

export type ExitReason = 'stop' | 'manual' | 'squareoff' | 'carry' | 'gap'

export interface ClosedTrade {
  attempt: number
  qty: number
  entry: number
  entryIdx: number
  exit: number
  exitIdx: number
  reason: ExitReason
  pnl: number
  R0: number
  r: number
  plan: OrderInput
  initialStop: number | null
}

export interface ArmSnapshot {
  lastIdx: number
  lastClose: number
  anchored: boolean
  setupLow: number
  stopPct: number | null
  qMax: number
}

export type SimEvent =
  | { type: 'arm'; idx: number; order: OrderInput; snap: ArmSnapshot }
  | { type: 'modify'; idx: number; order: OrderInput; snap: ArmSnapshot }
  | { type: 'cancel'; idx: number }
  | { type: 'fill'; idx: number; price: number; qty: number; attempt: number }
  | { type: 'exit'; idx: number; price: number; reason: ExitReason; pnl: number }
  | { type: 'stop_change'; idx: number; from: number | null; to: number | null; entry: number; fillIdx: number }
  | { type: 'exit_request'; idx: number; unrealized: number }
  | { type: 'add'; idx: number; price: number; qty: number; avgBefore: number }
  | { type: 'carry'; idx: number; on: boolean; unrealized: number; objective: Objective }
  | { type: 'sl_skip'; idx: number; stop: number; limit: number; open: number }
  | { type: 'pass'; idx: number }

export interface SimState {
  revealed: number
  order: WorkingOrder | null
  position: Position | null
  attempts: number
  trades: ClosedTrade[]
  events: SimEvent[]
  pendingExit: boolean
  pendingAdd: number
  carry: boolean
  done: boolean
}

export function initSim(): SimState {
  return {
    revealed: 0,
    order: null,
    position: null,
    attempts: 0,
    trades: [],
    events: [],
    pendingExit: false,
    pendingAdd: 0,
    carry: false,
    done: false,
  }
}

function clone(s: SimState): SimState {
  return {
    ...s,
    order: s.order ? { ...s.order } : null,
    position: s.position ? { ...s.position } : null,
    trades: s.trades.slice(),
    events: s.events.slice(),
  }
}

export function lastIdx(s: SimState): number {
  return s.revealed - 1
}

export function unrealized(s: SimState, sc: DayScenario): number {
  if (!s.position || s.revealed === 0) return 0
  const px = sc.intraday[s.revealed - 1].c
  return (px - s.position.avg) * s.position.qty
}

/** Entry anchored to a pause near the high, or to a red first bar? */
export function anchorInfo(bars: Bar[], li: number, trigger: number): { anchored: boolean; setupLow: number } {
  if (li < 0) return { anchored: false, setupLow: NaN }
  const hiSoFar = Math.max(...bars.slice(0, li + 1).map((b) => b.h))
  if (li === 0) {
    const b = bars[0]
    const red = b.c < b.o
    return { anchored: red && trigger >= b.h && trigger <= b.h * 1.006, setupLow: b.l }
  }
  const recent = [li, li - 1].filter((j) => j >= 1 && isPauseBar(bars, j))
  if (recent.length) {
    const lows = recent.map((j) => bars[j].l)
    const ok = trigger >= hiSoFar && trigger <= hiSoFar * 1.006
    return { anchored: ok, setupLow: Math.min(...lows) }
  }
  return { anchored: false, setupLow: Math.min(bars[li].l, bars[Math.max(0, li - 1)].l) }
}

function snapshot(sc: DayScenario, s: SimState, o: OrderInput): ArmSnapshot {
  const li = lastIdx(s)
  const a = anchorInfo(sc.intraday, li, o.trigger)
  return {
    lastIdx: li,
    lastClose: sc.intraday[li].c,
    anchored: a.anchored,
    setupLow: a.setupLow,
    stopPct: o.stop === null ? null : (o.maxEntry - o.stop) / o.maxEntry,
    qMax: o.stop === null ? 0 : sizeFor(o.maxEntry, o.stop).q,
  }
}

export function canArm(s: SimState): boolean {
  return !s.done && s.revealed >= 1 && !s.position && !s.order && s.attempts < HOUSE.maxAttempts && s.revealed <= HOUSE.squareOffIdx
}

export function arm(s0: SimState, sc: DayScenario, o: OrderInput): SimState {
  if (!canArm(s0)) return s0
  const s = clone(s0)
  const R0 = o.stop === null ? RISK_BUDGET : plannedRisk(o.qty, o.maxEntry, o.stop)
  s.order = { ...o, armedAt: lastIdx(s), triggered: false, R0 }
  s.events.push({ type: 'arm', idx: lastIdx(s), order: { ...o }, snap: snapshot(sc, s, o) })
  return s
}

export function modify(s0: SimState, sc: DayScenario, o: OrderInput): SimState {
  if (!s0.order) return s0
  const s = clone(s0)
  const R0 = o.stop === null ? RISK_BUDGET : plannedRisk(o.qty, o.maxEntry, o.stop)
  s.order = { ...o, armedAt: lastIdx(s), triggered: false, R0 }
  s.events.push({ type: 'modify', idx: lastIdx(s), order: { ...o }, snap: snapshot(sc, s, o) })
  return s
}

export function cancel(s0: SimState): SimState {
  if (!s0.order) return s0
  const s = clone(s0)
  s.order = null
  s.events.push({ type: 'cancel', idx: lastIdx(s) })
  return s
}

export function setStop(s0: SimState, to: number | null): SimState {
  if (!s0.position) return s0
  const s = clone(s0)
  const p = s.position!
  s.events.push({ type: 'stop_change', idx: lastIdx(s), from: p.stop, to, entry: p.entry, fillIdx: p.entryIdx })
  p.stop = to
  p.restingStop = false
  return s
}

export function requestExit(s0: SimState, sc: DayScenario): SimState {
  if (!s0.position || s0.pendingExit) return s0
  const s = clone(s0)
  s.pendingExit = true
  s.events.push({ type: 'exit_request', idx: lastIdx(s), unrealized: unrealized(s, sc) })
  return s
}

export function requestAdd(s0: SimState, qty: number): SimState {
  if (!s0.position || qty <= 0) return s0
  const s = clone(s0)
  s.pendingAdd += qty
  return s
}

export function setCarry(s0: SimState, sc: DayScenario, on: boolean): SimState {
  if (!s0.position) return s0
  const s = clone(s0)
  s.carry = on
  s.events.push({ type: 'carry', idx: lastIdx(s), on, unrealized: unrealized(s, sc), objective: s.position!.objective })
  return s
}

export function pass(s0: SimState): SimState {
  if (s0.position) return s0
  const s = clone(s0)
  s.order = null
  s.done = true
  s.events.push({ type: 'pass', idx: lastIdx(s) })
  return s
}

function closePos(s: SimState, price: number, idx: number, reason: ExitReason) {
  const p = s.position!
  const pnl = (price - p.avg) * p.qty - costs(p.qty, p.avg, price)
  s.trades.push({
    attempt: p.attempt,
    qty: p.qty,
    entry: p.avg,
    entryIdx: p.entryIdx,
    exit: price,
    exitIdx: idx,
    reason,
    pnl,
    R0: p.R0,
    r: pnl / p.R0,
    plan: p.plan,
    initialStop: p.initialStop,
  })
  s.events.push({ type: 'exit', idx, price, reason, pnl })
  s.position = null
  s.pendingExit = false
  s.pendingAdd = 0
}

/** Reveal the next bar and settle every order against it. */
export function step(s0: SimState, sc: DayScenario): SimState {
  if (s0.done) return s0
  const s = clone(s0)
  const i = s.revealed
  const bars = sc.intraday
  if (i > HOUSE.lastIdx) {
    s.done = true
    return s
  }
  const bar = bars[i]

  if (s.position && s.pendingExit) closePos(s, bar.o, i, 'manual')
  if (s.position && s.pendingAdd > 0) {
    const p = s.position
    s.events.push({ type: 'add', idx: i, price: bar.o, qty: s.pendingAdd, avgBefore: p.avg })
    p.avg = (p.avg * p.qty + bar.o * s.pendingAdd) / (p.qty + s.pendingAdd)
    p.qty += s.pendingAdd
    s.pendingAdd = 0
  }

  let filledNow = false
  if (s.order && !s.position) {
    const o = s.order
    const chk = checkBuy(o, bar)
    o.triggered = chk.triggered
    if (chk.filled) {
      s.attempts += 1
      s.position = {
        qty: o.qty,
        avg: chk.price!,
        entry: chk.price!,
        entryIdx: i,
        stop: o.stop,
        initialStop: o.stop,
        stopType: o.stopType,
        restingStop: false,
        objective: o.objective,
        // R is frozen at the fill: a full stop-out is −1R before slippage and costs.
        R0: o.stop === null ? RISK_BUDGET : Math.max(o.qty * (chk.price! - o.stop), o.qty * chk.price! * 0.001),
        plan: { trigger: o.trigger, maxEntry: o.maxEntry, stop: o.stop, stopType: o.stopType, qty: o.qty, objective: o.objective },
        attempt: s.attempts,
      }
      s.order = null
      filledNow = true
      s.events.push({ type: 'fill', idx: i, price: chk.price!, qty: o.qty, attempt: s.attempts })
    }
  }

  if (s.position && s.position.stop !== null) {
    const p = s.position
    const stop = p.stop!
    const limit = floorTick(stop * (1 - HOUSE.stopLimitGap))
    if (filledNow) {
      if (bar.l <= stop) closePos(s, stop, i, 'stop')
    } else {
      const chk = checkStop(stop, p.stopType, limit, bar, p.restingStop)
      if (chk.skipped && !p.restingStop) {
        p.restingStop = true
        s.events.push({ type: 'sl_skip', idx: i, stop, limit, open: bar.o })
      }
      if (chk.hit) closePos(s, chk.price!, i, 'stop')
    }
  }

  if (i >= HOUSE.squareOffIdx) {
    if (s.order) {
      s.order = null
    }
    if (s.position && !s.carry && i === HOUSE.squareOffIdx) closePos(s, bar.c, i, 'squareoff')
  }

  s.revealed = i + 1

  if (s.revealed > HOUSE.lastIdx || (i >= HOUSE.squareOffIdx && !s.position)) {
    if (s.position) {
      const p = s.position
      const px = sc.nextOpen
      const gapped = p.stop !== null && px <= p.stop
      closePos(s, px, HOUSE.lastIdx + 1, gapped ? 'gap' : 'carry')
    }
    s.done = true
  }
  return s
}

export function stepN(s: SimState, sc: DayScenario, n: number): SimState {
  let cur = s
  for (let k = 0; k < n && !cur.done; k++) cur = step(cur, sc)
  return cur
}

/** Run until something happens: a fill, an exit, a skipped stop — or `cap` bars pass. */
export function stepToEvent(s: SimState, sc: DayScenario, cap = 30): SimState {
  let cur = s
  const before = s.events.length
  for (let k = 0; k < cap && !cur.done; k++) {
    cur = step(cur, sc)
    const fresh = cur.events.slice(before)
    if (fresh.some((e) => e.type === 'fill' || e.type === 'exit' || e.type === 'sl_skip')) break
  }
  return cur
}

export function stepToIdx(s: SimState, sc: DayScenario, idx: number): SimState {
  let cur = s
  while (!cur.done && cur.revealed <= idx) cur = step(cur, sc)
  return cur
}
