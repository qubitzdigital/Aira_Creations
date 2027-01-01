/**
 * One entry per couple, built only from AIRAA's own photographs, films and Reels.
 * Names come from the studio's album pages, film file names and Instagram captions.
 * Photographs and films uploaded from the Drive are listed in coupleMedia.json
 * under the couple's slug; the first photograph is the cover.
 * Each `intro` describes only what that couple's own photographs and films show.
 */
import media from './coupleMedia.json'
import { cloudFilm, studioFilms, extraFilms } from './films'

const CLOUD = 'https://res.cloudinary.com/md61vjr6'
const WIDTHS = [480, 800, 1200, 1600, 2048]

function uploaded(names, { path, w, h }, i) {
  const url = (x) => `${CLOUD}/image/upload/f_auto,q_auto,c_limit,w_${x}/${path}`
  const widths = [...new Set(WIDTHS.filter((x) => x < w).concat(Math.min(w, 2048)))]
  return {
    alt: `${names}, photograph ${i + 1}`,
    w,
    h,
    src: url(Math.min(1200, w)),
    full: url(Math.min(w, 2048)),
    srcSet: widths.map((x) => `${url(x)} ${x}w`).join(', '),
  }
}

/** A poster frame from a film, used as the cover where there is no photograph. */
const still = (film, names) => ({
  alt: `${names}, a frame from their film`,
  w: 1600,
  h: 900,
  src: film.poster(1200),
  full: film.poster(1600),
  srcSet: [480, 800, 1200, 1600].map((w) => `${film.poster(w)} ${w}w`).join(', '),
})

// `at`: seconds into the film used for its poster frame
const intros = {
  'thusharagan-mathumitha': 'Cream and gold, a courtyard strewn with rose petals and the old horn of a gramophone set the mood for Thusharagan and Mathumitha. Then the story drifts to the shore, where soft grey skies leave all the colour to the two of them.',
  'branavan-umeshika': 'A Hindu wedding in deep red and ivory, unfolding across open lawns beside still water. Between the rituals, Branavan and Umeshika found quiet moments of their own, a single flower held close.',
  'nithushan-keandira': 'Nithushan and Keandira wear red and white against wide open skies, with a gramophone and rose petals for company. Their frames are playful and unhurried, full of the small glances that give two people away.',
  'mathukaran-breena': 'A long white veil, a bouquet of red and white and a garden in full green frame Mathukaran and Breena’s day. Their album moves from the quiet of getting ready to the joy of being surrounded by the people closest to them.',
  'gajan-thilakshika': 'Ancient stone, the strings of a veena and a handful of red roses give Gajan and Thilakshika’s story the air of an old romance. Dressed in cream, they move through archways and shade as if time had slowed for them.',
  'yugage-lakshiga': 'Black tailoring, a champagne gown and the sea just beyond the palms: Yugage and Lakshiga’s celebration is elegant and airy. White blooms, bright walls and a soft coastal sky keep every frame light.',
  'rishi-sinthuri': 'Rishi and Sinthuri’s day is full of people: a lane crowded with well-wishers, a veiled entrance and a groom in ivory and maroon. Among all that colour, the film keeps finding the two of them.',
  'anbu-rakshika': 'Stone pillars, red brick and a green courtyard set the stage for Anbu and Rakshika before the wedding. She dances in red and olive, he follows close, and the afternoon light does the rest.',
  'gopy-lavi': 'From a relaxed pre-shoot to a temple wedding, Gopy and Lavi’s story grows from two people into a whole gathering. Red and ivory, sacred fire and a hall full of family carry the celebration.',
  'sutharman-vishnuka': 'Sand dunes at dusk, jasmine in her hair and the water turning gold: Sutharman and Vishnuka’s pre-shoot is gentle and romantic. It is a film of small gestures, told in the evening light.',
  'tharun-arthika': 'Among the hills and gardens of Yercaud, Tharun and Arthika walk, laugh and linger. Their pre-wedding film has the ease of a day away together, with nowhere else to be.',
  'nitharshan-mathusha': 'Nitharshan and Mathusha take their story out to sea, aboard a catamaran and along the breaking surf. It is a breezy, sunlit chapter for the days after the vows.',
  'sanjeeth-dhivya': 'Tall pillars, lotus ponds and warm timber surround Sanjeeth and Dhivya in soft peach and white. The film plays like a chase through an old courtyard, all glances and laughter.',
  'rabishan-thivya': 'White colonial arches give way to a city waterfront as Rabishan and Thivya spend the day together. Silk in the breeze and a skyline behind them make it modern and joyful.',
}

const entries = [
  { slug: 'thusharagan-mathumitha', names: 'Thusharagan & Mathumitha', kind: 'Pre-wedding & wedding', at: [20], reels: ['DgkJM6qyj_o', 'DgXqU__Tji5'] },
  { slug: 'branavan-umeshika', names: 'Branavan & Umeshika', kind: 'Hindu wedding', at: [40], reels: ['DZ0CqHjvHg8', 'DgdFdrNk-Bl'] },
  { slug: 'nithushan-keandira', names: 'Nithushan & Keandira', kind: 'Pre-shoot & highlights', at: [50], reels: ['Dd_iIP7zfpX'] },
  { slug: 'mathukaran-breena', names: 'Mathukaran & Breena', kind: 'Wedding', reels: [] },
  { slug: 'gajan-thilakshika', names: 'Gajan & Thilakshika', kind: 'Love story', at: [63], reels: ['DcgxXwSTAyK'] },
  { slug: 'yugage-lakshiga', names: 'Yugage & Lakshiga', kind: 'Wedding', at: [40], reels: ['DgQD1htTho0'] },
  { slug: 'rishi-sinthuri', names: 'Rishi & Sinthuri', kind: 'Engagement & wedding', at: [30, 4], reels: ['DdtkZClt4CK', 'DQj7qTHkrSE', 'DakQPYsz-mf'] },
  { slug: 'anbu-rakshika', names: 'Anbu & Rakshika', kind: 'Pre-wedding', reels: [] },
  { slug: 'gopy-lavi', names: 'Gopy & Lavi', kind: 'Pre-shoot & wedding', at: [57, 14], reels: ['Deb6pdSTcmo'] },
  { slug: 'sutharman-vishnuka', names: 'Sutharman & Vishnuka', kind: 'Pre-shoot', at: [35], reels: ['DZ8MRZzT34m'] },
  { slug: 'tharun-arthika', names: 'Tharun & Arthika', kind: 'Pre-wedding, Yercaud', at: [40], reels: ['DR98x82kkD1'] },
  { slug: 'nitharshan-mathusha', names: 'Nitharshan & Mathusha', kind: 'Post-wedding', at: [20], reels: ['DXuO5h2E5Bu'] },
  { slug: 'sanjeeth-dhivya', names: 'Sanjeeth & Dhivya', kind: 'Post-shoot', at: [62], reels: ['DSkkSSWkgta'] },
  { slug: 'rabishan-thivya', names: 'Rabishan & Thivya', kind: 'Couple film', at: [46], reels: ['DXE205LTIur'] },
]

export const couples = entries.map((entry) => {
  const own = media[entry.slug] ?? {}
  const photos = (own.photos ?? []).map((p, i) => uploaded(entry.names, p, i))
  const films = [
    ...(own.films ?? []).map((f, i) => cloudFilm(f.path, entry.at?.[i] ?? 10, { title: entry.names, kind: f.kind, ratio: f.w / f.h })),
    ...studioFilms.filter((f) => f.slug === entry.slug),
  ]
  return { ...entry, intro: intros[entry.slug], photos, films, cover: photos[0] ?? (films[0] && still(films[0], entry.names)) }
}).filter((c) => c.cover)

/* for the Films page: wedding films first, in this order, then every other one */
const FIRST = ['thusharagan-mathumitha', 'branavan-umeshika', 'yugage-lakshiga', 'rishi-sinthuri', 'gopy-lavi']
const rank = (f) => {
  const i = FIRST.indexOf(f.slug)
  return i < 0 || /pre/i.test(f.kind) ? FIRST.length : i
}
export const allFilms = [
  ...couples.flatMap((c) => c.films.map((f) => ({ ...f, slug: c.slug }))).sort((a, b) => rank(a) - rank(b)),
  ...extraFilms,
]

export const coupleBySlug = (slug) => couples.find((c) => c.slug === slug)
