import { mulberry32 } from './synthetic'
import type { Candle } from './types'

/** A waypoint: candle index and target close price. */
export type Waypoint = [index: number, price: number]

export interface PathOptions {
  seed?: number
  /** Noise as a fraction of price. */
  noise?: number
  startTime?: number
  stepSeconds?: number
}

/**
 * Builds candles whose closes follow straight segments between waypoints, plus a bit of noise.
 * Used to draw clean textbook shapes (trends, ranges, patterns) for lessons.
 */
export function candlesFromPath(points: Waypoint[], opts: PathOptions = {}): Candle[] {
  const {
    seed = 1,
    noise = 0.006,
    startTime = Date.UTC(2021, 0, 4) / 1000,
    stepSeconds = 86_400,
  } = opts
  if (points.length < 2) throw new Error('Need at least two waypoints')
  const rand = mulberry32(seed)
  const last = points[points.length - 1][0]
  const closes: number[] = []
  let seg = 0
  for (let i = 0; i <= last; i++) {
    while (seg < points.length - 2 && i > points[seg + 1][0]) seg++
    const [i0, p0] = points[seg]
    const [i1, p1] = points[seg + 1]
    const t = i1 === i0 ? 1 : (i - i0) / (i1 - i0)
    const target = p0 + (p1 - p0) * t
    // Waypoints are hit exactly so annotated highs/lows land where the lesson says.
    const isWaypoint = points.some(([wi]) => wi === i)
    closes.push(isWaypoint ? target : target * (1 + (rand() - 0.5) * 2 * noise))
  }
  return closes.map((close, i) => {
    const open = i === 0 ? close * (1 - noise) : closes[i - 1]
    const wick = Math.abs(close) * noise * (0.5 + rand())
    return {
      time: startTime + i * stepSeconds,
      open: r2(open),
      high: r2(Math.max(open, close) + wick * rand()),
      low: r2(Math.min(open, close) - wick * rand()),
      close: r2(close),
    }
  })
}

function r2(n: number) {
  return Math.round(n * 100) / 100
}
