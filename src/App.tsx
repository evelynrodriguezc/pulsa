import { HashRouter, Route, Routes } from 'react-router'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { GuessPage } from './pages/GuessPage'
import { Home } from './pages/Home'
import { LessonPage } from './pages/LessonPage'
import { ProgressProvider } from './storage/ProgressContext'

export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="lesson/:id" element={<LessonPage />} />
            <Route path="guess" element={<GuessPage />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </HashRouter>
    </ProgressProvider>
  )
}
