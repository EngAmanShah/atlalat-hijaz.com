import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { isLocale, type Locale } from '@/i18n/config'
import { findSlugInOtherLocales, getAllSlugs, getDocBySlug, getSettings, getSlugsById, getLabels } from '@/lib/data'
import { decodeSafe, docPath, encodedPath } from '@/lib/paths'
import { CmsPageView, homeCrumb, resolveLocale, specialPageIds, type SlugParams } from '@/lib/routing'
import { buildMetadata } from '@/lib/seo'
import type { Page } from '@/lib/types'

export const revalidate = 3600

export async function generateStaticParams() {
  try {
    const docs = await getAllSlugs('pages')
    return docs.flatMap((d) =>
      typeof d.slug === 'object' ? Object.entries(d.slug).map(([locale, slug]) => ({ locale, slug })) : [],
    )
  } catch {
    return []
  }
}

async function load(locale: Locale, rawSlug: string) {
  const slug = decodeSafe(rawSlug)
  const page = await getDocBySlug<Page>('pages', slug, locale)
  return { slug, page }
}

export async function generateMetadata({ params }: { params: SlugParams }): Promise<Metadata> {
  const { locale, slug: raw } = await params
  if (!isLocale(locale)) return {}
  const { page } = await load(locale, raw)
  if (!page) return {}
  const [settings, slugs] = await Promise.all([getSettings(locale), getSlugsById('pages', page.id)])
  return buildMetadata({
    locale,
    settings,
    title: page.title,
    meta: page.meta,
    paths: { ar: slugs.ar && docPath('pages', slugs.ar, 'ar'), en: slugs.en && docPath('pages', slugs.en, 'en') },
  })
}

export default async function CmsPage({ params }: { params: SlugParams }) {
  const locale = await resolveLocale(params)
  const { slug: raw } = await params
  const { slug, page } = await load(locale, raw)

  if (!page) {
    // Slug from the other language (e.g. after switching language) → send to the right translation.
    const other = await findSlugInOtherLocales('pages', slug, locale)
    if (other) {
      const slugs = await getSlugsById('pages', other.id)
      if (slugs[locale]) permanentRedirect(encodedPath(docPath('pages', slugs[locale], locale)))
    }
    notFound()
  }

  // Pages wired to fixed routes live at one canonical URL only.
  const settings = await getSettings(locale)
  const special = specialPageIds(settings)
  if (page.id === special.home) permanentRedirect(`/${locale}`)
  if (page.id === special.services) permanentRedirect(`/${locale}/services`)
  if (page.id === special.projects) permanentRedirect(`/${locale}/projects`)
  if (page.id === special.blog) permanentRedirect(`/${locale}/blog`)

  return (
    <CmsPageView
      page={page}
      locale={locale}
      crumbs={[(await homeCrumb(locale)), { label: page.title, href: docPath('pages', page.slug, locale) }]}
      fallbackBlocks={[{ blockType: 'pageHeader', title: page.title }]}
    />
  )
}
