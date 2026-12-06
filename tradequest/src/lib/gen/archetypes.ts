import type { Archetype, ContextKind, DayScenario, FactTag, ResultsKind, Reveal, Stock } from '../types'
import { Rng } from '../rng'
import { roundTick } from '../format'
import { HOUSE } from '../playbook'
import { genIntraday, type IntradaySpec, type Leg, type Shape } from './intraday'
import { genDaily } from './daily'
import { genResults, qoq, yoy } from './results'

// Invented words, so no alias can be mistaken for a listed company.
const NAMES = [
  'Varnex', 'Tellorin', 'Quvra', 'Mivoran', 'Zentaro', 'Ostrel', 'Pranvik', 'Ludhex', 'Sornak', 'Brivani',
  'Kaltrex', 'Nuvexa', 'Draviq', 'Hemvar', 'Yashtra', 'Corvane', 'Ilmora', 'Fendrix', 'Ravelin', 'Tuskora',
  'Amvari', 'Jexmor', 'Peldra', 'Sutrex', 'Vorlan', 'Ekvana', 'Zolmar', 'Grevik', 'Hanovi', 'Myrexa',
  'Oxlund', 'Qantiv', 'Rudhra', 'Selvix', 'Trovan', 'Ulmeda', 'Vexoli', 'Wadrin', 'Xenvik', 'Yorvan',
]
const SECTORS = [
  'Cables & Wires', 'Specialty Chemicals', 'Auto Components', 'Power Equipment', 'Defence Electronics',
  'IT Services', 'Consumer Foods', 'Logistics', 'Pharma', 'Capital Goods', 'Textiles', 'Building Materials',
  'Rail Equipment', 'Agrochemicals', 'Engineering', 'Hospitality',
]

export interface MakeOpts {
  id?: string
  title?: string
  intro?: string
  guided?: boolean
  reveal?: Reveal
  context?: ContextKind
  results?: ResultsKind
  popular?: boolean
  band?: number | null
  mcapCr?: number
  turnoverCr?: number
  gap?: number
  alias?: string
  sector?: string
  allowCarry?: boolean
}

const S = (o: number, h: number, l: number, c: number): Shape => ({ o, h, l, c })

/** The opening every "clean" archetype shares: strong first bar, then a two-bar pause near the high. */
function cleanOpen(r: Rng): Shape[] {
  const h0 = r.range(0.0105, 0.013)
  const c0 = h0 - r.range(0.0008, 0.0018)
  const p1l = h0 - r.range(0.0062, 0.0074)
  const p2l = p1l + r.range(0.0014, 0.0026)
  return [
    S(0, h0, -r.range(0.001, 0.003), c0),
    S(c0, h0 - r.range(0.0005, 0.001), p1l, p1l + r.range(0.0015, 0.0025)),
    S(p1l + 0.002, h0 - r.range(0.0007, 0.0012), p2l, h0 - r.range(0.0012, 0.002)),
  ]
}

function intradayFor(a: Archetype, r: Rng, gap: number, band: number | null): { first: Shape[]; legs: Leg[] } {
  switch (a) {
    case 'clean_winner': {
      // 40% of clean winners retest below entry after the first thrust: the shake-out that
      // catches anyone who moved the stop to cost too early.
      const retest: Leg[] = r.chance(0.4)
        ? [{ kind: 'path', n: 6, to: -r.range(0.021, 0.024), noNewHigh: true, vol: 0.0006, floor: -0.0245 }]
        : [{ kind: 'path', n: 5, to: -0.005, noNewHigh: true, vol: 0.0008 }]
      return {
        first: cleanOpen(r),
        legs: [
          { kind: 'path', n: 6, to: r.range(0.018, 0.024), newHighs: true },
          ...retest,
          { kind: 'path', n: 8, to: r.range(0.013, 0.018) },
          { kind: 'path', n: 6, to: -0.004, noNewHigh: true, vol: 0.0008 },
          { kind: 'path', n: 10, to: r.range(0.008, 0.012) },
          { kind: 'path', n: 60, to: -0.003, vol: 0.0008 },
          { kind: 'path', n: 140, to: r.range(0.008, 0.014), vol: 0.0007 },
        ],
      }
    }
    case 'red_first': {
      const h0 = r.range(0.0025, 0.0035)
      const l0 = -r.range(0.0078, 0.009)
      const c0 = l0 + r.range(0.002, 0.003)
      return {
        first: [
          S(0, h0, l0, c0),
          S(c0, h0 - 0.0015, l0 + 0.001, h0 - 0.0025),
          S(h0 - 0.0025, h0 + r.range(0.003, 0.004), h0 - 0.003, h0 + r.range(0.0025, 0.0032)),
        ],
        legs: [
          { kind: 'path', n: 8, to: r.range(0.014, 0.018), newHighs: true },
          { kind: 'path', n: 4, to: -0.004, noNewHigh: true, vol: 0.0007 },
          { kind: 'path', n: 12, to: r.range(0.017, 0.022) },
          { kind: 'path', n: 6, to: -0.005, noNewHigh: true, vol: 0.0008 },
          { kind: 'path', n: 20, to: r.range(0.01, 0.014) },
          { kind: 'path', n: 80, to: -0.003, vol: 0.0008 },
          { kind: 'path', n: 150, to: r.range(0.008, 0.012), vol: 0.0007 },
        ],
      }
    }
    case 'small_win':
      return {
        first: cleanOpen(r),
        legs: [
          { kind: 'path', n: 5, to: r.range(0.011, 0.014), newHighs: true },
          { kind: 'path', n: 4, to: -0.004, noNewHigh: true, vol: 0.0006 },
          { kind: 'path', n: 5, to: r.range(0.006, 0.008), newHighs: true },
          { kind: 'path', n: 3, to: -0.003, noNewHigh: true, vol: 0.0006 },
          { kind: 'path', n: 3, to: 0.004, newHighs: true },
          { kind: 'path', n: 30, to: -r.range(0.022, 0.03), vol: 0.0009 },
          { kind: 'path', n: 120, to: -0.004, vol: 0.0007 },
        ],
      }
    case 'scratch':
      return {
        first: cleanOpen(r),
        legs: [
          { kind: 'path', n: 4, to: r.range(0.009, 0.011), newHighs: true },
          { kind: 'path', n: 3, to: -0.0072, noNewHigh: true, vol: 0.0004, floor: -0.0085 },
          { kind: 'path', n: 3, to: 0.004, newHighs: true },
          { kind: 'path', n: 3, to: -0.0015, noNewHigh: true, vol: 0.0004 },
          { kind: 'path', n: 25, to: -r.range(0.024, 0.03), vol: 0.0009 },
          { kind: 'path', n: 100, to: r.range(-0.004, 0.006), vol: 0.0008 },
        ],
      }
    case 'fail':
      return {
        first: cleanOpen(r),
        legs: [
          { kind: 'bars', bars: [S(0, 0.003, -0.001, 0.0015)] },
          { kind: 'path', n: 4, to: -r.range(0.02, 0.026), vol: 0.0009 },
          { kind: 'path', n: 40, to: -r.range(0.004, 0.012), vol: 0.0009 },
          { kind: 'path', n: 120, to: r.range(-0.005, 0.006), vol: 0.0008 },
        ],
      }
    case 'runaway_win':
      return {
        first: [S(0, r.range(0.012, 0.014), -0.002, r.range(0.011, 0.0118))],
        legs: [
          { kind: 'path', n: 12, to: r.range(0.045, 0.055), newHighs: true, vol: 0.0008 },
          { kind: 'path', n: 6, to: -0.007, noNewHigh: true, vol: 0.0008 },
          { kind: 'path', n: 20, to: r.range(0.018, 0.024) },
          { kind: 'path', n: 100, to: r.range(0.0, 0.008), vol: 0.0008 },
        ],
      }
    case 'runaway_trap':
      return {
        first: [S(0, r.range(0.012, 0.014), -0.002, r.range(0.011, 0.0118))],
        legs: [
          { kind: 'path', n: 9, to: r.range(0.03, 0.036), newHighs: true, vol: 0.0008 },
          { kind: 'path', n: 2, to: -0.004, noNewHigh: true, vol: 0.0006 },
          { kind: 'path', n: 18, to: -r.range(0.06, 0.07), vol: 0.0014, ease: 0.8 },
          { kind: 'path', n: 120, to: -r.range(0.005, 0.015), vol: 0.0009 },
        ],
      }
    case 'big_gap':
      return {
        first: [S(0, r.range(0.016, 0.02), -r.range(0.022, 0.026), -r.range(0.017, 0.02))],
        legs: [
          { kind: 'path', n: 30, to: -r.range(0.03, 0.04), vol: 0.0015 },
          { kind: 'path', n: 60, to: -r.range(0.005, 0.015), vol: 0.001 },
        ],
      }
    case 'dead':
      return {
        first: [S(0, 0.0035, -0.002, 0.003), S(0.003, 0.0033, 0.0006, 0.001)],
        legs: [
          { kind: 'path', n: 20, to: -r.range(0.014, 0.018), noNewHigh: true, vol: 0.0006 },
          { kind: 'path', n: 120, to: r.range(-0.004, 0.006), vol: 0.0007 },
        ],
      }
    case 'fade':
      return {
        first: cleanOpen(r),
        legs: [
          { kind: 'path', n: 6, to: r.range(0.014, 0.016), newHighs: true },
          { kind: 'path', n: 3, to: -0.004, noNewHigh: true, vol: 0.0005 },
          { kind: 'path', n: 6, to: r.range(0.011, 0.013), newHighs: true },
          { kind: 'path', n: 3, to: -0.004, noNewHigh: true, vol: 0.0005 },
          { kind: 'path', n: 6, to: r.range(0.011, 0.013), newHighs: true },
          { kind: 'path', n: 3, to: -0.003, noNewHigh: true, vol: 0.0005 },
          { kind: 'path', n: 3, to: 0.004, newHighs: true },
          { kind: 'path', n: 60, to: -r.range(0.05, 0.06), vol: 0.0012 },
          { kind: 'path', n: 100, to: r.range(-0.006, 0.004), vol: 0.0008 },
        ],
      }
    case 'shakeout':
      return {
        first: [S(0, 0.0122, -0.002, 0.0108), S(0.0108, 0.0116, 0.0078, 0.0092), S(0.0092, 0.0114, 0.0082, 0.0108)],
        legs: [
          {
            kind: 'bars',
            abs: true,
            bars: [
              S(0.0108, 0.0135, 0.0102, 0.0128),
              S(0.0128, 0.0186, 0.0124, 0.0178),
              S(0.0178, 0.018, 0.0134, 0.0138),
              S(0.0138, 0.014, 0.0104, 0.0108),
              S(0.0108, 0.0114, 0.009, 0.011),
              S(0.011, 0.0162, 0.0108, 0.0158),
              S(0.0158, 0.0194, 0.0154, 0.019),
            ],
          },
          { kind: 'path', n: 10, to: r.range(0.018, 0.022), newHighs: true },
          { kind: 'path', n: 4, to: -0.004, noNewHigh: true, vol: 0.0006 },
          { kind: 'path', n: 15, to: r.range(0.016, 0.02) },
          { kind: 'path', n: 60, to: -0.004, vol: 0.0008 },
          { kind: 'path', n: 150, to: r.range(0.006, 0.012), vol: 0.0007 },
        ],
      }
    case 'band_lock': {
      const limitFromOpen = (1 + (band ?? 10) / 100) / (1 + gap) - 1
      return {
        first: cleanOpen(r),
        legs: [
          { kind: 'path', n: 6, to: limitFromOpen - 0.011, newHighs: true },
          { kind: 'lock', n: 120, price: 0 },
          { kind: 'path', n: 150, to: -r.range(0.012, 0.02), vol: 0.0007 },
        ],
      }
    }
  }
}

const GAP_RANGE: Record<Archetype, [number, number]> = {
  clean_winner: [0.04, 0.065],
  red_first: [0.032, 0.046],
  small_win: [0.035, 0.065],
  scratch: [0.038, 0.055],
  fail: [0.035, 0.07],
  runaway_win: [0.05, 0.075],
  runaway_trap: [0.05, 0.075],
  big_gap: [0.15, 0.165],
  dead: [0.03, 0.036],
  fade: [0.04, 0.065],
  shakeout: [0.04, 0.06],
  band_lock: [0.065, 0.072],
}

const NEXT_OPEN: Record<Archetype, [number, number]> = {
  clean_winner: [0.008, 0.03],
  red_first: [0.01, 0.03],
  small_win: [-0.01, 0.01],
  scratch: [-0.015, 0.008],
  fail: [-0.04, -0.018],
  runaway_win: [0.005, 0.025],
  runaway_trap: [-0.045, -0.02],
  big_gap: [-0.05, -0.02],
  dead: [-0.015, 0.01],
  fade: [-0.035, -0.012],
  shakeout: [0.008, 0.025],
  band_lock: [-0.02, 0.01],
}

export function computeFacts(stock: Stock, gap: number, context: ContextKind, results: ResultsKind): FactTag[] {
  const f: FactTag[] = []
  if (gap > HOUSE.gapMax) f.push('big_gap')
  else if (gap < HOUSE.gapMin) f.push('small_gap')
  else f.push('gap_ok')
  const res: Record<ResultsKind, FactTag> = {
    genuine: 'op_growth',
    turnaround: 'turnaround',
    one_off: 'one_off',
    seasonal: 'seasonal',
    squeeze: 'squeeze',
    none: 'no_filing',
  }
  f.push(res[results])
  const ctx: Record<ContextKind, FactTag> = {
    base: 'quiet_base',
    mild_up: 'mild_up',
    steep_runup: 'steep_runup',
    downtrend: 'downtrend',
    extended: 'extended',
  }
  f.push(ctx[context])
  const liquid = stock.mcapCr >= HOUSE.mcapMin && stock.turnoverCr >= HOUSE.turnoverMin && stock.band !== 2 && stock.band !== 5
  f.push(liquid ? 'liquid' : 'illiquid')
  if (stock.popular) f.push('popular')
  if (stock.band !== null && stock.band / 100 - gap < 0.04) f.push('low_band_room')
  return f
}

const ISSUE_TEXT: Partial<Record<FactTag, string>> = {
  big_gap: 'the gap is above 10%',
  small_gap: 'the gap is under 3%',
  one_off: 'EPS was lifted by a one-off',
  seasonal: 'the jump is seasonal',
  squeeze: 'margins are shrinking',
  no_filing: 'there is no filing behind the move',
  steep_runup: 'it ran up steeply in the last week',
  downtrend: 'it is in a strong downtrend',
  extended: 'it is already an extended uptrend',
  illiquid: 'it is too small or illiquid',
  popular: 'it is a popular, in-the-news stock',
  low_band_room: 'little price-band room is left',
}

export function issuesFrom(facts: FactTag[]): string[] {
  return facts.filter((f) => ISSUE_TEXT[f]).map((f) => ISSUE_TEXT[f]!)
}

function catalystFor(kind: ResultsKind, t: ReturnType<typeof genResults>): string {
  const p = (x: number | null) => (x === null ? 'n/a' : `${x >= 0 ? '+' : '−'}${Math.abs(Math.round(x * 100))}%`)
  switch (kind) {
    case 'genuine':
      return `Q2 results: revenue ${p(yoy(t.revenue))}, operating profit ${p(yoy(t.opProfit))}, EPS ${p(yoy(t.eps))} year on year.`
    case 'turnaround':
      return `Q2 results: swings to a ₹${t.netProfit[4].toFixed(0)} cr profit from a ₹${Math.abs(t.netProfit[0]).toFixed(0)} cr loss a year ago.`
    case 'one_off':
      return `Q2 results: net profit ${p(yoy(t.netProfit))} year on year. "Best quarter ever," says management.`
    case 'seasonal':
      return `Q2 results: revenue ${p(qoq(t.revenue))} and net profit ${p(qoq(t.netProfit))} quarter on quarter.`
    case 'squeeze':
      return `Q2 results: revenue ${p(yoy(t.revenue))} year on year; record sales.`
    case 'none':
    default:
      return 'No results or announcement found on the exchange.'
  }
}

export function makeDay(seed: number, archetype: Archetype, opts: MakeOpts = {}): DayScenario {
  const r = new Rng(seed)
  const gap = opts.gap ?? r.range(...GAP_RANGE[archetype])
  const band = opts.band !== undefined ? opts.band : archetype === 'band_lock' ? 10 : r.chance(0.55) ? null : 20
  const context: ContextKind = opts.context ?? (r.chance(0.6) ? 'base' : 'mild_up')
  const resultsKind: ResultsKind = opts.results ?? (r.chance(0.7) ? 'genuine' : 'turnaround')
  const open = roundTick(r.range(140, 2400))
  const prevClose = roundTick(open / (1 + gap))
  const stock: Stock = {
    alias: opts.alias ?? `${r.pick(NAMES)} ${r.pick(['Industries', 'Ltd', 'Systems', 'Tech', 'Labs', 'Works', 'Corp'])}`,
    sector: opts.sector ?? r.pick(SECTORS),
    mcapCr: opts.mcapCr ?? Math.round(r.range(1600, 42000) / 10) * 10,
    turnoverCr: opts.turnoverCr ?? Math.round(r.range(9, 160)),
    band,
    prevClose,
    popular: opts.popular ?? false,
  }
  const realGap = open / prevClose - 1
  const shape = intradayFor(archetype, r.fork('intraday'), realGap, band)
  const spec: IntradaySpec = { open, first: shape.first, legs: shape.legs }
  if (archetype === 'band_lock') {
    const limit = roundTick(prevClose * (1 + (band ?? 10) / 100))
    spec.legs = spec.legs.map((l) => (l.kind === 'lock' ? { ...l, price: limit } : l))
  }
  let intraday = genIntraday(seed * 7 + 13, spec)
  if (stock.band !== null) {
    const hi = roundTick(prevClose * (1 + stock.band / 100))
    const lo = roundTick(prevClose * (1 - stock.band / 100))
    intraday = intraday.map((b) => ({
      ...b,
      o: Math.min(hi, Math.max(lo, b.o)),
      h: Math.min(hi, Math.max(lo, b.h)),
      l: Math.min(hi, Math.max(lo, b.l)),
      c: Math.min(hi, Math.max(lo, b.c)),
    }))
  }
  const daily = genDaily(seed * 3 + 5, context, prevClose)
  const results = resultsKind === 'none' ? null : genResults(seed * 11 + 1, resultsKind)
  const catalyst = results ? catalystFor(resultsKind, results) : catalystFor('none', results as never)
  const facts = computeFacts(stock, realGap, context, resultsKind)
  const issues = issuesFrom(facts)
  const last = intraday[intraday.length - 1].c
  const nextOpen = roundTick(last * (1 + r.range(...NEXT_OPEN[archetype])))
  return {
    id: opts.id ?? `${archetype}-${seed}`,
    seed,
    archetype,
    title: opts.title ?? stock.alias,
    intro: opts.intro,
    stock,
    daily,
    context,
    catalyst: stock.popular ? `${catalyst} The stock has trended on social media for weeks.` : catalyst,
    results,
    resultsKind,
    intraday,
    nextOpen,
    facts,
    stockValid: issues.length === 0,
    stockIssues: issues,
    guided: opts.guided,
    allowCarry: opts.allowCarry,
    reveal: opts.reveal,
  }
}

export function gapOf(sc: DayScenario): number {
  return sc.intraday[0].o / sc.stock.prevClose - 1
}
