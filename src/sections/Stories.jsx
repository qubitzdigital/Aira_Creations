/** Couple stories as a grid of covers, each opening its own page. */
import { Link } from 'react-router-dom'
import { couples } from '../data/couples'
import { Photo } from '../components/Media'
import { Eyebrow, Lines, Reveal } from '../components/Text'

/* a wide cover is cropped to the 4:5 card, so it has to be fetched wider than the card to stay sharp */
const coverSizes = ({ w, h }) => {
  const spread = Math.max(1, w / h / 0.8)
  const vw = (n) => `${Math.ceil(n * spread)}vw`
  return `(min-width: 1024px) ${vw(32)}, (min-width: 640px) ${vw(48)}, ${vw(92)}`
}

export default function Stories({ limit = couples.length, heading = 'h2', className = 'py-20 md:py-32' }) {
  return (
    <section id="stories" className={`text-ivory ${className}`} aria-label="Couple stories">
      <div className="shell text-center">
        <Eyebrow className="mb-5 text-gold">Couple stories</Eyebrow>
        <Lines as={heading} lines={[<>Every couple, <em>their own chapter.</em></>]} className="font-display text-[clamp(2.4rem,5.4vw,5.2rem)] leading-[1.04]" />
      </div>

      <ul className="story-grid shell mt-12 md:mt-16">
        {couples.slice(0, limit).map((c, i) => (
          <Reveal as="li" key={c.slug} delay={(i % 3) * 90}>
            <Link to={`/stories/${c.slug}`} className="story-card group" data-cursor="View">
              <span className="story-cover">
                <Photo photo={c.cover} alt="" sizes={coverSizes(c.cover)} className="h-full w-full object-cover" />
              </span>
              <span className="mt-5 block font-display text-2xl md:text-3xl">{c.names}</span>
              <span className="eyebrow mt-2 block text-ivory/55">{c.kind}{c.films.length ? ' · Film' : ''}</span>
            </Link>
          </Reveal>
        ))}
      </ul>

      {limit < couples.length && (
        <div className="mt-12 text-center">
          <Link to="/stories" className="textlink">All couple stories</Link>
        </div>
      )}
    </section>
  )
}
