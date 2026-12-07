import type { Metadata } from 'next'
import { isLocale } from '@/i18n/config'
import { getSettings, getLabels } from '@/lib/data'
import { CmsPageView, getSpecialPage, homeCrumb, resolveLocale, type LocaleParams } from '@/lib/routing'
import { buildMetadata } from '@/lib/seo'

export const revalidate = 3600

export async function generateMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const [settings, page] = await Promise.all([getSettings(locale), getSpecialPage('home', locale)])
  return buildMetadata({
    locale,
    settings,
    isHome: true,
    paths: { ar: '/ar', en: '/en' },
    title: settings.defaultTitle || page?.title,
    meta: page?.meta,
  })
}

export default async function HomePage({ params }: { params: LocaleParams }) {
  const locale = await resolveLocale(params)
  const page = await getSpecialPage('home', locale)
  const d = await getLabels(locale)
  return (
    <CmsPageView
      page={page}
      locale={locale}
      crumbs={[(await homeCrumb(locale))]}
      fallbackBlocks={[
        { blockType: 'pageHeader', title: d.home },
        { blockType: 'servicesGrid', mode: 'all', limit: 6 },
        { blockType: 'contact' },
      ]}
    />
  )
}
