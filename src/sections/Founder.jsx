/**
 * The founder's moment. A slit of light opens into the portrait at centre stage,
 * the portrait steps aside, and the introduction assembles beside it.
 */
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { photos } from '../data/media'
import { Photo } from '../components/Media'
import { useReducedMotion } from '../lib/hooks'
import { clamp, ease, subscribe } from '../lib/timeline'

const principles = ['Emotion', 'Detail', 'Story']

export default function Founder() {
  const reduced = useReducedMotion()
  const section = useRef(null)

  useEffect(() => {
    const el = section.current
    const set = (p, a, b, c) => Object.entries({ p, a, b, c }).forEach(([k, v]) => el.style.setProperty(`--${k}`, v.toFixed(4)))
    if (reduced) return set(1, 1, 1, 1)
    return subscribe(() => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = clamp((vh * 0.65 - rect.top) / (rect.height - vh * 0.35))
      set(p, ease(0.02, 0.46, p), ease(0.5, 0.72, p), ease(0.62, 0.9, p))
    })
  }, [reduced])

  return (
    <section ref={section} className={`founder ${reduced ? 'founder--still' : ''}`} aria-label="The founder">
      <div className="founder-view">
        <p className="founder-ghost" aria-hidden="true">Nirodharan</p>

        <figure className="founder-figure">
          <span className="founder-light" aria-hidden="true" />
          {[3, 2, 1].map((n) => (
            <span key={n} className="founder-arch" style={{ '--n': n }} aria-hidden="true" />
          ))}
          <span className="founder-frame" aria-hidden="true" />
          <div className="founder-stand">
            <div className="founder-portrait">
              <Photo photo={photos.founder} sizes="(min-width: 768px) 30rem, 70vw" className="h-full w-full object-contain" />
              <span className="founder-sweep" aria-hidden="true" />
            </div>
            <div className="founder-reflection" aria-hidden="true">
              <Photo photo={photos.founder} alt="" sizes="(min-width: 768px) 30rem, 70vw" className="h-full w-full object-contain" />
            </div>
          </div>
        </figure>

        <div className="founder-copy">
          <p className="founder-in eyebrow text-gold" style={{ '--i': 0 }}>Founder &amp; CEO</p>
          <h2 className="founder-in mt-3 font-display text-[clamp(2.8rem,6vw,6rem)] leading-[0.98]" style={{ '--i': 1 }}>Nirodharan</h2>
          <p className="founder-in mt-3 font-display text-[clamp(1.35rem,2.2vw,2.1rem)] italic text-ivory/90" style={{ '--i': 2 }}>Where stories come to life.</p>
          <p className="founder-in mx-auto mt-5 max-w-md text-sm leading-relaxed text-ivory/65 md:mx-0 md:text-base" style={{ '--i': 3 }}>
            What began as a passion for creative expression has grown into a studio known for its distinctive style, heartfelt
            storytelling and commitment to quality.
          </p>
          <p className="founder-in mt-6 flex justify-center gap-4 border-t border-gold/30 pt-4 font-display text-xl italic text-gold md:justify-start" style={{ '--i': 4 }}>
            {principles.map((word, i) => (
              <span key={word} className="flex gap-4">{i > 0 && <span aria-hidden="true">·</span>}{word}</span>
            ))}
          </p>
          <div className="founder-in mt-5" style={{ '--i': 5 }}>
            <Link to="/price-list" className="textlink">Investment</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
