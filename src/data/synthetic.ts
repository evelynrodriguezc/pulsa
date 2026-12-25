import type { Candle } from './types'

/** Small seeded PRNG (mulberry32) so synthetic series are reproducible. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface SyntheticOptions {
  seed: number
  count: number
  start?: number
  startTime?: number
  stepSeconds?: number
  /** Per-candle volatility as a fraction of price. */
  volatility?: number
  /** Optional per-candle drift override, e.g. to shape trends. */
  drift?: (i: number) => number
}

/** Generates a plausible random-walk candle series. Used for development and tests only. */
export function syntheticCandles(opts: SyntheticOptions): Candle[] {
  const {
    seed,
    count,
    start = 100,
    startTime = Date.UTC(2020, 0, 1) / 1000,
    stepSeconds = 86_400,
    volatility = 0.02,
    drift = () => 0,
  } = opts
  const rand = mulberry32(seed)
  const candles: Candle[] = []
  let prevClose = start
  for (let i = 0; i < count; i++) {
    const open = prevClose * (1 + (rand() - 0.5) * volatility * 0.3)
    const change = (rand() - 0.5) * 2 * volatility + drift(i)
    const close = Math.max(0.01, open * (1 + change))
    const high = Math.max(open, close) * (1 + rand() * volatility * 0.6)
    const low = Math.min(open, close) * (1 - rand() * volatility * 0.6)
    candles.push({
      time: startTime + i * stepSeconds,
      open: round(open),
      high: round(high),
      low: round(low),
      close: round(close),
    })
    prevClose = close
  }
  return candles
}

function round(n: number): number {
  return Math.round(n * 100) / 100
}
