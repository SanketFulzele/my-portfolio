import { useEffect, useRef } from 'react'

// Glow cursor: the normal arrow stays; a light neon ribbon follows it.
// No blur filters; only runs while the pointer is moving, then goes idle.
const POINTS = 18

const CursorEffect = () => {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, raf = 0
    const mouse = { x: 0, y: 0, on: false, last: 0 }
    const pts = Array.from({ length: POINTS }, () => ({ x: 0, y: 0 }))

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w
      canvas.height = h
    }
    const frame = (now) => {
      raf = 0
      ctx.clearRect(0, 0, w, h)
      pts[0].x += (mouse.x - pts[0].x) * 0.4
      pts[0].y += (mouse.y - pts[0].y) * 0.4
      let spread = Math.abs(mouse.x - pts[0].x) + Math.abs(mouse.y - pts[0].y)
      for (let i = 1; i < POINTS; i++) {
        pts[i].x += (pts[i - 1].x - pts[i].x) * 0.45
        pts[i].y += (pts[i - 1].y - pts[i].y) * 0.45
        spread += Math.abs(pts[i - 1].x - pts[i].x) + Math.abs(pts[i - 1].y - pts[i].y)
      }
      const alive = mouse.on || now - mouse.last < 600
      if (alive) {
        ctx.globalCompositeOperation = 'lighter'
        ctx.lineCap = 'round'
        const hue = 235 + Math.sin(now / 1800) * 25
        for (let i = 0; i < POINTS - 1; i++) {
          const k = 1 - i / POINTS
          ctx.beginPath()
          ctx.moveTo(pts[i].x, pts[i].y)
          ctx.lineTo(pts[i + 1].x, pts[i + 1].y)
          ctx.strokeStyle = `hsla(${hue + (1 - k) * 60},95%,68%,${(k * 0.28).toFixed(3)})`
          ctx.lineWidth = 3 + 16 * k * k
          ctx.stroke()
          ctx.strokeStyle = `hsla(${hue + (1 - k) * 60},95%,80%,${(k * 0.85).toFixed(3)})`
          ctx.lineWidth = 1 + 3 * k
          ctx.stroke()
        }
        ctx.globalCompositeOperation = 'source-over'
      }
      if (mouse.on || spread > 1) raf = requestAnimationFrame(frame)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame) }
    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.last = performance.now()
      if (!mouse.on) { pts.forEach((p) => { p.x = mouse.x; p.y = mouse.y }); mouse.on = true }
      kick()
    }
    const onLeave = () => { mouse.on = false; kick() }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <canvas ref={ref} className="fx-cursor" aria-hidden="true" />
}

export default CursorEffect
