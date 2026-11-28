import { useEffect, useRef } from 'react'

// Glow cursor: the normal arrow stays; a smooth neon ribbon glides after it.
// Frame-rate independent easing + curved (not segmented) path = fluid motion.
// No blur filters, and it goes idle when the pointer stops.
const POINTS = 30
const HEAD_EASE = 0.28
const CHAIN_EASE = 0.34

const CursorEffect = () => {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, raf = 0, prev = 0
    const mouse = { x: 0, y: 0, on: false }
    const pts = Array.from({ length: POINTS }, () => ({ x: 0, y: 0 }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const frame = (now) => {
      raf = 0
      const dt = Math.min(now - (prev || now), 50) / 16.667 // normalise to 60fps
      prev = now
      const head = 1 - Math.pow(1 - HEAD_EASE, dt)
      const chain = 1 - Math.pow(1 - CHAIN_EASE, dt)

      pts[0].x += (mouse.x - pts[0].x) * head
      pts[0].y += (mouse.y - pts[0].y) * head
      let spread = Math.abs(mouse.x - pts[0].x) + Math.abs(mouse.y - pts[0].y)
      for (let i = 1; i < POINTS; i++) {
        pts[i].x += (pts[i - 1].x - pts[i].x) * chain
        pts[i].y += (pts[i - 1].y - pts[i].y) * chain
        spread += Math.abs(pts[i - 1].x - pts[i].x) + Math.abs(pts[i - 1].y - pts[i].y)
      }

      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      const hue = 235 + Math.sin(now / 2200) * 25
      const mid = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })

      for (let i = 1; i < POINTS - 1; i++) {
        const k = 1 - i / POINTS
        const a = mid(pts[i - 1], pts[i])
        const b = mid(pts[i], pts[i + 1])
        const col = hue + (1 - k) * 60
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, b.x, b.y)
        ctx.strokeStyle = `hsla(${col},95%,66%,${(k * k * 0.3).toFixed(3)})`
        ctx.lineWidth = 4 + 16 * k * k
        ctx.stroke()
        ctx.strokeStyle = `hsla(${col},95%,82%,${(k * 0.8).toFixed(3)})`
        ctx.lineWidth = 1 + 3 * k
        ctx.stroke()
      }
      ctx.globalCompositeOperation = 'source-over'

      if (mouse.on || spread > 0.6) raf = requestAnimationFrame(frame)
      else { prev = 0; ctx.clearRect(0, 0, w, h) }
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame) }

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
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
