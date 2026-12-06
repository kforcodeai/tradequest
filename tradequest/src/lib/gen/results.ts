import type { QuarterTable, ResultsKind } from '../types'
import { Rng } from '../rng'

export const QUARTERS = ["Sep '25", "Dec '25", "Mar '26", "Jun '26", "Sep '26"]

const r1 = (n: number) => Math.round(n * 10) / 10

/**
 * Five quarters of results (₹ cr; EPS in ₹). The latest quarter is the one just announced.
 * Net profit ≈ (operating profit + other income − fixed costs) × 0.75.
 */
export function genResults(seed: number | string, kind: ResultsKind): QuarterTable {
  const rng = new Rng(seed)
  const base = rng.range(180, 1800)
  const shares = rng.range(6, 40)
  let revenue: number[] = []
  let opm: number[] = []
  let other: number[] = []
  const usualOther = base * rng.range(0.008, 0.018)

  switch (kind) {
    case 'genuine': {
      const g = rng.range(0.2, 0.3)
      const q = Math.pow(1 + g, 1 / 4)
      revenue = [0, 1, 2, 3, 4].map((i) => base * Math.pow(q, i) * (1 + rng.normal() * 0.01))
      const m0 = rng.range(0.13, 0.17)
      opm = [0, 1, 2, 3, 4].map((i) => m0 + i * rng.range(0.004, 0.008))
      other = revenue.map(() => usualOther * rng.range(0.85, 1.15))
      break
    }
    case 'turnaround': {
      const g = rng.range(0.28, 0.42)
      const q = Math.pow(1 + g, 1 / 4)
      revenue = [0, 1, 2, 3, 4].map((i) => base * Math.pow(q, i) * (1 + rng.normal() * 0.01))
      opm = [0.035, 0.05, 0.075, 0.105, 0.14].map((m) => m + rng.normal() * 0.004)
      other = revenue.map(() => usualOther * rng.range(0.8, 1.2))
      break
    }
    case 'one_off': {
      const g = rng.range(0.04, 0.08)
      const q = Math.pow(1 + g, 1 / 4)
      revenue = [0, 1, 2, 3, 4].map((i) => base * Math.pow(q, i) * (1 + rng.normal() * 0.01))
      const m0 = rng.range(0.13, 0.16)
      opm = [0, 1, 2, 3, 4].map((i) => m0 - (i === 4 ? rng.range(0.008, 0.015) : rng.normal() * 0.003))
      other = revenue.map((_, i) => (i === 4 ? usualOther * rng.range(9, 14) : usualOther * rng.range(0.85, 1.15)))
      break
    }
    case 'seasonal': {
      const peak = rng.range(1.55, 1.75)
      const pattern = [peak, 1, 0.95, 1.02, peak * rng.range(1.04, 1.08)]
      revenue = pattern.map((p) => base * p * (1 + rng.normal() * 0.01))
      const m0 = rng.range(0.12, 0.15)
      opm = pattern.map((p, i) => m0 + (p > 1.3 ? 0.03 : 0) + (i === 4 ? 0.002 : 0))
      other = revenue.map(() => usualOther * rng.range(0.85, 1.15))
      break
    }
    case 'squeeze': {
      const g = rng.range(0.22, 0.3)
      const q = Math.pow(1 + g, 1 / 4)
      revenue = [0, 1, 2, 3, 4].map((i) => base * Math.pow(q, i) * (1 + rng.normal() * 0.01))
      const m0 = rng.range(0.17, 0.2)
      opm = [0, 1, 2, 3, 4].map((i) => m0 - i * rng.range(0.016, 0.02))
      other = revenue.map(() => usualOther * rng.range(0.85, 1.15))
      break
    }
    case 'none':
    default: {
      revenue = [0, 1, 2, 3, 4].map(() => base * (1 + rng.normal() * 0.03))
      opm = revenue.map(() => 0.14 + rng.normal() * 0.006)
      other = revenue.map(() => usualOther)
    }
  }

  const fixed = base * (kind === 'turnaround' ? 0.11 : 0.045)
  const op = revenue.map((r, i) => r * opm[i])
  const net = op.map((o, i) => {
    const pbt = o + other[i] - fixed
    return pbt > 0 ? pbt * 0.75 : pbt
  })
  return {
    labels: QUARTERS,
    revenue: revenue.map(r1),
    opProfit: op.map(r1),
    otherIncome: other.map(r1),
    netProfit: net.map(r1),
    eps: net.map((n) => Math.round((n / shares) * 100) / 100),
  }
}

export function yoy(arr: number[]): number | null {
  const a = arr[0]
  const b = arr[4]
  if (a <= 0) return null
  return b / a - 1
}

export function qoq(arr: number[]): number | null {
  const a = arr[3]
  const b = arr[4]
  if (a <= 0) return null
  return b / a - 1
}

export const RESULTS_LABEL: Record<ResultsKind, string> = {
  genuine: 'Genuine operating growth',
  turnaround: 'Turnaround',
  one_off: 'One-off boosted EPS',
  seasonal: 'Seasonal jump',
  squeeze: 'Margin squeeze',
  none: 'No results',
}

export const RESULTS_EXPLAIN: Record<ResultsKind, string> = {
  genuine:
    'Revenue grows, operating profit grows faster (margins widen) and EPS follows. Other income stays small. This is the chain you want.',
  turnaround:
    'Losses narrowed quarter after quarter and the business has just turned profitable on rising revenue. Turnarounds can reprice a stock sharply.',
  one_off:
    'Revenue barely grew and operating profit fell, yet net profit jumped. Look at other income: one large non-operating item did the work. Reject it.',
  seasonal:
    'The latest quarter looks huge against last quarter, but the same quarter last year was just as big. Year-on-year growth is small. It is seasonality, not acceleration.',
  squeeze:
    'Revenue grew well but operating margin fell every quarter, so operating profit and EPS went nowhere. Growth without profit is not a re-rating.',
  none: '',
}
