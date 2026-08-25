import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import PoulpettePage from './pages/PoulpettePage'

function isPageReload(): boolean {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  return entry?.type === 'reload'
}

const cameFromReload = isPageReload()

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/poulpette"
        element={cameFromReload ? <Navigate to="/" replace /> : <PoulpettePage />}
      />
    </Routes>
  )
}

export default App
