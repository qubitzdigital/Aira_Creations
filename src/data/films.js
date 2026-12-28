/**
 * The featured films, in the studio's chosen order.
 *
 * The video URL is used as given; the poster is cut from the same file.
 */
const cloud = (url, still) => ({
  src: url,
  poster: (w = 1280) => url.replace(/\/upload\/[^/]+\//, `/upload/so_${still},f_jpg,q_auto,c_limit,w_${w}/`).replace(/\.mp4$/, '.jpg'),
})

const C = 'https://res.cloudinary.com/md61vjr6/video/upload/q_auto:eco,c_limit,w_1280'
// fl_original: serve the uploaded 1920x1080 file; without it this account recompresses on delivery.
const F = 'https://res.cloudinary.com/md61vjr6/video/upload/fl_original'

export const featured = [
  { id: 'lamplight', title: 'By lamplight', kind: 'Couple film', ...cloud(`${C}/v1798454453/0804_1_ou75ob.mp4`, 8) },
  { id: 'anbu-rakshika', title: 'Anbu & Rakshika', kind: 'Pre-wedding film', ...cloud(`${F}/v1798457100/airaa/films/anbu-rakshika.mp4`, 35) },
  { id: 'rishi-sinthuri', title: 'Rishi & Sinthuri', kind: 'Reel', ...cloud(`${F}/v1798457105/airaa/films/rishi-sinthuri.mp4`, 4) },
  { id: 'thusharagan-mathumitha', title: 'Thusharagan & Mathumitha', kind: 'Wedding film', ...cloud(`${F}/v1798457113/airaa/films/thusharagan-mathumitha.mp4`, 11) },
  { id: 'shore', title: 'At the water’s edge', kind: 'Pre-shoot film', ...cloud(`${C}/v1798454457/0804_2_dmeoj3.mp4`, 8) },
  { id: 'proposal', title: 'A proposal by the sea', kind: 'Proposal film', ...cloud(`${C}/v1798454461/IMG_1769_online-video-cutter.com_cu7o2z.mp4`, 2) },
]
