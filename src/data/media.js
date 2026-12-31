/**
 * Single source of truth for every photograph and film on the site.
 *
 * Every photograph and film is delivered by AIRAA's Cloudinary account:
 *  - `cloud(...)`  an asset addressed by its versioned path.
 *  - `drive(...)`  a Google Drive selection, uploaded under airaa/<folder>/<name>.
 */
import driveMeta from './driveMedia.json'

const CLOUD = 'https://res.cloudinary.com/md61vjr6'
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
  const url = (w) => cloudUrl(`airaa/${m.folder}/${name}`, w)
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

/* further Drive photographs chosen for the portfolio */
export const drivePick = Object.fromEntries(
  [
    ['single', 'v1798606040/airaa/couples/branavan-umeshika/photos/p050', 'A bride holding a single white flower as her groom leans close', 1536, 2048],
    ['rite', 'v1798608515/airaa/portfolio/p013', 'A Hindu wedding ceremony, the couple seated on a flower-hung stage', 2048, 1152],
    ['garden', 'v1798606067/airaa/couples/mathukaran-breena/photos/p109', 'A bride and groom with a red and white bouquet in a garden', 1638, 2048],
    ['kiss', 'v1798608518/airaa/portfolio/p047', 'A man kissing his partner’s forehead as she smiles with her eyes closed', 1536, 2048],
    ['jewels', 'v1798606042/airaa/couples/branavan-umeshika/photos/p066', 'Close portrait of a bride in gold jewellery and red silk', 1536, 2048],
    ['bouquet', 'v1798608524/airaa/portfolio/p129', 'A bride in white looking down at her bouquet', 1331, 2048],
    ['anklet', 'v1798608526/airaa/portfolio/p040', 'A foot with a gold anklet lifted from still water', 1521, 2048],
    ['groom', 'v1798606070/airaa/couples/mathukaran-breena/photos/p150', 'A groom in a dark suit on a white staircase', 1638, 2048],
    ['petals', 'v1798608517/airaa/portfolio/p070', 'A woman laughing as her partner showers water over her', 1536, 2048],
    ['lawn', 'v1798606044/airaa/couples/branavan-umeshika/photos/p037', 'A couple in wedding dress under leaning branches beside a lake', 1536, 2048],
    ['hands', 'v1798608516/airaa/portfolio/p030', 'Two hands meeting above the shallows', 1536, 2048],
    ['veil', 'v1798606069/airaa/couples/mathukaran-breena/photos/p116', 'A bride on a white staircase with her long veil trailing', 1638, 2048],
    ['duet', 'v1798606056/airaa/couples/gajan-thilakshika/photos/p080', 'A couple seated with a veena among old stone pillars', 1536, 2048],
    ['roses', 'v1798606054/airaa/couples/gajan-thilakshika/photos/p062', 'A couple in cream holding red roses', 1536, 2048],
    ['groomsmen', 'v1798608525/airaa/portfolio/p138', 'Black and white frame of a groom walking with two companions', 1467, 1825],
    ['shore', 'v1798608521/airaa/portfolio/p035', 'A couple embracing on a white beach beside turquoise water', 1536, 2048],
    ['lift', 'v1798606038/airaa/couples/thusharagan-mathumitha/photos/p114', 'A man lifting his partner on a beach beside bare driftwood', 1638, 2048],
    ['lotus', 'v1798608520/airaa/portfolio/p027', 'A couple touching foreheads over pink lotus buds', 1536, 2048],
    ['bride', 'v1798606041/airaa/couples/branavan-umeshika/photos/p034', 'A bride in red and gold looking up beside her groom', 1536, 2048],
    ['dance', 'v1798606059/airaa/couples/gajan-thilakshika/photos/p072', 'A couple dancing beneath a spreading tree', 1536, 2048],
    ['walk', 'v1798608522/airaa/portfolio/p022', 'A couple walking hand in hand between hanging greenery', 1536, 2048],
    ['steps', 'v1798608523/airaa/portfolio/p015', 'A couple coming down garden steps under a blue sky', 1536, 2048],
  ].map(([key, path, alt, w, h]) => [key, cloud(path, alt, [w, h])]),
)

/* the showcase beneath the gallery: photographs that do not hang in it */
export const showPick = Object.fromEntries(
  [
    ['veiled', 'v1798610368/airaa/portfolio/p092', 'Close portrait of a smiling bride beneath her veil', 1902, 2048],
    ['saree', 'v1798610366/airaa/portfolio/p044', 'A bride’s red saree sweeping behind her as she holds her groom’s hand', 2048, 1359],
    ['gaze', 'v1798610362/airaa/portfolio/p063', 'A woman looking up at her partner', 1536, 2048],
    ['leaves', 'v1798610360/airaa/portfolio/p005', 'A couple resting against a wall of leaves', 1536, 2048],
    ['party', 'v1798610363/airaa/portfolio/p115', 'A bride and groom with their wedding party under a tree', 2048, 1299],
    ['lehenga', 'v1798610367/airaa/portfolio/p097', 'A woman in an ivory lehenga against an open sky', 1570, 2048],
    ['bangles', 'v1798610365/airaa/portfolio/p061', 'Hennaed hands and bangles held together against the light', 2048, 1320],
    ['bouquetShore', 'v1798610359/airaa/portfolio/p032', 'A couple holding each other in the shallows with a bouquet', 1536, 2048],
    ['rocks', 'v1798610354/airaa/portfolio/p009', 'A couple on sea rocks with birds overhead', 1536, 2048],
    ['ring', 'v1798610364/airaa/portfolio/p147', 'A couple smiling as one fastens a bangle for the other', 1980, 1040],
    ['brothers', 'v1798610368/airaa/portfolio/p141', 'A groom greeting a companion on a white veranda', 1200, 2048],
    ['reflection', 'v1798610356/airaa/portfolio/p011', 'A couple on garden steps reflected in a lily pond', 1536, 2048],
    ['canopy', 'v1798610357/airaa/portfolio/p018', 'A couple sitting beneath a circle of trees and hanging green', 1536, 2048],
    ['twirlTemple', 'v1798610358/airaa/portfolio/p026', 'A woman twirling beside an old stone temple', 1536, 2048],
    ['seaside', 'v1798610361/airaa/portfolio/p049', 'A woman holding her partner’s face by the sea', 1536, 2048],
  ].map(([key, path, alt, w, h]) => [key, cloud(path, alt, [w, h])]),
)

/* single frames from the couples' albums, cut from their pages as they are delivered */
const cut = (path, transform, alt, size) => {
  const p = cloud(path, alt, size)
  const on = (url) => url.replaceAll('/image/upload/', `/image/upload/${transform}`)
  return { ...p, src: on(p.src), full: on(p.full), srcSet: on(p.srcSet) }
}

export const albumPick = Object.fromEntries(
  [
    ['a0', 'v1798606035/airaa/couples/thusharagan-mathumitha/photos/p157', '', 'A groom kissing his bride’s temple beside an old gramophone', 1638, 2048],
    ['a7', 'v1798606037/airaa/couples/thusharagan-mathumitha/photos/p106', 'c_crop,x_38,y_40,w_1460,h_1966/', 'A couple in white and pale blue standing by the sea', 1460, 1966],
    ['a14', 'v1798606044/airaa/couples/branavan-umeshika/photos/p002', '', 'A bride in red leading her groom across the shore', 1536, 2048],
    ['a32', 'v1798606058/airaa/couples/gajan-thilakshika/photos/p068', '', 'A couple in cream sharing a quiet smile under the trees', 1536, 2048],
    ['a33', 'v1798606059/airaa/couples/gajan-thilakshika/photos/p076', '', 'A couple on either side of a weathered stone arch', 1536, 2048],
    ['a34', 'v1798606061/airaa/couples/gajan-thilakshika/photos/p056', '', 'A woman resting against a stone pillar beside her partner', 1536, 2048],
    ['a42', 'v1798606064/airaa/couples/yugage-lakshiga/photos/p118', '', 'A bride with her bouquet smiling at her groom on a boardwalk', 1638, 2048],
    ['a6', 'v1798606036/airaa/couples/thusharagan-mathumitha/photos/p161', 'c_crop,x_41,y_41,w_1556,h_1966/', 'A couple laughing outside a house with carved white eaves', 1556, 1966],
    ['a20', 'v1798606047/airaa/couples/nithushan-keandira/photos/p059', 'c_crop,x_38,y_41,w_1459,h_1966/', 'A couple forehead to forehead reflected in an arched mirror', 1459, 1966],
    ['a22', 'v1798606047/airaa/couples/nithushan-keandira/photos/p051', 'c_crop,x_38,y_41,w_1459,h_1966/', 'A man resting his head in his partner’s lap at sunset', 1459, 1966],
    ['a9', 'v1798606038/airaa/couples/thusharagan-mathumitha/photos/p144', 'c_crop,x_44,y_30,w_1551,h_1693/', 'A couple nose to nose, seen through a soft foreground', 1551, 1693],
    ['a21', 'v1798606047/airaa/couples/nithushan-keandira/photos/p029', 'c_crop,x_3,y_43,w_1531,h_1762/', 'A couple embracing beside a carved screen', 1531, 1762],
    ['a3', 'v1798606035/airaa/couples/thusharagan-mathumitha/photos/p094', 'c_crop,x_169,y_134,w_1294,h_1775/', 'A woman holding her partner’s face as they smile', 1294, 1775],
    ['a5', 'v1798606036/airaa/couples/thusharagan-mathumitha/photos/p124', 'c_crop,x_328,y_123,w_977,h_1796/', 'A couple framed in a carved wooden doorway', 977, 1796],
    ['a12', 'v1798606039/airaa/couples/thusharagan-mathumitha/photos/p125', 'c_crop,x_115,y_96,w_1414,h_1845/', 'A couple holding each other beneath a wide grey sky', 1414, 1845],
    ['a16', 'v1798606044/airaa/couples/branavan-umeshika/photos/p044', 'c_crop,x_224,y_1175,w_1078,h_701/', 'A red saree and a bride’s feet on the earth', 1078, 701],
    ['a25', 'v1798606048/airaa/couples/nithushan-keandira/photos/p048', 'c_crop,x_154,y_1035,w_1223,h_803/', 'Two hands together among rose petals', 1223, 803],
    ['a29', 'v1798606057/airaa/couples/gajan-thilakshika/photos/p014', 'c_crop,x_35,y_43,w_1450,h_1962/', 'A couple stepping out of an ancient stone doorway', 1450, 1962],
    ['a36', 'v1798606061/airaa/couples/gajan-thilakshika/photos/p090', 'c_crop,x_57,y_70,w_1417,h_1902/', 'Black and white portrait of a couple below old stonework', 1417, 1902],
    ['a45', 'v1798606065/airaa/couples/yugage-lakshiga/photos/p145', 'c_crop,x_202,y_249,w_1234,h_1545/', 'A bride looking out to the palms on the shore', 1234, 1545],
    ['a46', 'v1798606065/airaa/couples/yugage-lakshiga/photos/p156', 'c_crop,x_60,y_156,w_803,h_1234/', 'A bride smiling with a bouquet of white blooms', 803, 1234],
    ['a48', 'v1798606066/airaa/couples/yugage-lakshiga/photos/p153', 'c_crop,x_229,y_598,w_1179,h_1163/', 'Black and white frame of a bride turning in her gown', 1179, 1163],
    ['a49', 'v1798606066/airaa/couples/yugage-lakshiga/photos/p158', 'c_crop,x_759,y_740,w_814,h_1239/', 'A bride with her bouquet among the palms', 814, 1239],
    ['a52', 'v1798606067/airaa/couples/mathukaran-breena/photos/p101', 'c_crop,x_562,y_19,w_1054,h_1998/', 'A groom holding his bride with her red and white bouquet', 1054, 1998],
    ['a54', 'v1798606069/airaa/couples/mathukaran-breena/photos/p121', 'c_crop,x_137,y_156,w_1360,h_1196/', 'A bride’s hand with her ring resting on the groom’s', 1360, 1196],
    ['a55', 'v1798606069/airaa/couples/mathukaran-breena/photos/p099', 'c_crop,x_573,y_19,w_1043,h_1998/', 'A bride in her veil with her bouquet in the garden', 1043, 1998],
    ['a57', 'v1798606070/airaa/couples/mathukaran-breena/photos/p127', 'c_crop,x_38,y_41,w_1562,h_1960/', 'A couple seen beyond a white pillar', 1562, 1960],
    ['a62', 'v1798606073/airaa/couples/mathukaran-breena/photos/p139', 'c_crop,x_229,y_276,w_1179,h_1491/', 'Black and white frame of newlyweds walking hand in hand', 1179, 1491],
    ['a17', 'v1798606045/airaa/couples/branavan-umeshika/photos/p025', 'c_crop,x_8,y_1056,w_1498,h_959/', 'A couple small beneath a great tree on open land', 1498, 959],
    ['a13', 'v1798606040/airaa/couples/branavan-umeshika/photos/p000', 'c_crop,x_8,y_561,w_1520,h_1455/', 'A bride and groom walking away hand in hand', 1520, 1455],
    ['a24', 'v1798606048/airaa/couples/nithushan-keandira/photos/p008', 'c_crop,x_8,y_22,w_1498,h_1056/', 'A couple resting back to back at golden hour', 1498, 1056],
    ['a44', 'v1798606065/airaa/couples/yugage-lakshiga/photos/p126', 'c_crop,x_22,y_14,w_1594,h_923/', 'A bride and groom beside the sea', 1594, 923],
  ].map(([key, path, transform, alt, w, h]) => [key, cut(path, transform, alt, [w, h])]),
)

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
