import { notFound, permanentRedirect } from 'next/navigation'
import { isLocale, type Locale } from '../i18n/config'
import { RenderBlocks, type BlockCtx } from '../components/blocks'
import type { Crumb } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { findSlugInOtherLocales, getBlockData, getDocById, getDocBySlug, getLabels, getSettings, getSlugsById } from './data'
import { decodeSafe, docPath, encodedPath, type RoutedCollection } from './paths'
import { breadcrumbSchema, faqItemsFromBlocks, faqSchema } from './seo'
import type { Block, ID, Page } from './types'
import { specialPageIds, type SpecialPage } from './special'

export type LocaleParams = Promise<{ locale: string }>
export type SlugParams = Promise<{ locale: string; slug: string }>

export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return locale
}

export { idOf, specialPageIds, type SpecialPage } from './special'

export async function getSpecialPage(kind: SpecialPage, locale: Locale) {
  const settings = await getSettings(locale)
  const id = specialPageIds(settings)[kind]
  return id ? await getDocById<Page>('pages', id, locale) : null
}

export const homeCrumb = async (locale: Locale): Promise<Crumb> => ({ label: (await getLabels(locale)).home, href: `/${locale}` })

/** Renders a CMS page's sections plus its breadcrumb + FAQ structured data. */
export async function CmsPageView({
  page,
  locale,
  crumbs,
  listing,
  fallbackBlocks,
}: {
  page: Page | null
  locale: Locale
  crumbs: Crumb[]
  listing?: boolean
  fallbackBlocks?: Block[]
}) {
  const blocks = page?.layout?.length ? page.layout : (fallbackBlocks ?? [])
  const [settings, dict, data] = await Promise.all([getSettings(locale), getLabels(locale), getBlockData(blocks, locale)])
  const hasGallery = blocks.some((b) => b.blockType === 'gallery')
  const ctx: BlockCtx = { locale, dict, settings, data, breadcrumbs: crumbs, listing, hasGallery }
  const faq = faqSchema(faqItemsFromBlocks(blocks))
  return (
    <>
      <RenderBlocks blocks={blocks} ctx={ctx} />
      {crumbs.length > 1 && <JsonLd data={breadcrumbSchema(crumbs)} />}
      {faq && <JsonLd data={faq} />}
    </>
  )
}

/**
 * Find a document by slug for this language. If the slug belongs to the other
 * language, redirect to the translated URL; if there is no translation yet,
 * show the fallback content (its canonical points at the original language).
 */
export async function loadDocOrRedirect<T extends { id: ID }>(collection: RoutedCollection, locale: Locale, raw: string) {
  const slug = decodeSafe(raw)
  const doc = await getDocBySlug<T>(collection, slug, locale)
  if (doc) return doc
  const other = await findSlugInOtherLocales(collection, slug, locale)
  if (other) {
    const slugs = await getSlugsById(collection, other.id)
    const own = slugs[locale]
    if (own && own !== slug) permanentRedirect(encodedPath(docPath(collection, own, locale)))
    const fallback = await getDocById<T>(collection, other.id, locale)
    if (fallback) return fallback
  }
  notFound()
}

export async function localizedPaths(collection: RoutedCollection, id: ID) {
  const slugs = await getSlugsById(collection, id)
  return {
    ar: slugs.ar ? docPath(collection, slugs.ar, 'ar') : undefined,
    en: slugs.en ? docPath(collection, slugs.en, 'en') : undefined,
  }
}
