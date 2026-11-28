import { useEffect, useRef } from 'react'

// Site-wide square grid (inspired by React Bits "Shape Grid"). The grid is pre-rendered once;
// the canvas only redraws while the pointer is moving or a hover trail is still fading, then goes idle.
const ShapeGridBackground = ({
  cell = 56,
  line = 'rgba(129,140,248,0.085)',
  node = 'rgba(165,180,252,0.2)',
  hover = '129,140,248',
}) => {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const grid = document.createElement('canvas')
    const gctx = grid.getContext('2d')
    let w = 0, h = 0, dpr = 1, raf = 0
    const m = { x: 0, y: 0, sx: 0, sy: 0, on: false, last: 0 }
    let trail = []

    const buildGrid = () => {
      grid.width = w * dpr
      grid.height = h * dpr
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      gctx.strokeStyle = line
      gctx.lineWidth = 1
      gctx.beginPath()
      for (let x = 0; x <= w; x += cell) { gctx.moveTo(x + 0.5, 0); gctx.lineTo(x + 0.5, h) }
      for (let y = 0; y <= h; y += cell) { gctx.moveTo(0, y + 0.5); gctx.lineTo(w, y + 0.5) }
      gctx.stroke()
      gctx.fillStyle = node
      for (let x = 0; x <= w; x += cell) for (let y = 0; y <= h; y += cell) gctx.fillRect(x - 1, y - 1, 3, 3)
    }
    const paintBase = () => {
      if (!grid.width || !grid.height) return
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(grid, 0, 0)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      if (!w || !h) return
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      buildGrid()
      paintBase()
    }

    const draw = (now) => {
      raf = 0
      paintBase()
      const moving = m.on && now - m.last < 1200
      if (m.on) {
        m.sx += (m.x - m.sx) * 0.12
        m.sy += (m.y - m.sy) * 0.12
        const g = ctx.createRadialGradient(m.sx, m.sy, 0, m.sx, m.sy, 280)
        g.addColorStop(0, `rgba(${hover},0.14)`)
        g.addColorStop(1, `rgba(${hover},0)`)
        ctx.fillStyle = g
        ctx.fillRect(m.sx - 280, m.sy - 280, 560, 560)
        const cx = Math.floor(m.sx / cell) * cell
        const cy = Math.floor(m.sy / cell) * cell
        const last = trail[trail.length - 1]
        if (last && last.x === cx && last.y === cy) last.a = 1
        else trail.push({ x: cx, y: cy, a: 1 })
      }
      trail = trail.filter((t) => t.a > 0.02)
      for (const t of trail) {
        ctx.fillStyle = `rgba(${hover},${(t.a * 0.18).toFixed(3)})`
        ctx.fillRect(t.x, t.y, cell, cell)
        ctx.strokeStyle = `rgba(${hover},${(t.a * 0.5).toFixed(3)})`
        ctx.strokeRect(t.x + 0.5, t.y + 0.5, cell - 1, cell - 1)
        t.a -= 0.035
      }
      if (moving || trail.length) raf = requestAnimationFrame(draw)
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw) }

    const onMove = (e) => {
      m.x = e.clientX
      m.y = e.clientY
      m.last = performance.now()
      if (!m.on) { m.sx = m.x; m.sy = m.y; m.on = true }
      kick()
    }
    const onLeave = () => { m.on = false; kick() }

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
  }, [cell, line, node, hover])

  return (
    <>
      <canvas ref={ref} className="fx-grid" aria-hidden="true" />
      <div className="fx-vignette" aria-hidden="true" />
    </>
  )
}

export default ShapeGridBackground
