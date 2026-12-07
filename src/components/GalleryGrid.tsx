'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'

type Photo = { url: string; alt: string; width: number; height: number }

/** Bento-style photo grid with a full-screen, keyboard/swipe friendly viewer. */
export function GalleryGrid({
  photos,
  featureFirst = true,
  labels,
}: {
  photos: Photo[]
  featureFirst?: boolean
  labels: { close: string; prev: string; next: string; open: string }
}) {
  const [index, setIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchX = useRef<number | null>(null)
  const isRtl = () => document.documentElement.dir === 'rtl'

  const go = useCallback(
    (step: number) => setIndex((i) => (i === null ? i : (i + step + photos.length) % photos.length)),
    [photos.length],
  )

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (index !== null && !d.open) d.showModal()
    if (index === null && d.open) d.close()
  }, [index])

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      const fwd = isRtl() ? 'ArrowLeft' : 'ArrowRight'
      const back = isRtl() ? 'ArrowRight' : 'ArrowLeft'
      if (e.key === fwd) go(1)
      if (e.key === back) go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, go])

  const current = index !== null ? photos[index] : null

  // Strict grid: every row is always full, at every screen size.
  const feature = featureFirst && photos.length >= 5
  const spans = photos.map(() => ({ d: 1, t: 1, m: 1 }))
  // How the last, incomplete row is stretched so it ends flush with the grid.
  const TAILS: Record<number, Record<number, number[]>> = {
    4: { 1: [4], 2: [2, 2], 3: [2, 1, 1] },
    3: { 1: [3], 2: [2, 1] },
    2: { 1: [2] },
  }
  const fill = (key: 'd' | 't' | 'm', start: number, cols: number) => {
    const r = Math.max(0, photos.length - start) % cols
    if (!r) return
    TAILS[cols][r].forEach((span, i) => (spans[photos.length - r + i][key] = span))
  }
  fill('d', feature ? 5 : 0, 4) // desktop: 4 columns (feature = 2×2 + 4 singles beside it)
  fill('t', 0, 3) //               tablet: 3 columns
  fill('m', 0, 2) //               mobile: 2 columns

  return (
    <>
      <ul className={`gallery2${feature ? ' gallery2--feature' : ''}`}>
        {photos.map((p, i) => (
          <li
            key={p.url + i}
            data-reveal
            style={{
              ['--d' as string]: `${(i % 4) * 70}ms`,
              ['--sd' as string]: spans[i].d,
              ['--st' as string]: spans[i].t,
              ['--sm' as string]: spans[i].m,
            }}
          >
            <button type="button" onClick={() => setIndex(i)} aria-label={`${labels.open}: ${p.alt}`}>
              <Image
                src={p.url}
                alt={p.alt}
                fill
                sizes={i === 0 && feature ? '(max-width: 720px) 100vw, 50vw' : '(max-width: 720px) 50vw, 25vw'}
              />
              <span className="gallery2__cap">
                <Icon name="Plus" size={18} />
                <span>{p.alt}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && setIndex(null)}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 50) go((dx < 0) !== isRtl() ? 1 : -1)
          touchX.current = null
        }}
      >
        {current && (
          <figure className="lightbox__figure">
            <Image
              key={current.url}
              src={current.url}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="lightbox__img"
            />
            <figcaption>
              <span className="lightbox__count" dir="ltr">
                {String((index ?? 0) + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              </span>
              <span>{current.alt}</span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="lightbox__btn lightbox__close" onClick={() => setIndex(null)} aria-label={labels.close}>
          <Icon name="X" size={22} />
        </button>
        {photos.length > 1 && (
          <>
            <button type="button" className="lightbox__btn lightbox__prev" onClick={() => go(-1)} aria-label={labels.prev}>
              <Icon name="ArrowRight" size={22} className="lightbox__arrowBack" />
            </button>
            <button type="button" className="lightbox__btn lightbox__next" onClick={() => go(1)} aria-label={labels.next}>
              <Icon name="ArrowRight" size={22} className="flipRtl" />
            </button>
          </>
        )}
      </dialog>
    </>
  )
}
