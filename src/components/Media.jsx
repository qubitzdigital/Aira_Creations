import { useState } from 'react'
import { useInView, useParallax } from '../lib/hooks'

/** Responsive, lazy photograph that fades in once decoded. */
export function Photo({ photo, sizes = '100vw', priority = false, className = '', alt, ...rest }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={alt ?? photo.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      ref={(el) => el?.complete && el.naturalWidth && !loaded && setLoaded(true)}
      className={`photo ${loaded ? 'is-loaded' : ''} ${className}`}
      {...rest}
    />
  )
}

/**
 * Framed photograph with a curtain reveal and optional parallax.
 * The frame reserves its ratio up front, so nothing shifts while loading.
 */
export function Frame({ photo, ratio, sizes, parallax = 0, className = '', imgClassName = '', position, priority }) {
  const [ref, inView] = useInView({ threshold: 0.08 })
  const move = useParallax(parallax)
  return (
    <div ref={ref} className={`frame ${inView ? 'is-in' : ''} ${className}`}>
      <div className="frame-clip" style={{ aspectRatio: ratio ?? `${photo.w} / ${photo.h}` }}>
        <div ref={parallax ? move : undefined} className={parallax ? 'absolute -inset-y-[9%] inset-x-0' : 'absolute inset-0'}>
          <Photo
            photo={photo}
            sizes={sizes}
            priority={priority}
            className={`h-full w-full object-cover ${imgClassName}`}
            style={position ? { objectPosition: position } : undefined}
          />
        </div>
      </div>
    </div>
  )
}
