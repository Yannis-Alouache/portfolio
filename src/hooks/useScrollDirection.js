import { useEffect, useRef, useState } from 'react'

/**
 * Direction du scroll, pour les yeux de la dynamic island.
 * 'down' / 'up' pendant le défilement, 'idle' peu après l'arrêt.
 */
export default function useScrollDirection({ threshold = 4, idleDelay = 280 } = {}) {
  const [direction, setDirection] = useState('idle')
  const lastY = useRef(0)
  const idle = useRef(null)

  useEffect(() => {
    lastY.current = window.scrollY
    let frame = 0

    const measure = () => {
      frame = 0
      const y = window.scrollY
      const delta = y - lastY.current
      if (Math.abs(delta) < threshold) return

      lastY.current = y
      setDirection(delta > 0 ? 'down' : 'up')
      window.clearTimeout(idle.current)
      idle.current = window.setTimeout(() => setDirection('idle'), idleDelay)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.clearTimeout(idle.current)
      window.removeEventListener('scroll', onScroll)
    }
  }, [threshold, idleDelay])

  return direction
}
