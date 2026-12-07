import type { MetadataRoute } from 'next'
import { localeMeta, locales } from '@/i18n/config'
import { getAllSlugs, getSettings } from '@/lib/data'
import { absoluteUrl, docPath, type RoutedCollection } from '@/lib/paths'
import { specialPageIds } from '@/lib/special'

export const revalidate = 3600

type Entry = MetadataRoute.Sitemap[number]

/** One entry per URL, each listing its translations (hreflang) — Google's recommended format. */
function entry(paths: Partial<Record<string, string>>, priority: number, lastModified?: string): Entry[] {
  const languages: Record<string, string> = {}
  for (const l of locales) if (paths[l]) languages[localeMeta[l].hreflang] = absoluteUrl(paths[l]!)
  return locales
    .filter((l) => paths[l])
    .map((l) => ({
      url: absoluteUrl(paths[l]!),
      lastModified: lastModified ? new Date(lastModified) : new Date(),
      changeFrequency: 'weekly' as const,
      priority,
      alternates: { languages },
    }))
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const out: MetadataRoute.Sitemap = []
  out.push(...entry({ ar: '/ar', en: '/en' }, 1))
  out.push(...entry({ ar: '/ar/services', en: '/en/services' }, 0.9))
  out.push(...entry({ ar: '/ar/projects', en: '/en/projects' }, 0.7))
  out.push(...entry({ ar: '/ar/blog', en: '/en/blog' }, 0.7))

  try {
    const settings = await getSettings('ar')
    if (settings.noIndex) return []
    const special = new Set(Object.values(specialPageIds(settings)).filter(Boolean).map(String))

    const collections: [RoutedCollection, number][] = [
      ['services', 0.9],
      ['pages', 0.8],
      ['projects', 0.7],
      ['posts', 0.6],
    ]
    for (const [collection, priority] of collections) {
      const docs = await getAllSlugs(collection)
      for (const doc of docs) {
        if (collection === 'pages' && special.has(String(doc.id))) continue
        if (doc.meta?.noIndex) continue
        const slugs = typeof doc.slug === 'object' ? doc.slug : { ar: doc.slug }
        const paths: Record<string, string> = {}
        for (const l of locales) if (slugs[l]) paths[l] = docPath(collection, slugs[l], l)
        out.push(...entry(paths, priority, doc.updatedAt))
      }
    }
  } catch (e) {
    console.error('[sitemap]', e)
  }
  return out
}
