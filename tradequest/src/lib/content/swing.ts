import { roundTick } from '../format'
import type { Bar } from '../types'

export interface SwingPlan {
  equity: number
  pivot: number
  stop: number
  maxEntry: number
  allowance: number
  buyCharges: number
  overhead: number
}

export interface SwingOpening {
  open: number
  last: number
  ask: number
  lowSoFar: number
}

export interface SwingFill {
  quantity: number
  price: number
}

interface SwingExit {
  price: number
  charges: number
}

type SwingPath =
  | { kind: 'skip' }
  | { kind: 'gap-stop'; fill: SwingFill; stopLimit: number; exit: SwingExit }
  | { kind: 'trail'; fill: SwingFill; exit: SwingExit }

export interface SwingScenario {
  id: string
  title: string
  description: string
  company: string
  guided: boolean
  bars: Bar[]
  /** Zero-based index of the completed signal candle. */
  signalIndex: number
  /** Zero-based index of the first candle in the shelf immediately before the signal. */
  shelfStart: number
  plan: SwingPlan
  opening: SwingOpening
  path: SwingPath
}

function candle(o: number, h: number, l: number, c: number, v: number): Bar {
  return { o, h, l, c, v }
}

// Fictional daily bars. These are authored paths with explicit quote/fill checkpoints, not OHLC fill estimates.
const earlierCloses = [213, 215, 218, 216, 219, 223, 222, 226, 228, 227, 231, 235, 234, 238, 242, 241, 245, 243, 244, 245]
const precedingBars = earlierCloses.map((close, index) => {
  const open = earlierCloses[index - 1] ?? 211
  return candle(open, Math.max(open, close) + 1.6, Math.min(open, close) - 1.6, close, 100_000)
})

const shelfStart = precedingBars.length
const setup = [
  ...precedingBars,
  candle(244.20, 246.85, 242.05, 245.10, 79_000),
  candle(245.10, 247.00, 243.85, 244.60, 67_000),
  candle(244.60, 246.60, 243.95, 246.05, 55_000),
  candle(246.05, 246.95, 244.55, 246.60, 46_000),
  candle(246.75, 249.65, 245.60, 249.00, 157_000),
]
const signalIndex = setup.length - 1
const firstPlan = { equity: 100_000, pivot: 247, stop: 242, maxEntry: 250, allowance: 45, buyCharges: 16, overhead: 275 }

const transferActivity = precedingBars.map((bar, index) => {
  const offset = 93 + index * 0.35 + (index % 4 === 1 ? -1.5 : 0)
  return candle(roundTick(bar.o + offset), roundTick(bar.h + offset), roundTick(bar.l + offset), roundTick(bar.c + offset), 95_000)
})
const transferSetup = [
  ...transferActivity,
  candle(344.80, 346.35, 341.05, 342.60, 78_000),
  candle(342.70, 345.85, 342.15, 344.90, 69_000),
  candle(344.90, 347.00, 343.60, 345.35, 61_000),
  candle(345.40, 346.85, 344.30, 346.50, 47_000),
  candle(346.55, 350.30, 345.35, 349.80, 162_000),
]
const transferPlan = { ...firstPlan, pivot: 347, stop: 341, maxEntry: 351, overhead: 375 }

export const SWING_CASES: SwingScenario[] = [
  {
    id: 'first-order',
    title: 'Your first swing',
    description: 'This fictional stock has passed the evening screen. Build a trade plan and follow the order through two market sessions.',
    company: 'Aster Grid Equipment',
    guided: true,
    bars: [
      ...setup,
      candle(249.00, 251.20, 248.10, 248.75, 122_000),
      candle(230.00, 234.80, 228.20, 232.10, 276_000),
    ],
    signalIndex,
    shelfStart,
    plan: firstPlan,
    opening: { open: 249, last: 249.85, ask: 250, lowSoFar: 248.10 },
    path: { kind: 'gap-stop', fill: { quantity: 12, price: 250 }, stopLimit: 241.50, exit: { price: 230, charges: 28 } },
  },
  {
    id: 'higher-open',
    title: 'Another next-morning check',
    description: 'The same evening chart starts again. Decide using the plan you wrote before the opening print.',
    company: 'Aster Grid Equipment',
    guided: false,
    bars: [
      ...setup,
      candle(253.00, 261.10, 249.45, 260.25, 181_000),
      candle(261.00, 269.90, 259.05, 267.60, 153_000),
    ],
    signalIndex,
    shelfStart,
    plan: firstPlan,
    opening: { open: 253, last: 249.75, ask: 249.85, lowSoFar: 249.45 },
    path: { kind: 'skip' },
  },
  {
    id: 'lower-open',
    title: 'A different opening print',
    description: 'A second replay of the evening signal puts your entry rules to the test.',
    company: 'Aster Grid Equipment',
    guided: false,
    bars: [
      ...setup,
      candle(245.00, 249.65, 244.50, 246.05, 142_000),
      candle(245.20, 246.40, 240.85, 242.20, 168_000),
    ],
    signalIndex,
    shelfStart,
    plan: firstPlan,
    opening: { open: 245, last: 248.50, ask: 248.65, lowSoFar: 244.50 },
    path: { kind: 'skip' },
  },
  {
    id: 'new-chart',
    title: 'A new chart',
    description: 'Apply the same routine to a different fictional stock and manage the trade one checkpoint at a time.',
    company: 'Beacon Flow Controls',
    guided: false,
    bars: [
      ...transferSetup,
      candle(348.75, 357.25, 348.20, 356.00, 136_000),
      candle(356.05, 360.00, 355.05, 359.00, 104_000),
      candle(359.20, 363.10, 357.00, 362.00, 98_000),
      candle(362.50, 367.60, 360.35, 366.00, 123_000),
      candle(366.10, 370.30, 363.80, 369.00, 110_000),
      candle(369.10, 372.60, 366.75, 371.00, 147_000),
      candle(371.05, 375.00, 368.70, 373.25, 113_000),
      candle(360.15, 361.05, 354.80, 355.90, 169_000),
    ],
    signalIndex,
    shelfStart,
    plan: transferPlan,
    opening: { open: 348.75, last: 350.85, ask: 351, lowSoFar: 348.20 },
    path: { kind: 'trail', fill: { quantity: 20, price: 351 }, exit: { price: 356.90, charges: 30 } },
  },
]
