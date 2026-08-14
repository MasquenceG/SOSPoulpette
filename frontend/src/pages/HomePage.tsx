import { useNavigate } from 'react-router-dom'

function HomePage() {
  const navigate = useNavigate()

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
    </main>
  )
}

export default HomePage
