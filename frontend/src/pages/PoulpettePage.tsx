import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

const photoModules = import.meta.glob('../assets/photos/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const photos = Object.values(photoModules)

function pickRandomPhoto(): string | null {
  if (photos.length === 0) return null
  return photos[Math.floor(Math.random() * photos.length)]
}

function PoulpettePage() {
  const navigate = useNavigate()
  const photo = useMemo(pickRandomPhoto, [])

  return (
    <main className="poulpette">
      {photo ? (
        <img src={photo} alt="Poulpette" className="poulpette-photo" />
      ) : (
        <p className="poulpette-empty">Aucune photo pour l'instant.</p>
      )}
      <button type="button" className="back-button" onClick={() => navigate('/')}>
        Retour
      </button>
    </main>
  )
}

export default PoulpettePage
