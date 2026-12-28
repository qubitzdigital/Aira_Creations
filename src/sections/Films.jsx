/**
 * The screening room. Six films in a set order, on one screen that takes the true
 * shape of each. Only the film on screen is ever loaded.
 */
import { useEffect, useRef, useState } from 'react'
import { featured } from '../data/films'
import { useInView, useReducedMotion, useScrollProgress } from '../lib/hooks'
import { Eyebrow, Lines } from '../components/Text'

const two = (n) => String(n).padStart(2, '0')

/** Drive thumbnails keep the video's proportions, and fail while the file is private. */
function useDriveShapes() {
  const [shapes, setShapes] = useState({})
  const [ref, near] = useInView({ rootMargin: '600px 0px', threshold: 0 })
  useEffect(() => {
    if (!near) return
    featured.filter((f) => f.drive).forEach((f) => {
      const img = new Image()
      img.onload = () => setShapes((s) => ({ ...s, [f.id]: { ready: true, ratio: img.naturalWidth / img.naturalHeight } }))
      img.onerror = () => setShapes((s) => ({ ...s, [f.id]: { ready: false } }))
      img.src = f.poster(640)
    })
  }, [near])
  return [shapes, ref]
}

export default function Films({ onPlayingChange }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const reduced = useReducedMotion()
  const [shapes, shapeRef] = useDriveShapes()
  const [viewRef, visible] = useInView({ once: false, threshold: 0.35, rootMargin: '0px' })
  const video = useRef(null)
  const screen = useScrollProgress((p) => screen.current.style.setProperty('--p', p.toFixed(3)), !reduced, 'enter')

  const film = featured[index]
  const shape = shapes[film.id]
  const ratioOf = (f) => shapes[f.id]?.ratio ?? (f.vertical ? 9 / 16 : 16 / 9)
  const ratio = ratioOf(film)
  const locked = Boolean(film.drive) && shape?.ready === false
  const poster = !film.drive || shape?.ready ? film.poster(1280) : null

  const choose = (i) => {
    setIndex((i + featured.length) % featured.length)
    setPlaying(false)
    setFailed(false)
    setLoading(false)
  }

  useEffect(() => onPlayingChange?.(playing), [playing, onPlayingChange])

  // silent preview while on screen; anything with sound stops once it scrolls away
  useEffect(() => {
    if (!visible && film.drive) setPlaying(false)
    const v = video.current
    if (!v) return
    if (!visible) v.pause()
    else if (playing || !reduced) v.play().catch(() => {})
  }, [visible, playing, index, reduced, attempt, film.drive])

  const play = () => {
    setPlaying(true)
    if (!film.drive) setLoading(true)
  }

  const fullscreen = () => {
    const v = video.current
    if (v.requestFullscreen) v.requestFullscreen()
    else v.webkitEnterFullscreen?.()
  }

  return (
    <section ref={shapeRef} id="films" className="cinema">
      <div className="shell text-center">
        <Eyebrow className="mb-5 text-gold">Cinematic films</Eyebrow>
        <Lines lines={[<>Watch it <em>the way it felt.</em></>]} className="font-display text-[clamp(2.5rem,6vw,6rem)] leading-[1.02]" />
      </div>

      <div ref={viewRef} className="cinema-room">
        {poster && <img key={film.id} src={film.poster(160)} alt="" aria-hidden="true" className="cinema-glow" />}
        <div ref={screen} className="screen">
          <div className="cinema-screen screen-face" style={{ '--ratio': ratio }}>
            <div key={film.id} className="cinema-reveal">
              {!film.drive && !failed && (
                <video
                  key={`${playing}-${attempt}`}
                  ref={video}
                  className="absolute inset-0 h-full w-full object-contain"
                  src={playing || (visible && !reduced) ? film.src : undefined}
                  poster={poster}
                  controls={playing}
                  muted={!playing}
                  loop={!playing}
                  playsInline
                  preload="none"
                  onWaiting={() => setLoading(true)}
                  onPlaying={() => setLoading(false)}
                  onPause={() => setLoading(false)}
                  onError={(e) => e.currentTarget.getAttribute('src') && setFailed(true)}
                  onEnded={() => setPlaying(false)}
                />
              )}
              {film.drive && !locked && (
                <>
                  {poster && <img src={poster} alt="" className="absolute inset-0 h-full w-full object-contain" />}
                  {playing && <iframe src={film.embed} title={`${film.title}, ${film.kind}`} className="absolute inset-0 h-full w-full border-0" allow="autoplay; fullscreen; encrypted-media" allowFullScreen />}
                </>
              )}
              {(failed || locked) && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-ink px-5 text-center">
                  <p className="font-display text-xl italic md:text-2xl">{locked ? 'This film isn’t available here yet.' : 'This film couldn’t load.'}</p>
                  {locked ? (
                    <a href={film.view} target="_blank" rel="noreferrer" className="textlink mt-5">Open in Drive</a>
                  ) : (
                    <button type="button" className="btn mt-5" onClick={() => { setFailed(false); setAttempt((n) => n + 1) }}>Try again</button>
                  )}
                </div>
              )}
              {!playing && !failed && !locked && (
                <button type="button" className="cinema-play group" onClick={play} aria-label={`Play ${film.title}`} data-cursor="Play">
                  <span className="cinema-play-ring" aria-hidden="true" />
                </button>
              )}
              {loading && !failed && <span className="cinema-spinner" role="status" aria-label="Loading film" />}
            </div>
          </div>
        </div>
      </div>

      <div className="shell">
        <div className="flex items-center justify-between gap-4">
          <button type="button" className="arrow" onClick={() => choose(index - 1)} aria-label="Previous film">←</button>
          <div key={film.id} className="min-w-0 animate-fade text-center" aria-live="polite">
            <p className="eyebrow mb-2 text-gold">{index === 0 ? 'Opening film' : `${two(index + 1)} / ${two(featured.length)}`}</p>
            <p className="font-display text-2xl italic md:text-4xl">{film.title}</p>
            <p className="eyebrow mt-2 text-ivory/50">{film.kind}</p>
            {playing && !film.drive && <button type="button" className="textlink mt-3" onClick={fullscreen}>Full screen</button>}
          </div>
          <button type="button" className="arrow" onClick={() => choose(index + 1)} aria-label="Next film">→</button>
        </div>

        <div className="scrollbar-none mt-9 overflow-x-auto pb-3 pt-2">
          <ol className="reel-strip mx-auto flex w-max items-end gap-3 md:gap-4">
            {featured.map((f, i) => (
              <li key={f.id}>
                <button type="button" onClick={() => choose(i)} aria-pressed={i === index} aria-label={`Film ${i + 1}: ${f.title}, ${f.kind}`} className="reel" style={{ '--ratio': ratioOf(f) }}>
                  <span className="reel-thumb">
                    {(!f.drive || shapes[f.id]?.ready) && <img src={f.poster(360)} alt="" loading="lazy" decoding="async" />}
                  </span>
                  <span className="reel-number">{two(i + 1)}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
