import { Link } from 'react-router'
import { lessons } from '../lessons'
import { useProgress } from '../storage/ProgressContext'
import { useLocale } from '../strings'
import styles from './Home.module.css'

export function Home() {
  const { progress } = useProgress()
  const { t, tr } = useLocale()
  const done = new Set(progress.completedLessons)
  const doneCount = lessons.filter((l) => done.has(l.id)).length
  const nextId = lessons.find((l) => !done.has(l.id))?.id

  return (
    <div className="stack">
      <section>
        <h1>{t.homeTitle}</h1>
        <p className="muted">{t.tagline}</p>
      </section>

      <section className="stack" aria-labelledby="lessons-title">
        <div className={styles.sectionHead}>
          <h2 id="lessons-title">{t.home.lessonsTitle}</h2>
          <span className="muted">{t.home.progress(doneCount, lessons.length)}</span>
        </div>
        <ol className={styles.list}>
          {lessons.map((l, i) => {
            const isDone = done.has(l.id)
            const isNext = l.id === nextId
            return (
              <li key={l.id}>
                <Link
                  to={`/lesson/${l.id}`}
                  className={`card ${styles.lesson}`}
                  data-next={isNext || undefined}
                >
                  <span className={styles.num} data-done={isDone} aria-hidden="true">
                    {isDone ? '✓' : i + 1}
                  </span>
                  <span className={styles.body}>
                    <strong>{tr(l.title)}</strong>
                    <span className="muted">{tr(l.summary)}</span>
                  </span>
                  <span className={styles.action}>
                    {isDone ? (
                      <>
                        <span className="visually-hidden">{t.home.done}. </span>
                        {t.home.review}
                      </>
                    ) : isNext && doneCount > 0 ? (
                      t.home.continue
                    ) : (
                      t.home.start
                    )}
                  </span>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="card stack" aria-labelledby="guess-title">
        <div>
          <h2 id="guess-title">{t.home.guessTitle}</h2>
          <p className="muted">{t.home.guessBody}</p>
        </div>
        <Link to="/guess" className="btn btn-primary">
          {t.home.guessCta}
        </Link>
      </section>
    </div>
  )
}
