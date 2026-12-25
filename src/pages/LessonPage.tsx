import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Chart } from '../components/Chart'
import { getLesson } from '../lessons'
import type { Lesson } from '../lessons/types'
import { completeLesson } from '../storage/progress'
import { useProgress } from '../storage/ProgressContext'
import { t } from '../strings'
import styles from './LessonPage.module.css'

export function LessonPage() {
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
  const [choice, setChoice] = useState<number | null>(null)
  const { update } = useProgress()
  const navigate = useNavigate()
  const total = lesson.steps.length
  const inQuiz = index === total

  if (inQuiz) {
    const { quiz } = lesson
    const answered = choice !== null
    const right = choice === quiz.answer
    return (
      <article className="stack" aria-labelledby="quiz-title">
        <header>
          <p className="muted">{lesson.title}</p>
          <h1 id="quiz-title">{t.lesson.quizTitle}</h1>
        </header>
        <Chart
          candles={quiz.chart.candles}
          markers={quiz.chart.markers}
          lines={quiz.chart.lines}
          ariaLabel={quiz.question}
        />
        <p className={styles.text}>{quiz.question}</p>
        <div className={styles.options} role="group" aria-label={quiz.question}>
          {quiz.options.map((opt, i) => {
            const state = !answered
              ? undefined
              : i === quiz.answer
                ? 'right'
                : i === choice
                  ? 'wrong'
                  : undefined
            return (
              <button
                key={opt}
                type="button"
                className={`btn ${styles.option}`}
                data-state={state}
                disabled={answered}
                aria-pressed={choice === i}
                onClick={() => setChoice(i)}
              >
                {opt}
              </button>
            )
          })}
        </div>
        {answered && (
          <div className="card" role="status">
            <strong className={right ? styles.right : styles.wrong}>
              {right ? t.lesson.correct : t.lesson.wrong}
            </strong>
            <p>{quiz.explanation}</p>
          </div>
        )}
        <div className="row">
          <button
            type="button"
            className="btn"
            onClick={() => {
              setChoice(null)
              setIndex(total - 1)
            }}
          >
            {t.lesson.back}
          </button>
          {answered && !right && (
            <button type="button" className="btn" onClick={() => setChoice(null)}>
              {t.lesson.retry}
            </button>
          )}
          {answered && right && (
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
          {lesson.title} · {t.lesson.step(index + 1, total)}
        </p>
        <div className={styles.bar} aria-hidden="true">
          <div style={{ width: `${((index + 1) / (total + 1)) * 100}%` }} />
        </div>
        <h1 id="step-title">{step.title}</h1>
      </header>
      <Chart
        candles={step.chart.candles}
        markers={step.chart.markers}
        lines={step.chart.lines}
        ariaLabel={step.title}
      />
      <p className={styles.text}>{step.body}</p>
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
