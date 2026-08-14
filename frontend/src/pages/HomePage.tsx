import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import HeartRain from '../components/HeartRain'

const HEART_RAIN_DURATION_MS = 10000

function HomePage() {
  const navigate = useNavigate()
  const location = useLocation()
  const [isRaining, setIsRaining] = useState(false)

  useEffect(() => {
    const state = location.state as { showHeartRain?: boolean } | null
    if (!state?.showHeartRain) return

    setIsRaining(true)
    navigate('.', { replace: true, state: null })
    const timer = setTimeout(() => setIsRaining(false), HEART_RAIN_DURATION_MS)
    return () => clearTimeout(timer)
  }, [location.state, navigate])

  return (
    <main className="home">
      <button
        type="button"
        className="sos-button"
        onClick={() => navigate('/poulpette')}
      >
        <span>SOS</span>
        <span>POULPETTE</span>
      </button>
      {isRaining && <HeartRain />}
    </main>
  )
}

export default HomePage
