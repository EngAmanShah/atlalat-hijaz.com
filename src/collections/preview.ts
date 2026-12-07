import { isLocale, defaultLocale } from '../i18n/config'
import { docPath, serverUrl, type RoutedCollection } from '../lib/paths'

export function previewUrl(collection: RoutedCollection, doc: Record<string, unknown>, locale?: unknown) {
  const loc = isLocale(locale) ? locale : defaultLocale
  const slug = typeof doc?.slug === 'string' ? doc.slug : undefined
  return `${serverUrl()}${docPath(collection, slug, loc)}`
}
