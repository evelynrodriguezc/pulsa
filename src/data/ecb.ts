import type { Candle } from './types.ts'

/** One daily observation: ISO date (YYYY-MM-DD) and value. */
export interface DailyPoint {
  date: string
  value: number
}

/** Splits one CSV line, honoring double-quoted fields. */
export function splitCsvLine(line: string): string[] {
  const out: string[] = []
  let cur = ''
  let quoted = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"'
        i++
      } else if (ch === '"') quoted = false
      else cur += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') {
      out.push(cur)
      cur = ''
    } else cur += ch
  }
  out.push(cur)
  return out
}

/** Parses the ECB data API `format=csvdata` response into sorted daily points. */
export function parseEcbCsv(csv: string): DailyPoint[] {
  const lines = csv.split(/\r?\n/).filter((l) => l.trim() !== '')
  if (lines.length === 0) return []
  const header = splitCsvLine(lines[0])
  const di = header.indexOf('TIME_PERIOD')
  const vi = header.indexOf('OBS_VALUE')
  if (di < 0 || vi < 0) throw new Error('Unexpected ECB CSV header')
  const points: DailyPoint[] = []
  for (const line of lines.slice(1)) {
    const f = splitCsvLine(line)
    const date = f[di]
    const value = Number(f[vi])
    if (/^\d{4}-\d{2}-\d{2}$/.test(date) && f[vi] !== '' && Number.isFinite(value) && value > 0) {
      points.push({ date, value })
    }
  }
  return points.sort((a, b) => a.date.localeCompare(b.date))
}

/** Combines two series by date with `fn`, keeping only dates present in both. */
export function combineByDate(
  a: DailyPoint[],
  b: DailyPoint[],
  fn: (a: number, b: number) => number,
): DailyPoint[] {
  const bm = new Map(b.map((p) => [p.date, p.value]))
  return a.flatMap((p) => {
    const bv = bm.get(p.date)
    return bv === undefined ? [] : [{ date: p.date, value: fn(p.value, bv) }]
  })
}

/** UNIX seconds of the Monday 00:00 UTC of the ISO week containing `date`. */
export function weekStart(date: string): number {
  const d = new Date(`${date}T00:00:00Z`)
  const dow = (d.getUTCDay() + 6) % 7 // Monday = 0
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - dow) / 1000
}

/**
 * Aggregates daily reference rates into weekly candles: open = first rate of the week,
 * close = last, high/low = extremes of the daily rates. Wicks are therefore narrower than
 * intraday market candles.
 */
export function dailyToWeekly(points: DailyPoint[], decimals: number): Candle[] {
  const f = 10 ** decimals
  const round = (n: number) => Math.round(n * f) / f
  const candles: Candle[] = []
  let cur: Candle | null = null
  for (const p of points) {
    const time = weekStart(p.date)
    if (!cur || cur.time !== time) {
      if (cur) candles.push(cur)
      cur = { time, open: p.value, high: p.value, low: p.value, close: p.value }
    } else {
      cur.high = Math.max(cur.high, p.value)
      cur.low = Math.min(cur.low, p.value)
      cur.close = p.value
    }
  }
  if (cur) candles.push(cur)
  return candles.map((c) => ({
    time: c.time,
    open: round(c.open),
    high: round(c.high),
    low: round(c.low),
    close: round(c.close),
  }))
}
