import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Chart } from '../components/Chart'
import { getLesson } from '../lessons'
import type { Lesson, LessonChart } from '../lessons/types'
import type { ChartLine, ChartMarker } from '../components/Chart'
import { completeLesson } from '../storage/progress'
import { useProgress } from '../storage/ProgressContext'
import { useLocale, type Loc } from '../strings'
import styles from './LessonPage.module.css'

function localizeChart(chart: LessonChart, tr: (x: Loc) => string) {
  return {
    candles: chart.candles,
    markers: chart.markers?.map((m): ChartMarker => ({
      ...m,
      text: m.text ? tr(m.text) : undefined,
    })),
    lines: chart.lines?.map((l): ChartLine => ({ ...l, label: l.label ? tr(l.label) : undefined })),
  }
}

export function LessonPage() {
  const { t } = useLocale()
  const { id = '' } = useParams()
  const lesson = getLesson(id)
  if (!lesson) {
    return (
      <div className="stack">
        <p>{t.lesson.notFound}</p>
        <Link to="/">{t.lesson.backHome}</Link>
      </div>
    )
  }
  // Key resets internal state when switching lessons.
  return <LessonPlayer key={lesson.id} lesson={lesson} />
}

function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [index, setIndex] = useState(0)
  // Options picked so far in the quiz, in order.
  const [tried, setTried] = useState<number[]>([])
  const { update } = useProgress()
  const { t, tr } = useLocale()
  const navigate = useNavigate()
  const total = lesson.steps.length
  const inQuiz = index === total

  // New step or quiz: start at the top, otherwise mobile users land mid-page.
  useEffect(() => {
    window.scrollTo?.({ top: 0 })
  }, [index])

  if (inQuiz) {
    const { quiz } = lesson
    const solved = tried.includes(quiz.answer)
    const wrongCount = tried.filter((i) => i !== quiz.answer).length
    // The right answer is only shown once solved or after two misses, so a retry is a real retry.
    const revealed = solved || wrongCount >= 2
    return (
      <article className="stack" aria-labelledby="quiz-title">
        <header>
          <p className="muted">{tr(lesson.title)}</p>
          <h1 id="quiz-title">{t.lesson.quizTitle}</h1>
        </header>
        <Chart {...localizeChart(quiz.chart, tr)} ariaLabel={tr(quiz.question)} />
        <p className={styles.text}>{tr(quiz.question)}</p>
        <div className={styles.options} role="group" aria-label={tr(quiz.question)}>
          {quiz.options.map((opt, i) => {
            const state =
              revealed && i === quiz.answer ? 'right' : tried.includes(i) ? 'wrong' : undefined
            return (
              <button
                key={opt.en}
                type="button"
                className={`btn ${styles.option}`}
                data-state={state}
                disabled={revealed || tried.includes(i)}
                aria-pressed={tried.includes(i)}
                onClick={() => setTried([...tried, i])}
              >
                {tr(opt)}
              </button>
            )
          })}
        </div>
        {revealed && (
          <div className="card" role="status">
            <strong className={solved ? styles.right : styles.wrong}>
              {solved ? t.lesson.correct : t.lesson.wrong}
            </strong>
            <p>{tr(quiz.explanation)}</p>
          </div>
        )}
        {!revealed && wrongCount === 1 && (
          <div className="card" role="status">
            <strong className={styles.wrong}>{t.lesson.wrong}</strong>
            <p>{t.lesson.tryOther}</p>
          </div>
        )}
        <div className="row">
          <button
            type="button"
            className="btn"
            onClick={() => {
              setTried([])
              setIndex(0)
            }}
          >
            {t.lesson.reviewLesson}
          </button>
          {revealed && (
            <button
              type="button"
              className="btn btn-primary btn-grow"
              onClick={() => {
                update((p) => completeLesson(p, lesson.id))
                navigate('/')
              }}
            >
              {t.lesson.finish}
            </button>
          )}
        </div>
      </article>
    )
  }

  const step = lesson.steps[index]
  return (
    <article className="stack" aria-labelledby="step-title">
      <header>
        <p className="muted">
          {tr(lesson.title)} · {t.lesson.step(index + 1, total)}
        </p>
        <div className={styles.bar} aria-hidden="true">
          <div style={{ width: `${((index + 1) / (total + 1)) * 100}%` }} />
        </div>
        <h1 id="step-title">{tr(step.title)}</h1>
      </header>
      <Chart {...localizeChart(step.chart, tr)} ariaLabel={tr(step.title)} />
      <p className={styles.text}>{tr(step.body)}</p>
      <div className="row">
        <button
          type="button"
          className="btn"
          disabled={index === 0}
          onClick={() => setIndex(index - 1)}
        >
          {t.lesson.back}
        </button>
        <button
          type="button"
          className="btn btn-primary btn-grow"
          onClick={() => setIndex(index + 1)}
        >
          {index === total - 1 ? t.lesson.toQuiz : t.lesson.next}
        </button>
      </div>
    </article>
  )
}
