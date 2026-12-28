/**
 * Art direction for the 3D prologue. Units are scene units; the floor is at -2.75.
 *  hall  – the opening: arched doorways (absolute position)
 *  float – around the studio statement (z relative to the camera's travel)
 *  arc   – the curve that hands over to the exhibition (same)
 *
 * A card can show a different photograph in each of the three (`faces`). A null
 * `float` face means the card is not part of the statement gathering at all.
 *
 * The five cards with a `slot` form the draggable third set, numbered left to right.
 * A `rail` is the place of a card that only comes into view there once dragged (phones).
 */
import { photos } from '../data/media'

const FLOOR = -2.75

/** The card that faces the visitor before any dragging. */
export const CENTRE_SLOT = 2

/** On-screen width of the third set's centre card, per pixel of screen height. */
export const cardSpan = (mobile) => (mobile ? 2.5 / 11.4 : 3.3 / 10) / (2 * Math.tan((20 * Math.PI) / 180))
const door = (x, z, w, h, ry = 0) => ({ x, y: FLOOR + h / 2, z, w, h, ry })
const at = (x, y, z, w, h, ry = 0) => ({ x, y, z, w, h, ry })
const face = (photo, title, category, focus = [0.5, 0.5]) => ({ photo, title, category, focus })
const print = (photo, title, category, delay, hall, float, arc, faces, turn) => {
  const own = face(photo, title, category)
  return { delay, hall, float, arc, ...turn, faces: { hall: own, float: own, arc: own, ...faces } }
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

export function composition(mobile) {
  if (mobile) {
    const away = at(0, -9, 0, 1, 1.4)
    return [
      print(photos.forehead, 'Forehead to forehead', 'Weddings', 0.5, door(0, 0, 2.6, 4.3), at(0, -8, 0, 2.4, 3.4), at(0, -0.3, 0, 2.5, 3.4), { hall: opening, float: null, arc: gajan }, { slot: 2 }),
      print(photos.goldenTide, 'Golden tide', 'Love Stories', 0.3, door(-1.95, -2.4, 1.5, 3.3, 0.5), at(-1.15, 2.6, -0.5, 1.2, 1.7, 0.25), at(-2.6, -0.3, -1, 2.2, 3, -0.5), undefined, { slot: 1 }),
      print(photos.veilStairs, 'The long veil', 'Weddings', 0.3, door(1.95, -2.4, 1.5, 3.3, -0.5), at(1.15, 3.1, -1.5, 1.2, 1.7, -0.25), at(2.6, -0.3, -1, 2.2, 3, 0.5), { float: null, arc: strings }, { slot: 3 }),
      print(photos.veena, 'Veena, in the archway', 'Heritage', 0.15, door(-1.5, -6.5, 1.7, 3.8, 0.3), at(-1.2, -2.8, -1, 1.3, 1.8, 0.3), away, undefined, { slot: 0, rail: at(-5.2, -0.3, -2.4, 2.2, 3, -0.7) }),
      print(photos.temple, 'Temple sky', 'Heritage', 0.15, door(1.5, -6.5, 1.7, 3.8, -0.3), at(1.2, -2.4, -0.5, 1.3, 1.8, -0.3), away, { rail: hills }, { slot: 4, rail: at(5.2, -0.3, -2.4, 2.2, 3, 0.7) }),
      print(photos.gardenPortrait, 'In the garden', 'Weddings', 0, door(0, -11, 2, 4), at(1.15, 3.1, -1.5, 1.2, 1.7, -0.25), away, { hall: lotusRight }),
    ]
  }
  const away = at(0, -10, -2, 2, 3)
  return [
    print(photos.forehead, 'Forehead to forehead', 'Weddings', 0.55, door(0, 0, 3.15, 4.65), at(0, -9, 0, 3, 4), at(0, -0.35, 0, 3.3, 4.3), { hall: opening, float: null, arc: gajan }, { slot: 2 }),

    print(photos.goldenTide, 'Golden tide', 'Love Stories', 0.4, door(-3.55, -0.9, 2.1, 3.75, 0.36), at(-4.9, 1.2, 0, 2.1, 2.9, 0.3), at(-3.75, -0.35, -0.8, 3, 4, -0.45), undefined, { slot: 1 }),
    print(photos.veilStairs, 'The long veil', 'Weddings', 0.4, door(3.55, -0.9, 2.1, 3.75, -0.36), at(4.9, -1.1, 0, 2.1, 2.9, -0.3), at(3.75, -0.35, -0.8, 3, 4, 0.45), { float: null, arc: strings }, { slot: 3 }),

    print(photos.veena, 'Veena, in the archway', 'Heritage', 0.25, door(-5.7, 1.1, 2.2, 4.3, 0.62), at(-5.3, -2.1, -2, 2, 2.8, 0.4), at(-6.9, -0.35, -2.9, 2.8, 3.8, -0.85), undefined, { slot: 0 }),
    print(photos.gardenPortrait, 'In the garden', 'Weddings', 0.25, door(5.7, 1.1, 2.2, 4.3, -0.62), at(5.2, 0.6, -2, 2, 2.8, -0.4), at(9, -9, -2.9, 2.8, 3.8, 0.85), { hall: lotusRight }),

    print(photos.nithushan, 'Nithushan & Keandira', 'Love Stories', 0.12, door(-2.75, -5.6, 2, 3.7, 0.2), at(-3, 2.9, -4, 1.8, 2.5), away),
    print(photos.temple, 'Temple sky', 'Heritage', 0.12, door(2.75, -5.6, 2, 3.7, -0.2), at(3, -3, -4, 1.8, 2.5), away),
    // leaves with the hall, and rises into the far right of the exhibition curve
    print(photos.lotus, 'Lotus', 'Love Stories', 0.06, door(-3.1, -10.4, 2.1, 4, 0.2), at(6.9, -8, -2, 2.1, 2.9, -0.4), at(6.9, -0.35, -2.9, 2.8, 3.8, 0.85), { float: null, arc: hills }, { slot: 4 }),
    print(photos.heldClose, 'Held close', 'Love Stories', 0.06, door(3.1, -10.4, 2.1, 4, -0.2), at(7.4, -0.4, -4.5, 2.1, 2.9, -0.4), away),
    print(photos.petalsAbove, 'Petals', 'Love Stories', 0, door(0, -13, 2.6, 4.6), at(0.4, 4.4, -7, 2.2, 3), away),
  ]
}
