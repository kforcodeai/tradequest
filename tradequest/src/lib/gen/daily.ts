import type { Bar, ContextKind } from '../types'
import { Rng } from '../rng'
import { roundTick } from '../format'

interface Seg {
  n: number
  to: number
  vol: number
}

const SHAPES: Record<ContextKind, (rng: Rng) => Seg[]> = {
  base: (r) => [
    { n: 40, to: -r.range(0.14, 0.24), vol: 0.016 },
    { n: 60, to: r.range(-0.03, 0.03), vol: 0.008 },
    { n: 20, to: r.range(0.01, 0.04), vol: 0.007 },
  ],
  mild_up: (r) => [
    { n: 50, to: r.range(-0.04, 0.03), vol: 0.009 },
    { n: 70, to: r.range(0.1, 0.16), vol: 0.008 },
  ],
  steep_runup: (r) => [
    { n: 85, to: r.range(-0.04, 0.05), vol: 0.009 },
    { n: 30, to: r.range(-0.02, 0.03), vol: 0.007 },
    { n: 5, to: r.range(0.16, 0.24), vol: 0.006 },
  ],
  downtrend: (r) => [
    { n: 60, to: -r.range(0.14, 0.2), vol: 0.013 },
    { n: 60, to: -r.range(0.14, 0.2), vol: 0.013 },
  ],
  extended: (r) => [
    { n: 60, to: r.range(0.22, 0.3), vol: 0.012 },
    { n: 60, to: r.range(0.24, 0.32), vol: 0.012 },
  ],
}

/** 120 daily bars ending at the previous close. */
export function genDaily(seed: number | string, kind: ContextKind, prevClose: number): Bar[] {
  const rng = new Rng(seed)
  const segs = SHAPES[kind](rng)
  const closes: number[] = []
  let p = 100
  for (const s of segs) {
    const start = p
    const w = [0]
    for (let i = 1; i <= s.n; i++) w.push(w[i - 1] + rng.normal() * s.vol * 0.6)
    for (let i = 0; i < s.n; i++) {
      const frac = (i + 1) / s.n
      const bb = w[i + 1] - frac * w[s.n]
      p = start * (1 + s.to * frac) * (1 + bb)
      closes.push(p)
    }
  }
  const scale = prevClose / closes[closes.length - 1]
  const bars: Bar[] = []
  let prev = closes[0] * scale * (1 - 0.004)
  for (let i = 0; i < closes.length; i++) {
    const c = closes[i] * scale
    const o = prev * (1 + rng.normal() * 0.004)
    const span = Math.abs(rng.normal()) * 0.007 + 0.004
    const h = Math.max(o, c) * (1 + span * rng.next())
    const l = Math.min(o, c) * (1 - span * rng.next())
    const v = 50000 * (0.6 + rng.next() * 0.8) * (1 + Math.abs(c - o) / o * 25)
    const fixed = { o: roundTick(o), h: roundTick(h), l: roundTick(l), c: roundTick(c), v: Math.round(v) }
    fixed.h = Math.max(fixed.h, fixed.o, fixed.c)
    fixed.l = Math.min(fixed.l, fixed.o, fixed.c)
    bars.push(fixed)
    prev = c
  }
  bars[bars.length - 1].c = roundTick(prevClose)
  const last = bars[bars.length - 1]
  last.h = Math.max(last.h, last.c)
  last.l = Math.min(last.l, last.c)
  return bars
}

export function fiveDayChange(daily: Bar[]): number {
  const n = daily.length
  return daily[n - 1].c / daily[n - 6].c - 1
}

export function distFromHigh(daily: Bar[]): number {
  const hi = Math.max(...daily.map((b) => b.h))
  return daily[daily.length - 1].c / hi - 1
}
