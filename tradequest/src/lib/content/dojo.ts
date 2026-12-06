import { Rng } from '../rng'
import { HOUSE, RISK_BUDGET } from '../playbook'
import { price, roundTick, rupees } from '../format'
import { slipFor } from '../engine/sizing'
import type { RefId } from '../refs'

export type PuzzleKind =
  | 'basic_size'
  | 'slip_size'
  | 'cap_size'
  | 'planned_risk'
  | 'position_pct'
  | 'r_multiple'
  | 'too_wide'
  | 'gap_loss'
  | 'sl_limit'
  | 'open_profit'
  | 'daily_limit'

export interface Puzzle {
  id: string
  kind: PuzzleKind
  title: string
  prompt: string
  given: [string, string][]
  unit: 'shares' | 'rupees' | 'R' | 'pct' | 'choice'
  answer: number | string
  tolerance: number
  choices?: { id: string; label: string }[]
  explain: string[]
  refs: RefId[]
}

const ACCOUNT = `₹2,00,000`
const BUDGET = rupees(RISK_BUDGET)

function px(r: Rng, lo = 150, hi = 2400): number {
  return roundTick(r.range(lo, hi))
}

function make(kind: PuzzleKind, r: Rng, n: number): Puzzle {
  const id = `${kind}-${n}`
  switch (kind) {
    case 'basic_size': {
      const E = px(r)
      const S = roundTick(E * (1 - r.range(0.022, 0.03)))
      const q = Math.floor(RISK_BUDGET / (E - S))
      return {
        id, kind, title: 'Size from the stop',
        prompt: 'How many shares can you buy? Ignore the position cap for now.',
        given: [['Account', ACCOUNT], ['Risk per attempt', `0.5% = ${BUDGET}`], ['Entry', `₹${price(E)}`], ['Stop', `₹${price(S)}`]],
        unit: 'shares', answer: q, tolerance: 0,
        explain: [`Risk per share = ₹${price(E)} − ₹${price(S)} = ₹${price(E - S)}.`, `Shares = ${BUDGET} ÷ ₹${price(E - S)} = ${(RISK_BUDGET / (E - S)).toFixed(2)} → round down to ${q}.`, 'Size is the output of the stop. You never choose shares first.'],
        refs: ['MC P4-R36'],
      }
    }
    case 'slip_size': {
      const E = px(r)
      const S = roundTick(E * (1 - r.range(0.022, 0.03)))
      const g = slipFor(E)
      const q = Math.floor(RISK_BUDGET / (E - S + g))
      return {
        id, kind, title: 'Allow for slippage',
        prompt: 'Stops rarely fill exactly. Include the slippage allowance. How many shares? Ignore the cap.',
        given: [['Risk budget', BUDGET], ['Max entry', `₹${price(E)}`], ['Stop', `₹${price(S)}`], ['Slippage allowance', `₹${price(g)} per share`]],
        unit: 'shares', answer: q, tolerance: 0,
        explain: [`Risk per share = ${price(E)} − ${price(S)} + ${price(g)} = ₹${price(E - S + g)}.`, `${BUDGET} ÷ ₹${price(E - S + g)} = ${(RISK_BUDGET / (E - S + g)).toFixed(2)} → ${q} shares.`],
        refs: ['MC P4-R33'],
      }
    }
    case 'cap_size': {
      const E = px(r)
      const S = roundTick(E * (1 - r.range(0.007, 0.016)))
      const g = slipFor(E)
      const qRisk = Math.floor(RISK_BUDGET / (E - S + g))
      const qCap = Math.floor((HOUSE.account * HOUSE.capPct) / E)
      const q = Math.min(qRisk, qCap)
      return {
        id, kind, title: 'Two limits, take the smaller',
        prompt: 'Apply the full house rule: the risk budget AND the 25% position cap. How many shares?',
        given: [['Account', ACCOUNT], ['Risk budget', BUDGET], ['Max entry', `₹${price(E)}`], ['Stop', `₹${price(S)}`], ['Slippage allowance', `₹${price(g)}`], ['Position cap', '25% = ₹50,000']],
        unit: 'shares', answer: q, tolerance: 0,
        explain: [
          `Risk limit: ${BUDGET} ÷ ₹${price(E - S + g)} = ${qRisk} shares (₹${Math.round(qRisk * E).toLocaleString('en-IN')} of stock).`,
          `Cap limit: ₹50,000 ÷ ₹${price(E)} = ${qCap} shares.`,
          `Take the smaller: ${q}. ${qCap < qRisk ? 'A tight stop wanted a huge position; the cap stops one stock from becoming your whole account.' : 'Here the risk budget binds first.'}`,
        ],
        refs: ['MC P4-R36'],
      }
    }
    case 'planned_risk': {
      const E = px(r)
      const S = roundTick(E * (1 - r.range(0.01, 0.02)))
      const g = slipFor(E)
      const q = r.int(20, 120)
      const risk = q * (E - S + g)
      return {
        id, kind, title: 'What are you risking?',
        prompt: 'What is the planned loss in rupees if the stop is hit?',
        given: [['Shares', `${q}`], ['Max entry', `₹${price(E)}`], ['Stop', `₹${price(S)}`], ['Slippage allowance', `₹${price(g)}`]],
        unit: 'rupees', answer: Math.round(risk), tolerance: 2,
        explain: [`${q} × (${price(E)} − ${price(S)} + ${price(g)}) = ${q} × ₹${price(E - S + g)} = ${rupees(risk)}.`, 'Know this number before every order. It is your R.'],
        refs: ['MC P4-R33'],
      }
    }
    case 'position_pct': {
      const sp = r.pick([0.01, 1.25 / 100, 0.02, 0.025, 0.04, 0.05])
      const posPct = (0.5 / (sp * 100)) * 100
      return {
        id, kind, title: 'Stop width sets position size',
        prompt: `At 0.5% risk per trade, what percentage of the account does a position with a ${(sp * 100).toFixed(2).replace(/\.00$/, '')}% stop use? (Before any cap.)`,
        given: [['Risk per trade', '0.5% of account'], ['Stop distance', `${(sp * 100).toFixed(2).replace(/\.00$/, '')}%`]],
        unit: 'pct', answer: Math.round(posPct * 10) / 10, tolerance: 0.3,
        explain: [`Position % = risk % ÷ stop % = 0.5 ÷ ${(sp * 100).toFixed(2).replace(/\.00$/, '')} = ${posPct.toFixed(1)}%.`, posPct > 25 ? 'That is above the 25% cap, so the cap would cut it. Tight stops make big positions; that is why the cap exists.' : 'Wider stop, smaller position. The rupee risk stays the same.'],
        refs: ['MC P4-R36'],
      }
    }
    case 'r_multiple': {
      const E = px(r)
      const risk = roundTick(E * r.range(0.008, 0.018))
      const S = roundTick(E - risk)
      const mult = r.pick([-1, -0.5, 0.2, 1.5, 2.5, 4])
      const X = roundTick(E + mult * (E - S))
      const R = (X - E) / (E - S)
      return {
        id, kind, title: 'Think in R',
        prompt: 'What was this trade worth in R (multiples of the initial risk)? Ignore costs.',
        given: [['Entry', `₹${price(E)}`], ['Initial stop', `₹${price(S)}`], ['Exit', `₹${price(X)}`]],
        unit: 'R', answer: Math.round(R * 100) / 100, tolerance: 0.06,
        explain: [`1R = ${price(E)} − ${price(S)} = ₹${price(E - S)} per share.`, `Result = (${price(X)} − ${price(E)}) ÷ ${price(E - S)} = ${R.toFixed(2)}R.`, 'R lets you compare a ₹900 trade with a ₹9,000 trade, and keeps ego out of the number.'],
        refs: ['DD P5-R18'],
      }
    }
    case 'too_wide': {
      const w = r.range(2.6, 3.4).toFixed(1)
      return {
        id, kind, title: 'The stop doesn’t fit',
        prompt: `The pause low that would prove you wrong is ${w}% below your maximum entry. What does the house playbook do?`,
        given: [['Logical stop', `${w}% away`], ['Playbook limit', '2%']],
        unit: 'choice', answer: 'skip', tolerance: 0,
        choices: [
          { id: 'squeeze', label: 'Take it, but put the stop at 2% inside the pause' },
          { id: 'skip', label: 'Skip it, or wait for a tighter setup' },
          { id: 'full', label: 'Take it with the wide stop and the full 25% position' },
          { id: 'half', label: 'Take it with the wide stop at half size' },
        ],
        explain: ['A tight stop is a function of a tight entry. A wide logical stop means the entry is late.', 'Moving the stop inside the structure puts it in the noise. Stretching the stop breaks the playbook. Skip.'],
        refs: ['MC P7-R29', 'MC P7-R10'],
      }
    }
    case 'gap_loss': {
      const E = px(r)
      const S = roundTick(E * (1 - r.range(0.012, 0.018)))
      const G = roundTick(S * (1 - r.range(0.015, 0.03)))
      const q = r.int(30, 140)
      const R = (E - G) / (E - S)
      return {
        id, kind, title: 'Gap through the stop',
        prompt: `You carried overnight. The stock opens at ₹${price(G)}, below your stop. Your stop-market order fills at the open. How many R did you lose? (Ignore costs.)`,
        given: [['Shares', `${q}`], ['Entry', `₹${price(E)}`], ['Stop', `₹${price(S)}`], ['Next open', `₹${price(G)}`]],
        unit: 'R', answer: Math.round(R * 100) / 100, tolerance: 0.06,
        explain: [`Planned loss: ${q} × ₹${price(E - S)} = ${rupees(q * (E - S))} (1R).`, `Actual loss: ${q} × ₹${price(E - G)} = ${rupees(q * (E - G))} = ${R.toFixed(2)}R.`, 'A stop caps the loss only if price trades there. Gaps skip it. Your planned loss is not your worst case.'],
        refs: ['MC P5-R25'],
      }
    }
    case 'sl_limit': {
      const T = px(r)
      const L = roundTick(T * 0.998)
      const P2 = roundTick(T * (1 - r.range(0.008, 0.015)))
      return {
        id, kind, title: 'The stop-limit that didn’t fill',
        prompt: `Your stop is an SL-limit: trigger ₹${price(T)}, limit ₹${price(L)}. The last trade was above the trigger, then the next trade prints at ₹${price(P2)}. What happens?`,
        given: [['Trigger', `₹${price(T)}`], ['Limit', `₹${price(L)}`], ['Next trade', `₹${price(P2)}`]],
        unit: 'choice', answer: 'unfilled', tolerance: 0,
        choices: [
          { id: 'trigger', label: `You are filled at ₹${price(T)}` },
          { id: 'limit', label: `You are filled at ₹${price(L)}` },
          { id: 'unfilled', label: `The order triggers but doesn’t fill. You still hold the stock at ₹${price(P2)}.` },
          { id: 'market', label: `You are filled at ₹${price(P2)}` },
        ],
        explain: ['A stop-limit becomes a limit order once triggered: sell no lower than the limit.', 'If price jumps below the limit, nothing fills and you are still in a falling stock. A stop-market (SL-M) would have filled at the next price instead.'],
        refs: ['MC P7-R29'],
      }
    }
    case 'open_profit': {
      const E = px(r)
      const S = roundTick(E * (1 - 0.015))
      const X = roundTick(E * (1 + r.range(0.08, 0.13)))
      const R = (X - S) / (E - S)
      return {
        id, kind, title: 'Open profit is risk',
        prompt: 'You are up nicely and the stop is still at the original level. How many R of open profit are at risk if the stop is hit?',
        given: [['Entry', `₹${price(E)}`], ['Stop (unchanged)', `₹${price(S)}`], ['Price now', `₹${price(X)}`]],
        unit: 'R', answer: Math.round(R * 100) / 100, tolerance: 0.1,
        explain: [`1R = ₹${price(E - S)}. From here to the stop = ₹${price(X - S)}.`, `${price(X - S)} ÷ ${price(E - S)} = ${R.toFixed(2)}R at risk. You would never take a ${Math.round(R)}R risk at entry.`],
        refs: ['DD P4-R8'],
      }
    }
    case 'daily_limit': {
      const lost = r.pick([600, 900, 1200, 1500])
      const left = 3000 - lost - RISK_BUDGET
      return {
        id, kind, title: 'The daily loss limit',
        prompt: `Today you have lost ${rupees(lost)}. The game’s daily stop is 1.5% of the account (₹3,000). A new trade risks ${BUDGET}. If it stops out, how many rupees of today’s limit are left?`,
        given: [['Daily limit', '₹3,000'], ['Lost so far', rupees(lost)], ['New trade risk', BUDGET]],
        unit: 'rupees', answer: left, tolerance: 1,
        explain: [`₹3,000 − ${rupees(lost)} − ${BUDGET} = ${rupees(left)}.`, left <= 0 ? 'No room: the day is over. Stopping is a decision too.' : 'Know the room before you trade. When it is gone, the day is over.'],
        refs: ['DD P5-R28'],
      }
    }
  }
}

const SEQUENCE: PuzzleKind[] = [
  'basic_size', 'basic_size', 'slip_size', 'planned_risk', 'r_multiple',
  'cap_size', 'position_pct', 'slip_size', 'cap_size', 'too_wide',
  'r_multiple', 'gap_loss', 'sl_limit', 'position_pct', 'open_profit',
  'cap_size', 'daily_limit', 'gap_loss', 'r_multiple', 'cap_size',
]

export function dojoPuzzles(seed: number): Puzzle[] {
  const r = new Rng(seed)
  return SEQUENCE.map((k, i) => make(k, r.fork(`p${i}`), i))
}

export function checkAnswer(p: Puzzle, raw: string): boolean {
  if (p.unit === 'choice') return raw === p.answer
  const v = Number(raw.replace(/[₹,%\sR]/g, '').replace('−', '-'))
  if (!Number.isFinite(v)) return false
  return Math.abs(v - (p.answer as number)) <= p.tolerance + 1e-9
}
