import { useEffect, useRef } from 'react'

// Cipher Reveal (inspired by React Bits "Reveal & Decode" text effects):
// each letter flickers through code-style glyphs, then locks into place left to right.
// Replays when you hover it. Layout never shifts: a hidden copy of the real text holds the width.
const GLYPHS = '01{}[]<>/\\=+*#$%&?!ABCDEFGHJKLMNPQRSTUVWXYZ'

const CipherReveal = ({ text, className = '', delay = 0, duration = 1100 }) => {
  const outRef = useRef(null)

  useEffect(() => {
    const el = outRef.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const chars = [...text]
    let raf = 0, timer = 0

    const run = () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      if (reduce) { el.textContent = text; return }
      // each letter gets its own lock time, roughly left → right with a little randomness
      const lock = chars.map((_, i) => (i / chars.length) * duration * 0.75 + Math.random() * duration * 0.25)
      let t0 = 0, lastPaint = 0
      const frame = (now) => {
        if (!t0) t0 = now
        const t = now - t0
        if (now - lastPaint > 45 || t >= duration) {
          lastPaint = now
          let done = true
          let html = ''
          for (let i = 0; i < chars.length; i++) {
            const c = chars[i]
            if (c === ' ' || t >= lock[i]) html += c === ' ' ? ' ' : c
            else {
              done = false
              const g = GLYPHS[(Math.random() * GLYPHS.length) | 0]
              html += `<span class="cr-glyph">${g === '<' ? '&lt;' : g === '>' ? '&gt;' : g === '&' ? '&amp;' : g}</span>`
            }
          }
          el.innerHTML = html
          if (done) return
        }
        raf = requestAnimationFrame(frame)
      }
      // start hidden-glyph state immediately so the real text never flashes before the effect
      el.innerHTML = chars.map((c) => (c === ' ' ? ' ' : '<span class="cr-glyph">·</span>')).join('')
      timer = window.setTimeout(() => { raf = requestAnimationFrame(frame) }, delay)
    }

    run()
    el.parentElement.addEventListener('mouseenter', run)
    const parent = el.parentElement
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      parent.removeEventListener('mouseenter', run)
    }
  }, [text, delay, duration])

  return (
    <span className={`cr-root ${className}`} aria-label={text}>
      <span className="cr-sizer" aria-hidden="true">{text}</span>
      <span ref={outRef} className="cr-out" aria-hidden="true">{text}</span>
    </span>
  )
}

export default CipherReveal
