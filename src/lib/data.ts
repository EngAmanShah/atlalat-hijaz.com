import { cache } from 'react'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import { getDictionary, locales, mergeLabels, type Locale } from '../i18n/config'
import type { RoutedCollection } from './paths'
import type {
  Block,
  BlockData,
  FooterData,
  HeaderData,
  ID,
  Page,
  Post,
  Project,
  Service,
  SiteSettings,
  Testimonial,
} from './types'

export const getPayloadClient = cache(() => getPayload({ config }))

/* ── Globals ───────────────────────────────────────────────────── */

export const getSettings = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return (await payload.findGlobal({ slug: 'site-settings', locale, depth: 1 })) as unknown as SiteSettings
})

export const getHeader = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return (await payload.findGlobal({ slug: 'header', locale, depth: 1 })) as unknown as HeaderData
})

export const getFooter = cache(async (locale: Locale) => {
  const payload = await getPayloadClient()
  return (await payload.findGlobal({ slug: 'footer', locale, depth: 1 })) as unknown as FooterData
})

/** Interface labels: built-in defaults + whatever was edited in Settings → Interface text. */
export const getLabels = cache(async (locale: Locale) => {
  const base = getDictionary(locale)
  try {
    const payload = await getPayloadClient()
    const overrides = await payload.findGlobal({ slug: 'ui-labels', locale, depth: 0, fallbackLocale: false })
    return mergeLabels(base, overrides)
  } catch {
    // e.g. the table doesn't exist yet before the migration ran — keep the defaults
    return base
  }
})

/* ── Documents ─────────────────────────────────────────────────── */

async function findOne<T>(collection: RoutedCollection, where: Where, locale: Locale, depth = 2) {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection, where, locale, depth, limit: 1, pagination: false })
  return (res.docs[0] as unknown as T) ?? null
}

export const getDocBySlug = cache(
  async <T,>(collection: RoutedCollection, slug: string, locale: Locale) =>
    findOne<T>(collection, { slug: { equals: slug } }, locale),
)

export const getDocById = cache(async <T,>(collection: RoutedCollection, id: ID, locale: Locale) => {
  const payload = await getPayloadClient()
  try {
    return (await payload.findByID({ collection, id, locale, depth: 2 })) as unknown as T
  } catch {
    return null
  }
})

/** Slugs of a document in every locale — used for hreflang + language switch. */
export const getSlugsById = cache(async (collection: RoutedCollection, id: ID) => {
  const payload = await getPayloadClient()
  const doc = (await payload.findByID({ collection, id, locale: 'all', depth: 0 })) as unknown as {
    slug?: Record<string, string> | string
  }
  const result: Partial<Record<Locale, string>> = {}
  for (const l of locales) {
    const s = typeof doc.slug === 'object' ? doc.slug?.[l] : doc.slug
    if (s) result[l] = s
  }
  return result
})

/** A visitor followed a slug that belongs to another language → find the doc there. */
export async function findSlugInOtherLocales(collection: RoutedCollection, slug: string, current: Locale) {
  for (const l of locales) {
    if (l === current) continue
    const doc = await findOne<{ id: ID }>(collection, { slug: { equals: slug } }, l, 0)
    if (doc) return doc
  }
  return null
}

export const getServices = cache(async (locale: Locale, limit = 100) => {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'services', locale, depth: 1, limit, sort: 'order' })
  return res.docs as unknown as Service[]
})

export const getProjects = cache(async (locale: Locale, limit = 100, featuredOnly = false) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'projects',
    locale,
    depth: 1,
    limit,
    sort: '-year',
    where: featuredOnly ? { featured: { equals: true } } : undefined,
  })
  return res.docs as unknown as Project[]
})

export const getPosts = cache(async (locale: Locale, limit = 100) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'posts',
    locale,
    depth: 1,
    limit,
    sort: '-publishedAt',
    where: { publishedAt: { less_than_equal: new Date().toISOString() } },
  })
  return res.docs as unknown as Post[]
})

export const getTestimonials = cache(async (locale: Locale, limit = 12) => {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'testimonials', locale, depth: 0, limit, sort: 'order' })
  return res.docs as unknown as Testimonial[]
})

/** Fetch whatever the blocks on a page need, in parallel, once. */
export async function getBlockData(blocks: Block[] | null | undefined, locale: Locale): Promise<BlockData> {
  const types = new Set((blocks ?? []).map((b) => b.blockType))
  const needServices = types.has('servicesGrid') || types.has('contact')
  const [services, projects, posts, testimonials] = await Promise.all([
    needServices ? getServices(locale) : Promise.resolve([]),
    types.has('projectsGrid') ? getProjects(locale) : Promise.resolve([]),
    types.has('postsGrid') ? getPosts(locale) : Promise.resolve([]),
    types.has('testimonials') ? getTestimonials(locale) : Promise.resolve([]),
  ])
  return { services, projects, posts, testimonials }
}

export const getAllSlugs = async (collection: RoutedCollection) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection,
    locale: 'all',
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true, updatedAt: true, meta: true } as Record<string, true>,
  })
  return res.docs as unknown as { id: ID; slug: Record<string, string> | string; updatedAt?: string; meta?: { noIndex?: boolean } }[]
}

export type { Page }
