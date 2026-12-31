import { useState } from 'react'
import { datasets } from '../data'
import { emptyProgress } from '../storage/progress'
import { useProgress } from '../storage/ProgressContext'
import { useLocale } from '../strings'

export function About() {
  const { update } = useProgress()
  const { t } = useLocale()
  const [resetDone, setResetDone] = useState(false)
  return (
    <div className="stack">
      <h1>{t.about.title}</h1>
      <p>{t.about.body}</p>
      <p className="muted">{t.disclaimer.body}</p>

      <section>
        <h2>{t.about.dataTitle}</h2>
        <p>{t.about.pairs}</p>
        <ul>
          {datasets.map((d) => (
            <li key={d.id}>{d.label}</li>
          ))}
        </ul>
        <p>
          {t.about.sourceLabel}{' '}
          <a href={datasets[0].sourceUrl} target="_blank" rel="noreferrer">
            {t.about.sourceName}
          </a>
          . {t.about.dataNote}
        </p>
        <p className="muted">{t.about.lessonCharts}</p>
      </section>

      <section>
        <h2>{t.about.chartsTitle}</h2>
        <p>
          {t.about.chartsBody}{' '}
          <a
            href="https://www.tradingview.com/lightweight-charts/"
            target="_blank"
            rel="noreferrer"
          >
            TradingView Lightweight Charts
          </a>{' '}
          (Apache-2.0).
        </p>
      </section>

      <section>
        <button
          type="button"
          className="btn"
          onClick={() => {
            update((p) => ({ ...emptyProgress(), disclaimerAccepted: p.disclaimerAccepted }))
            setResetDone(true)
          }}
        >
          {t.about.resetAll}
        </button>
        {resetDone && (
          <p role="status" className="muted">
            {t.about.resetDone}
          </p>
        )}
      </section>
    </div>
  )
}
