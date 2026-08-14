import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

const photoModules = import.meta.glob('../assets/photos/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const photos = Object.values(photoModules)

const backTexts = ['ça va mieux', '🦉❤️🦔', 'Uiii poulpette', '🦔🦉❤️🐙']

function pickRandomPhoto(): string | null {
  if (photos.length === 0) return null
  return photos[Math.floor(Math.random() * photos.length)]
}

function pickRandomBackText(): string {
  return backTexts[Math.floor(Math.random() * backTexts.length)]
}

function PoulpettePage() {
  const navigate = useNavigate()
  const photo = useMemo(pickRandomPhoto, [])
  const backText = useMemo(pickRandomBackText, [])

  return (
    <main className="poulpette">
      {photo ? (
        <img src={photo} alt="Poulpette" className="poulpette-photo" />
      ) : (
        <p className="poulpette-empty">Aucune photo pour l'instant.</p>
      )}
      <button
        type="button"
        className="back-button"
        onClick={() => navigate('/', { state: { showHeartRain: true } })}
      >
        {backText}
      </button>
    </main>
  )
}

export default PoulpettePage
