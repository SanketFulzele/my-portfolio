import { useEffect, useRef, useState } from 'react'

// Cards get a pointer-following glow (React Bits "Spotlight Card").
const SPOT = '.project-card,.pp-card,.timeline-content,.skill-card,.about-profile,.about-stat,.contact-form,.social-link,.hero-stat'
export const Spotlight = () => {
  useEffect(() => {
    const onMove = (e) => {
      const el = e.target.closest ? e.target.closest(SPOT) : null
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  return null
}

// Fade/slide elements in as they scroll into view (React Bits "Animated Content").
const REVEAL = '.section-header,.about-text,.about-profile,.skills-row,.skill-card,.timeline-item,.project-card,.pp-card,.contact-content,.hero-stat'
export const ScrollReveal = () => {
  useEffect(() => {
    const els = [...document.querySelectorAll(REVEAL)]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('fx-in'); io.unobserve(en.target) }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => {
      const i = [...el.parentElement.children].indexOf(el)
      el.style.setProperty('--rd', `${(i % 6) * 70}ms`)
      el.classList.add('fx-reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return null
}

export const ScrollProgress = () => {
  const ref = useRef(null)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <div ref={ref} className="fx-progress" aria-hidden="true" />
}

// Words blur + rise in one after another (React Bits "Blur Text").
export const BlurText = ({ text, className = '', delay = 0 }) => (
  <span className={className}>
    {text.split(' ').map((word, i) => (
      <span key={i} className="bt-word" style={{ animationDelay: `${delay + i * 0.14}s` }}>
        {word}{' '}
      </span>
    ))}
  </span>
)

// Number counts up once it scrolls into view (React Bits "Count Up").
export const CountUp = ({ to, suffix = '', duration = 1400, decimals = 0 }) => {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    let raf = 0
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (now) => {
        const p = Math.min((now - t0) / duration, 1)
        setVal(to * (1 - Math.pow(1 - p, 3)))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [to, duration])
  return <span ref={ref}>{val.toFixed(decimals)}{suffix}</span>
}
