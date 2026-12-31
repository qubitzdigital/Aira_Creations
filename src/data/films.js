/**
 * The studio's films. `silent` marks files whose audio track is empty at source
 * (measured at -91 dB). Those are kept off the site until the studio supplies
 * versions with sound: point the entry at the new file and drop the flag.
 *
 * The video URL is used as given; the poster is cut from the same file.
 */
const cloud = (url, still) => ({
  src: url,
  poster: (w = 1280) => url.replace(/\/upload\/[^/]+\//, `/upload/so_${still},f_jpg,q_auto,c_limit,w_${w}/`).replace(/\.mp4$/, '.jpg'),
})

// fl_original: serve the uploaded file; without it this account recompresses on delivery.
const F = 'https://res.cloudinary.com/md61vjr6/video/upload/fl_original'

/** A film uploaded to Cloudinary, by its `v<version>/<public id>` path. */
export const cloudFilm = (path, still, extra) => ({ ...cloud(`${F}/${path}.mp4`, still), ...extra })

/** Films that were on Cloudinary before the couple folders existed. */
export const studioFilms = [
  { slug: 'thusharagan-mathumitha', title: 'Thusharagan & Mathumitha', kind: 'Pre-wedding film', ...cloud(`${F}/v1798457113/airaa/films/thusharagan-mathumitha.mp4`, 11) },
  { slug: 'anbu-rakshika', title: 'Anbu & Rakshika', kind: 'Pre-wedding film', ...cloud(`${F}/v1798457100/airaa/films/anbu-rakshika.mp4`, 35) },
  { slug: 'rishi-sinthuri', title: 'Rishi & Sinthuri', kind: 'Couple film', ...cloud(`${F}/v1798457105/airaa/films/rishi-sinthuri.mp4`, 4) },
]

/** Studio films that have no couple page. */
export const extraFilms = [
  { id: 'proposal', title: 'A proposal by the sea', kind: 'Proposal film', ...cloud(`${F}/v1798454461/IMG_1769_online-video-cutter.com_cu7o2z.mp4`, 2) },
  { id: 'lamplight', title: 'By lamplight', kind: 'Couple film', silent: true, ...cloud(`${F}/v1798454453/0804_1_ou75ob.mp4`, 8) },
  { id: 'shore', title: 'At the water’s edge', kind: 'Pre-shoot film', silent: true, ...cloud(`${F}/v1798454457/0804_2_dmeoj3.mp4`, 8) },
].filter((film) => !film.silent)
