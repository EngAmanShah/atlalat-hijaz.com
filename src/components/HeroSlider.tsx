'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

type Slide = { url: string; alt: string; width: number; height: number; position?: string }

/** Cross-fading photo slider with dots; pauses on hover/focus and for reduced motion. */
export function HeroSlider({ slides, label, interval = 5000 }: { slides: Slide[]; label: string; interval?: number }) {
  const [active, setActive] = useState(0)
  const paused = useRef(false)

  useEffect(() => {
    if (slides.length < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = window.setInterval(() => {
      if (!paused.current) setActive((i) => (i + 1) % slides.length)
    }, interval)
    return () => window.clearInterval(id)
  }, [slides.length, interval])

  return (
    <div
      className="heroSlider"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
      aria-roledescription="carousel"
      aria-label={label}
    >
      {slides.map((s, i) => (
        <div key={s.url + i} className={`heroSlider__slide${i === active ? ' isActive' : ''}`} aria-hidden={i !== active}>
          <Image
            src={s.url}
            alt={s.alt}
            fill
            priority={i === 0}
            sizes="(max-width: 900px) 100vw, 55vw"
            style={{ objectFit: 'cover', objectPosition: s.position ?? 'center' }}
          />
        </div>
      ))}
      {slides.length > 1 && (
        <div className="heroSlider__dots">
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              className={i === active ? 'isActive' : undefined}
              aria-label={`${i + 1} / ${slides.length}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
