/**
 * The screening room: one feature across the page, then every other film as an
 * editorial spread of titled frames. A frame plays where it hangs, and only the
 * feature previews by itself, so the page stays light.
 */
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { allFilms } from '../data/couples'
import { Eyebrow, Lines, Reveal } from '../components/Text'
import Player from '../components/Player'

function Film({ film, lead }) {
  const [playing, setPlaying] = useState(false)
  return (
    <Reveal as="article" className={lead ? 'film film--lead' : 'film'}>
      <div className="film-screen">
        <Player film={film} preview={Boolean(lead)} onPlayingChange={setPlaying} />
        {!playing && (
          <p className="film-title" aria-hidden="true">{film.title}</p>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <div>
          <h2 className="font-display text-2xl md:text-3xl">{film.title}</h2>
          <p className="eyebrow mt-1 text-ivory/50">{film.kind}</p>
        </div>
        {film.slug && <Link to={`/stories/${film.slug}`} className="textlink">Their story</Link>}
      </div>
    </Reveal>
  )
}

export default function Films() {
  const [lead, ...rest] = allFilms
  return (
    <section id="films" className="pb-20 text-ivory md:pb-32" aria-label="Wedding films">
      <div className="shell pb-12 text-center md:pb-16">
        <Eyebrow className="mb-5 text-gold">Wedding films</Eyebrow>
        <Lines as="h1" instant lines={[<>Watch it <em>the way it felt.</em></>]} className="font-display text-[clamp(2.5rem,6vw,6rem)] leading-[1.02]" />
      </div>
      <div className="shell">
        <Film film={lead} lead />
        <div className="film-grid">
          {rest.map((film) => <Film key={film.src} film={film} />)}
        </div>
      </div>
    </section>
  )
}
