/**
 * Art direction for the 3D prologue. Units are scene units; the floor is at -2.75.
 *  hall  – the opening: arched doorways (absolute position)
 *  float – around the studio statement (z relative to the camera's travel)
 * After the statement every card drifts outward and fades. `thirdSet` is a
 * spare hang of five photographs, not shown at present.
 *
 * A card can show a different photograph in the hall and the gathering (`faces`).
 * A null `float` face means the card is not part of the gathering at all.
 */
import { photos } from '../data/media'

const FLOOR = -2.75
const door = (x, z, w, h, ry = 0) => ({ x, y: FLOOR + h / 2, z, w, h, ry })
const at = (x, y, z, w, h, ry = 0) => ({ x, y, z, w, h, ry })
const face = (photo, title, category, focus = [0.5, 0.5]) => ({ photo, title, category, focus })
const print = (photo, title, category, delay, hall, float, faces) => {
  const own = face(photo, title, category)
  return { delay, hall, float, faces: { hall: own, float: own, ...faces } }
}

// these hero photographs are pinned to exact delivery URLs
const CDN = 'https://res.cloudinary.com/md61vjr6/image/upload/f_auto,q_auto,c_limit,'
const exact = (photo, width, path) => {
  const url = `${CDN}w_${width}/${path}`
  return { ...photo, src: url, full: url, srcSet: `${url} ${width}w` }
}
const opening = face(exact(photos.petalsAbove, 1600, 'airaa/portfolio/petals-above'), 'Petals', 'Love Stories', [0.42, 0.5])
const lotusRight = face(exact(photos.lotus, 1600, 'airaa/portfolio/lotus'), 'Lotus', 'Love Stories')
const gajan = face(exact(photos.gajanTwo, 800, 'airaa/portfolio/gajan-thilakshika-ii'), 'Gajan & Thilakshika', 'Love Stories')
const strings = face(exact(photos.veenaHands, 800, 'airaa/services/veena-hands'), 'Strings and henna', 'Heritage', [0.5, 0.4])
const hills = face(exact(photos.hillEmbrace, 800, 'v1798454443/IMG_1748_zfryhh'), 'Hill country', 'Destinations')

/** The third movement's slideshow, in order. */
export const thirdSet = [
  face(photos.veena, 'Veena, in the archway', 'Heritage'),
  face(photos.goldenTide, 'Golden tide', 'Love Stories'),
  gajan,
  strings,
  hills,
]

export function composition(mobile) {
  if (mobile) {
    return [
      print(photos.forehead, 'Forehead to forehead', 'Weddings', 0.5, door(0, 0, 2.6, 4.3), at(0, -8, 0, 2.4, 3.4), { hall: opening, float: null }),
      print(photos.goldenTide, 'Golden tide', 'Love Stories', 0.3, door(-1.95, -2.4, 1.5, 3.3, 0.5), at(-1.15, 2.6, -0.5, 1.2, 1.7, 0.25)),
      print(photos.veilStairs, 'The long veil', 'Weddings', 0.3, door(1.95, -2.4, 1.5, 3.3, -0.5), at(1.15, 3.1, -1.5, 1.2, 1.7, -0.25), { float: null }),
      print(photos.veena, 'Veena, in the archway', 'Heritage', 0.15, door(-1.5, -6.5, 1.7, 3.8, 0.3), at(-1.2, -2.8, -1, 1.3, 1.8, 0.3)),
      print(photos.temple, 'Temple sky', 'Heritage', 0.15, door(1.5, -6.5, 1.7, 3.8, -0.3), at(1.2, -2.4, -0.5, 1.3, 1.8, -0.3)),
      print(photos.gardenPortrait, 'In the garden', 'Weddings', 0, door(0, -11, 2, 4), at(1.15, 3.1, -1.5, 1.2, 1.7, -0.25), { hall: lotusRight }),
    ]
  }
  return [
    print(photos.forehead, 'Forehead to forehead', 'Weddings', 0.55, door(0, 0, 3.15, 4.65), at(0, -9, 0, 3, 4), { hall: opening, float: null }),

    print(photos.goldenTide, 'Golden tide', 'Love Stories', 0.4, door(-3.55, -0.9, 2.1, 3.75, 0.36), at(-4.9, 1.2, 0, 2.1, 2.9, 0.3)),
    print(photos.veilStairs, 'The long veil', 'Weddings', 0.4, door(3.55, -0.9, 2.1, 3.75, -0.36), at(4.9, -1.1, 0, 2.1, 2.9, -0.3), { float: null }),

    print(photos.veena, 'Veena, in the archway', 'Heritage', 0.25, door(-5.7, 1.1, 2.2, 4.3, 0.62), at(-5.3, -2.1, -2, 2, 2.8, 0.4)),
    print(photos.gardenPortrait, 'In the garden', 'Weddings', 0.25, door(5.7, 1.1, 2.2, 4.3, -0.62), at(5.2, 1.2, -2, 2, 2.8, -0.4), { hall: lotusRight }),

    print(photos.nithushan, 'Nithushan & Keandira', 'Love Stories', 0.12, door(-2.75, -5.6, 2, 3.7, 0.2), at(-3, 2.9, -4, 1.8, 2.5)),
    print(photos.temple, 'Temple sky', 'Heritage', 0.12, door(2.75, -5.6, 2, 3.7, -0.2), at(3, -3, -4, 1.8, 2.5)),
    print(photos.lotus, 'Lotus', 'Love Stories', 0.06, door(-3.1, -10.4, 2.1, 4, 0.2), at(6.9, -8, -2, 2.1, 2.9, -0.4), { float: null }),
    print(photos.heldClose, 'Held close', 'Love Stories', 0.06, door(3.1, -10.4, 2.1, 4, -0.2), at(7.4, -2.7, -4.5, 2.1, 2.9, -0.4)),
    print(photos.petalsAbove, 'Petals', 'Love Stories', 0, door(0, -13, 2.6, 4.6), at(0.4, 4.4, -7, 2.2, 3)),
  ]
}
