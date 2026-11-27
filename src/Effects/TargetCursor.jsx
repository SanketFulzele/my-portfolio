import { useEffect, useRef } from 'react'

// Reticle cursor (inspired by React Bits "Target Cursor"): a dot with four corner
// brackets that orbit the pointer and lock onto links/buttons/inputs on hover.
const SELECTOR = 'a,button,input,textarea,select,[role="button"]'
const BASE = [[-1, -1], [1, -1], [1, 1], [-1, 1]]
const SIZE = 10
const ANCHOR = [[0, 0], [-SIZE, 0], [-SIZE, -SIZE], [0, -SIZE]]

const TargetCursor = () => {
  const rootRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const root = rootRef.current
    const dot = dotRef.current
    const corners = [...root.querySelectorAll('.tc-corner')]
    document.documentElement.classList.add('fx-cursor-on')

    let mx = window.innerWidth / 2, my = window.innerHeight / 2
    let x = mx, y = my, lock = 0, angle = 0, down = false
    let target = null
    let rect = { left: x, right: x, top: y, bottom: y }
    let raf = 0

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      target = e.target.closest ? e.target.closest(SELECTOR) : null
      root.style.opacity = '1'
    }
    const onLeave = () => { root.style.opacity = '0' }
    const onDown = () => { down = true }
    const onUp = () => { down = false }

    const tick = () => {
      raf = requestAnimationFrame(tick)
      x += (mx - x) * 0.4
      y += (my - y) * 0.4
      if (target && !document.contains(target)) target = null
      if (target) rect = target.getBoundingClientRect()
      lock += ((target ? 1 : 0) - lock) * 0.2
      if (!target) angle += 0.014

      const r = down ? 9 : 15
      const pad = 6
      const cos = Math.cos(angle), sin = Math.sin(angle)
      const rc = [
        [rect.left - pad, rect.top - pad],
        [rect.right + pad, rect.top - pad],
        [rect.right + pad, rect.bottom + pad],
        [rect.left - pad, rect.bottom + pad],
      ]
      for (let i = 0; i < 4; i++) {
        const bx = BASE[i][0] * r, by = BASE[i][1] * r
        const rx = bx * cos - by * sin, ry = bx * sin + by * cos
        const px = rx + (rc[i][0] - x - rx) * lock
        const py = ry + (rc[i][1] - y - ry) * lock
        corners[i].style.transform = `translate(${px + ANCHOR[i][0]}px, ${py + ANCHOR[i][1]}px)`
      }
      root.style.transform = `translate(${x}px, ${y}px)`
      dot.style.transform = `translate(-50%, -50%) scale(${down ? 0.6 : 1 - lock * 0.4})`
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('fx-cursor-on')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div ref={rootRef} className="tc-root" aria-hidden="true">
      <div ref={dotRef} className="tc-dot" />
      <div className="tc-corner tc-tl" />
      <div className="tc-corner tc-tr" />
      <div className="tc-corner tc-br" />
      <div className="tc-corner tc-bl" />
    </div>
  )
}

export default TargetCursor
