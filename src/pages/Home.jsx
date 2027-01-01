/**
 * The home page is one composition:
 * hall of arches → studio statement → couple stories → destinations → portraits
 * → reels → what we do → founder → collections → words → closing phrase → enquiry.
 * A single WebGL world sits behind all of it.
 */
import { Component, Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import { composition } from '../lib/composition'
import { subscribe } from '../lib/timeline'
import { endIntro, useIntroDone, useMediaQuery, useReducedMotion } from '../lib/hooks'
import Lightbox from '../components/Lightbox'
import Prologue, { progress } from '../sections/Prologue'
import Passage from '../sections/Passage'
import Exhibition from '../sections/Exhibition'
import Stories from '../sections/Stories'
import Reels from '../sections/Reels'
import WorldMap from '../sections/WorldMap'
import Founder from '../sections/Founder'
import Collections from '../sections/Collections'
import Testimonials from '../sections/Testimonials'
import StillHome from '../sections/StillHome'
import { ContactBody, Finale } from '../sections/Contact'

const Scene = lazy(() => import('../components/Scene'))

const hasWebGL = () => {
  try {
    const c = document.createElement('canvas')
    return Boolean(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFail()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function Journey({ onFail }) {
  const mobile = useMediaQuery('(max-width: 767px), (orientation: portrait)')
  const root = useRef(null)
  const stage = useRef({ p: 0, exit: 0, page: 0 })
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const started = useIntroDone()
  const [open, setOpen] = useState(null)
  const items = useMemo(() => composition(mobile), [mobile])
  // every photograph any card can show, once each, for the full-screen viewer
  const gallery = useMemo(() => [...new Set(items.flatMap((item) => Object.values(item.faces).filter(Boolean)))], [items])

  useEffect(
    () =>
      subscribe(() => {
        const el = root.current
        const vh = window.innerHeight
        const prologue = el.querySelector('.prologue').getBoundingClientRect()
        const next = el.querySelector('.prologue + *').getBoundingClientRect()
        const whole = el.getBoundingClientRect()
        stage.current = {
          p: progress(prologue, vh),
          exit: Math.min(1, Math.max(0, (vh - next.top) / vh)),
          page: Math.min(1, Math.max(0, -whole.top / (whole.height - vh))),
        }
      }),
    [],
  )

  // dismiss the initial loader once the canvas, its photographs and the fonts are in
  useEffect(() => {
    if (ready && loaded) document.fonts.ready.then(endIntro)
  }, [ready, loaded])

  return (
    <div ref={root} className="journey">
      <div className={`journey-world ${ready && started ? 'opacity-100' : 'opacity-0'}`}>
        <Boundary onFail={onFail}>
          <Suspense fallback={null}>
            <Scene items={items} stage={stage} mobile={mobile} paused={open !== null || !started} eventSource={root} onSelect={(face) => setOpen(gallery.indexOf(face))} onReady={() => setReady(true)} onLoaded={() => setLoaded(true)} />
          </Suspense>
        </Boundary>
      </div>

      <div className="relative z-10">
        <Prologue />
        <Stories limit={6} />
        <WorldMap />
        {/* <Exhibition /> */}
        <Reels limit={8} />
        {/* <Passage /> */}
        <Collections />
        <Founder />
        <Testimonials dark />
        <Finale />
        <ContactBody />
      </div>

      <Lightbox items={gallery} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </div>
  )
}

export default function Home() {
  const reduced = useReducedMotion()
  const [supported] = useState(hasWebGL)
  const [failed, setFailed] = useState(false)
  return reduced || !supported || failed ? <StillHome /> : <Journey onFail={() => setFailed(true)} />
}
