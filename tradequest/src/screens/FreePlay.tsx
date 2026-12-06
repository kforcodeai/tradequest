import { useMemo, useState } from 'react'
import { freePlayDay } from '../lib/content/season'
import { recordDecision, useSave } from '../lib/store'
import { navigate } from '../router'
import { TradeRoom, toDecision } from './TradeRoom'

export function FreePlay() {
  const { update } = useSave()
  const [seed, setSeed] = useState(() => 10_000 + Math.floor(Math.random() * 900_000))
  const sc = useMemo(() => freePlayDay(seed), [seed])
  return (
    <TradeRoom
      key={seed}
      sc={sc}
      badge="Free play"
      continueLabel="Next day"
      onExit={() => navigate('/')}
      onComplete={(res) => {
        update((s) => recordDecision(s, toDecision('FREE', sc, res)))
        setSeed((x) => x + 1)
        window.scrollTo({ top: 0 })
      }}
    />
  )
}
