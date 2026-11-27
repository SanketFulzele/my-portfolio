import { useEffect, useRef } from 'react'

// Burst of sparks on click (inspired by React Bits "Click Spark").
const ClickSpark = ({ color = '#a5b4fc', count = 9, size = 11, radius = 26, duration = 520 }) => {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let sparks = []
    let raf = 0
    let dpr = 1

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const frame = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      sparks = sparks.filter((s) => now - s.t < duration)
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      ctx.lineCap = 'round'
      for (const s of sparks) {
        const p = (now - s.t) / duration
        const e = 1 - (1 - p) * (1 - p)
        const d = e * radius
        const len = size * (1 - e)
        ctx.globalAlpha = 1 - p
        ctx.beginPath()
        ctx.moveTo(s.x + d * Math.cos(s.a), s.y + d * Math.sin(s.a))
        ctx.lineTo(s.x + (d + len) * Math.cos(s.a), s.y + (d + len) * Math.sin(s.a))
        ctx.stroke()
      }
      ctx.globalAlpha = 1
      raf = sparks.length ? requestAnimationFrame(frame) : 0
    }
    const onClick = (e) => {
      const t = performance.now()
      for (let i = 0; i < count; i++) sparks.push({ x: e.clientX, y: e.clientY, a: (2 * Math.PI * i) / count, t })
      if (!raf) raf = requestAnimationFrame(frame)
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('click', onClick, true)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('click', onClick, true)
    }
  }, [color, count, size, radius, duration])

  return <canvas ref={ref} className="fx-spark" aria-hidden="true" />
}

export default ClickSpark
