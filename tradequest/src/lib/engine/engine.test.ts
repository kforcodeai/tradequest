import { describe, expect, it } from 'vitest'
import { makeDay } from '../gen/archetypes'
import type { Archetype } from '../types'
import { manageHouse, runHouse, runOpenBuyer } from './house'
import { arm, initSim, pass, setStop, step, stepN, stepToIdx } from './sim'
import { gradeDay } from './grade'
import { sizeFor } from './sizing'

const SEEDS = Array.from({ length: 40 }, (_, i) => 1000 + i * 37)

function rate(_arch: Archetype, pred: (seed: number) => boolean): number {
  return SEEDS.filter(pred).length / SEEDS.length
}

describe('archetypes produce their intended house outcome', () => {
  const cases: [Archetype, (s: number) => boolean][] = [
    ['clean_winner', (s) => { const h = runHouse(makeDay(s, 'clean_winner')); return h.status === 'filled' && h.r! >= 2 }],
    ['red_first', (s) => { const h = runHouse(makeDay(s, 'red_first')); return h.status === 'filled' && h.setup!.kind === 'red_first' && h.r! >= 2 }],
    ['small_win', (s) => { const h = runHouse(makeDay(s, 'small_win')); return h.status === 'filled' && h.r! >= 0.4 && h.r! <= 2.5 }],
    ['scratch', (s) => { const h = runHouse(makeDay(s, 'scratch')); return h.status === 'filled' && h.r! > -0.45 && h.r! <= 0.3 }],
    ['fail', (s) => { const h = runHouse(makeDay(s, 'fail')); return h.status === 'filled' && h.r! <= -0.8 }],
    ['runaway_win', (s) => { const d = makeDay(s, 'runaway_win'); return runHouse(d).status !== 'filled' && runOpenBuyer(d).r! > 1 }],
    ['runaway_trap', (s) => { const d = makeDay(s, 'runaway_trap'); return runHouse(d).status !== 'filled' && runOpenBuyer(d).r! < 0 }],
    ['big_gap', (s) => { const d = makeDay(s, 'big_gap'); return runHouse(d).status === 'skipped' && runOpenBuyer(d).r! < 0 }],
    ['dead', (s) => { const h = runHouse(makeDay(s, 'dead')); return h.status === 'no_fill' || h.status === 'no_setup' }],
    ['fade', (s) => {
      const d = makeDay(s, 'fade')
      const h = runHouse(d)
      if (h.status !== 'filled' || h.r! < 1) return false
      const hold = manageHouse(d.intraday, h.entryIdx!, h.entry!, h.stopInit!, 'none')
      return hold.exit <= h.entry!
    }],
    ['shakeout', (s) => { const h = runHouse(makeDay(s, 'shakeout')); return h.status === 'filled' && h.r! >= 2 }],
    ['band_lock', (s) => runHouse(makeDay(s, 'band_lock')).status === 'skipped'],
  ]
  for (const [arch, pred] of cases) {
    it(`${arch} ≥ 90%`, () => {
      const r = rate(arch, pred)
      if (r < 0.9) {
        const bad = SEEDS.filter((s) => !pred(s)).slice(0, 3)
        const info = bad.map((s) => { const h = runHouse(makeDay(s, arch)); return `${s}:${h.status}:${h.r?.toFixed(2)}:${h.reason}` })
        throw new Error(`${arch} rate ${r} — e.g. ${info.join(' | ')}`)
      }
      expect(r).toBeGreaterThanOrEqual(0.9)
    })
  }
})

describe('player engine and grading', () => {
  function followHouse(seed: number, arch: Archetype) {
    const sc = makeDay(seed, arch)
    const h = runHouse(sc)
    let s = initSim()
    s = stepToIdx(s, sc, h.setup!.idx)
    const sz = sizeFor(h.setup!.maxEntry, h.setup!.stop)
    s = arm(s, sc, { trigger: h.setup!.trigger, maxEntry: h.setup!.maxEntry, stop: h.setup!.stop, stopType: 'SLM', qty: sz.q, objective: 'day' })
    return { sc, h, s }
  }

  it('fills where the house fills', () => {
    for (const seed of SEEDS.slice(0, 10)) {
      const { sc, h, s } = followHouse(seed, 'clean_winner')
      const done = stepN(s, sc, 400)
      expect(done.trades[0].entryIdx).toBe(h.entryIdx)
      expect(done.trades[0].entry).toBeCloseTo(h.entry!, 2)
    }
  })

  it('a by-the-book planned loss scores high with no gates', () => {
    const { sc, s } = followHouse(1037, 'fail')
    const done = stepN(s, sc, 400)
    expect(done.trades[0].r).toBeLessThan(-0.7)
    const g = gradeDay(sc, done, 'watch', sc.facts)
    expect(g.gated).toBe(false)
    expect(g.preReview).toBeGreaterThanOrEqual(85)
  })

  it('a trade without a stop is gated', () => {
    const sc = makeDay(1074, 'clean_winner')
    const h = runHouse(sc)
    let s = stepToIdx(initSim(), sc, h.setup!.idx)
    s = arm(s, sc, { trigger: h.setup!.trigger, maxEntry: h.setup!.maxEntry, stop: null, stopType: 'SLM', qty: 40, objective: 'day' })
    const done = stepN(s, sc, 400)
    const g = gradeDay(sc, done, 'watch', sc.facts)
    expect(g.gates).toContain('no_stop')
    expect(g.gated).toBe(true)
  })

  it('chasing a runaway is flagged even when it makes money', () => {
    const sc = makeDay(1111, 'runaway_win')
    let s = stepN(initSim(), sc, 5)
    const last = sc.intraday[4].c
    const stop = Math.round(last * 0.98 * 20) / 20
    s = arm(s, sc, { trigger: last, maxEntry: Math.round(last * 1.003 * 20) / 20, stop, stopType: 'SLM', qty: 20, objective: 'day' })
    const done = stepN(s, sc, 400)
    const g = gradeDay(sc, done, 'watch', sc.facts)
    expect(done.trades[0].pnl).toBeGreaterThan(0)
    expect(g.leaks).toContain('chase')
    expect(g.preReview).toBeLessThan(70)
  })

  it('lowering a stop is a gate', () => {
    const { sc, s } = followHouse(1148, 'fail')
    let cur = s
    while (!cur.position && !cur.done) cur = step(cur, sc)
    cur = setStop(cur, (cur.position!.stop ?? 0) - 5)
    const done = stepN(cur, sc, 400)
    expect(gradeDay(sc, done, 'watch', sc.facts).gates).toContain('lowered_stop')
  })

  it('passing a big gap is a full-marks decision', () => {
    const sc = makeDay(1185, 'big_gap')
    const s = pass(stepN(initSim(), sc, 1))
    const g = gradeDay(sc, s, 'pass', sc.facts)
    expect(g.preReview).toBe(90)
  })
})
