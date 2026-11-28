import { useMemo } from 'react'

const GLYPHS = '01{}[]<>/=+*#$%&?!ABCDEFGHJKLMNPQRSTUVWXYZabcdefghkmnrstuxyz'
const REEL = 12
const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
// colour along a multi-stop gradient, t in 0..1
const gradientAt = (stops, t) => {
  if (stops.length === 1) return stops[0]
  const x = t * (stops.length - 1)
  const i = Math.min(Math.floor(x), stops.length - 2)
  const a = hexToRgb(stops[i]), b = hexToRgb(stops[i + 1])
  const f = x - i
  return `rgb(${a.map((v, k) => Math.round(v + (b[k] - v) * f)).join(',')})`
}

// Glyph Lottery (inspired by React Bits "Reveal & Decode"): every letter is a little slot-machine reel
// that spins through random glyphs and lands on the real letter, one after another. Runs once on load.
export const GlyphLottery = ({ text, className = '', delay = 0, colors }) => {
  const run = 0 // plays once on load only
  const chars = [...text]

  // fresh random reels each run; the last item of every reel is the real character
  const reels = useMemo(
    () => chars.map((c) => Array.from({ length: REEL - 1 }, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]).concat(c)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [text, run]
  )

  if (reduceMotion()) return <span className={className}>{text}</span>

  return (
    <span className={`gl-root ${className}`} aria-label={text}>
      {chars.map((c, i) => {
        const color = colors ? gradientAt(colors, chars.length > 1 ? i / (chars.length - 1) : 0) : undefined
        return (
          <span key={`${run}-${i}`} className="gl-cell" aria-hidden="true">
            <span className="gl-sizer">{c}</span>
            <span
              className="gl-reel"
              style={{ '--end': `${-(REEL - 1) * 1.2}em`, '--d': `${0.9 + i * 0.13}s`, '--dl': `${delay + i * 40}ms`, '--c': color }}
            >
              {reels[i].map((g, k) => (
                <span key={k} className={k === REEL - 1 ? 'gl-final' : 'gl-g'}>{g}</span>
              ))}
            </span>
          </span>
        )
      })}
    </span>
  )
}

// Luminous Type: characters type in one by one, each flashing bright and glowing before settling into the normal colour.
export const LuminousType = ({ text, delay = 0, step = 22 }) => {
  if (reduceMotion()) return <>{text}</>
  let n = 0
  return (
    <span aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span key={w} className="lum-word" aria-hidden="true">
          {[...word].map((c, i) => (
            <span key={i} className="lum-char" style={{ animationDelay: `${delay + n++ * step}ms` }}>{c}</span>
          ))}
          {' '}
        </span>
      ))}
    </span>
  )
}
