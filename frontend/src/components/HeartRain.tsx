const HEART_EMOJIS = ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💕', '💞', '💓', '💗', '💖', '💘', '💝', '❣️', '💟', '🐙']

const HEART_COUNT = 90
const SPAWN_SPREAD_S = 9.5

type Heart = {
  id: number
  emoji: string
  left: number
  delay: number
  duration: number
  size: number
}

function generateHearts(): Heart[] {
  return Array.from({ length: HEART_COUNT }, (_, id) => ({
    id,
    emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
    left: Math.random() * 100,
    delay: Math.random() * SPAWN_SPREAD_S,
    duration: 2.5 + Math.random() * 2,
    size: 1.2 + Math.random() * 1.6,
  }))
}

function HeartRain() {
  const hearts = generateHearts()

  return (
    <div className="heart-rain" aria-hidden="true">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="heart-rain-item"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}rem`,
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  )
}

export default HeartRain
