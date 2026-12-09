import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans_Arabic, Manrope, Noto_Kufi_Arabic } from 'next/font/google'
import Script from 'next/script'
import { notFound } from 'next/navigation'
import type { CSSProperties, ReactNode } from 'react'
import { isLocale, localeMeta, locales } from '@/i18n/config'
import { SiteShell } from '@/components/SiteShell'
import { JsonLd } from '@/components/JsonLd'
import { getFooter, getHeader, getLabels, getSettings } from '@/lib/data'
import { serverUrl } from '@/lib/paths'
import { organizationSchema, websiteSchema } from '@/lib/seo'
import '../globals.css'

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ar',
  display: 'swap',
})
const arabicDisplay = Noto_Kufi_Arabic({
  subsets: ['arabic'],
  weight: ['600', '700', '800'],
  variable: '--font-ar-display',
  display: 'swap',
})
const latin = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-en',
  display: 'swap',
})

export const revalidate = 3600

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  themeColor: '#0b2b55',
  width: 'device-width',
  initialScale: 1,
  // Lets the layout use env(safe-area-inset-*) on notched phones (see globals.css)
  viewportFit: 'cover',
  colorScheme: 'light',
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const s = await getSettings(locale)
  return {
    metadataBase: new URL(serverUrl()),
    applicationName: s.siteName ?? undefined,
    title: { default: s.defaultTitle || s.siteName || '', template: `%s ${s.titleSuffix ?? ''}`.trim() },
    description: s.defaultDescription ?? undefined,
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/brand/favicon.png', type: 'image/png', sizes: '128x128' },
        { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    manifest: '/manifest.webmanifest',
    formatDetection: { telephone: false },
    verification: {
      google: s.googleVerification || undefined,
      other: s.bingVerification ? { 'msvalidate.01': s.bingVerification } : undefined,
    },
    other: { 'geo.region': 'SA', ...(s.city ? { 'geo.placename': s.city } : {}) },
  }
}

const safeHex = (v: string | null | undefined, fallback: string) =>
  v && /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v) ? v : fallback

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const [settings, header, footer, labels] = await Promise.all([
    getSettings(locale),
    getHeader(locale),
    getFooter(locale),
    getLabels(locale),
  ])

  // Brand colours from Site settings → Appearance, set as CSS variables on <html>.
  // (Not a <style> tag in <head>: browser extensions such as dark-mode tools inject
  // their own <style> there, which made React report a hydration mismatch.)
  const theme = {
    '--brand': safeHex(settings.primaryColor, '#0b2b55'),
    '--accent': safeHex(settings.accentColor, '#c0953e'),
    '--dark': safeHex(settings.darkColor, '#061730'),
  } as CSSProperties

  return (
    <html
      lang={locale}
      dir={localeMeta[locale].dir}
      className={`${arabic.variable} ${arabicDisplay.variable} ${latin.variable}`}
      style={theme}
      suppressHydrationWarning
    >
      <head>
        {/* Enables reveal animations only when JS runs — content is never hidden without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className={`locale-${locale}`}>
        <SiteShell locale={locale} settings={settings} header={header} footer={footer} labels={labels}>
          {children}
        </SiteShell>

        <JsonLd data={organizationSchema(settings, locale)} />
        <JsonLd data={websiteSchema(settings, locale)} />

        {settings.gtmId && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${settings.gtmId.replace(/[^A-Z0-9-]/gi, '')}');`}
          </Script>
        )}
        {settings.gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${settings.gaId.replace(/[^A-Z0-9-]/gi, '')}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${settings.gaId.replace(/[^A-Z0-9-]/gi, '')}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
