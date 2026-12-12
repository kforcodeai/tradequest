import { useEffect, useRef, useState } from 'react'
import { C, CandleChart } from '../components/CandleChart'
import { ProgressBar, Refs } from '../components/ui'
import { EP_LESSONS } from '../lib/content/epLessons'
import type { Lesson, LessonChart } from '../lib/content/lessonTypes'
import { WORKFLOW_LESSONS } from '../lib/content/workflowLessons'
import { clock } from '../lib/format'
import { useSave } from '../lib/store'

const tracks = [
  { title: 'EP and intraday', lessons: EP_LESSONS },
  { title: 'The trading process', lessons: WORKFLOW_LESSONS },
]
const lessons = tracks.flatMap((track) => track.lessons)

function LessonFigure({ chart }: { chart: LessonChart }) {
  const lines = chart.lines?.map(({ price, label, kind }) => ({ price, label, color: kind === 'stop' ? C.stop : C.trigger, dash: true }))
  return (
    <figure className="lesson-chart">
      <CandleChart
        bars={chart.bars}
        lines={lines}
        overlay={chart.vwap && { prices: chart.vwap, color: C.maxEntry }}
        height={220}
        showVolume={false}
        xTickEvery={3}
        xLabel={(i) => i >= chart.bars.length ? '' : chart.timeframe === 'intraday' ? clock(i) : `Day ${i + 1}`}
        ariaLabel={`Simulated ${chart.timeframe === 'intraday' ? 'one-minute' : 'daily'} candles${chart.vwap ? ' with session VWAP' : ''}`}
      />
      <figcaption className="legend">
        {chart.vwap && <span><span className="sw" style={{ background: C.maxEntry }} />Session VWAP</span>}
        {lines?.map(({ label, color }) => <span key={label}><span className="sw" style={{ background: color }} />{label}</span>)}
      </figcaption>
    </figure>
  )
}

function LessonRunner({ lesson }: { lesson: Lesson }) {
  const { update } = useSave()
  const [answers, setAnswers] = useState<number[]>([])
  const [selection, setSelection] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const nextButton = useRef<HTMLButtonElement>(null)
  const step = answers.length
  const total = lesson.questions.length
  const question = lesson.questions[step]
  const score = answers.filter((choice, i) => choice === lesson.questions[i].correct).length

  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [step])

  useEffect(() => {
    if (checked) nextButton.current?.focus()
  }, [checked])

  function advance() {
    if (selection === null || !checked) return
    if (step + 1 === total) {
      const result = score + Number(selection === question.correct)
      update((save) => ({
        ...save,
        lessonScores: { ...save.lessonScores, [lesson.id]: Math.max(save.lessonScores[lesson.id] ?? 0, result) },
      }))
    }
    setAnswers([...answers, selection])
    setChecked(false)
    setSelection(null)
  }

  if (!question) {
    const nextLesson = lessons[lessons.indexOf(lesson) + 1]
    return (
      <div className="container narrow lesson-screen col gap16">
        <a className="lesson-back" href="#/lessons">← All lessons</a>
        <section className="card col gap16">
          <h1 ref={heading} tabIndex={-1}>Lesson complete</h1>
          <p>{lesson.title} · <strong>{score} of {total} correct</strong></p>
          <div className="row wrap">
            <button className="btn" type="button" onClick={() => setAnswers([])}>Retry lesson</button>
            {nextLesson && <a className="btn primary" href={`#/lessons/${nextLesson.id}`}>Next lesson →</a>}
            {lesson.practice && <a className="btn" href={`#${lesson.practice.route}`}>{lesson.practice.label}</a>}
          </div>
        </section>
      </div>
    )
  }

  const correct = selection === question.correct
  return (
    <div className="container narrow lesson-screen col gap16">
      <a className="lesson-back" href="#/lessons">← All lessons</a>
      <header className="col gap6">
        <h1>{lesson.title}</h1>
        {step === 0 && <p className="muted">{lesson.principle}</p>}
      </header>
      <div className="col gap6">
        <span className="small muted">Decision {step + 1} of {total}</span>
        <ProgressBar value={(step + Number(checked)) / total} />
      </div>
      <section className="card col gap16">
        <h2 ref={heading} tabIndex={-1} className="bigq">{question.prompt}</h2>
        {question.chart && <LessonFigure chart={question.chart} />}
        <div className="col gap6" role="group" aria-label="Answer choices">
          {question.choices.map((choice, i) => (
            <button
              key={choice}
              className={`choice ${checked && i === question.correct ? 'right' : selection === i ? checked ? 'wrong' : 'sel' : ''}`}
              type="button"
              aria-pressed={selection === i}
              disabled={checked}
              onClick={() => setSelection(i)}
            >
              {choice}
            </button>
          ))}
        </div>
        {checked && (
          <div className="card tight lesson-feedback">
            <div role="status">
              <strong className={correct ? 'good' : 'warn'}>{correct ? 'Correct' : `Best choice · ${question.choices[question.correct]}`}</strong>
              <p className="muted mt8">{question.explanation}</p>
            </div>
            <Refs ids={question.refs} />
          </div>
        )}
        <div className="row wrap">
          {checked ? (
            <button className="btn primary" type="button" ref={nextButton} onClick={advance}>
              {step + 1 === total ? 'Finish lesson' : 'Next decision →'}
            </button>
          ) : (
            <button className="btn primary" type="button" disabled={selection === null} onClick={() => setChecked(true)}>Check answer</button>
          )}
        </div>
      </section>
    </div>
  )
}

export function Lessons({ id }: { id?: string }) {
  const { save } = useSave()
  if (id) {
    const lesson = lessons.find((item) => item.id === id)
    if (lesson) return <LessonRunner key={lesson.id} lesson={lesson} />
  }

  const completed = lessons.filter((lesson) => save.lessonScores[lesson.id] !== undefined).length
  return (
    <div className="container narrow lesson-screen col gap24">
      <header className="col gap6">
        <div className="row between wrap">
          <h1>Trading lessons</h1>
          <span className="pill blue">{completed} of {lessons.length} completed</span>
        </div>
        <p className="muted">Make decisions on fictional trades, then see the reasoning and source for each answer.</p>
        {id && <p role="status" className="warn">That lesson isn’t available. Choose one below.</p>}
      </header>
      {tracks.map((track) => (
        <section key={track.title} className="col gap16">
          <h2>{track.title}</h2>
          <div className="grid3">
            {track.lessons.map((lesson) => {
              const best = save.lessonScores[lesson.id]
              return (
                <a key={lesson.id} href={`#/lessons/${lesson.id}`} className="level lesson-tile">
                  <h3>{lesson.title}</h3>
                  <p className="ldo">{lesson.description}</p>
                  <span className="lfoot">
                    <span>{best === undefined ? `${lesson.questions.length} decisions` : `Best ${best} / ${lesson.questions.length}`}</span>
                    <span>{best === undefined ? 'Start →' : 'Practise again →'}</span>
                  </span>
                </a>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
