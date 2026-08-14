import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import PoulpettePage from './pages/PoulpettePage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/poulpette" element={<PoulpettePage />} />
    </Routes>
  )
}

export default App
