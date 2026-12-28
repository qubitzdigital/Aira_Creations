/**
 * Single source of truth for every photograph and film on the site.
 *
 * Two kinds of photograph:
 *  - `cloud(...)`  already hosted on AIRAA's Cloudinary account (public delivery URLs).
 *  - `drive(...)`  selected from the AIRAA Google Drive, cropped out of their poster
 *                  frames and stored in /public/media. After running
 *                  `npm run media:upload`, set VITE_CLOUDINARY_DRIVE_CLOUD and they
 *                  are served from Cloudinary instead. No secrets reach the browser.
 */
import driveMeta from './driveMedia.json'

const CLOUD = 'https://res.cloudinary.com/md61vjr6'
const DRIVE_CLOUD = import.meta.env.VITE_CLOUDINARY_DRIVE_CLOUD || 'md61vjr6'
const WIDTHS = [480, 800, 1200, 1600, 2048]

const cloudUrl = (path, w) => `${CLOUD}/image/upload/f_auto,q_auto,c_limit,w_${w}/${path}`

function cloud(path, alt, [w, h] = [1365, 2048]) {
  const widths = WIDTHS.filter((x) => x <= w)
  if (!widths.length) widths.push(w)
  return {
    alt,
    w,
    h,
    src: cloudUrl(path, Math.min(1200, w)),
    full: cloudUrl(path, w),
    srcSet: widths.map((x) => `${cloudUrl(path, x)} ${x}w`).join(', '),
  }
}

function drive(name, alt) {
  const m = driveMeta[name]
  const url = DRIVE_CLOUD
    ? (w) => `https://res.cloudinary.com/${DRIVE_CLOUD}/image/upload/f_auto,q_auto,c_limit,w_${w}/airaa/${m.folder}/${name}`
    : (w) => `/media/${m.folder}/${name}-${w}.webp`
  const max = m.widths[m.widths.length - 1]
  return {
    alt,
    w: m.w,
    h: m.h,
    src: url(m.widths[Math.min(1, m.widths.length - 1)]),
    full: url(max),
    srcSet: m.widths.map((x) => `${url(x)} ${x}w`).join(', '),
  }
}

const L = [2048, 1365]

export const photos = {
  // Google Drive selections
  shorelineWalk: drive('shoreline-walk', 'A couple walking barefoot along an empty beach, footprints behind them'),
  goldenTide: drive('golden-tide', 'A couple in white walking out of the surf at golden hour'),
  balconyGlance: drive('balcony-glance', 'A couple sharing a glance on a white colonial balcony'),
  mirrorProposal: drive('mirror-proposal', 'Sepia courtyard scene with a couple framed inside an antique mirror'),
  veilStairs: drive('veil-on-the-stairs', 'A bride looking back from a garden staircase, her veil trailing down the steps'),
  promise: drive('promise-of-forever', 'Bride and groom on a garden path, titled The Promise of Forever'),
  petalsAbove: drive('petals-above', 'A couple laughing on a stone courtyard scattered with rose petals, seen from above'),
  petalsLaughing: drive('petals-laughing', 'A couple resting together on cobblestones among rose petals'),
  gardenPortrait: drive('garden-portrait', 'Wedding portrait of a bride and groom with a red and white bouquet'),
  forehead: drive('forehead-to-forehead', 'A groom leaning his forehead to his bride in a garden'),
  nithushan: drive('nithushan-keandira', 'Nithushan and Keandira embracing beneath an open sky'),
  heldClose: drive('held-close-mono', 'Black and white embrace beside a carved wooden screen'),
  lotus: drive('lotus', 'A woman with closed eyes holding lotus blooms, resting against her partner'),
  lakeside: drive('lakeside-walk', 'Black and white frame of a couple walking beneath overhanging branches'),
  runningSurf: drive('running-the-surf', 'A couple running hand in hand through shallow waves'),
  facingSea: drive('facing-the-sea', 'A woman hiding a bouquet behind her back as she faces the sunlit sea'),
  twirl: drive('twirl', 'A woman twirling in a white dress at the water’s edge'),
  hands: drive('hands', 'Close detail of two hands held together'),
  gajanOne: drive('gajan-thilakshika-i', 'Gajan and Thilakshika forehead to forehead beneath a tree'),
  gajanTwo: drive('gajan-thilakshika-ii', 'Thilakshika holding Gajan’s face, henna on her hand'),
  veena: drive('veena', 'A woman playing the veena inside a dark stone archway'),
  veenaHands: drive('veena-hands', 'Hennaed fingers on the strings of a veena'),

  // Already on Cloudinary
  singapore: cloud('v1798454437/IMG_1741_ek8nud', 'A couple seated by the Merlion in Singapore'),
  temple: cloud('v1798454438/IMG_1750_obf0gk', 'A couple walking before a tiled-roof temple under a wide sky'),
  batuCaves: cloud('v1798454439/IMG_1767_zsvocn', 'A couple in traditional dress before the golden statue at Batu Caves'),
  pigeons: cloud('v1798454441/IMG_1762_qa4shf', 'A couple feeding pigeons at the foot of temple steps', L),
  snowRide: cloud('v1798454442/IMG_1761_vlhnof', 'A couple beside a motorcycle before snow-covered slopes'),
  hillEmbrace: cloud('v1798454443/IMG_1748_zfryhh', 'A couple embracing above misty hills'),
  hillGreen: cloud('v1798454444/IMG_1747_ertmvx', 'A couple standing together among hill-country greenery', L),
  whiteWall: cloud('v1798454445/IMG_1754_fnem8c', 'A couple leaning against a white colonial wall', L),
  waterfall: cloud('v1798454447/IMG_1744_wsgdib', 'A couple on a rock ledge beside a tall waterfall', L),
  mountainDusk: cloud('v1798454448/IMG_1745_eptlwu', 'A couple on a meadow with mountains behind in soft evening light', L),
  ceremony: cloud(
    'v1798454449/472640761_1158980942904895_559599153606583993_n_cfvliw',
    'A family gathered around a child during a traditional ceremony',
    L,
  ),
  founder: cloud('v1798454450/Screenshot_2026-12-24_163504_poi2at', 'Nirodharan, founder of AIRAA Creations, holding a camera', [421, 562]),
}

export const logo = `${CLOUD}/image/upload/e_trim/c_limit,w_360/f_auto,q_auto/v1798454451/Aira_bhs4hb.png`

/** A Cloudinary video path, or any full video URL (then pass your own poster). */
export function film(path, ownPoster) {
  if (/^https?:/.test(path)) {
    return { src: () => path, preview: () => path, poster: () => ownPoster }
  }
  return {
    src: (w = 1600) => `${CLOUD}/video/upload/f_auto:video,q_auto,c_limit,w_${w}/${path}.mp4`,
    preview: (w = 720) => `${CLOUD}/video/upload/q_auto:eco,c_limit,w_${w}/${path}.mp4`,
    poster: (w = 1600, second = 2) => `${CLOUD}/video/upload/so_${second},f_jpg,q_auto,c_limit,w_${w}/${path}.jpg`,
  }
}

/* Ceremony footage used for the pre-event stills. */
export const films = {
  ceremony: film('v1798454466/0804_o9m2tz'),
  mehendi: film('v1798454471/mahendi_reelumeshi_awehzo'),
}
