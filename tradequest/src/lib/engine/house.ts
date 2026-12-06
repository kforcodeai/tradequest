import type { Bar, DayScenario } from '../types'
import { HOUSE } from '../playbook'
import { ceilTick, floorTick, TICK } from '../format'
import { costs, sizeFor } from './sizing'
import { checkBuy } from './orders'

export interface Setup {
  /** Index of the bar that completed the setup; the order works from the next bar. */
  idx: number
  trigger: number
  maxEntry: number
  stop: number
  stopPct: number
  kind: 'pause' | 'red_first'
}

export type GhostStatus = 'filled' | 'missed' | 'no_setup' | 'no_fill' | 'skipped'

export interface GhostTrade {
  name: string
  status: GhostStatus
  reason: string
  setup?: Setup
  entryIdx?: number
  entry?: number
  qty?: number
  stopInit?: number
  exitIdx?: number
  exit?: number
  exitReason?: 'stop' | 'trail' | 'close'
  stops?: { idx: number; stop: number }[]
  R0?: number
  pnl?: number
  r?: number
}

const PAUSE_NEAR_HIGH = 0.012
const PAUSE_MAX_RANGE = 0.008

/** Setup detector state, advanced one completed bar at a time. */
export class SetupScanner {
  private runHigh = -Infinity
  private pause: number[] = []
  constructor(private bars: Bar[]) {}

  reset(fromIdx: number) {
    this.runHigh = Math.max(...this.bars.slice(0, fromIdx + 1).map((b) => b.h))
    this.pause = []
  }

  /** Feed bar i (now complete). Returns a setup if one is ready. */
  feed(i: number): Setup | null {
    const b = this.bars[i]
    if (i === 0) {
      this.runHigh = b.h
      if (b.c < b.o) {
        const s = make(b.h, b.l, 0, 'red_first')
        if (s) return s
      }
      return null
    }
    if (b.h > this.runHigh) {
      this.runHigh = b.h
      this.pause = []
      return null
    }
    const nearHigh = (this.runHigh - b.l) / this.runHigh <= PAUSE_NEAR_HIGH
    const tight = (b.h - b.l) / this.runHigh <= PAUSE_MAX_RANGE
    if (nearHigh && tight) this.pause.push(i)
    else this.pause = []
    if (this.pause.length >= 1) {
      const low = Math.min(...this.pause.map((j) => this.bars[j].l))
      return make(this.runHigh, low, i, 'pause')
    }
    return null
  }
}

function make(high: number, low: number, idx: number, kind: Setup['kind']): Setup | null {
  const trigger = ceilTick(high + TICK)
  const stop = floorTick(low - TICK)
  const maxEntry = ceilTick(trigger * (1 + HOUSE.maxEntryBuffer))
  const stopPct = (maxEntry - stop) / maxEntry
  if (stopPct > HOUSE.maxStopPct) return null
  return { idx, trigger, maxEntry, stop, stopPct, kind }
}

/** Is bar i a pause near the high, judged with bars 0..i only? */
export function isPauseBar(bars: Bar[], i: number): boolean {
  if (i <= 0) return false
  const runHigh = Math.max(...bars.slice(0, i).map((b) => b.h))
  const b = bars[i]
  if (b.h > runHigh) return false
  return (runHigh - b.l) / runHigh <= PAUSE_NEAR_HIGH && (b.h - b.l) / runHigh <= PAUSE_MAX_RANGE
}

export interface ManageResult {
  exitIdx: number
  exit: number
  reason: 'stop' | 'trail' | 'close'
  stops: { idx: number; stop: number }[]
}

/**
 * House management after a fill on bar f: SL-M stop, raised only after a pullback of 2+ bars
 * is reclaimed by a new high. Day trades exit at the 15:20 close.
 */
export function manageHouse(bars: Bar[], f: number, entry: number, stop0: number, mode: 'reclaim' | 'none' | { beAtR: number } = 'reclaim'): ManageResult {
  let stop = stop0
  const stops = [{ idx: f, stop }]
  const fb = bars[f]
  if (fb.l <= stop) return { exitIdx: f, exit: stop, reason: 'stop', stops }
  let swingHigh = Math.max(fb.h, entry)
  let pull = 0
  let pbLow = Infinity
  const risk = entry - stop0
  for (let m = f + 1; m < bars.length; m++) {
    const b = bars[m]
    if (b.o <= stop) return { exitIdx: m, exit: b.o, reason: stop > stop0 ? 'trail' : 'stop', stops }
    if (b.l <= stop) return { exitIdx: m, exit: stop, reason: stop > stop0 ? 'trail' : 'stop', stops }
    if (m >= HOUSE.squareOffIdx) return { exitIdx: m, exit: b.c, reason: 'close', stops }
    if (mode === 'reclaim') {
      if (b.h > swingHigh) {
        if (pull >= 2 && pbLow - TICK > stop) {
          stop = floorTick(pbLow - TICK)
          stops.push({ idx: m, stop })
        }
        swingHigh = b.h
        pull = 0
        pbLow = Infinity
      } else {
        pull++
        pbLow = Math.min(pbLow, b.l)
      }
    } else if (typeof mode === 'object') {
      if (stop < entry && b.h >= entry + risk * mode.beAtR) {
        stop = ceilTick(entry + TICK)
        stops.push({ idx: m, stop })
      }
    }
  }
  const last = bars.length - 1
  return { exitIdx: last, exit: bars[last].c, reason: 'close', stops }
}

/** The stop level the house trail rule would allow by bar `upto`, for a fill on bar f. */
export function trailAt(bars: Bar[], f: number, entry: number, stop0: number, upto: number): number {
  let stop = stop0
  let swingHigh = Math.max(bars[f].h, entry)
  let pull = 0
  let pbLow = Infinity
  for (let m = f + 1; m <= upto && m < bars.length; m++) {
    const b = bars[m]
    if (b.h > swingHigh) {
      if (pull >= 2 && pbLow - TICK > stop) stop = floorTick(pbLow - TICK)
      swingHigh = b.h
      pull = 0
      pbLow = Infinity
    } else {
      pull++
      pbLow = Math.min(pbLow, b.l)
    }
  }
  return stop
}

/** The house playbook, played on the same bars the player saw. */
export function runHouse(sc: DayScenario): GhostTrade {
  const name = 'House playbook'
  if (!sc.stockValid) {
    return { name, status: 'skipped', reason: `Skipped at 9:08: ${sc.stockIssues[0] ?? 'fails the screen'}.` }
  }
  const bars = sc.intraday
  const scan = new SetupScanner(bars)
  let armed: Setup | null = null
  let everArmed: Setup | null = null
  let triggered = false
  for (let i = 0; i < Math.min(bars.length, HOUSE.triggerWindow + 1); i++) {
    const b = bars[i]
    if (armed) {
      const chk = checkBuy({ trigger: armed.trigger, maxEntry: armed.maxEntry, triggered }, b)
      triggered = chk.triggered
      if (chk.filled) return finish(name, sc, armed, i, chk.price!)
      if (!triggered && b.l <= armed.stop) {
        armed = null
        scan.reset(i)
        continue
      }
    }
    if (!armed && i < HOUSE.setupWindow) {
      const s = scan.feed(i)
      if (s) {
        armed = s
        everArmed = s
        triggered = false
      }
    } else if (!armed) {
      break
    }
  }
  if (armed && triggered) {
    return { name, status: 'missed', reason: 'Price jumped past the maximum entry and never came back. Missed is missed.', setup: armed }
  }
  if (everArmed) {
    return { name, status: 'no_fill', reason: 'The order never triggered before 9:30, so it was cancelled.', setup: everArmed }
  }
  return { name, status: 'no_setup', reason: 'No pause near the high formed in the first 10 minutes. No anchor, no trade.' }
}

function finish(name: string, sc: DayScenario, setup: Setup, f: number, entry: number): GhostTrade {
  const sz = sizeFor(setup.maxEntry, setup.stop)
  const m = manageHouse(sc.intraday, f, entry, setup.stop)
  const qty = sz.q
  const gross = (m.exit - entry) * qty
  const pnl = gross - costs(qty, entry, m.exit)
  const R0 = Math.max(qty * (entry - setup.stop), 1)
  return {
    name,
    status: 'filled',
    reason: setup.kind === 'red_first' ? 'Buy-stop above the red first bar.' : 'Buy-stop above the high after a pause.',
    setup,
    entryIdx: f,
    entry,
    qty,
    stopInit: setup.stop,
    exitIdx: m.exitIdx,
    exit: m.exit,
    exitReason: m.reason,
    stops: m.stops,
    R0,
    pnl,
    r: pnl / R0,
  }
}

/** The "other reasonable choice": buy at the 9:15 open with a 2% stop, same management. */
export function runOpenBuyer(sc: DayScenario): GhostTrade {
  const bars = sc.intraday
  const entry = bars[0].o
  const stop = floorTick(entry * (1 - HOUSE.maxStopPct))
  const sz = sizeFor(entry, stop)
  const m = manageHouse(bars, 0, entry, stop)
  const pnl = (m.exit - entry) * sz.q - costs(sz.q, entry, m.exit)
  const R0 = Math.max(sz.q * (entry - stop), 1)
  return {
    name: 'Open buyer',
    status: 'filled',
    reason: 'Bought at the 9:15 open with a 2% stop: anticipation instead of confirmation.',
    entryIdx: 0,
    entry,
    qty: sz.q,
    stopInit: stop,
    exitIdx: m.exitIdx,
    exit: m.exit,
    exitReason: m.reason,
    stops: m.stops,
    R0,
    pnl,
    r: pnl / R0,
  }
}
