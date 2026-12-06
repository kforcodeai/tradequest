export const TICK = 0.05

export function roundTick(p: number): number {
  return Number((Math.round(p / TICK) * TICK).toFixed(2))
}
export function floorTick(p: number): number {
  return Number((Math.floor(p / TICK + 1e-9) * TICK).toFixed(2))
}
export function ceilTick(p: number): number {
  return Number((Math.ceil(p / TICK - 1e-9) * TICK).toFixed(2))
}

const inr = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const inr2 = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

/** ₹1,23,456 (Indian grouping). */
export function rupees(n: number, decimals = 0): string {
  const sign = n < 0 ? '−' : ''
  const abs = Math.abs(n)
  return `${sign}₹${decimals ? inr2.format(abs) : inr.format(Math.round(abs))}`
}
export function signedRupees(n: number): string {
  if (Math.abs(n) < 0.5) return '₹0'
  return n > 0 ? `+${rupees(n)}` : rupees(n)
}
export function price(n: number): string {
  return inr2.format(n)
}
export function pct(n: number, decimals = 1): string {
  return `${(n * 100).toFixed(decimals)}%`
}
export function signedPct(n: number, decimals = 1): string {
  const s = (n * 100).toFixed(decimals)
  return n > 0 ? `+${s}%` : `${s.replace('-', '−')}%`
}
export function rMult(n: number): string {
  const s = Math.abs(n).toFixed(2)
  if (Math.abs(n) < 0.005) return '0.00R'
  return n > 0 ? `+${s}R` : `−${s}R`
}
export function crore(n: number): string {
  return `₹${inr.format(Math.round(n))} cr`
}
/** Bar index → "9:15" clock. Index 0 is the 9:15 bar. */
export function clock(index: number): string {
  const mins = 9 * 60 + 15 + index
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return `${h}:${m.toString().padStart(2, '0')}`
}
export function clamp(n: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, n))
}
