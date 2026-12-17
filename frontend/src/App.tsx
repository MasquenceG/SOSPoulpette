import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import PoulpettePage from './pages/PoulpettePage'

function wasLoadedDirectly(): boolean {
  const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
  return entry?.type === 'reload' || entry?.type === 'navigate'
}

function App() {
  const [shouldRedirectToHome] = useState(() => wasLoadedDirectly() && window.location.pathname !== import.meta.env.BASE_URL)

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/poulpette"
        element={shouldRedirectToHome ? <Navigate to="/" replace /> : <PoulpettePage />}
      />
    </Routes>
  )
}

export default App
