import type { Bar } from '../types'

export interface BuyStopLimit {
  trigger: number
  maxEntry: number
  triggered: boolean
}

export interface FillCheck {
  filled: boolean
  price?: number
  triggered: boolean
}

/**
 * A buy stop-limit order: triggers when price trades at the trigger, then works as a limit at the
 * maximum entry. If the bar opens above the maximum entry, it fills only if price trades back down to it.
 */
export function checkBuy(order: BuyStopLimit, bar: Bar): FillCheck {
  if (!order.triggered) {
    if (bar.h < order.trigger) return { filled: false, triggered: false }
    if (bar.o <= order.maxEntry) return { filled: true, price: Math.max(bar.o, order.trigger), triggered: true }
    if (bar.l <= order.maxEntry) return { filled: true, price: order.maxEntry, triggered: true }
    return { filled: false, triggered: true }
  }
  if (bar.l <= order.maxEntry) return { filled: true, price: Math.min(bar.o, order.maxEntry), triggered: true }
  return { filled: false, triggered: true }
}

export type StopType = 'SLM' | 'SLL'

export interface StopCheck {
  hit: boolean
  price?: number
  /** Stop-limit triggered but the limit was skipped: the sell order now rests at the limit. */
  skipped?: boolean
}

/** A sell stop. SL-M fills at the stop or the gap price; SL-L can be skipped when price jumps below its limit. */
export function checkStop(stop: number, type: StopType, limit: number, bar: Bar, resting: boolean): StopCheck {
  if (resting) {
    if (bar.h >= limit) return { hit: true, price: Math.max(bar.o, limit) }
    return { hit: false, skipped: true }
  }
  if (type === 'SLM') {
    if (bar.o <= stop) return { hit: true, price: bar.o }
    if (bar.l <= stop) return { hit: true, price: stop }
    return { hit: false }
  }
  if (bar.o < limit) return { hit: false, skipped: true }
  if (bar.o <= stop) return { hit: true, price: bar.o }
  if (bar.l <= stop) return { hit: true, price: stop }
  return { hit: false }
}
