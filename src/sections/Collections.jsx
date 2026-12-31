/** The wedding packages at a glance; every detail lives on the Packages page. */
import { Link } from 'react-router-dom'
import { packageGroups } from '../data/content'
import { Eyebrow, Lines, Reveal } from '../components/Text'

const weddings = packageGroups.find((g) => g.id === 'weddings').packages

export default function Collections() {
  return (
    <section id="collections" className="bg-ivory py-20 text-ink md:py-32" aria-label="Wedding Packages">
      <div className="shell text-center">
        <Eyebrow className="mb-5 text-gold-deep">Photography &amp; film together</Eyebrow>
        <Lines lines={[<>Wedding <em>Packages</em></>]} className="font-display text-[clamp(2.5rem,6vw,6rem)] leading-[1.02]" />
      </div>

      <div className="shell mt-12 grid gap-6 lg:grid-cols-3 lg:gap-8">
        {weddings.map((p, i) => (
          <Reveal as="article" key={p.name} delay={i * 90} className="collection">
            <h3 className="font-display text-[clamp(1.8rem,2.4vw,2.3rem)] leading-tight">{p.name}</h3>
            <p className="font-serif mt-3 text-sm leading-relaxed text-ink/70">{p.summary}</p>
            <ul className="tier-list mt-6 text-left">
              {p.highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="mt-auto pt-8 font-display text-4xl">
              {p.price}
              <span className="eyebrow ml-3 text-ink/50">USD</span>
            </p>
          </Reveal>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link to="/price-list" className="btn">Explore All Packages</Link>
      </div>
    </section>
  )
}
