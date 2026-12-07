import type { Metadata } from 'next'
import { isLocale } from '@/i18n/config'
import { getSettings, getLabels } from '@/lib/data'
import { CmsPageView, getSpecialPage, homeCrumb, resolveLocale, type LocaleParams } from '@/lib/routing'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [settings, page] = await Promise.all([getSettings(locale), getSpecialPage('blog', locale)])
  const d = await getLabels(locale)
  return buildMetadata({
    locale,
    settings,
    title: page?.title || d.blog,
    meta: page?.meta,
    paths: { ar: '/ar/blog', en: '/en/blog' },
  })
}

export default async function BlogIndex({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params)
  const d = await getLabels(locale)
  const page = await getSpecialPage('blog', locale)
  return (
    <CmsPageView
      page={page}
      locale={locale}
      listing
      crumbs={[(await homeCrumb(locale)), { label: page?.title || d.blog, href: `/${locale}/blog` }]}
      fallbackBlocks={[{ blockType: 'pageHeader', title: d.blog }, { blockType: 'postsGrid', limit: 100 }]}
    />
  )
}
