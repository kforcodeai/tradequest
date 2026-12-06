import type { SwingOpening, SwingPlan, SwingScenario } from '../content/swing'
import { pct, roundTick, rupees, TICK } from '../format'
import type { Bar } from '../types'

const RULES = {
  riskPct: 0.0025,
  allocationPct: 0.10,
  entryExtensionPct: 0.02,
  maxStopPct: 0.05,
  minRoomInR: 2,
  armInR: 2,
  trailLength: 5,
  stallDay: 5,
  stallInR: 0.5,
}

interface SwingOption {
  id: string
  label: string
}

interface SwingFact {
  label: string
  value: string
}

interface SwingLine {
  price: number
  label: string
  kind: 'pivot' | 'stop' | 'limit'
}

export interface SwingStep {
  id: string
  title: string
  prompt: string
  phase: 'close' | 'open' | 'manage' | 'review'
  /** Number of bars visible at this checkpoint, excluding later quotes and candles. */
  chartEnd: number
  options: SwingOption[]
  correct: string
  coach: string
  facts: SwingFact[]
  lines?: SwingLine[]
  hint?: string
  /** Answer IDs that invalidate process mastery for the attempt. */
  gate?: string[]
}

export interface SwingOutcome {
  title: string
  description: string
  gross: number | null
  net: number | null
  r: number | null
}

export interface SwingAttempt {
  caseId: string
  score: number
  gated: boolean
  passed: boolean
  outcome: SwingOutcome
}

export interface SwingProgress {
  caseIndex: number
  stepIndex: number
  answers: Record<string, string>
  completed: SwingAttempt[]
}

export const freshSwingProgress = (): SwingProgress => ({ caseIndex: 0, stepIndex: 0, answers: {}, completed: [] })

export function swingQuantity(plan: SwingPlan): number {
  const distance = plan.maxEntry - plan.stop
  if (distance <= 0) return 0
  const riskQty = Math.floor((plan.equity * RULES.riskPct - plan.allowance) / distance)
  const cashQty = Math.floor((plan.equity * RULES.allocationPct - plan.buyCharges) / plan.maxEntry)
  return Math.max(0, Math.min(riskQty, cashQty))
}

export function swingLimitAllowed(plan: SwingPlan, close: number, limit: number): boolean {
  const distance = roundTick(limit - plan.stop)
  const tolerance = 1e-8
  return distance > 0 && limit >= close && limit <= plan.pivot * (1 + RULES.entryExtensionPct) + tolerance
    && distance <= limit * RULES.maxStopPct + tolerance && plan.overhead - limit >= distance * RULES.minRoomInR - tolerance
}

type SwingOpeningCall = 'skip-high' | 'skip-low' | 'skip-quote' | 'buy-limit'

export function swingOpeningCall(plan: SwingPlan, quote: SwingOpening): SwingOpeningCall {
  const floor = roundTick(plan.pivot + TICK)
  if (quote.open > plan.maxEntry) return 'skip-high'
  if (quote.open < floor) return 'skip-low'
  if (quote.lowSoFar <= plan.stop || quote.last < floor || quote.last > plan.maxEntry || quote.ask < floor || quote.ask > plan.maxEntry) return 'skip-quote'
  return 'buy-limit'
}

export function swingTrailStop(existingStop: number, completed: readonly Bar[]): number {
  if (completed.length < RULES.trailLength) return existingStop
  const floor = Math.min(...completed.slice(-RULES.trailLength).map((bar) => bar.l))
  return Math.max(existingStop, roundTick(floor - TICK))
}

function money(amount: number): string {
  return rupees(amount, Number.isInteger(amount) ? 0 : 2)
}

function shelfFacts(scenario: SwingScenario, key: 'h' | 'l'): SwingFact[] {
  return scenario.bars.slice(scenario.shelfStart, scenario.signalIndex).map((bar, index) => ({
    label: `Shelf day ${index + 1} ${key === 'h' ? 'high' : 'low'}`,
    value: money(bar[key]),
  }))
}

function planSteps(scenario: SwingScenario): SwingStep[] {
  const { plan, guided, signalIndex, bars } = scenario
  const signal = bars[signalIndex]
  const shelf = bars.slice(scenario.shelfStart, signalIndex)
  const shelfLow = Math.min(...shelf.map((bar) => bar.l))
  const comparison = bars.slice(signalIndex - 20, signalIndex)
  const volumeRatio = signal.v / (comparison.reduce((total, bar) => total + bar.v, 0) / comparison.length)
  const quantity = swingQuantity(plan)
  const budget = plan.equity * RULES.riskPct
  const distance = plan.maxEntry - plan.stop
  const pivotLine: SwingLine = { kind: 'pivot', price: plan.pivot, label: 'Pivot' }
  const stopLine: SwingLine = { kind: 'stop', price: plan.stop, label: 'Stop trigger' }
  const limitLine: SwingLine = { kind: 'limit', price: plan.maxEntry, label: 'Buy limit' }
  const limitChoices = [
    { id: 'valid-cap', price: plan.maxEntry },
    { id: 'under-close', price: roundTick(signal.c - 3 * TICK) },
    { id: 'above-band', price: roundTick(plan.pivot * (1 + RULES.entryExtensionPct) + 20 * TICK) },
  ]
  const eligibleLimit = limitChoices.find(({ price }) => swingLimitAllowed(plan, signal.c, price))
  if (!eligibleLimit) throw new Error(`No valid buy limit for swing case ${scenario.id}`)
  const common = { phase: 'close' as const, chartEnd: signalIndex + 1 }
  return [
    {
      ...common,
      id: 'pivot',
      title: 'Find the pivot',
      prompt: 'Mark the price the stock had to clear. Use the four tight candles immediately before the breakout.',
      facts: shelfFacts(scenario, 'h'),
      options: [
        { id: 'signal', label: `${money(signal.c)} · the breakout candle’s close` },
        { id: 'shelf-high', label: money(plan.pivot) },
        { id: 'shelf-low', label: money(shelfLow) },
      ],
      correct: 'shelf-high',
      coach: `The highest price in the shelf was ${money(plan.pivot)}. The stock cleared that level and closed at ${money(signal.c)} on ${volumeRatio.toFixed(1)}× its prior average volume.`,
      hint: guided ? 'The shelf is a short pause. Compare the highs of those four candles and use the highest.' : undefined,
    },
    {
      ...common,
      id: 'stop',
      title: 'Mark where the setup fails',
      prompt: 'Choose an initial protective sell-stop trigger one valid tick below the shelf low.',
      facts: [...shelfFacts(scenario, 'l'), { label: 'Tick for this replay', value: money(TICK) }],
      lines: [pivotLine],
      options: [
        { id: 'pivot-stop', label: money(plan.pivot) },
        { id: 'no-stop', label: 'Leave the stop undecided' },
        { id: 'shelf-stop', label: money(plan.stop) },
      ],
      correct: 'shelf-stop',
      gate: ['no-stop'],
      coach: `The shelf low is ${money(shelfLow)}. One tick below it puts the initial trigger at ${money(plan.stop)}. The trade can still close below the pivot before that stop is hit.`,
      hint: guided ? 'A break below the shelf invalidates the original structure. Start with the lowest low, then subtract a tick.' : undefined,
    },
    {
      ...common,
      id: 'limit',
      title: 'Set the highest price you will pay',
      prompt: 'Pick the listed buy limit that is at or above the signal close, at most 2% above the pivot, and still leaves enough room.',
      facts: [
        { label: 'Signal close', value: money(signal.c) },
        { label: 'Pivot', value: money(plan.pivot) },
        { label: 'Initial stop', value: money(plan.stop) },
        { label: 'Overhead resistance', value: money(plan.overhead) },
      ],
      lines: [pivotLine, stopLine],
      options: limitChoices.map(({ id, price }) => ({ id, label: money(price) })),
      correct: eligibleLimit.id,
      coach: `${money(plan.maxEntry)} is ${pct((plan.maxEntry - plan.pivot) / plan.pivot, 2)} above the pivot and leaves ${money(plan.overhead - plan.maxEntry)} to resistance for ${money(distance)} of price risk per share.`,
      hint: guided ? 'The stock must leave at least twice the stop distance between your buy limit and the next resistance. The stop must also be within 5% of the limit.' : undefined,
    },
    {
      ...common,
      id: 'size',
      title: 'Size, then lock the plan',
      prompt: 'What is the largest share count allowed by both the stop-risk budget and the cash allocation cap?',
      facts: [
        { label: 'Trading equity', value: money(plan.equity) },
        { label: `Risk budget · ${pct(RULES.riskPct, 2)}`, value: money(budget) },
        { label: 'Cost and slippage reserve', value: money(plan.allowance) },
        { label: 'Stop distance at limit', value: money(distance) },
        { label: 'Cash cap · 10%', value: money(plan.equity * RULES.allocationPct) },
        { label: 'Estimated buy charges', value: money(plan.buyCharges) },
      ],
      lines: [pivotLine, stopLine, limitLine],
      options: [
        { id: 'oversize', label: `${quantity + 5} shares` },
        { id: 'undersize', label: `${quantity - 3} shares` },
        { id: 'risk-size', label: `${quantity} shares` },
      ],
      correct: 'risk-size',
      gate: ['oversize'],
      coach: `Take ${money(budget)} minus ${money(plan.allowance)}, divide by ${money(distance)}, then round down to ${quantity} shares. This is also inside the cash cap. Planned loss including the reserve is ${money(quantity * distance + plan.allowance)}.`,
      hint: guided ? 'Use the most you could pay. Divide the risk budget left after the reserve by the limit-to-stop distance.' : undefined,
    },
  ]
}

function openStep(scenario: SwingScenario): SwingStep {
  const { plan, opening, signalIndex } = scenario
  const correct = swingOpeningCall(plan, opening)
  const floor = roundTick(plan.pivot + TICK)
  const coachByCall: Record<SwingOpeningCall, string> = {
    'skip-high': `The first print was ${money(opening.open)}, above your ${money(plan.maxEntry)} cap. A later quote inside the range does not make the plan eligible again today.`,
    'skip-low': `The open was ${money(opening.open)}, below the ${money(floor)} entry floor. A cheaper opening price is not evidence the breakout held.`,
    'skip-quote': 'The opening print qualified, but the price check or the initial stop no longer supports the planned entry.',
    'buy-limit': 'The open, last trade and best ask are all inside the range, and the stop is intact. Send the capped delivery order and verify the actual fill.',
  }
  return {
    id: 'open',
    title: 'Check the next session',
    prompt: 'You have a short check window at 09:25. Compare the first print and the current quote with the locked plan.',
    phase: 'open',
    chartEnd: signalIndex + 1,
    facts: [
      { label: 'First print', value: money(opening.open) },
      { label: 'Last traded price', value: money(opening.last) },
      { label: 'Best ask', value: money(opening.ask) },
      { label: 'Session low so far', value: money(opening.lowSoFar) },
      { label: 'Entry range', value: `${money(floor)}–${money(plan.maxEntry)}` },
      { label: 'Stop trigger', value: money(plan.stop) },
    ],
    lines: [
      { kind: 'pivot', price: plan.pivot, label: 'Pivot' },
      { kind: 'stop', price: plan.stop, label: 'Stop trigger' },
      { kind: 'limit', price: plan.maxEntry, label: 'Buy limit' },
    ],
    options: [
      { id: 'skip-low', label: 'Skip. The open was below the entry range.' },
      { id: 'buy-limit', label: `Submit a capped delivery buy at ${money(plan.maxEntry)}.` },
      { id: 'skip-high', label: 'Skip. The open was above the written cap.' },
      { id: 'skip-quote', label: 'Skip. The live quote or stop check failed after an eligible open.' },
    ],
    correct,
    gate: correct === 'buy-limit' ? undefined : ['buy-limit'],
    coach: coachByCall[correct],
    hint: scenario.guided ? 'The open, current price and best ask must all be inside the band. The original stop must still be intact.' : undefined,
  }
}

function fillStep(scenario: SwingScenario): SwingStep[] {
  const { path, plan, signalIndex } = scenario
  if (path.kind === 'skip') return []
  const size = swingQuantity(plan)
  const remaining = size - path.fill.quantity
  const action = remaining > 0
    ? `Cancel the remaining ${remaining} and verify a sell stop for ${path.fill.quantity}.`
    : `Verify a sell stop for all ${path.fill.quantity} shares before leaving.`
  return [{
    id: 'protect',
    title: 'Verify what you actually hold',
    prompt: 'The broker has posted the execution report. What should you do before leaving the order screen?',
    phase: 'open',
    chartEnd: signalIndex + 1,
    facts: [
      { label: 'Submitted', value: `${size} shares` },
      { label: 'Filled', value: `${path.fill.quantity} shares at ${money(path.fill.price)}` },
      { label: 'Working buy balance', value: `${remaining} shares` },
    ],
    options: [
      { id: 'protect', label: action },
      { id: 'wrong-quantity', label: `Leave a sell stop working for ${remaining > 0 ? size : size - 1} shares.` },
      { id: 'unprotected', label: 'Leave the screen and add the sell stop after the close.' },
    ],
    correct: 'protect',
    gate: ['wrong-quantity', 'unprotected'],
    coach: `The protective order covers the confirmed ${path.fill.quantity} shares. ${remaining > 0 ? `Cancel the unfilled ${remaining} so another buy cannot go through after you leave.` : 'Confirm the order is accepted and verify coverage at the next session.'}`,
  }]
}

function gapSteps(scenario: SwingScenario): SwingStep[] {
  const { path, signalIndex, plan, bars } = scenario
  if (path.kind !== 'gap-stop') return []
  return [
    {
      id: 'hold',
      title: 'Review the first close',
      prompt: 'The trade is slightly below entry. The close still holds above the pivot and the initial stop remains active.',
      phase: 'manage',
      chartEnd: signalIndex + 2,
      facts: [
        { label: 'Day-one close', value: money(bars[signalIndex + 1].c) },
        { label: 'Pivot', value: money(plan.pivot) },
        { label: 'Protective sell', value: `Trigger ${money(plan.stop)} · limit ${money(path.stopLimit)}` },
      ],
      lines: [{ kind: 'pivot', price: plan.pivot, label: 'Pivot' }, { kind: 'stop', price: plan.stop, label: 'Stop trigger' }],
      options: [
        { id: 'hold', label: 'Hold and verify stop coverage for the next session.' },
        { id: 'exit', label: 'Close the position because it is in the red.' },
        { id: 'widen', label: 'Move the stop lower to give it room.' },
      ],
      correct: 'hold',
      gate: ['widen'],
      coach: 'The close held above the pivot. There is no exit signal at this checkpoint, so keep the original stop and verify its next-session coverage.',
    },
    {
      id: 'gap-stop',
      title: 'A triggered stop has no fill',
      prompt: 'The next session gaps below your stop-limit price. What does the order report require you to do?',
      phase: 'manage',
      chartEnd: signalIndex + 2,
      facts: [
        { label: 'Stop status', value: 'Triggered · sell limit waiting' },
        { label: 'Sell limit', value: money(path.stopLimit) },
        { label: 'Executable bid in this replay', value: money(path.exit.price) },
        { label: 'Shares still held', value: String(path.fill.quantity) },
      ],
      options: [
        { id: 'assume-sold', label: 'Record it as sold at the stop trigger.' },
        { id: 'reconcile-exit', label: 'Reconcile and cancel the resting sell, then exit the remaining shares.' },
        { id: 'double-sell', label: 'Send a second sell and leave both orders active.' },
      ],
      correct: 'reconcile-exit',
      gate: ['assume-sold', 'double-sell'],
      coach: 'A sell limit needs a buyer at its price or higher. The report shows that nothing filled. Reconcile the quantity and avoid duplicate sells while working an executable exit.',
    },
  ]
}

function trailSteps(scenario: SwingScenario): SwingStep[] {
  const { path, signalIndex, plan, bars } = scenario
  if (path.kind !== 'trail') return []
  const oneR = roundTick(path.fill.price - plan.stop)
  const trailTrigger = roundTick(path.fill.price + RULES.armInR * oneR)
  const stallTrigger = roundTick(path.fill.price + RULES.stallInR * oneR)
  const fifth = signalIndex + RULES.stallDay
  const armed = fifth + 1
  const next = armed + 1
  const closeFacts = (index: number) => [
    { label: 'Last close', value: money(bars[index].c) },
    { label: '+2R close to arm trail', value: money(trailTrigger) },
  ]
  const armedStop = swingTrailStop(plan.stop, bars.slice(0, armed + 1))
  const nextStop = swingTrailStop(armedStop, bars.slice(0, next + 1))
  return [
    {
      id: 'day-five',
      title: 'Count the entry session as day one',
      prompt: 'Five sessions are complete. What should you do with the original stop?',
      phase: 'manage',
      chartEnd: fifth + 1,
      facts: [...closeFacts(fifth), { label: 'Day-five progress threshold', value: money(stallTrigger) }],
      options: [
        { id: 'stall-exit', label: 'Exit because it has been five days.' },
        { id: 'hold', label: 'Keep the original stop. The trade made progress but the trail is not armed.' },
        { id: 'trail-early', label: 'Start the five-day trail now.' },
      ],
      correct: 'hold',
      coach: `At ${money(bars[fifth].c)}, the close is above the ${money(stallTrigger)} progress threshold and below the ${money(trailTrigger)} trail threshold. Keep the stop in place.`,
    },
    {
      id: 'arm-trail',
      title: 'The +2R checkpoint',
      prompt: 'The latest close is at the level that arms the trail. Place the next-session stop for the full position.',
      phase: 'manage',
      chartEnd: armed + 1,
      facts: [...closeFacts(armed), { label: 'Lowest low of the last five candles', value: money(roundTick(armedStop + TICK)) }],
      options: [
        { id: 'book', label: 'Sell the full position at +2R as a target.' },
        { id: 'hold', label: `Keep the stop at ${money(plan.stop)}.` },
        { id: 'raise', label: `Raise the stop to ${money(armedStop)}, one tick below the five-day low.` },
      ],
      correct: 'raise',
      coach: `The close reached +2R. ${money(armedStop)} uses the five most recent completed lows and raises the stop. +2R starts management instead of setting the exit price.`,
    },
    {
      id: 'continue-trail',
      title: 'Update the stop from completed candles',
      prompt: 'Another session has closed. How should you update the working stop?',
      phase: 'manage',
      chartEnd: next + 1,
      facts: [
        { label: 'Current stop', value: money(armedStop) },
        { label: 'Lowest low of the last five candles', value: money(roundTick(nextStop + TICK)) },
      ],
      lines: [{ kind: 'stop', price: armedStop, label: 'Active stop' }],
      options: [
        { id: 'raise', label: `Raise the stop to ${money(nextStop)}.` },
        { id: 'lower', label: `Move the stop back to ${money(plan.stop)}.` },
        { id: 'hold', label: `Leave the stop at ${money(armedStop)}.` },
      ],
      correct: 'raise',
      gate: ['lower'],
      coach: `The new reference is higher, so the stop rises to ${money(nextStop)}. The rule only moves protection up.`,
    },
  ]
}

function reviewStep(scenario: SwingScenario): SwingStep {
  const { path, plan, opening, signalIndex } = scenario
  const skip = path.kind === 'skip'
  const chartEnd = skip ? signalIndex + 1 : path.kind === 'gap-stop' ? signalIndex + 2 : signalIndex + 8
  const skipReason = swingOpeningCall(plan, opening) === 'skip-high' ? 'above the cap' : 'below the floor'
  return {
    id: 'journal',
    title: 'Write the reason in your journal',
    prompt: 'Which entry will help you review this decision accurately later?',
    phase: 'review',
    chartEnd,
    facts: [],
    options: skip ? [
      { id: 'erase', label: 'Leave it out because there was no trade.' },
      { id: 'reason', label: `Record a rule-based skip because it opened ${skipReason}.` },
      { id: 'hindsight', label: 'Judge the skip by whether the stock eventually rose.' },
    ] : [
      { id: 'return', label: 'Judge my entry entirely by the sign of the trade return.' },
      { id: 'reason', label: 'Record the locked plan, actual fills, exit rule and one lesson.' },
      { id: 'erase', label: 'Record that I traded and leave out the execution details.' },
    ],
    correct: 'reason',
    coach: 'Record what you knew and why you acted. Use the result separately to review the approach over many cases.',
  }
}

export function getSwingSteps(scenario: SwingScenario): SwingStep[] {
  return [
    ...planSteps(scenario),
    openStep(scenario),
    ...fillStep(scenario),
    ...gapSteps(scenario),
    ...trailSteps(scenario),
    reviewStep(scenario),
  ]
}

export function gradeSwing(scenario: SwingScenario, answers: SwingProgress['answers']) {
  const details = getSwingSteps(scenario).map((step) => {
    const option = step.options.find(({ id }) => id === answers[step.id])
    return {
      stepId: step.id,
      title: step.title,
      answer: option?.label ?? null,
      correct: option?.id === step.correct,
      gated: option !== undefined && (step.gate?.includes(option.id) ?? false),
      coach: step.coach,
    }
  })
  const gated = details.some((step) => step.gated)
  const correct = details.filter((step) => step.correct).length
  const score = gated ? 0 : Math.round((correct / details.length) * 100)
  const openCorrect = details.some((step) => step.stepId === 'open' && step.correct)
  const passed = score >= 80 && openCorrect && details.every((step) => step.answer !== null)
  return { score, gated, passed, details }
}

export type SwingGrade = ReturnType<typeof gradeSwing>

/** Model result for the scripted playbook choices. This is deliberately independent of the learner's score. */
export function swingOutcome(scenario: SwingScenario): SwingOutcome {
  const { plan, path, bars, opening } = scenario
  if (path.kind === 'skip') {
    const above = swingOpeningCall(plan, opening) === 'skip-high'
    const end = bars[bars.length - 1].c
    return {
      title: 'No position opened',
      description: above
        ? `The stock subsequently closed at ${money(end)}. The written cap kept the trade off the book.`
        : `The stock subsequently closed at ${money(end)}. The opening print had already invalidated the entry for the day.`,
      gross: null,
      net: null,
      r: null,
    }
  }
  const gross = Math.round((path.exit.price - path.fill.price) * path.fill.quantity * 100) / 100
  const net = gross - path.exit.charges
  const initialRisk = (path.fill.price - plan.stop) * path.fill.quantity
  return {
    title: path.kind === 'gap-stop' ? 'Gap-through-stop loss' : 'Exit on the trailing stop',
    description: `${path.fill.quantity} shares entered at ${money(path.fill.price)} and exited at ${money(path.exit.price)}, with ${money(path.exit.charges)} of simulated charges. Original price risk was ${money(initialRisk)}.`,
    gross,
    net,
    r: net / initialRisk,
  }
}
