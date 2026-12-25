import { lazy, Suspense } from 'react'
import { HashRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { LessonPage } from './pages/LessonPage'
import { ProgressProvider } from './storage/ProgressContext'

// Market datasets are large, so pages that use them load on demand.
const GuessPage = lazy(() => import('./pages/GuessPage').then((m) => ({ default: m.GuessPage })))
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })))

export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="lesson/:id" element={<LessonPage />} />
            <Route
              path="guess"
              element={
                <Suspense fallback={<p className="muted">Loading…</p>}>
                  <GuessPage />
                </Suspense>
              }
            />
            <Route
              path="about"
              element={
                <Suspense fallback={<p className="muted">Loading…</p>}>
                  <About />
                </Suspense>
              }
            />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </HashRouter>
    </ProgressProvider>
  )
}
