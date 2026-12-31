/**
 * The founder's moment, in two scroll movements: the portrait opens as the section
 * arrives, then steps aside for the introduction. Scroll only picks the step; the
 * motion itself is timed, so it never crawls with the wheel.
 */
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { photos } from '../data/media'
import { Photo } from '../components/Media'
import { useReducedMotion } from '../lib/hooks'
import { subscribe } from '../lib/timeline'

const principles = ['Emotion', 'Detail', 'Story']

export default function Founder() {
  const reduced = useReducedMotion()
  const section = useRef(null)

  useEffect(() => {
    const el = section.current
    // [sweep, portrait open, stepped aside, words in]
    const steps = [
      [0, 0, 0, 0],
      [0.75, 1, 0, 0],
      [1, 1, 1, 1],
    ]
    let current = -1
    const set = (n) => {
      if (n === current) return
      current = n
      steps[n].forEach((v, i) => el.style.setProperty(`--f${'pabc'[i]}`, v))
      el.dataset.step = n
    }
    if (reduced) return set(2)
    return subscribe(() => {
      const top = el.getBoundingClientRect().top / window.innerHeight
      set(top > 0.6 ? 0 : top > 0.12 ? 1 : 2)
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
          <p className="founder-in mt-3 font-serif [font-size-adjust:0.43] text-[clamp(1.35rem,2.2vw,2.1rem)] text-ivory/90" style={{ '--i': 2 }}>Where stories come to life.</p>
          <p className="font-serif founder-in mx-auto mt-5 max-w-md text-sm leading-relaxed text-ivory/65 md:mx-0 md:text-base" style={{ '--i': 3 }}>
            What began as a passion for creative expression has grown into a studio known for its distinctive style, heartfelt
            storytelling and commitment to quality.
          </p>
          <p className="founder-in mt-6 flex justify-center gap-4 border-t border-gold/30 pt-4 font-sans [font-size-adjust:0.43] text-xl text-gold md:justify-start" style={{ '--i': 4 }}>
            {principles.map((word, i) => (
              <span key={word} className="flex gap-4">{i > 0 && <span aria-hidden="true">·</span>}{word}</span>
            ))}
          </p>
          <div className="founder-in mt-5" style={{ '--i': 5 }}>
            <Link to="/price-list" className="textlink">Wedding Packages</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
