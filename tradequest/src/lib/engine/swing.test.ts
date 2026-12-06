import { describe, expect, it } from 'vitest'
import { SWING_CASES, type SwingScenario } from '../content/swing'
import { roundTick, TICK } from '../format'
import { getSwingSteps, gradeSwing, swingLimitAllowed, swingOpeningCall, swingOutcome, swingQuantity, swingTrailStop } from './swing'

const [guided, higherOpen, lowerOpen, transfer] = SWING_CASES

function correctAnswers(scenario: SwingScenario) {
  return Object.fromEntries(getSwingSteps(scenario).map((step) => [step.id, step.correct]))
}

describe('swing case fixtures', () => {
  it('places valid, volume-backed signals near each shelf and its structural stop', () => {
    for (const scenario of SWING_CASES) {
      const { bars, shelfStart, signalIndex, plan } = scenario
      const shelf = bars.slice(shelfStart, signalIndex)
      const signal = bars[signalIndex]
      const volumeBaseline = bars.slice(signalIndex - 20, signalIndex).reduce((sum, bar) => sum + bar.v, 0) / 20
      expect(Math.max(...shelf.map((bar) => bar.h))).toBe(plan.pivot)
      expect(roundTick(Math.min(...shelf.map((bar) => bar.l)) - TICK)).toBe(plan.stop)
      expect(signal.c).toBeGreaterThan(plan.pivot)
      expect(signal.l).toBeGreaterThan(plan.stop)
      expect((signal.c - signal.l) / (signal.h - signal.l)).toBeGreaterThanOrEqual(2 / 3)
      expect(signal.v / volumeBaseline).toBeGreaterThanOrEqual(1.5)
      expect(swingLimitAllowed(plan, signal.c, plan.maxEntry)).toBe(true)
    }
  })

  it('conceals the next daily bar throughout the opening decision and fill check', () => {
    for (const scenario of SWING_CASES) {
      const steps = getSwingSteps(scenario)
      const counts = steps.map((step) => step.chartEnd)
      for (let index = 1; index < counts.length; index++) expect(counts[index]).toBeGreaterThanOrEqual(counts[index - 1])
      for (const step of steps.filter((step) => step.phase === 'close' || step.phase === 'open')) {
        expect(step.chartEnd).toBe(scenario.signalIndex + 1)
      }
      expect(counts[counts.length - 1]).toBeLessThan(scenario.bars.length)
    }
  })
})

describe('swing order decisions', () => {
  it('protects only the filled shares and preserves the actual gap loss', () => {
    expect(swingQuantity(guided.plan)).toBe(25)
    const protect = getSwingSteps(guided).find((step) => step.id === 'protect')!
    expect(protect.options.find((option) => option.id === protect.correct)?.label).toContain('Cancel the remaining 13 and verify a sell stop for 12')
    expect(swingOutcome(guided)).toMatchObject({ gross: -240, net: -268, r: -268 / 96 })
    const grade = gradeSwing(guided, { ...correctAnswers(guided), protect: 'unprotected' })
    expect(grade).toMatchObject({ score: 0, gated: true, passed: false })
  })

  it('rejects both out-of-band opening prints even when the quote has returned to range', () => {
    expect(swingOpeningCall(higherOpen.plan, higherOpen.opening)).toBe('skip-high')
    expect(swingOpeningCall(lowerOpen.plan, lowerOpen.opening)).toBe('skip-low')
    expect(swingOpeningCall(guided.plan, guided.opening)).toBe('buy-limit')
    expect(swingOpeningCall(guided.plan, { ...guided.opening, lowSoFar: guided.plan.stop })).toBe('skip-quote')
    expect(swingOpeningCall(guided.plan, { ...guided.opening, ask: 250.05 })).toBe('skip-quote')
    expect(gradeSwing(higherOpen, { ...correctAnswers(higherOpen), open: 'buy-limit' }).gated).toBe(true)
    expect(swingOutcome(higherOpen).net).toBeNull()
  })

  it('accepts exact extension, stop and room limits and rejects values beyond them', () => {
    const wideRoom = { ...guided.plan, pivot: 300, stop: 295, overhead: 340 }
    expect(swingLimitAllowed(wideRoom, 304, 306)).toBe(true)
    expect(swingLimitAllowed(wideRoom, 304, 306.05)).toBe(false)
    const exactStopAndRoom = { ...guided.plan, pivot: 199, stop: 190, overhead: 220 }
    expect(swingLimitAllowed(exactStopAndRoom, 200, 200)).toBe(true)
    expect(swingLimitAllowed({ ...exactStopAndRoom, stop: 189.95 }, 200, 200)).toBe(false)
    expect(swingLimitAllowed({ ...exactStopAndRoom, overhead: 219.95 }, 200, 200)).toBe(false)
  })

  it('uses the five completed lows after +2R and never lowers a stop', () => {
    expect(swingQuantity(transfer.plan)).toBe(20)
    const steps = getSwingSteps(transfer)
    const armed = steps.find((step) => step.id === 'arm-trail')!
    const update = steps.find((step) => step.id === 'continue-trail')!
    expect(transfer.bars[armed.chartEnd - 1].c).toBe(371)
    expect(swingTrailStop(transfer.plan.stop, transfer.bars.slice(0, armed.chartEnd))).toBe(355)
    expect(swingTrailStop(355, transfer.bars.slice(0, update.chartEnd))).toBe(356.95)
    expect(swingTrailStop(360, transfer.bars.slice(0, update.chartEnd))).toBe(360)
    expect(swingOutcome(transfer)).toMatchObject({ gross: 118, net: 88, r: 0.44 })
  })
})

describe('swing process mastery', () => {
  it('scores a sound loss, winner and disciplined skip equally', () => {
    for (const scenario of SWING_CASES) {
      expect(gradeSwing(scenario, correctAnswers(scenario))).toMatchObject({ score: 100, gated: false, passed: true })
    }
  })

  it('requires a submitted decision at every checkpoint', () => {
    expect(gradeSwing(transfer, { ...correctAnswers(transfer), journal: 'invalid-option' }).passed).toBe(false)
  })

  it('requires a correct opening decision and reason even with a passing average', () => {
    const passingAverage = gradeSwing(higherOpen, { ...correctAnswers(higherOpen), open: 'skip-low' })
    expect(passingAverage).toMatchObject({ score: 83, gated: false, passed: false })
  })
})
