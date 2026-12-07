import Link from 'next/link'
import Image from 'next/image'
import { Fragment, type ReactNode } from 'react'
import type { Locale } from '../i18n/config'
import { mediaObj, resolveLink } from '../lib/links'
import type { LinkData, MediaRef } from '../lib/types'
import { Icon } from './Icon'

/** Renders "line 1\nline *two*" as two lines with "two" highlighted. */
export function RichHeading({ text }: { text?: string | null }) {
  if (!text) return null
  const lines = text.split(/\r?\n/)
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line.split(/(\*[^*]+\*)/g).map((part, j) =>
            part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
              <em key={j}>{part.slice(1, -1)}</em>
            ) : (
              <Fragment key={j}>{part}</Fragment>
            ),
          )}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  )
}

/** Plain-text version of a heading (for alt/aria/meta). */
export const plainHeading = (text?: string | null) => (text ?? '').replace(/\*/g, '').replace(/\s*\n\s*/g, ' ').trim()

export function SectionHead({
  eyebrow,
  heading,
  description,
  align = 'split',
  light = false,
  as: Tag = 'h2',
}: {
  eyebrow?: string | null
  heading?: string | null
  description?: string | null
  align?: 'split' | 'center' | 'start'
  light?: boolean
  as?: 'h1' | 'h2'
}) {
  if (!eyebrow && !heading && !description) return null
  return (
    <div className={`sectionHead sectionHead--${align}${light ? ' isLight' : ''}`} data-reveal>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        {heading && (
          <Tag className="h2">
            <RichHeading text={heading} />
          </Tag>
        )}
      </div>
      {description && <p className="sectionHead__desc">{description}</p>}
    </div>
  )
}

export function CMSLink({
  link,
  locale,
  className,
  children,
  arrow = false,
  ariaLabel,
}: {
  link?: LinkData | null
  locale: Locale
  className?: string
  children?: ReactNode
  arrow?: boolean
  ariaLabel?: string
}) {
  const resolved = resolveLink(link, locale)
  const label = children ?? link?.label
  if (!resolved || !label) return null
  const content = (
    <>
      <span>{label}</span>
      {arrow && <Icon name="ArrowRight" className="flipRtl" size={18} />}
    </>
  )
  const target = resolved.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  if (resolved.external || resolved.href.startsWith('#') || /^(tel|mailto):/.test(resolved.href)) {
    return (
      <a href={resolved.href} className={className} aria-label={ariaLabel} {...target}>
        {content}
      </a>
    )
  }
  return (
    <Link href={resolved.href} className={className} aria-label={ariaLabel} {...target}>
      {content}
    </Link>
  )
}

export function Media({
  media,
  sizes = '100vw',
  priority = false,
  className,
  fill = true,
  alt,
}: {
  media: MediaRef | string
  sizes?: string
  priority?: boolean
  className?: string
  fill?: boolean
  alt?: string
}) {
  const doc = typeof media === 'string' ? { url: media, alt: alt ?? '' } : mediaObj(media)
  if (!doc?.url) return null
  const position =
    typeof doc === 'object' && 'focalX' in doc && doc.focalX != null && doc.focalY != null
      ? `${doc.focalX}% ${doc.focalY}%`
      : 'center'
  if (fill) {
    return (
      <Image
        src={doc.url}
        alt={alt ?? doc.alt ?? ''}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        style={{ objectFit: 'cover', objectPosition: position }}
      />
    )
  }
  return (
    <Image
      src={doc.url}
      alt={alt ?? doc.alt ?? ''}
      width={('width' in doc && doc.width) || 1600}
      height={('height' in doc && doc.height) || 1000}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  )
}
