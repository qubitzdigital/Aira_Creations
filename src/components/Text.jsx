import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from '../lib/hooks'

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/** Headline whose lines rise from behind a mask. Pass each line as an array item. */
export function Lines({ as: Tag = 'h2', lines, className = '', delay = 0, instant = false }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  return (
    <Tag ref={ref} className={`lines ${inView || instant ? 'is-in' : ''} ${className}`}>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <span style={{ transitionDelay: `${delay + i * 110}ms` }}>{line}</span>
        </span>
      ))}
    </Tag>
  )
}

/** A statement whose words ink in as the reader scrolls through it. */
export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const words = text.split(' ')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (reduced) return
    let frame = 0
    const update = () => {
      frame = 0
      const rect = ref.current.getBoundingClientRect()
      const vh = window.innerHeight
      setProgress(Math.min(1, Math.max(0, (vh * 0.88 - rect.top) / (rect.height + vh * 0.36))))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [reduced])

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="transition-opacity duration-500" style={{ opacity: reduced || i < progress * words.length ? 1 : 0.14 }}>
          {word}{' '}
        </span>
      ))}
    </p>
  )
}

export function Eyebrow({ children, className = '' }) {
  return <p className={`eyebrow ${className}`}>{children}</p>
}
