import { useMemo, useState } from 'react'
import { MISSIONS } from '../lib/content/missions'
import { recordDecision, recordLevel, useSave, type MissionProgress } from '../lib/store'
import { LEVELS } from '../lib/levels'
import { rMult } from '../lib/format'
import { Stars, starsFor } from '../components/ui'
import { navigate } from '../router'
import { TradeRoom, toDecision } from './TradeRoom'
import { TrailTuner } from './TrailTuner'

export function MissionRunner({ id }: { id: string }) {
  const { save, update } = useSave()
  const mission = MISSIONS[id]
  const level = LEVELS.find((l) => l.id === id)!
  const n = mission.steps.length
  const scenarios = useMemo(() => mission.steps.map((s) => (s.kind === 'trade' ? s.make() : null)), [mission])
  const prog: MissionProgress = save.missions[id] ?? { step: 0, scores: Array(n).fill(null), rs: Array(n).fill(null) }
  const firstOpen = prog.scores.findIndex((x) => x === null)
  const [playing, setPlaying] = useState<number | null>(null)
  const allDone = firstOpen === -1
  const scored = prog.scores.filter((x): x is number => x !== null)
  const avg = scored.length ? Math.round(scored.reduce((a, b) => a + b, 0) / scored.length) : 0
  const passed = allDone && avg >= 70
  const titleOf = (k: number) => (mission.steps[k].kind === 'tuner' ? 'The trail tuner: five ways to manage the same 30 trades' : scenarios[k]!.title)

  const finishStep = (k: number, score: number, r: number | null) => {
    update((s) => {
      const p: MissionProgress = s.missions[id] ?? { step: 0, scores: Array(n).fill(null), rs: Array(n).fill(null) }
      const scores = p.scores.slice()
      const rs = p.rs.slice()
      scores[k] = score
      rs[k] = r
      let nx: typeof s = { ...s, missions: { ...s.missions, [id]: { step: Math.max(p.step, k + 1), scores, rs } } }
      if (scores.every((x) => x !== null)) {
        const a = Math.round((scores as number[]).reduce((x, y) => x + y, 0) / n)
        nx = recordLevel(nx, id, a, starsFor(a, 70, 80, 90), a >= 70)
      }
      return nx
    })
    const wasReplay = prog.scores[k] !== null
    const nextOpen = wasReplay
      ? null
      : (() => {
          for (let j = k + 1; j < n; j++) if (prog.scores[j] === null) return j
          return null
        })()
    setPlaying(nextOpen)
    window.scrollTo({ top: 0 })
  }

  if (playing !== null) {
    const step = mission.steps[playing]
    const badge = `L${level.num} · step ${playing + 1} of ${n}`
    if (step.kind === 'tuner') {
      return (
        <div>
          <div className="room-head">
            <button className="btn ghost sm" onClick={() => setPlaying(null)}>
              ← Back
            </button>
            <span className="pill blue">{badge}</span>
            <h2>The trail tuner</h2>
          </div>
          <TrailTuner onComplete={(score) => finishStep(playing, score, null)} />
        </div>
      )
    }
    const sc = scenarios[playing]!
    return (
      <TradeRoom
        key={`${id}-${playing}`}
        sc={sc}
        badge={badge}
        onExit={() => setPlaying(null)}
        continueLabel={playing + 1 < n ? 'Next step' : 'Finish mission'}
        onComplete={(res) => {
          update((s) => recordDecision(s, toDecision(id, sc, res)))
          finishStep(playing, res.score, res.grade.filled ? res.grade.r : null)
        }}
      />
    )
  }

  return (
    <div className="container narrow" style={{ padding: 0 }}>
      <div className="section-title">Level {level.num}</div>
      <h1>{mission.title}</h1>
      <p className="muted mt8">{mission.blurb}</p>
      <p className="small faint mt8">
        {level.learns} Pass: {level.pass}.
      </p>
      {allDone && (
        <div className="card mt16" style={{ borderColor: passed ? '#1f7a3a' : '#7a2d31' }}>
          <div className="row between wrap">
            <div>
              <div className="section-title">Mission average</div>
              <div className="scorebig">
                {avg}
                <small>/ 100</small>
              </div>
            </div>
            <div className="col" style={{ alignItems: 'flex-end' }}>
              <Stars n={passed ? starsFor(avg, 70, 80, 90) : 0} />
              <span className={passed ? 'good' : 'bad'}>{passed ? 'Passed' : 'Not yet: 70 average passes'}</span>
            </div>
          </div>
          {id === 'L4' && (
            <p className="small muted mt12">
              Look at the R column: the planned trades and the flashy ones paid differently on different days. Your score tracked the decision every time. That is the habit the next levels build on.
            </p>
          )}
          <div className="row mt16">
            {passed && (
              <button className="btn primary" onClick={() => navigate(id === 'L4' ? '/level/L5' : '/level/L8')}>
                {id === 'L4' ? 'Next: manage and exit →' : 'Next: the season →'}
              </button>
            )}
            <button
              className="btn"
              onClick={() => {
                update((s) => ({ ...s, missions: { ...s.missions, [id]: { step: 0, scores: Array(n).fill(null), rs: Array(n).fill(null) } } }))
              }}
            >
              Replay the mission
            </button>
          </div>
        </div>
      )}
      <div className="steps mt16">
        {mission.steps.map((_, k) => {
          const sc = prog.scores[k]
          const cur = k === firstOpen
          return (
            <div key={k} className={`stepitem ${sc !== null ? 'done' : ''} ${cur ? 'cur' : ''}`}>
              <span className="n">{sc !== null ? '✓' : k + 1}</span>
              <span className="grow">{titleOf(k)}</span>
              {sc !== null && (
                <span className="num small">
                  {sc}
                  <span className="faint">/100</span>
                  {prog.rs[k] !== null && prog.rs[k] !== undefined && <span className="faint"> · {rMult(prog.rs[k]!)}</span>}
                </span>
              )}
              {(cur || sc !== null) && (
                <button className={`btn sm ${cur ? 'primary' : ''}`} onClick={() => setPlaying(k)}>
                  {cur ? 'Play' : 'Replay'}
                </button>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
