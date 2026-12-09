import type { Locale } from '../i18n/config'

export type RoutedCollection = 'pages' | 'services' | 'projects' | 'posts'

export const collectionBase: Record<RoutedCollection, string> = {
  pages: '',
  services: '/services',
  projects: '/projects',
  posts: '/blog',
}

export const serverUrl = () =>
  (process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000').replace(/\/$/, '')

/** Path (no domain) for a document in a given locale. */
export function docPath(collection: RoutedCollection, slug: string | null | undefined, locale: Locale) {
  if (!slug) return `/${locale}`
  return `/${locale}${collectionBase[collection]}/${slug}`
}

/** Absolute, percent-encoded URL — safe for canonical / hreflang / sitemap. */
export function absoluteUrl(path: string) {
  return `${serverUrl()}${encodeURI(decodeSafe(path))}`
}

/** Percent-encoded path for HTTP headers (redirects): raw Arabic slugs are invalid in a Location header. */
export function encodedPath(path: string) {
  return encodeURI(decodeSafe(path))
}

export function decodeSafe(value: string) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}
