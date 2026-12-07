import type { Metadata } from 'next'
import { localeMeta, locales, defaultLocale, type Locale } from '../i18n/config'
import { mediaObj } from './links'
import { absoluteUrl, serverUrl } from './paths'
import type { MediaRef, Meta, SiteSettings } from './types'

type BuildArgs = {
  locale: Locale
  settings: SiteSettings
  /** Path per locale, e.g. { ar: '/ar/services/بناء', en: '/en/services/construction' } */
  paths: Partial<Record<Locale, string>>
  title?: string | null
  description?: string | null
  image?: MediaRef
  meta?: Meta
  type?: 'website' | 'article'
  publishedTime?: string | null
  modifiedTime?: string | null
  /** Home page uses the title as-is (no suffix). */
  isHome?: boolean
}

export const imageUrl = (ref: MediaRef) => {
  const m = mediaObj(ref)
  if (!m?.url) return undefined
  return m.url.startsWith('http') ? m.url : `${serverUrl()}${m.url}`
}

const clip = (text: string | null | undefined, max = 160) => {
  const t = (text ?? '').replace(/\s+/g, ' ').trim()
  return t.length > max ? `${t.slice(0, max - 1).trimEnd()}…` : t
}

export function buildMetadata(a: BuildArgs): Metadata {
  const { locale, settings } = a
  const suffix = settings.titleSuffix ?? ''
  const metaTitle = a.meta?.title?.trim()
  const title = metaTitle
    ? metaTitle
    : a.isHome
      ? settings.defaultTitle || a.title || settings.siteName || ''
      : `${a.title ?? ''}${suffix ? ` ${suffix}` : ''}`

  const description = clip(a.meta?.description || a.description || settings.defaultDescription)
  const img = imageUrl(a.meta?.image) || imageUrl(a.image) || imageUrl(settings.ogImage) || `${serverUrl()}/brand/og-default.jpg`

  // Untranslated document → canonical points at the language that has it.
  const current = a.paths[locale] ?? a.paths[defaultLocale] ?? `/${locale}`
  const languages: Record<string, string> = {}
  for (const l of locales) {
    const p = a.paths[l]
    if (p) languages[localeMeta[l].hreflang] = absoluteUrl(p)
  }
  const xDefault = a.paths[defaultLocale]
  if (xDefault) languages['x-default'] = absoluteUrl(xDefault)

  const noIndex = Boolean(settings.noIndex || a.meta?.noIndex)

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absoluteUrl(current), languages },
    openGraph: {
      type: a.type ?? 'website',
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale && a.paths[l]).map((l) => localeMeta[l].ogLocale),
      url: absoluteUrl(current),
      siteName: settings.siteName ?? undefined,
      title,
      description,
      images: [{ url: img, width: 1200, height: 630, alt: title }],
      ...(a.type === 'article'
        ? { publishedTime: a.publishedTime ?? undefined, modifiedTime: a.modifiedTime ?? undefined }
        : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [img] },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  }
}

/* ── Structured data (JSON-LD) ─────────────────────────────────── */

const orgId = () => `${serverUrl()}/#organization`

export function organizationSchema(s: SiteSettings, locale: Locale) {
  const logo = imageUrl(s.logo) || `${serverUrl()}/brand/logo.png`
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': orgId(),
    name: s.siteName,
    alternateName:
      s.alternateName?.trim() ||
      (locale === 'ar' ? 'Atlalat Hijaz General Contracting Establishment' : 'مؤسسة إطلالة الحجاز للمقاولات العامة'),
    url: absoluteUrl(`/${locale}`),
    logo,
    image: imageUrl(s.ogImage) || logo,
    description: s.defaultDescription || undefined,
    telephone: s.phone || undefined,
    email: s.email || undefined,
    inLanguage: localeMeta[locale].hreflang,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.address || undefined,
      addressLocality: s.city || undefined,
      addressRegion: s.region || undefined,
      addressCountry: 'SA',
    },
    ...(s.latitude && s.longitude
      ? { geo: { '@type': 'GeoCoordinates', latitude: s.latitude, longitude: s.longitude } }
      : {}),
    hasMap: s.mapsUrl || undefined,
    areaServed: s.areaServed
      ? [{ '@type': 'AdministrativeArea', name: s.areaServed }, { '@type': 'Country', name: 'Saudi Arabia' }]
      : { '@type': 'Country', name: 'Saudi Arabia' },
    taxID: s.vatNumber || undefined,
    vatID: s.vatNumber || undefined,
    identifier: [
      s.commercialRegister && { '@type': 'PropertyValue', propertyID: 'CR', name: 'Commercial Registration', value: s.commercialRegister },
      s.membershipNumber && { '@type': 'PropertyValue', propertyID: 'Membership', name: 'Membership Number', value: s.membershipNumber },
    ].filter(Boolean),
    sameAs: (s.socials ?? []).map((x) => x.url).concat(s.mapsUrl ? [s.mapsUrl] : []),
    contactPoint: s.phone
      ? [{ '@type': 'ContactPoint', telephone: s.phone, contactType: 'customer service', areaServed: 'SA', availableLanguage: ['Arabic', 'English'] }]
      : undefined,
  }
}

export function websiteSchema(s: SiteSettings, locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${serverUrl()}/#website-${locale}`,
    url: absoluteUrl(`/${locale}`),
    name: s.siteName,
    inLanguage: localeMeta[locale].hreflang,
    publisher: { '@id': orgId() },
  }
}

export function breadcrumbSchema(items: { label: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href),
    })),
  }
}

export function faqSchema(items: { question: string; answer: string }[]) {
  if (!items.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  }
}

export function serviceSchema(args: { name: string; description?: string | null; url: string; image?: MediaRef; settings: SiteSettings; locale: Locale }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: args.name,
    serviceType: args.name,
    description: args.description || undefined,
    url: absoluteUrl(args.url),
    image: imageUrl(args.image),
    inLanguage: localeMeta[args.locale].hreflang,
    provider: { '@id': orgId() },
    areaServed: args.settings.areaServed || args.settings.city || 'Saudi Arabia',
  }
}

export function articleSchema(args: {
  title: string
  description?: string | null
  url: string
  image?: MediaRef
  publishedAt?: string | null
  updatedAt?: string | null
  author?: string | null
  locale: Locale
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: args.title,
    description: args.description || undefined,
    mainEntityOfPage: absoluteUrl(args.url),
    image: imageUrl(args.image),
    datePublished: args.publishedAt || undefined,
    dateModified: args.updatedAt || args.publishedAt || undefined,
    inLanguage: localeMeta[args.locale].hreflang,
    author: args.author ? { '@type': 'Person', name: args.author } : { '@id': orgId() },
    publisher: { '@id': orgId() },
  }
}

/** Pull FAQ items out of page blocks so they can be published as FAQPage schema. */
export function faqItemsFromBlocks(blocks: { blockType: string; items?: unknown }[] | null | undefined) {
  return (blocks ?? [])
    .filter((b) => b.blockType === 'faq' && Array.isArray(b.items))
    .flatMap((b) => b.items as { question: string; answer: string }[])
}
