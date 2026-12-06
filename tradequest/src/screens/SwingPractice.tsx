import { Fragment, useEffect, useRef, useState } from 'react'
import { CandleChart } from '../components/CandleChart'
import { Coach, ProgressBar } from '../components/ui'
import { practiceResult, SWING_PRACTICE, type PracticeMission } from '../lib/content/swingPractice'
import { useSave } from '../lib/store'
import { navigate } from '../router'

export function SwingPractice() {
  const { save, update } = useSave()
  const [active, setActive] = useState<PracticeMission | null>(null)
  const [step, setStep] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  const picks = active ? save.swingPractice[active.id]?.picks ?? [] : []
  const turn = active?.turns[step]
  const choice = picks[step] ?? null
  const completed = SWING_PRACTICE.filter((mission) => save.swingPractice[mission.id]?.passed).length

  useEffect(() => {
    if (active) heading.current?.focus()
  }, [active, step])

  useEffect(() => {
    if (choice !== null) next.current?.focus()
  }, [choice])

  const open = (mission: PracticeMission) => {
    const saved = save.swingPractice[mission.id]?.picks ?? []
    const openStep = mission.turns.findIndex((_, index) => saved[index] == null)
    setStep(openStep < 0 ? mission.turns.length : openStep)
    setActive(mission)
    window.scrollTo({ top: 0 })
  }

  const advance = () => {
    setStep((current) => current + 1)
    window.scrollTo({ top: 0 })
  }

  if (!active) {
    return (
      <div className="container narrow col gap16" style={{ padding: 0 }}>
        <div className="row wrap">
          <button className="btn ghost sm" onClick={() => navigate('/swing')}>
            ← End-of-Day Swing
          </button>
          <span className="pill blue">{completed} of {SWING_PRACTICE.length} passed</span>
        </div>
        <div className="col gap6">
          <h1>Swing practice missions</h1>
          <p className="muted">Use the information available at each checkpoint. These untimed missions score your decisions.</p>
        </div>
        <div className="col">
          {SWING_PRACTICE.map((mission) => {
            const progress = save.swingPractice[mission.id]
            const result = practiceResult(mission, progress?.picks ?? [])
            const action = result.complete ? 'Review' : result.answered ? 'Resume' : 'Start'
            return (
              <div className="card row between wrap" key={mission.id}>
                <div className="grow">
                  <h3>{mission.title}</h3>
                  <p className="small muted">{mission.description}</p>
                </div>
                {progress?.passed && <span className="pill good">Passed</span>}
                <button className="btn" onClick={() => open(mission)} aria-label={`${action} ${mission.title}`}>
                  {action}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  if (!turn) {
    const result = practiceResult(active, picks)
    return (
      <div className="container narrow col gap16" style={{ padding: 0 }}>
        <button className="btn ghost sm" style={{ alignSelf: 'flex-start' }} onClick={() => setActive(null)}>
          ← All missions
        </button>
        <div className="card col">
          <h1 ref={heading} tabIndex={-1}>{active.title}</h1>
          <div className="row wrap">
            <strong className={result.passed ? 'good' : 'warn'}>{result.passed ? 'Passed' : 'Practice again'}</strong>
            <span className="pill">{result.correct} / {active.turns.length} decisions correct</span>
            {result.breaches > 0 && <span className="pill bad">{result.breaches} critical risk {result.breaches === 1 ? 'error' : 'errors'}</span>}
          </div>
          <p className="muted small">Pass with at least {result.required} correct decisions and zero critical risk errors.</p>
          <div className="row wrap mt8">
            <button className="btn primary" onClick={() => setActive(null)}>Back to missions</button>
            <button className="btn" onClick={() => {
              update((current) => ({
                ...current,
                swingPractice: { ...current.swingPractice, [active.id]: { picks: [], passed: current.swingPractice[active.id]?.passed ?? false } },
              }))
              setStep(0)
              window.scrollTo({ top: 0 })
            }}>Try again</button>
          </div>
        </div>
        <div className="col" aria-label="Decision review">
          {active.turns.map((item, i) => {
            const pick = picks[i]
            const correct = pick === item.answer
            return (
              <details key={item.checkpoint} className="card tight">
                <summary>
                  <span className={correct ? 'good' : 'bad'}>{correct ? 'Correct' : 'Review'}</span> · {item.checkpoint}
                </summary>
                <p className="mt8"><strong>{item.prompt}</strong></p>
                {pick != null && <p className="small muted mt8">You chose {item.choices[pick]?.text}</p>}
                <p className="small mt8">{item.coach}</p>
              </details>
            )
          })}
        </div>
      </div>
    )
  }

  const showFeedback = choice !== null
  const correct = choice === turn.answer
  const breached = choice !== null && turn.choices[choice]?.critical
  const bars = turn.bars

  return (
    <div className="container narrow col gap16" style={{ padding: 0 }}>
      <div className="row between wrap">
        <button className="btn ghost sm" onClick={() => setActive(null)}>
          ← All missions
        </button>
        <span className="small muted">Decision {step + 1} of {active.turns.length}</span>
      </div>
      <div className="col gap6">
        <h1>{active.title}</h1>
        <ProgressBar value={(step + Number(showFeedback)) / active.turns.length} />
      </div>
      <article className="card col gap16">
        <div className="col gap6">
          <strong className="small muted">{turn.checkpoint}</strong>
          <h2 ref={heading} tabIndex={-1}>{turn.prompt}</h2>
        </div>
        {bars && (
          <CandleChart bars={bars} height={220} xLabel={(i) => i < bars.length ? `D${i + 1}` : ''} xTickEvery={3} ariaLabel="Completed fictional daily prices and volume" />
        )}
        <dl className="kv" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', margin: 0 }}>
          {turn.facts.map(([label, value]) => (
            <Fragment key={label}>
              <dt style={{ color: 'var(--text-2)' }}>{label}</dt>
              <dd>{value}</dd>
            </Fragment>
          ))}
        </dl>
        <div className="col" role="group" aria-label="Choose your action">
          {turn.choices.map((option, i) => (
            <button
              key={option.text}
              className={`choice${showFeedback && i === turn.answer ? ' right' : ''}${choice === i && !correct ? ' wrong' : ''}`}
              disabled={showFeedback}
              onClick={() => {
                update((current) => {
                  const previous = current.swingPractice[active.id]
                  if (previous?.picks?.[step] != null) return current
                  const updated = previous?.picks?.slice() ?? []
                  updated[step] = i
                  const passed = previous?.passed || practiceResult(active, updated).passed
                  return { ...current, swingPractice: { ...current.swingPractice, [active.id]: { picks: updated, passed } } }
                })
              }}
            >
              {option.text}
            </button>
          ))}
        </div>
        {showFeedback && (
          <div className="col">
            <div role="status">
              <Coach point={{ school: 'framework', title: correct ? 'Correct decision' : breached ? 'Critical risk error' : 'Review this decision', text: turn.coach, refs: [] }} />
            </div>
            <div>
              <button ref={next} className="btn primary" onClick={advance}>
                {step + 1 === active.turns.length ? 'Review mission' : 'Next decision →'}
              </button>
            </div>
          </div>
        )}
      </article>
    </div>
  )
}
