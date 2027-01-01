import { useEffect, useRef, useState } from 'react'
import { useMediaQuery, useReducedMotion } from '../lib/hooks'

/** A soft label that trails the pointer over anything marked data-cursor="…". */
export default function Cursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!fine || reduced) return
    let x = -200
    let y = -200
    let cx = x
    let cy = y
    let frame = 0
    const tick = () => {
      cx += (x - cx) * 0.18
      cy += (y - cy) * 0.18
      if (ref.current) ref.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(tick) : 0
    }
    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      setLabel(e.target.closest?.('[data-cursor]')?.dataset.cursor ?? '')
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const onDown = () => setLabel('')
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
    }
  }, [fine, reduced])

  if (!fine || reduced) return null
  return (
    <div ref={ref} className="cursor" aria-hidden="true">
      <span className={label ? 'is-on' : ''}>{label}</span>
    </div>
  )
}
