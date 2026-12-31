import { useCallback, useEffect, useMemo, useState } from 'react'
import { Chart, type ChartLine, type ChartMarker } from '../components/Chart'
import { datasets } from '../data'
import type { Dataset } from '../data/types'
import { isCorrect, pickRound, type Direction, type Round } from '../game/rounds'
import { recordGuess, resetGuessStats } from '../storage/progress'
import { useProgress } from '../storage/ProgressContext'
import { useLocale } from '../strings'
import styles from './GuessPage.module.css'

const HORIZON = 10

type Phase = 'guessing' | 'revealing' | 'done'

interface GameRound extends Round {
  dataset: Dataset
}

function newRound(rand: () => number): GameRound | null {
  const dataset = datasets[Math.floor(rand() * datasets.length)]
  const round = pickRound(dataset.candles, rand, { contextLength: 60, horizon: HORIZON })
  return round && { ...round, dataset }
}

export interface GuessPageProps {
  /** Delay between revealed candles in ms. 0 reveals at once (tests, reduced motion). */
  revealMs?: number
  rand?: () => number
}

export function GuessPage({ revealMs, rand = Math.random }: GuessPageProps) {
  const { progress, update } = useProgress()
  const { t, locale } = useLocale()
  const monthYear = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' }),
    [locale],
  )
  const [round, setRound] = useState<GameRound | null>(() => newRound(rand))
  const [guess, setGuess] = useState<Direction | null>(null)
  const [shown, setShown] = useState(0)

  const delay = useMemo(() => {
    if (revealMs !== undefined) return revealMs
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    return reduce ? 0 : 140
  }, [revealMs])

  const phase: Phase =
    guess === null ? 'guessing' : round && shown < round.hidden.length ? 'revealing' : 'done'

  useEffect(() => {
    if (phase !== 'revealing') return
    const id = setTimeout(() => setShown((s) => s + 1), delay)
    return () => clearTimeout(id)
  }, [phase, shown, delay])

  const onGuess = useCallback(
    (d: Direction) => {
      if (!round || guess !== null) return
      setGuess(d)
      if (delay === 0) setShown(round.hidden.length)
      update((p) => recordGuess(p, isCorrect(round, d)))
    },
    [round, guess, delay, update],
  )

  const next = () => {
    setRound(newRound(rand))
    setGuess(null)
    setShown(0)
  }

  const { candles, markers, lines } = useMemo(() => {
    if (!round) return { candles: [], markers: [] as ChartMarker[], lines: [] as ChartLine[] }
    const last = round.visible[round.visible.length - 1]
    return {
      candles: [...round.visible, ...round.hidden.slice(0, shown)],
      markers: [
        {
          time: last.time,
          position: 'aboveBar',
          shape: 'arrowDown',
          text: shown === 0 ? t.guess.cut : undefined,
        },
      ] as ChartMarker[],
      lines: [{ price: last.close, label: '' }] as ChartLine[],
    }
  }, [round, shown, t])

  const g = progress.guess
  const accuracy = g.played ? Math.round((g.correct / g.played) * 100) : 0

  if (!round) return <p>{t.guess.noRound}</p>

  const right = guess !== null && isCorrect(round, guess)
  const pct = `${Math.abs(round.change * 100).toFixed(1)}%`

  return (
    <div className="stack">
      <h1>{t.guess.title}</h1>
      <Chart
        candles={candles}
        markers={markers}
        lines={lines}
        rightOffset={phase === 'guessing' ? HORIZON + 2 : 2}
        precision={round.dataset.precision}
        hideTime={phase !== 'done'}
        highlightFrom={guess === null ? undefined : round.hidden[0].time}
        ariaLabel={t.guess.chartLabel}
      />

      {phase === 'guessing' && (
        <>
          <p>{t.guess.prompt(HORIZON)}</p>
          <div className="row">
            <button type="button" className="btn btn-up btn-grow" onClick={() => onGuess('up')}>
              ▲ {t.guess.up}
            </button>
            <button type="button" className="btn btn-down btn-grow" onClick={() => onGuess('down')}>
              ▼ {t.guess.down}
            </button>
          </div>
        </>
      )}

      {phase === 'revealing' && <p className="muted">{t.guess.revealing}</p>}

      {phase === 'done' && (
        <div className="card stack" role="status">
          <div>
            <strong className={right ? styles.right : styles.wrong}>
              {right ? t.guess.correct : t.guess.wrong}
            </strong>
            <p>
              {t.guess.result(
                guess === 'up' ? t.guess.up : t.guess.down,
                pct,
                round.change >= 0,
                HORIZON,
              )}
            </p>
            <p className="muted">
              {t.guess.revealed(
                round.dataset.label,
                monthYear.format(new Date(round.visible[round.visible.length - 1].time * 1000)),
              )}
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={next}>
            {t.guess.next}
          </button>
        </div>
      )}

      <section className="card" aria-labelledby="stats-title">
        <h2 id="stats-title" className={styles.statsTitle}>
          {t.guess.stats}
        </h2>
        <dl className={styles.stats}>
          <div>
            <dt>{t.guess.played}</dt>
            <dd>{g.played}</dd>
          </div>
          <div>
            <dt>{t.guess.accuracy}</dt>
            <dd>{accuracy}%</dd>
          </div>
          <div>
            <dt>{t.guess.streak}</dt>
            <dd>{g.streak}</dd>
          </div>
          <div>
            <dt>{t.guess.best}</dt>
            <dd>{g.bestStreak}</dd>
          </div>
        </dl>
        {g.played > 0 && (
          <button
            type="button"
            className={`btn ${styles.reset}`}
            onClick={() => update(resetGuessStats)}
          >
            {t.guess.reset}
          </button>
        )}
      </section>
    </div>
  )
}
