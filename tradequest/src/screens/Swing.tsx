import { useEffect, useRef, useState } from 'react'
import { C, CandleChart } from '../components/CandleChart'
import { SWING_CASES } from '../lib/content/swing'
import { freshSwingProgress, getSwingSteps, gradeSwing, swingOutcome, type SwingStep } from '../lib/engine/swing'
import { rMult, signedRupees } from '../lib/format'
import { useSave } from '../lib/store'
import { navigate } from '../router'
import './swing.css'

const phaseLabels: Record<SwingStep['phase'], string> = {
  close: 'After the close',
  open: 'Next-session check',
  manage: 'Daily management',
  review: 'Journal',
}

const lineColors = { pivot: C.trigger, stop: C.stop, limit: C.maxEntry }
const pickLabels = ['A', 'B', 'C', 'D']
const compactChartQuery = '(max-width: 720px)'

export function Swing() {
  const { save, update } = useSave()
  const progress = save.swing ?? freshSwingProgress()
  const scenario = SWING_CASES[progress.caseIndex]
  const steps = getSwingSteps(scenario)
  const step = steps[progress.stepIndex]
  const choice = step ? progress.answers[step.id] : undefined
  const [showOutcome, setShowOutcome] = useState(false)
  const [compactChart, setCompactChart] = useState(() => window.matchMedia(compactChartQuery).matches)
  const grade = step ? null : gradeSwing(scenario, progress.answers)
  const outcome = showOutcome && grade ? swingOutcome(scenario) : null
  const nextCase = SWING_CASES[progress.caseIndex + 1]
  const heading = useRef<HTMLHeadingElement>(null)
  const feedback = useRef<HTMLHeadingElement>(null)
  const outcomeHeading = useRef<HTMLHeadingElement>(null)
  const focusNext = useRef<'heading' | 'feedback' | null>(null)

  useEffect(() => {
    if (focusNext.current === 'feedback') feedback.current?.focus()
    else if (focusNext.current === 'heading') heading.current?.focus()
    focusNext.current = null
  }, [progress.caseIndex, progress.stepIndex, choice])

  useEffect(() => {
    if (showOutcome) outcomeHeading.current?.focus()
  }, [showOutcome])

  useEffect(() => {
    const query = window.matchMedia(compactChartQuery)
    const sync = () => setCompactChart(query.matches)
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  const matchesVisibleStep = (current: typeof progress) =>
    current.caseIndex === progress.caseIndex && current.stepIndex === progress.stepIndex

  const choose = (answer: string) => {
    if (!step || choice !== undefined) return
    focusNext.current = 'feedback'
    update((state) => {
      const current = state.swing ?? freshSwingProgress()
      if (!matchesVisibleStep(current) || current.answers[step.id] !== undefined) return state
      return { ...state, swing: { ...current, answers: { ...current.answers, [step.id]: answer } } }
    })
  }

  const advance = () => {
    if (!step || choice === undefined) return
    focusNext.current = 'heading'
    update((state) => {
      const current = state.swing ?? freshSwingProgress()
      if (!matchesVisibleStep(current) || current.answers[step.id] === undefined) return state
      const stepIndex = current.stepIndex + 1
      if (stepIndex < steps.length) return { ...state, swing: { ...current, stepIndex } }
      const { score, gated, passed } = gradeSwing(scenario, current.answers)
      const completed = [...current.completed, { caseId: scenario.id, score, gated, passed, outcome: swingOutcome(scenario) }].slice(-40)
      return { ...state, swing: { ...current, stepIndex, completed } }
    })
  }

  const startCase = (caseIndex: number) => {
    setShowOutcome(false)
    focusNext.current = 'heading'
    update((state) => {
      const current = state.swing ?? freshSwingProgress()
      return { ...state, swing: { ...current, caseIndex, stepIndex: 0, answers: {} } }
    })
  }

  const activeAttempt = `${scenario.guided ? 'Guided lesson' : 'Practice case'} ${progress.caseIndex + 1} of ${SWING_CASES.length}`

  return (
    <div className="swing-lesson">
      <header className="swing-masthead">
        <div>
          <p className="swing-overline">End-of-Day Swing</p>
          <h1>Your First Swing</h1>
          <p className="swing-intro">Plan a trade after the close, make a brief check next session, and manage it one day at a time.</p>
        </div>
        <div className="swing-progress">
          <div className="swing-progress-caption">
            <strong>{activeAttempt}</strong>
            <span>{step ? `Decision ${progress.stepIndex + 1} of ${steps.length}` : 'Debrief'}</span>
          </div>
          <div className="swing-progress-steps" aria-hidden="true">
            {steps.map((item, index) => (
              <span key={item.id} className={index < progress.stepIndex ? 'done' : index === progress.stepIndex ? 'current' : ''} />
            ))}
          </div>
        </div>
      </header>

      {step ? (
        <div className="swing-layout">
          <section className="swing-visual" aria-label="Market information">
            <div className="swing-visual-head">
              <h2>{scenario.company}</h2>
              <p className="swing-visual-copy small">{scenario.description}</p>
            </div>
            {step.facts.length > 0 && (
              <dl className="swing-facts">
                {step.facts.map(({ label, value }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            <CandleChart
              bars={scenario.bars.slice(0, step.chartEnd)}
              lines={step.lines?.map(({ price, label, kind }) => ({ price, label, color: lineColors[kind], dash: true }))}
              height={compactChart ? 184 : 272}
              xTickEvery={5}
              xLabel={(index) => {
                const offset = index + 1 - steps[0].chartEnd
                return offset === 0 ? 'Signal' : offset > 0 ? `Day ${offset}` : `−${Math.abs(offset)}`
              }}
              ariaLabel={`${scenario.company} simulated daily price and volume through the current decision`}
            />
            <p className="swing-chart-note">Each candle shows one completed trading session. Next-session quotes appear above the chart.</p>
          </section>

          <section className="swing-decision" aria-labelledby="swing-question">
            <div>
              <p className="swing-overline">{phaseLabels[step.phase]}</p>
              <h2 ref={heading} tabIndex={-1} id="swing-question">{step.title}</h2>
            </div>
            <p className="swing-prompt">{step.prompt}</p>
            {scenario.guided && step.hint && choice === undefined && (
              <p className="swing-guide"><strong>Guide.</strong> {step.hint}</p>
            )}
            <div className="swing-choices" role="group" aria-labelledby="swing-question">
              {step.options.map((option, index) => {
                const selected = choice === option.id
                const correct = choice !== undefined && option.id === step.correct
                const wrong = selected && !correct
                return (
                  <button
                    key={option.id}
                    type="button"
                    className={`swing-choice${correct ? ' correct' : wrong ? ' incorrect' : ''}`}
                    aria-pressed={selected}
                    disabled={choice !== undefined}
                    onClick={() => choose(option.id)}
                  >
                    <span className="swing-choice-key" aria-hidden="true">{correct ? '✓' : wrong ? '×' : (pickLabels[index] ?? index + 1)}</span>
                    <span>{option.label}</span>
                  </button>
                )
              })}
            </div>
            {choice !== undefined && (
              <>
                <div className={`swing-feedback${choice === step.correct ? '' : ' incorrect'}`}>
                  <h3 ref={feedback} tabIndex={-1}>{choice === step.correct ? 'Correct decision · 1/1' : 'Review this decision · 0/1'}</h3>
                  <p>{step.coach}</p>
                  {step.gate?.includes(choice) && <p><strong>Risk breach.</strong> This attempt cannot pass the risk check.</p>}
                </div>
                <button type="button" className="btn primary lg swing-next" onClick={advance}>
                  {progress.stepIndex + 1 === steps.length ? 'Review my decisions' : 'Continue'} →
                </button>
              </>
            )}
          </section>
        </div>
      ) : grade && (
          <section className="swing-review" aria-labelledby="swing-debrief">
            <div className="row between wrap">
              <div>
                <p className="swing-overline">Decision debrief</p>
                <h2 ref={heading} tabIndex={-1} id="swing-debrief">{scenario.title}</h2>
              </div>
              <p className={`swing-review-score${grade.passed ? '' : ' incorrect'}`} aria-label={`${grade.score} out of 100`}>{grade.score}<span className="small muted"> / 100</span></p>
            </div>
            <p className="muted">
              {grade.gated
                ? 'This attempt had a risk breach. Review the decision below and rehearse it again.'
                : grade.passed
                  ? 'You passed the decision check for this case.'
                  : 'Review the missed decisions, then try the same case again.'}
            </p>
            <ul className="swing-recaps" aria-label="Decision review">
              {grade.details.map((detail) => (
                <li key={detail.stepId}>
                  <div>
                    <strong>{detail.title}</strong>
                    {!detail.correct && (
                      <div className="swing-recap-feedback">
                        {detail.answer && <p className="muted small">You chose “{detail.answer}”</p>}
                        <p>{detail.coach}</p>
                      </div>
                    )}
                  </div>
                  <strong className={detail.correct ? 'good' : 'warn'}>{detail.correct ? 'Correct' : detail.gated ? 'Risk breach' : 'Review'}</strong>
                </li>
              ))}
            </ul>
            {outcome ? (
              <div className="swing-outcome" aria-live="polite">
                <h3 ref={outcomeHeading} tabIndex={-1}>{outcome.title}</h3>
                {outcome.net !== null && outcome.r !== null && (
                  <p className="swing-outcome-values"><span>{rMult(outcome.r)}</span><span>{signedRupees(outcome.net)} net</span></p>
                )}
                <p className="muted">{outcome.description}</p>
                <p className="tiny muted mt8">Simulated result for the playbook’s actions.</p>
              </div>
            ) : (
              <button type="button" className="btn lg swing-next" onClick={() => setShowOutcome(true)}>Show simulated outcome</button>
            )}
            <div className="row wrap">
              {nextCase ? (
                <button type="button" className="btn primary lg" onClick={() => startCase(progress.caseIndex + 1)}>Next practice case →</button>
              ) : (
                <button type="button" className="btn primary lg" onClick={() => navigate('/swing/practice')}>Open practice missions →</button>
              )}
              <button type="button" className="btn lg" onClick={() => startCase(progress.caseIndex)}>Replay this case</button>
              {progress.caseIndex > 0 && <button type="button" className="btn ghost lg" onClick={() => startCase(0)}>Back to the guided lesson</button>}
            </div>
          </section>
      )}
    </div>
  )
}
