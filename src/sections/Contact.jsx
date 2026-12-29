import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { photos } from '../data/media'
import { contact, whatsappLink } from '../data/content'
import { Photo } from '../components/Media'
import { useReducedMotion } from '../lib/hooks'
import { clamp, ease, subscribe } from '../lib/timeline'
import EnquiryForm from '../components/EnquiryForm'
import { Eyebrow, Lines, Reveal } from '../components/Text'

const phrase = [
  { text: 'Your', at: 0 },
  { text: 'forever', at: 0.1, br: true },
  { text: 'starts', at: 0.22, em: true },
  { text: 'with', at: 0.31, em: true },
  { text: 'hello.', at: 0.41, em: true, last: true },
]

/**
 * The last scene: the words arrive out of the dark one by one, then rise as an
 * arched doorway opens beneath them onto the whole photograph.
 */
export function Finale() {
  const reduced = useReducedMotion()
  const section = useRef(null)

  useEffect(() => {
    const el = section.current
    const set = (values) => Object.entries(values).forEach(([k, v]) => el.style.setProperty(`--${k}`, v.toFixed(4)))
    if (reduced) return set({ p: 1, open: 1, end: 1 })
    return subscribe(() => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = clamp((vh * 0.5 - rect.top) / (rect.height - vh * 0.5))
      set({ p, open: ease(0.52, 0.82, p), end: ease(0.78, 0.94, p) })
    })
  }, [reduced])

  return (
    <section ref={section} className={`finale ${reduced ? 'finale--still' : ''}`}>
      <div className="finale-view">
        <h2 className="finale-title" aria-label="Your forever starts with hello.">
          {phrase.map((w) => (
            <span key={w.text} aria-hidden="true">
              <span className={`finale-word ${w.em ? 'italic' : ''} ${w.last ? 'finale-word--last' : ''}`} style={{ '--s': w.at }}>{w.text}</span>{' '}
              {w.br && <br />}
            </span>
          ))}
        </h2>
        <div className="finale-door">
          <Photo photo={photos.shorelineWalk} sizes="(orientation: portrait) 100vw, 80vw" className="h-full w-full object-cover" />
        </div>
        <a href="#enquire" className="btn finale-cta">Enquire</a>
      </div>
    </section>
  )
}

/** The closing invitation on inner pages; the form itself lives on the Enquire page. */
export function EnquireCta() {
  return (
    <section className="border-t border-white/10 bg-ink py-16 text-center text-ivory md:py-24">
      <div className="shell">
        <Lines lines={[<>Tell us about <em>your day.</em></>]} className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.05]" />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-9 gap-y-5">
          <Link to="/contact-us" className="btn">Enquire</Link>
          <a className="textlink" href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}

export function ContactBody({ heading = 'Enquiries' }) {
  return (
    <section id="enquire" className="bg-ink py-20 text-ivory md:py-32">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow className="mb-6 text-gold">{heading}</Eyebrow>
          <Lines lines={['Tell us about', <em key="e">your day.</em>]} className="font-display text-[clamp(2.6rem,5vw,4.8rem)] leading-[1]" />
          <dl className="mt-12 space-y-8 text-ivory/75">
            <div>
              <dt className="eyebrow mb-2 text-ivory/45">Call or WhatsApp</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-2 text-lg">
                <a className="link" href={contact.phoneHref}>{contact.phoneDisplay}</a>
                <a className="link text-gold" href={whatsappLink()} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-2 text-ivory/45">Email</dt>
              <dd className="text-lg"><a className="link" href={`mailto:${contact.email}`}>{contact.email}</a></dd>
            </div>
            <div>
              <dt className="eyebrow mb-2 text-ivory/45">Studio</dt>
              <dd>
                <a className="link" href={contact.mapsUrl} target="_blank" rel="noreferrer">
                  {contact.address[0]}, {contact.address[1]}
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <Reveal className="lg:col-span-6 lg:col-start-7 lg:pt-16">
          <EnquiryForm />
        </Reveal>
      </div>
    </section>
  )
}
