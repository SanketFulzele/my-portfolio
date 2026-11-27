import './motionhero.css'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4'

const NAV_LINKS = ['Story', 'Products', 'Help', 'Support']

const Logo = () => (
  <svg width="18" height="18" viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fill="rgb(84, 84, 84)"
      d="M 160 88 L 194 34 L 216 0 L 256 0 L 256 40 L 221.5 93.5 L 200 128 L 256 128 L 256 256 L 96 256 L 96 168 L 64.246 220 L 40 256 L 0 256 L 0 216 L 34 162 L 56 128 L 0 128 L 0 0 L 160 0 Z"
    />
  </svg>
)

const MotionHero = () => {
  return (
    <section id="motion-hero" className="mh-root">
      <video className="mh-video" autoPlay muted loop playsInline src={VIDEO_URL} />

      <div className="mh-content">
        <nav className="mh-nav">
          <div className="mh-logo" style={{ backgroundColor: '#EDEDED' }}>
            <Logo />
          </div>
          <div className="mh-pill" style={{ backgroundColor: '#EDEDED' }}>
            {NAV_LINKS.map((link) => (
              <a key={link} href="#motion-hero" className="mh-link">
                {link}
              </a>
            ))}
          </div>
        </nav>

        <div className="mh-hero">
          <div className="mh-inner">
            <a href="#motion-hero" className="mh-badge">
              Seen on Shark Tank in India <span className="mh-arrow">→</span>
            </a>
            <h1 className="mh-title">Simple, smart prosthetics made for people who keep fighting.</h1>
            <p className="mh-sub">Reclaim your movement now.</p>
            <a href="#motion-hero" className="mh-cta">
              Try a free fitting <span className="mh-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MotionHero
