import eurgbp from './datasets/eurgbp-1w.json'
import eurjpy from './datasets/eurjpy-1w.json'
import eurusd from './datasets/eurusd-1w.json'
import usdjpy from './datasets/usdjpy-1w.json'
import type { Candle, Dataset } from './types'

/**
 * Dataset registry. Every dataset records its source and a license that allows public
 * redistribution. Regenerate with `npm run data:ecb`.
 */
const ecb = {
  market: 'forex',
  timeframe: '1w',
  source:
    'European Central Bank euro reference rates. Weekly candles built by Pulsa from daily rates (modified data).',
  license: 'ECB reuse terms: source cited, modifications stated',
  sourceUrl:
    'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html',
} as const

export const datasets: Dataset[] = [
  { ...ecb, id: 'eurusd-1w', label: 'EUR/USD weekly', precision: 4, candles: eurusd as Candle[] },
  { ...ecb, id: 'eurgbp-1w', label: 'EUR/GBP weekly', precision: 4, candles: eurgbp as Candle[] },
  { ...ecb, id: 'eurjpy-1w', label: 'EUR/JPY weekly', precision: 2, candles: eurjpy as Candle[] },
  {
    ...ecb,
    id: 'usdjpy-1w',
    label: 'USD/JPY weekly',
    precision: 2,
    source: `${ecb.source} USD/JPY crossed from EUR/JPY and EUR/USD.`,
    candles: usdjpy as Candle[],
  },
]

export function getDataset(id: string): Dataset {
  const ds = datasets.find((d) => d.id === id)
  if (!ds) throw new Error(`Unknown dataset: ${id}`)
  return ds
}
