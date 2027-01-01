import { useState } from 'react'
import { testimonials } from '../data/content'
import { Eyebrow, Reveal } from '../components/Text'

export default function Testimonials({ dark = false }) {
  const [index, setIndex] = useState(0)

  return (
    <section className="py-24 text-center md:py-40">
      <div className="shell max-w-5xl">
        <Eyebrow className={`mb-10 ${dark ? 'text-gold' : 'text-gold-deep'}`}>In their words</Eyebrow>
        <Reveal>
          <div className="grid">
            {testimonials.map((t, i) => (
              <blockquote
                key={t.name}
                aria-hidden={i !== index}
                className={`col-start-1 row-start-1 transition duration-700 ${i === index ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
              >
                <p className="font-serif [font-size-adjust:0.43] text-[clamp(1.6rem,3.6vw,3rem)] leading-[1.3]">“{t.quote}”</p>
              </blockquote>
            ))}
          </div>
        </Reveal>
        <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {testimonials.map((t, i) => (
            <button key={t.name} type="button" onClick={() => setIndex(i)} aria-pressed={i === index} className={`chip ${i === index ? 'is-active' : ''}`}>
              {t.name} · {t.place}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
