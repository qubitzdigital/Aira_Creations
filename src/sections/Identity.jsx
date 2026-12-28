import { photos } from '../data/media'
import { Frame, Photo } from '../components/Media'
import { Eyebrow, Lines, Reveal } from '../components/Text'

const principles = [
  ['Emotion', 'A quiet glance between two people in love, or the vibrant energy of a celebration — the feeling comes first.'],
  ['Detail', 'Every frame is made with care: the henna, the veil, the hands, the light falling across a courtyard.'],
  ['Story', 'Real-life memories shaped into timeless visual narratives, artistically brought to life frame by frame.'],
]

const journey = [photos.singapore, photos.batuCaves, photos.snowRide, photos.mountainDusk, photos.waterfall, photos.hillEmbrace]

export function Approach() {
  return (
    <section className="py-24 md:py-40">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-8 lg:col-start-3">
          <Eyebrow className="mb-6 text-gold-deep">Our approach</Eyebrow>
          <Lines lines={['More than a studio —', <em key="e">where stories come to life.</em>]} className="font-display text-[clamp(2.1rem,4vw,3.8rem)] leading-[1.08]" />
          <Reveal as="p" className="mt-8 max-w-lg leading-relaxed text-ink/70">
            What began as a passion for creative expression has grown into a studio known for its distinctive style, heartfelt
            storytelling and commitment to quality.
          </Reveal>
          <ol className="mt-14 border-t border-ink/15">
            {principles.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 80} className="grid gap-2 border-b border-ink/15 py-8 sm:grid-cols-[9rem_1fr]">
                <h3 className="font-display text-3xl italic">{title}</h3>
                <p className="leading-relaxed text-ink/70">{text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export function Journey() {
  return (
    <section className="overflow-hidden bg-ink py-24 text-ivory md:py-32" aria-label="Destination work">
      <div className="shell mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <Lines lines={['From Trincomalee,', <em key="e">to wherever love goes.</em>]} className="font-display text-[clamp(2.2rem,5vw,4.6rem)] leading-[1.05]" />
        <p className="eyebrow text-ivory/50">Destination sessions</p>
      </div>
      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="flex gap-4 pr-4 md:gap-8 md:pr-8" key={copy} aria-hidden={copy === 1}>
              {journey.map((p) => (
                <div key={p.full} className="h-64 shrink-0 md:h-[28rem]" style={{ aspectRatio: `${p.w} / ${p.h}` }}>
                  <Photo photo={p} alt={copy ? '' : p.alt} sizes="(min-width: 768px) 40vw, 70vw" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
