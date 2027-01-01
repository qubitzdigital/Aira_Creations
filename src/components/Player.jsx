/**
 * One video element for preview and playback.
 * The preview is silent and only runs on screen. Pressing Play unmutes inside the
 * click itself, so browsers allow the sound, and hands over to the native controls.
 */
import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useInView, useReducedMotion } from '../lib/hooks'

export default function Player({ film, preview = true, onPlayingChange }) {
  const video = useRef(null)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(true)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [viewRef, visible] = useInView({ once: false, threshold: 0.35, rootMargin: '0px' })
  const reduced = useReducedMotion()
  const load = started || (preview && visible && !reduced)

  // never a second soundtrack, and nothing keeps playing off screen
  // pause only when it leaves the screen, so a Play pressed as it arrives is not undone
  useEffect(() => {
    if (!visible) video.current?.pause()
  }, [visible])

  useEffect(() => {
    const v = video.current
    if (!v || !visible || started || !preview || reduced) return
    v.muted = true
    v.play().catch(() => {})
  }, [visible, started, preview, reduced, load])

  useEffect(() => onPlayingChange?.(started), [started, onPlayingChange])
  useEffect(() => () => onPlayingChange?.(false), [onPlayingChange])

  const play = () => {
    const v = video.current
    // render the source first: setting it again after play() would cancel playback
    flushSync(() => {
      setStarted(true)
      setLoading(true)
    })
    document.querySelectorAll('video').forEach((other) => other !== v && !other.muted && other.pause())
    v.muted = false
    v.volume = 1
    setMuted(false)
    v.loop = false
    if (v.readyState) v.currentTime = 0
    v.play().catch(() => setLoading(false))
  }

  const toggleSound = () => {
    video.current.muted = !video.current.muted
  }

  const retry = () => {
    setFailed(false)
    video.current.load()
  }

  return (
    <div ref={viewRef} className="absolute inset-0">
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-contain"
        src={load ? film.src : undefined}
        poster={film.poster(1280)}
        controls={started}
        loop={!started}
        playsInline
        preload="none"
        onVolumeChange={(e) => setMuted(e.currentTarget.muted || e.currentTarget.volume === 0)}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onPause={() => setLoading(false)}
        onError={(e) => e.currentTarget.getAttribute('src') && setFailed(true)}
      />
      {failed && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink px-5 text-center">
          <p className="font-sans [font-size-adjust:0.43] text-xl md:text-2xl">This film couldn’t load.</p>
          <button type="button" className="btn mt-5" onClick={retry}>Try again</button>
        </div>
      )}
      {!started && !failed && (
        <button type="button" className="cinema-play group" onClick={play} aria-label={`Play ${film.title}${film.silent ? ' (no soundtrack)' : ' with sound'}`} data-cursor="Play">
          <span className="cinema-play-ring" aria-hidden="true" />
        </button>
      )}
      {started && !failed && !film.silent && (
        <button type="button" className="sound-toggle" onClick={toggleSound} aria-pressed={!muted}>
          {muted ? 'Sound off — tap to unmute' : 'Sound on'}
        </button>
      )}
      {film.silent && <span className="sound-note">No soundtrack</span>}
      {loading && !failed && <span className="cinema-spinner" role="status" aria-label="Loading film" />}
    </div>
  )
}
