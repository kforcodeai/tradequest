import { useSave } from '../lib/store'

export function Settings() {
  const { save, update, reset } = useSave()
  return (
    <div className="container narrow" style={{ padding: 0 }}>
      <h1>Settings</h1>
      <div className="card mt16">
        <div className="row between">
          <div>
            <h3 style={{ margin: 0 }}>Unlock every level</h3>
            <p className="small muted">For experienced traders who want to jump straight to the trade room. Free play unlocks too.</p>
          </div>
          <label className="row" style={{ cursor: 'pointer' }}>
            <input type="checkbox" className="check" checked={save.unlockAll} onChange={(e) => update((s) => ({ ...s, unlockAll: e.target.checked }))} />
            <span>{save.unlockAll ? 'On' : 'Off'}</span>
          </label>
        </div>
      </div>
      <div className="card mt16">
        <h3>Progress</h3>
        <p className="small muted">Saved in this browser only. Nothing is sent anywhere.</p>
        <button
          className="btn danger mt12"
          onClick={() => {
            if (confirm('Erase all progress, scores and journal entries? This cannot be undone.')) reset()
          }}
        >
          Reset all progress
        </button>
      </div>
      <div className="card mt16">
        <h3>About</h3>
        <p className="small muted">
          TradeQuest is an educational simulation. Stocks, prices and results are invented; any resemblance to listed companies is accidental. Nothing here is investment advice or a recommendation to
          trade.
        </p>
        <p className="small muted mt8">Keyboard in the trade room: Space or → for the next bar, Shift+→ for five bars.</p>
      </div>
    </div>
  )
}
