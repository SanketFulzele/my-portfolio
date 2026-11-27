import { useEffect, useRef } from 'react'
import Hls from 'hls.js'
import './herovideo.css'

const VIDEO_SRC = 'https://stream.mux.com/T6oQJQ02cQ6N01TR6iHwZkKFkbepS34dkkIc9iukgy400g.m3u8'
const POSTER_SRC =
  'https://images.unsplash.com/photo-1647356191320-d7a1f80ca777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhcmslMjB0ZWNobm9sb2d5JTIwbmV1cmFsJTIwbmV0d29ya3xlbnwxfHx8fDE3Njg5NzIyNTV8MA&ixlib=rb-4.1.0&q=80&w=1080'

// Full-bleed HLS video behind the hero, blended into the site's dark theme.
const HeroVideoBackground = () => {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const play = () => video.play().catch((e) => console.log('Auto-play prevented:', e))

    if (Hls.isSupported()) {
      const hls = new Hls()
      hls.loadSource(VIDEO_SRC)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, play)
      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) console.warn('[HeroVideo] stream failed, showing poster:', data.details)
      })
      return () => hls.destroy()
    }

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = VIDEO_SRC
      video.addEventListener('loadedmetadata', play)
      return () => video.removeEventListener('loadedmetadata', play)
    }
  }, [])

  return (
    <div className="hv-layer" aria-hidden="true">
      <video
        ref={videoRef}
        className="hv-video"
        poster={POSTER_SRC}
        muted
        loop
        playsInline
      />
      <div className="hv-overlay" />
      <div className="hv-glow hv-glow-blue" />
      <div className="hv-glow hv-glow-indigo" />
      <div className="hv-fade hv-fade-top" />
      <div className="hv-fade hv-fade-bottom" />
    </div>
  )
}

export default HeroVideoBackground
