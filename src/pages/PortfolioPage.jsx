import { useCallback, useRef, useState } from 'react'
import Exhibition from '../sections/Exhibition'
import { EnquireCta } from '../sections/Contact'
import Lightbox from '../components/Lightbox'
import { Photo } from '../components/Media'
import { Lines, Reveal } from '../components/Text'
import { albumPick as album, photos, showPick as pick } from '../data/media'

/* Listed in reading order down the columns, so neighbours come from different moments. */
const wall = [
  [pick.veiled, 'Bridal portrait'],
  [album.a14, 'Candid'],
  [album.a32, 'Couple portrait'],
  [pick.saree, 'Couple portrait'],
  [album.a46, 'Bridal portrait'],
  [album.a0, 'Couple portrait'],
  [album.a29, 'Couple portrait'],
  [photos.gajanTwo, 'Couple portrait'],
  [album.a52, 'Couple portrait'],
  [album.a22, 'Candid'],
  [pick.party, 'Celebration'],
  [album.a3, 'Candid'],
  [pick.bangles, 'Details'],
  [album.a48, 'Bridal portrait'],
  [pick.gaze, 'Candid'],
  [album.a57, 'Couple portrait'],
  [album.a33, 'Couple portrait'],
  [photos.runningSurf, 'Candid'],
  [album.a20, 'Couple portrait'],
  [pick.rocks, 'By the sea'],
  [album.a54, 'Details'],
  [pick.leaves, 'Couple portrait'],
  [album.a13, 'Candid'],
  [album.a42, 'Couple portrait'],
  [photos.pigeons, 'Candid'],
  [album.a55, 'Bridal portrait'],
  [album.a9, 'Candid'],
  [pick.canopy, 'Couple portrait'],
  [album.a25, 'Details'],
  [pick.lehenga, 'Portrait'],
  [album.a62, 'Candid'],
  [album.a34, 'Couple portrait'],
  [photos.heldClose, 'Couple portrait'],
  [album.a24, 'Couple portrait'],
  [album.a49, 'Bridal portrait'],
  [pick.ring, 'A quiet moment'],
  [album.a5, 'Couple portrait'],
  [pick.reflection, 'Couple portrait'],
  [pick.brothers, 'The groom'],
  [album.a17, 'By the tree'],
  [pick.bouquetShore, 'Couple portrait'],
  [album.a36, 'Couple portrait'],
  [photos.hillEmbrace, 'Couple portrait'],
  [album.a16, 'Details'],
  [album.a21, 'Couple portrait'],
  [pick.twirlTemple, 'Candid'],
  [album.a44, 'Couple portrait'],
  [album.a6, 'Candid'],
  [photos.balconyGlance, 'Candid'],
  [album.a45, 'Bridal portrait'],
  [pick.seaside, 'Couple portrait'],
  [album.a7, 'Couple portrait'],
  [photos.twirl, 'Portrait'],
  [photos.petalsLaughing, 'Candid'],
  [album.a12, 'Couple portrait'],
  [photos.temple, 'Couple portrait'],
]
const items = wall.map(([photo, title]) => ({ photo, title, category: 'Photography' }))

function Showcase() {
  const [open, setOpen] = useState(null)
  const tiles = useRef([])
  const getSource = useCallback((i) => tiles.current[i], [])

  return (
    <section className="bg-ivory py-16 text-ink md:py-24" aria-label="The Art of Our Weddings">
      <div className="shell text-center">
        <Lines lines={[<>The Art of <em>Our Weddings</em></>]} className="font-display text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.05]" />
        <Reveal as="p" className="font-serif mt-4 leading-relaxed text-ink/65">Quiet glances, small details and the joy in between.</Reveal>
      </div>
      <div className="shell show-wall mt-10 md:mt-14">
        {wall.map(([photo, title], i) => (
          <button key={photo.full} ref={(el) => (tiles.current[i] = el)} type="button" className="show-item" style={{ aspectRatio: photo.w / photo.h }} data-cursor="View" aria-label={`Open ${title}: ${photo.alt}`} onClick={() => setOpen(i)}>
            <Photo photo={photo} sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
      <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} getSource={getSource} />
    </section>
  )
}

export default function PortfolioPage() {
  return (
    <>
      <Exhibition full />
      <Showcase />
      <EnquireCta />
    </>
  )
}
