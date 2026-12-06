import { HOUSE } from '../playbook'
import { roundTick } from '../format'

export function slipFor(price: number): number {
  return Math.max(0.05, roundTick(price * HOUSE.slipPct))
}

export interface SizeResult {
  q: number
  qRisk: number
  qCap: number
  perShare: number
  slip: number
  plannedRisk: number
  binding: 'risk' | 'cap'
  stopPct: number
}

/** Largest whole-share quantity that fits both the risk budget and the position cap. */
export function sizeFor(maxEntry: number, stop: number, account = HOUSE.account, riskPct = HOUSE.riskPct): SizeResult {
  const slip = slipFor(maxEntry)
  const perShare = maxEntry - stop + slip
  const qRisk = perShare > 0 ? Math.floor((account * riskPct) / perShare + 1e-9) : 0
  const qCap = Math.floor((account * HOUSE.capPct) / maxEntry + 1e-9)
  const q = Math.max(0, Math.min(qRisk, qCap))
  return {
    q,
    qRisk,
    qCap,
    perShare,
    slip,
    plannedRisk: q * perShare,
    binding: qCap < qRisk ? 'cap' : 'risk',
    stopPct: (maxEntry - stop) / maxEntry,
  }
}

export function plannedRisk(qty: number, maxEntry: number, stop: number | null): number {
  if (stop === null) return Infinity
  return qty * (maxEntry - stop + slipFor(maxEntry))
}

export function costs(qty: number, entry: number, exit: number): number {
  return ((entry + exit) * qty * HOUSE.costPct) / 2
}
