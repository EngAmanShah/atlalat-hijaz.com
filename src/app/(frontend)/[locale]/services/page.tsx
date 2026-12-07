import type { Metadata } from 'next'
import { isLocale } from '@/i18n/config'
import { getSettings, getLabels } from '@/lib/data'
import { CmsPageView, getSpecialPage, homeCrumb, resolveLocale, type LocaleParams } from '@/lib/routing'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [settings, page] = await Promise.all([getSettings(locale), getSpecialPage('services', locale)])
  const d = await getLabels(locale)
  return buildMetadata({
    locale,
    settings,
    title: page?.title || d.services,
    meta: page?.meta,
    paths: { ar: '/ar/services', en: '/en/services' },
  })
}

export default async function ServicesIndex({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params)
  const d = await getLabels(locale)
  const page = await getSpecialPage('services', locale)
  return (
    <CmsPageView
      page={page}
      locale={locale}
      listing
      crumbs={[(await homeCrumb(locale)), { label: page?.title || d.services, href: `/${locale}/services` }]}
      fallbackBlocks={[{ blockType: 'pageHeader', title: d.services }, { blockType: 'servicesGrid', mode: 'all', limit: 100 }]}
    />
  )
}
