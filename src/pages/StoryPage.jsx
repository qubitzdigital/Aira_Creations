/** One couple: cover, films, photographs and their Reels. */
import { useCallback, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { coupleBySlug, couples } from '../data/couples'
import { Photo, Frame } from '../components/Media'
import { Eyebrow, Lines } from '../components/Text'
import Lightbox from '../components/Lightbox'
import Player from '../components/Player'
import { EnquireCta } from '../sections/Contact'

/* an invitation in place of a file label */
const chapter = (kind) =>
  /pre/i.test(kind) ? 'Before the vows' : /post/i.test(kind) ? 'After the vows' : /highlight/i.test(kind) ? 'Relive the day' : /wedding/i.test(kind) ? 'The day they said yes' : 'Their story, in motion'

export default function StoryPage() {
  const { slug } = useParams()
  const couple = coupleBySlug(slug)
  const [open, setOpen] = useState(null)
  const tiles = useRef([])
  const getSource = useCallback((i) => tiles.current[i], [])
  if (!couple) return <Navigate to="/stories" replace />

  const next = couples[(couples.indexOf(couple) + 1) % couples.length]
  const gallery = couple.photos.map((photo) => ({ photo, title: couple.names, category: couple.kind }))
  const landscape = couple.cover.w > couple.cover.h

  return (
    <div className="bg-ink text-ivory">
      <header className="shell pb-10 pt-32 text-center md:pt-40">
        <Eyebrow className="mb-5 text-gold">{couple.kind}</Eyebrow>
        <Lines as="h1" instant lines={[couple.names]} className="font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-[1]" />
        {couple.intro && <p className="mx-auto mt-7 max-w-2xl font-serif [font-size-adjust:0.43] text-xl leading-relaxed text-ivory/80 md:text-2xl">{couple.intro}</p>}
      </header>

      <div className="shell">
        <div className="mx-auto" style={{ maxWidth: landscape ? '80rem' : `calc(86svh * ${couple.cover.w / couple.cover.h})` }}>
          <Frame photo={couple.cover} priority sizes="(min-width: 1280px) 80rem, 92vw" />
        </div>
      </div>

      {couple.films.map((film) => (
        <section key={film.src} className="shell pt-20 md:pt-28" aria-label={`${film.title}, ${film.kind}`}>
          <div className="mb-8 text-center">
            <Eyebrow className="mb-3 text-gold">Press play</Eyebrow>
            <h2 className="font-display text-3xl md:text-5xl">{chapter(film.kind)}</h2>
          </div>
          <div className="story-film" style={{ '--ratio': film.ratio ?? 16 / 9 }}>
            <Player film={film} />
          </div>
        </section>
      ))}

      {couple.photos.length > 1 && (
        <section className="pt-20 md:pt-28" aria-label="Their album">
          <div className="shell mb-10 text-center">
            <Eyebrow className="mb-3 text-gold">Open any frame</Eyebrow>
            <h2 className="font-display text-3xl md:text-5xl">Step inside their album</h2>
          </div>
          <div className="shell index">
            {couple.photos.map((photo, i) => (
              <button key={photo.full} ref={(el) => (tiles.current[i] = el)} type="button" className="index-tile" style={{ '--ratio': photo.w / photo.h }} onClick={() => setOpen(i)} aria-label={`Open photograph ${i + 1}`} data-cursor="View">
                <Photo photo={photo} sizes="(min-width: 1024px) 32vw, 92vw" className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
        </section>
      )}

      {couple.reels.length > 0 && (
        <div className="shell flex flex-wrap justify-center gap-x-9 gap-y-4 pt-16 text-center">
          {couple.reels.map((id, i) => (
            <a key={id} href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noreferrer" className="textlink">
              A glimpse on Instagram {couple.reels.length > 1 ? i + 1 : ''}
            </a>
          ))}
        </div>
      )}

      <nav className="shell flex flex-wrap items-center justify-between gap-6 py-20" aria-label="More stories">
        <Link to="/stories" className="textlink">All stories</Link>
        <Link to={`/stories/${next.slug}`} className="text-right">
          <span className="eyebrow block text-ivory/50">Next story</span>
          <span className="link font-display text-3xl">{next.names}</span>
        </Link>
      </nav>

      <EnquireCta />
      <Lightbox items={gallery} index={open} onChange={setOpen} onClose={() => setOpen(null)} getSource={getSource} />
    </div>
  )
}
