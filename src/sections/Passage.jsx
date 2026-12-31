/**
 * What we do: one wedding, kept two ways. The same couple's day is shown first as
 * a photograph, then as a frame of their film, joined by a single thread, so the
 * two crafts read as one story. Nothing is pinned.
 */
import { Link } from 'react-router-dom'
import { services } from '../data/content'
import { Frame } from '../components/Media'
import { Eyebrow, Lines, Reveal } from '../components/Text'

const STORY = '/stories/branavan-umeshika'

function Craft({ service, numeral, caption, ratio, sizes, links }) {
  return (
    <article id={service.id} className={`craft craft--${service.id}`}>
      <Reveal as="figure" className="craft-figure">
        <Link to={STORY} aria-label="See Branavan and Umeshika’s story" data-cursor="View">
          <Frame photo={service.image} ratio={ratio} sizes={sizes} />
        </Link>
        <figcaption className="eyebrow mt-3 text-ink/50">{caption}</figcaption>
      </Reveal>
      <div>
        <p className="craft-numeral" aria-hidden="true">{numeral}</p>
        <Lines as="h3" lines={[service.title]} className="font-display text-[clamp(2.2rem,4vw,3.8rem)] leading-[1.05]" />
        <Reveal as="p" className="mt-2 font-serif [font-size-adjust:0.43] text-2xl text-gold-deep">{service.short}</Reveal>
        <Reveal as="p" delay={70} className="font-serif mt-4 max-w-lg leading-relaxed text-ink/70">{service.text}</Reveal>
        <Reveal as="dl" delay={120} className="craft-list">
          {service.groups.map(([title, items]) => (
            <div key={title}>
              <dt className="font-sans [font-size-adjust:0.43] text-xl">{title}</dt>
              <dd className="text-sm leading-relaxed text-ink/65">{items.join(', ')}</dd>
            </div>
          ))}
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-x-9 gap-y-4">
          {links.map(([to, label]) => <Link key={to} to={to} className="textlink">{label}</Link>)}
        </div>
      </div>
    </article>
  )
}

export default function Passage() {
  const [photography, films] = services

  return (
    <section id="services" className="border-b border-ink/10 bg-ivory py-20 text-ink md:py-32" aria-label="What we do">
      <div className="shell">
        <header className="mx-auto max-w-5xl text-center">
          <Eyebrow className="mb-5 text-gold-deep">What we do</Eyebrow>
          <Lines lines={[<>One day, <em>kept two ways.</em></>]} className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02]" />
          <Reveal as="p" className="font-serif mx-auto mt-5 max-w-2xl leading-relaxed text-ink/70">
            Wedding photography and cinematic films, shown through one celebration: Branavan and Umeshika’s, first as a photograph, then on film.
          </Reveal>
        </header>

        <div className="mt-14 md:mt-20">
          <Craft
            service={photography}
            numeral="I"
            caption="Branavan & Umeshika — the photograph"
            ratio="3 / 4"
            sizes="(min-width: 1024px) 34vw, 90vw"
            links={[['/portfolio', 'View the photography'], ['/price-list', 'See packages']]}
          />
          <p className="craft-thread">The same day, now moving</p>
          <Craft
            service={films}
            numeral="II"
            caption="Branavan & Umeshika — from their wedding film"
            ratio="4 / 3"
            sizes="(min-width: 1024px) 48vw, 92vw"
            links={[['/films', 'Watch the films'], ['/price-list', 'See packages']]}
          />
        </div>
      </div>
    </section>
  )
}
