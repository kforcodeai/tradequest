import type { Bar } from '../types'
import { Rng } from '../rng'
import { roundTick, TICK } from '../format'

/** An explicit bar, as fractional offsets from a reference price. */
export interface Shape {
  o: number
  h: number
  l: number
  c: number
}

export type Leg =
  | {
      kind: 'path'
      n: number
      /** Total fractional move of the close over the leg. */
      to: number
      /** Per-bar noise (fraction of price). */
      vol?: number
      /** Wick size (fraction of price). */
      wick?: number
      /** <1 front-loads the move, >1 back-loads it. */
      ease?: number
      /** Keep every high below the high made before this leg (a pause). */
      noNewHigh?: boolean
      /** Keep every low above leg-start × (1 + floor). */
      floor?: number
      /** Force each bar to make a new high (a runaway). */
      newHighs?: boolean
    }
  | { kind: 'bars'; bars: Shape[]; /** Offsets from the day's open instead of the leg start. */ abs?: boolean }
  | { kind: 'lock'; n: number; price: number }

export interface IntradaySpec {
  open: number
  /** Explicit opening bars, offsets from the day's open. */
  first: Shape[]
  legs: Leg[]
  total?: number
}

function bridge(rng: Rng, n: number, sigma: number): number[] {
  const w = [0]
  for (let i = 1; i <= n; i++) w.push(w[i - 1] + rng.normal() * sigma)
  const end = w[n]
  return w.slice(1).map((x, i) => x - ((i + 1) / n) * end)
}

function fix(b: { o: number; h: number; l: number; c: number }, v: number): Bar {
  const o = roundTick(b.o)
  const c = roundTick(b.c)
  const h = Math.max(roundTick(b.h), o, c)
  const l = Math.min(roundTick(b.l), o, c)
  return { o, h, l, c, v: Math.max(1, Math.round(v)) }
}

export function genIntraday(seed: number | string, spec: IntradaySpec): Bar[] {
  const rng = new Rng(seed)
  const total = spec.total ?? 375
  const O = spec.open
  const bars: Bar[] = []
  const baseVol = 4000 + rng.next() * 6000

  const volFor = (i: number, move: number) => {
    const decay = 0.25 + 3.2 * Math.exp(-i / 9) + 0.6 * Math.exp(-(total - i) / 12)
    return baseVol * decay * (1 + Math.abs(move) * 180) * (0.7 + rng.next() * 0.6)
  }

  for (const s of spec.first) {
    const raw = { o: O * (1 + s.o), h: O * (1 + s.h), l: O * (1 + s.l), c: O * (1 + s.c) }
    bars.push(fix(raw, volFor(bars.length, s.c - s.o)))
  }

  const runHigh = () => bars.reduce((m, b) => Math.max(m, b.h), -Infinity)

  for (const leg of spec.legs) {
    if (bars.length >= total) break
    const start = bars.length ? bars[bars.length - 1].c : O
    if (leg.kind === 'bars') {
      const ref = leg.abs ? O : start
      for (const s of leg.bars) {
        if (bars.length >= total) break
        const raw = { o: ref * (1 + s.o), h: ref * (1 + s.h), l: ref * (1 + s.l), c: ref * (1 + s.c) }
        bars.push(fix(raw, volFor(bars.length, s.c - s.o)))
      }
      continue
    }
    if (leg.kind === 'lock') {
      for (let i = 0; i < leg.n && bars.length < total; i++) {
        const p = roundTick(leg.price)
        bars.push({ o: p, h: p, l: p, c: p, v: Math.round(baseVol * 0.08 * (0.5 + rng.next())) })
      }
      continue
    }
    const n = Math.min(leg.n, total - bars.length)
    if (n <= 0) continue
    const vol = leg.vol ?? 0.0012
    const wick = leg.wick ?? 0.0008
    const ease = leg.ease ?? 1
    const b = bridge(rng, n, vol)
    const cap = leg.noNewHigh ? runHigh() - TICK : Infinity
    const floorPx = leg.floor !== undefined ? start * (1 + leg.floor) : -Infinity
    let prev = start
    let hi = runHigh()
    for (let i = 0; i < n; i++) {
      const p = Math.pow((i + 1) / n, ease)
      let c = start * (1 + leg.to * p) * (1 + b[i])
      let o = prev * (1 + rng.normal() * 0.00025)
      let h = Math.max(o, c) * (1 + Math.abs(rng.normal()) * wick)
      let l = Math.min(o, c) * (1 - Math.abs(rng.normal()) * wick)
      if (leg.newHighs) {
        const need = hi + TICK * (2 + Math.floor(rng.next() * 6))
        if (h < need) {
          const lift = need - h
          h += lift
          c = Math.max(c, h - Math.abs(rng.normal()) * wick * h * 0.6)
        }
        l = Math.max(l, Math.min(o, c) * (1 - wick))
      }
      if (h > cap) {
        h = cap
        c = Math.min(c, cap)
        o = Math.min(o, cap)
      }
      if (l < floorPx) {
        l = floorPx
        c = Math.max(c, floorPx)
        o = Math.max(o, floorPx)
      }
      const bar = fix({ o, h, l, c }, volFor(bars.length, (c - o) / o))
      if (leg.noNewHigh && bar.h > cap) bar.h = Math.max(bar.o, bar.c)
      bars.push(bar)
      hi = Math.max(hi, bar.h)
      prev = bar.c
    }
  }

  // Fill the rest of the session with a quiet drift.
  while (bars.length < total) {
    const start = bars[bars.length - 1].c
    const n = total - bars.length
    const b = bridge(rng, n, 0.0007)
    let prev = start
    for (let i = 0; i < n; i++) {
      const c = start * (1 + b[i])
      const o = prev
      const h = Math.max(o, c) * (1 + Math.abs(rng.normal()) * 0.0005)
      const l = Math.min(o, c) * (1 - Math.abs(rng.normal()) * 0.0005)
      bars.push(fix({ o, h, l, c }, volFor(bars.length, (c - o) / o)))
      prev = c
    }
  }
  return bars.slice(0, total)
}
