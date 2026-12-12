import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type { LeakId } from './engine/leaks'
import type { SeasonSave } from './content/season'
import type { SwingPracticeProgress } from './content/swingPractice'
import type { SwingProgress } from './engine/swing'

export interface LevelProgress {
  done: boolean
  stars: number
  best: number
  plays: number
}

export interface DecisionRecord {
  at: number
  level: string
  title: string
  score: number
  gated: boolean
  r: number
  pnl: number
  leaks: LeakId[]
  houseValid: boolean
  filled: boolean
}

export interface MissionProgress {
  step: number
  scores: (number | null)[]
  rs: (number | null)[]
}

export interface SeasonSummary {
  id: string
  at: number
  length: number
  bad: boolean
  avgScore: number
  totalR: number
  houseTotalR: number
}

export interface Save {
  v: 1
  onboarded: boolean
  unlockAll: boolean
  levels: Record<string, LevelProgress>
  decisions: DecisionRecord[]
  missions: Record<string, MissionProgress>
  season: SeasonSave | null
  seasons: SeasonSummary[]
  swing: SwingProgress | null
  swingPractice: SwingPracticeProgress
  lessonScores: Record<string, number>
}

const KEY = 'tradequest.v1'

const fresh = (): Save => ({
  v: 1,
  onboarded: false,
  unlockAll: false,
  levels: {},
  decisions: [],
  missions: {},
  season: null,
  seasons: [],
  swing: null,
  swingPractice: {},
  lessonScores: {},
})

function load(): Save {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return fresh()
    const s = JSON.parse(raw) as Save
    if (s.v !== 1) return fresh()
    return { ...fresh(), ...s }
  } catch {
    return fresh()
  }
}

interface Ctx {
  save: Save
  update: (fn: (s: Save) => Save) => void
  reset: () => void
}

const SaveCtx = createContext<Ctx | null>(null)

export function SaveProvider({ children }: { children: ReactNode }) {
  const [save, setSave] = useState<Save>(load)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(save))
    } catch {
      /* storage full or blocked: progress just won't persist */
    }
  }, [save])
  const update = useCallback((fn: (s: Save) => Save) => setSave((s) => fn(s)), [])
  const reset = useCallback(() => setSave({ ...fresh(), onboarded: true }), [])
  return <SaveCtx.Provider value={{ save, update, reset }}>{children}</SaveCtx.Provider>
}

export function useSave(): Ctx {
  const c = useContext(SaveCtx)
  if (!c) throw new Error('useSave outside provider')
  return c
}

export function recordLevel(s: Save, id: string, score: number, stars: number, passed: boolean): Save {
  const prev = s.levels[id] ?? { done: false, stars: 0, best: 0, plays: 0 }
  return {
    ...s,
    levels: {
      ...s.levels,
      [id]: {
        done: prev.done || passed,
        stars: Math.max(prev.stars, passed ? stars : 0),
        best: Math.max(prev.best, score),
        plays: prev.plays + 1,
      },
    },
  }
}

export function recordDecision(s: Save, d: DecisionRecord): Save {
  return { ...s, decisions: [...s.decisions, d].slice(-300) }
}
