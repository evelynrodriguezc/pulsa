/** One OHLC candle. `time` is a UNIX timestamp in seconds (UTC). */
export interface Candle {
  time: number
  open: number
  high: number
  low: number
  close: number
}

export interface DatasetMeta {
  id: string
  /** Human label, e.g. "BTC/USD daily". */
  label: string
  market: 'crypto' | 'forex' | 'index' | 'synthetic'
  timeframe: '1h' | '4h' | '1d' | '1w'
  /** Decimals shown on the price axis. */
  precision: number
  source: string
  sourceUrl?: string
  license: string
}

export interface Dataset extends DatasetMeta {
  candles: Candle[]
}
