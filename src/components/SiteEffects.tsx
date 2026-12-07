'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Icon } from './Icon'

/**
 * Page-level progressive enhancements:
 *  - reveal-on-scroll for [data-reveal] elements
 *  - scroll progress bar
 *  - back-to-top button
 * Content is fully visible without JavaScript (see `.js` class gate in CSS).
 */
export function SiteEffects({ backToTopLabel }: { backToTopLabel: string }) {
  const pathname = usePathname()
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    document.documentElement.classList.add('js')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.isVisible)'))
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('isVisible'))
      return
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('isVisible')
            io.unobserve(entry.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  useEffect(() => {
    const bar = document.getElementById('scrollProgress')
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
        setShowTop(window.scrollY > 900)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      className={`backToTop${showTop ? ' isVisible' : ''}`}
      aria-label={backToTopLabel}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <Icon name="ArrowUp" size={20} />
    </button>
  )
}
