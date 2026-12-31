import {
  CandlestickSeries,
  createChart,
  createSeriesMarkers,
  LineStyle,
  type IChartApi,
  type IPriceLine,
  type ISeriesApi,
  type ISeriesMarkersPluginApi,
  type SeriesMarker,
  type Time,
  type UTCTimestamp,
} from 'lightweight-charts'
import { useEffect, useRef } from 'react'
import type { Candle } from '../data/types'
import { useLocale } from '../strings'
import { usePrefersDark } from './usePrefersDark'
import styles from './Chart.module.css'

export interface ChartMarker {
  time: number
  position: 'aboveBar' | 'belowBar'
  text?: string
  color?: 'up' | 'down' | 'accent'
  shape?: 'arrowUp' | 'arrowDown' | 'circle'
}

export interface ChartLine {
  price: number
  label?: string
  color?: 'up' | 'down' | 'accent'
}

export interface ChartProps {
  candles: Candle[]
  markers?: ChartMarker[]
  lines?: ChartLine[]
  /** Extra empty slots kept on the right, e.g. to hint at hidden future candles. */
  rightOffset?: number
  height?: number
  /** Decimals on the price axis. */
  precision?: number
  /** Hide the time axis, e.g. so dates do not give away the answer. */
  hideTime?: boolean
  /** Candles before this time are dimmed, so newer candles stand out. */
  highlightFrom?: number
  ariaLabel: string
}

const palette = {
  light: {
    bg: '#ffffff',
    fg: '#111418',
    grid: '#eef1f4',
    up: '#089981',
    down: '#f23645',
    accent: '#2962ff',
  },
  dark: {
    bg: '#0f1216',
    fg: '#e8ebef',
    grid: '#1c2128',
    up: '#26a69a',
    down: '#ef5350',
    accent: '#5b8cff',
  },
}

export function Chart({
  candles,
  precision = 0,
  hideTime = false,
  highlightFrom,
  markers = [],
  lines = [],
  rightOffset = 1,
  height,
  ariaLabel,
}: ChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null)
  const markersRef = useRef<ISeriesMarkersPluginApi<Time> | null>(null)
  const dark = usePrefersDark()
  const { locale } = useLocale()
  const colors = dark ? palette.dark : palette.light

  // Create the chart once.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const chart = createChart(el, {
      autoSize: true,
      // Attribution is shown as a text link in the footer and About page instead.
      layout: { attributionLogo: false },
      handleScale: { axisPressedMouseMove: true },
      timeScale: { borderVisible: false },
      rightPriceScale: { borderVisible: false },
    })
    const series = chart.addSeries(CandlestickSeries, {
      borderVisible: false,
      priceLineVisible: false,
      lastValueVisible: false,
    })
    chartRef.current = chart
    seriesRef.current = series
    markersRef.current = createSeriesMarkers(series, [])
    return () => {
      chart.remove()
      chartRef.current = null
      seriesRef.current = null
      markersRef.current = null
    }
  }, [])

  // Theme.
  useEffect(() => {
    chartRef.current?.applyOptions({
      layout: { background: { color: colors.bg }, textColor: colors.fg },
      grid: { vertLines: { color: colors.grid }, horzLines: { color: colors.grid } },
    })
    seriesRef.current?.applyOptions({
      upColor: colors.up,
      downColor: colors.down,
      wickUpColor: colors.up,
      wickDownColor: colors.down,
    })
  }, [colors])

  // Month names on the time axis follow the app language.
  useEffect(() => {
    chartRef.current?.applyOptions({ localization: { locale } })
  }, [locale])

  useEffect(() => {
    chartRef.current?.timeScale().applyOptions({ visible: !hideTime })
  }, [hideTime])

  // Price format.
  useEffect(() => {
    seriesRef.current?.applyOptions({
      priceFormat: { type: 'price', precision, minMove: 1 / 10 ** precision },
    })
  }, [precision])

  // Data.
  useEffect(() => {
    const chart = chartRef.current
    const series = seriesRef.current
    if (!chart || !series) return
    const dimUp = withAlpha(colors.up, 0.35)
    const dimDown = withAlpha(colors.down, 0.35)
    series.setData(
      candles.map((c) => {
        const point = { ...c, time: c.time as UTCTimestamp }
        if (highlightFrom === undefined || c.time >= highlightFrom) return point
        const color = c.close >= c.open ? dimUp : dimDown
        return { ...point, color, wickColor: color }
      }),
    )
    chart.timeScale().applyOptions({ rightOffset })
    chart.timeScale().fitContent()
  }, [candles, rightOffset, highlightFrom, colors])

  // Markers.
  useEffect(() => {
    const toColor = (c: ChartMarker['color']) => colors[c ?? 'accent']
    const sorted = [...markers].sort((a, b) => a.time - b.time)
    markersRef.current?.setMarkers(
      sorted.map((m): SeriesMarker<Time> => ({
        time: m.time as UTCTimestamp,
        position: m.position,
        color: toColor(m.color),
        shape: m.shape ?? (m.position === 'aboveBar' ? 'arrowDown' : 'arrowUp'),
        text: m.text,
      })),
    )
  }, [markers, colors])

  // Horizontal price lines.
  useEffect(() => {
    const series = seriesRef.current
    if (!series) return
    const created: IPriceLine[] = lines.map((l) =>
      series.createPriceLine({
        price: l.price,
        color: colors[l.color ?? 'accent'],
        lineWidth: 2,
        lineStyle: LineStyle.Dashed,
        axisLabelVisible: true,
        title: l.label ?? '',
      }),
    )
    return () => created.forEach((p) => series.removePriceLine(p))
  }, [lines, colors])

  return (
    <div
      ref={containerRef}
      className={styles.chart}
      style={height ? { height } : undefined}
      role="img"
      aria-label={ariaLabel}
    />
  )
}

function withAlpha(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`
}
