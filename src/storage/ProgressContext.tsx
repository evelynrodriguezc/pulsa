import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { loadProgress, saveProgress, type Progress } from './progress'

interface ProgressApi {
  progress: Progress
  update: (fn: (p: Progress) => Progress) => void
}

const Ctx = createContext<ProgressApi | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const update = useCallback((fn: (p: Progress) => Progress) => {
    setProgress((prev) => {
      const next = fn(prev)
      if (next !== prev) saveProgress(next)
      return next
    })
  }, [])
  const value = useMemo(() => ({ progress, update }), [progress, update])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// oxlint-disable-next-line react/only-export-components
export function useProgress(): ProgressApi {
  const v = useContext(Ctx)
  if (!v) throw new Error('useProgress must be used inside ProgressProvider')
  return v
}
