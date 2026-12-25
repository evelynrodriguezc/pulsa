import type { Candle } from '../data/types'

export type Direction = 'up' | 'down'

export interface RoundOptions {
  /** Candles shown before the cut. */
  contextLength?: number
  /** Candles revealed after the guess. */
  horizon?: number
  /** Minimum absolute % move (0.01 = 1%) for a round to count; flatter windows are skipped. */
  minMove?: number
  maxAttempts?: number
}

export interface Round {
  visible: Candle[]
  hidden: Candle[]
  outcome: Direction
  /** Close of last visible candle -> close of last hidden candle, as a fraction. */
  change: number
}

const defaults: Required<RoundOptions> = {
  contextLength: 60,
  horizon: 10,
  minMove: 0.015,
  maxAttempts: 50,
}

/** Builds a round from a fixed cut index (index of the last visible candle). */
export function roundAt(candles: Candle[], cut: number, opts: RoundOptions = {}): Round {
  const { contextLength, horizon } = { ...defaults, ...opts }
  if (cut < contextLength - 1 || cut + horizon >= candles.length) {
    throw new RangeError('Cut index leaves too few candles for context or horizon')
  }
  const visible = candles.slice(cut - contextLength + 1, cut + 1)
  const hidden = candles.slice(cut + 1, cut + 1 + horizon)
  const from = visible[visible.length - 1].close
  const to = hidden[hidden.length - 1].close
  const change = (to - from) / from
  return { visible, hidden, outcome: change >= 0 ? 'up' : 'down', change }
}

/**
 * Picks a random round whose move is at least `minMove`. Returns null if no window qualifies
 * after `maxAttempts` tries (e.g. series too short or too flat).
 */
export function pickRound(
  candles: Candle[],
  rand: () => number = Math.random,
  opts: RoundOptions = {},
): Round | null {
  const o = { ...defaults, ...opts }
  const minCut = o.contextLength - 1
  const maxCut = candles.length - o.horizon - 1
  if (maxCut < minCut) return null
  for (let i = 0; i < o.maxAttempts; i++) {
    const cut = minCut + Math.floor(rand() * (maxCut - minCut + 1))
    const round = roundAt(candles, cut, o)
    if (Math.abs(round.change) >= o.minMove) return round
  }
  return null
}

export function isCorrect(round: Round, guess: Direction): boolean {
  return round.outcome === guess
}
