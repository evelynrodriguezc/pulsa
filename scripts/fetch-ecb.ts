/**
 * Downloads ECB euro reference rates and writes weekly candle datasets.
 * Run manually: `npm run data:ecb`. Output is committed; the app never fetches at runtime.
 *
 * Source: European Central Bank, euro foreign exchange reference rates.
 * Reuse is allowed with the ECB cited as source and modifications stated
 * (https://www.ecb.europa.eu/home/disclaimer/html/index.en.html).
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { combineByDate, dailyToWeekly, parseEcbCsv, type DailyPoint } from '../src/data/ecb.ts'

const START = '2005-01-01'
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'datasets')

async function fetchSeries(currency: string): Promise<DailyPoint[]> {
  const url = `https://data-api.ecb.europa.eu/service/data/EXR/D.${currency}.EUR.SP00.A?format=csvdata&startPeriod=${START}`
  const res = await fetch(url, { headers: { 'User-Agent': 'pulsa-data-script' } })
  if (!res.ok) throw new Error(`ECB ${currency}: HTTP ${res.status}`)
  const points = parseEcbCsv(await res.text())
  if (points.length < 1000) throw new Error(`ECB ${currency}: only ${points.length} points`)
  return points
}

function write(id: string, points: DailyPoint[], decimals: number) {
  const candles = dailyToWeekly(points, decimals)
  writeFileSync(join(OUT, `${id}.json`), JSON.stringify(candles) + '\n')
  console.log(
    `${id}: ${candles.length} weekly candles, ${points[0].date} to ${points.at(-1)!.date}`,
  )
}

mkdirSync(OUT, { recursive: true })
const [usd, gbp, jpy] = await Promise.all(['USD', 'GBP', 'JPY'].map(fetchSeries))
write('eurusd-1w', usd, 5)
write('eurgbp-1w', gbp, 5)
write('eurjpy-1w', jpy, 3)
write(
  'usdjpy-1w',
  combineByDate(jpy, usd, (j, u) => j / u),
  3,
)
