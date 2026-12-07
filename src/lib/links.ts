import type { Locale } from '../i18n/config'
import { docPath } from './paths'
import type { LinkData, MediaRef, MediaDoc } from './types'

export type ResolvedLink = { href: string; external: boolean; newTab: boolean }

/** Turn a CMS link field into an href for the current language. */
export function resolveLink(link: LinkData | null | undefined, locale: Locale): ResolvedLink | null {
  if (!link) return null
  const newTab = Boolean(link.newTab)

  if (link.type === 'reference' && link.reference) {
    const { relationTo, value } = link.reference
    const slug = typeof value === 'object' && value ? value.slug : null
    if (!slug) return null
    return { href: docPath(relationTo, slug, locale), external: false, newTab }
  }

  const url = (link.url ?? '').trim()
  if (!url) return null
  if (url.startsWith('#')) return { href: url, external: false, newTab }
  if (/^(https?:|mailto:|tel:|\/\/)/i.test(url)) return { href: url, external: /^https?:|\/\//i.test(url), newTab }
  if (url.startsWith('/')) {
    // Already language-prefixed?
    if (/^\/(ar|en)(\/|$)/.test(url)) return { href: url, external: false, newTab }
    return { href: url === '/' ? `/${locale}` : `/${locale}${url}`, external: false, newTab }
  }
  return { href: url, external: false, newTab }
}

export function mediaObj(ref: MediaRef): MediaDoc | null {
  return ref && typeof ref === 'object' && ref.url ? { ...ref, url: localUrl(ref.url) } : null
}

/**
 * Payload returns absolute media URLs when serverURL is set. Serve them as
 * same-origin paths so next/image optimises them as local files.
 */
export function localUrl(url: string) {
  const base = (process.env.NEXT_PUBLIC_SERVER_URL || '').replace(/\/$/, '')
  if (base && url.startsWith(base)) return url.slice(base.length) || '/'
  return url.replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/, '')
}

export const telHref = (phone?: string | null) => (phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : undefined)
export const waHref = (wa?: string | null, text?: string) =>
  wa ? `https://wa.me/${wa.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}` : undefined

/** 966551184669 → +966 55 118 4669 */
export const formatIntlPhone = (digits?: string | null) => {
  const d = (digits ?? '').replace(/\D/g, '')
  const m = d.match(/^966(\d{2})(\d{3})(\d{4})$/)
  return m ? `+966 ${m[1]} ${m[2]} ${m[3]}` : d ? `+${d}` : ''
}
