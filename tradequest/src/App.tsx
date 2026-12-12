import { useRoute, navigate } from './router'
import { useSave } from './lib/store'
import { LEVELS, freePlayUnlocked, isUnlocked } from './lib/levels'
import { Modal } from './components/ui'
import { Home } from './screens/Home'
import { Dojo } from './screens/Dojo'
import { ResultsReader } from './screens/ResultsReader'
import { BoardDrill } from './screens/Board'
import { ContextGrader } from './screens/ContextGrader'
import { MissionRunner } from './screens/MissionRunner'
import { Season } from './screens/Season'
import { FreePlay } from './screens/FreePlay'
import { Journal } from './screens/Journal'
import { Playbook, SwingPlaybook } from './screens/Playbook'
import { Settings } from './screens/Settings'
import { Swing } from './screens/Swing'
import { SwingPractice } from './screens/SwingPractice'
import { Lessons } from './screens/Lessons'

function Onboarding() {
  const { update } = useSave()
  return (
    <Modal>
      <div className="col gap16">
        <div className="row">
          <div className="brand-mark">T</div>
          <h2>Welcome to TradeQuest</h2>
        </div>
        <p className="muted">
          Practice swing trading one decision at a time. Start with a daily chart, plan your risk, and see how the next session changes what you can do.
        </p>
        <div className="card tight" style={{ background: '#0f1318' }}>
          <div className="section-title">Before you start</div>
          <ul className="small" style={{ margin: 0, paddingLeft: 18, lineHeight: 1.7 }}>
            <li>
              <strong>Fictional money, invented stocks.</strong> Each trade is a replay for practice.
            </li>
            <li>
              <strong>Risk comes first.</strong> A stop can trigger without a sale, and gaps can make losses larger than planned.
            </li>
            <li>
              <strong>Simulated outcomes are teaching examples.</strong> Test your routine on paper before considering a live trade.
            </li>
            <li>
              <strong>You’re graded on process.</strong> Outcome is shown but never scored.
            </li>
          </ul>
        </div>
        <button className="btn primary lg" onClick={() => update((s) => ({ ...s, onboarded: true }))}>
          I understand. Let’s practise →
        </button>
      </div>
    </Modal>
  )
}

function Locked() {
  return (
    <div className="card center" style={{ padding: 40 }}>
      <h2>Locked</h2>
      <p className="muted mt8">Finish the previous level first, or unlock everything in Settings.</p>
      <button className="btn mt16" onClick={() => navigate('/')}>
        Back to career
      </button>
    </div>
  )
}

function Screen({ route }: { route: string }) {
  const { save } = useSave()
  const lesson = route.match(/^\/lessons(?:\/([^/]+))?$/)
  if (lesson) return <Lessons id={lesson[1]} />
  const m = route.match(/^\/level\/(L\d)$/)
  if (m) {
    const lv = LEVELS.find((l) => l.id === m[1])
    if (!lv || !isUnlocked(save, lv)) return <Locked />
    switch (lv.kind) {
      case 'dojo':
        return <Dojo />
      case 'results':
        return <ResultsReader />
      case 'board':
        return <BoardDrill />
      case 'context':
        return <ContextGrader />
      case 'mission':
        return <MissionRunner id={lv.id} />
      case 'season':
        return <Season />
      default:
        return <Locked />
    }
  }
  switch (route) {
    case '/swing':
      return <Swing />
    case '/swing/practice':
      return <SwingPractice />
    case '/free':
      return freePlayUnlocked(save) ? <FreePlay /> : <Locked />
    case '/journal':
      return <Journal />
    case '/playbook':
      return <SwingPlaybook />
    case '/playbook/opening':
      return <Playbook />
    case '/settings':
      return <Settings />
    default:
      return <Home />
  }
}

export function App() {
  const route = useRoute()
  const { save } = useSave()
  const nav: [string, string][] = [
    ['/', 'Career'],
    ['/lessons', 'Lessons'],
    ['/journal', 'Journal'],
    ['/playbook', 'Playbook'],
    ['/settings', 'Settings'],
  ]
  return (
    <>
      <header className="topbar">
        <a className="brand" href="#/">
          <span className="brand-mark">T</span>
          <span className="brand-name">TradeQuest</span>
        </a>
        <nav className="nav">
          {nav.map(([path, label]) => {
            const active = route === path || route.startsWith(`${path}/`) || (path === '/' && /^\/(level|swing|free)(\/|$)/.test(route))
            return <a key={path} href={`#${path}`} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>{label}</a>
          })}
        </nav>
      </header>
      <main className="container">
        <Screen route={route} />
      </main>
      <footer className="container tiny faint center" style={{ paddingTop: 0 }}>
        Simulated prices and invented companies. For education only; not investment advice.
      </footer>
      {!save.onboarded && <Onboarding />}
    </>
  )
}
