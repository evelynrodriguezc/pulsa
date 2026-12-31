import { useEffect, useRef } from 'react'
import { useProgress } from '../storage/ProgressContext'
import { useLocale } from '../strings'
import styles from './DisclaimerGate.module.css'

/** First-run notice. Shown until the user accepts; acceptance is stored with progress. */
export function DisclaimerGate() {
  const { progress, update } = useProgress()
  const { t } = useLocale()
  const ref = useRef<HTMLDialogElement>(null)
  const open = !progress.disclaimerAccepted

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      if (typeof d.showModal === 'function') d.showModal()
      else d.setAttribute('open', '')
    }
    if (!open && d.open) d.close?.()
  }, [open])

  if (!open) return null
  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="disclaimer-title"
      onCancel={(e) => e.preventDefault()}
    >
      <h2 id="disclaimer-title">{t.disclaimer.title}</h2>
      <p>{t.disclaimer.body}</p>
      <button
        type="button"
        className="btn btn-primary"
        onClick={() => update((p) => ({ ...p, disclaimerAccepted: true }))}
      >
        {t.disclaimer.accept}
      </button>
    </dialog>
  )
}
