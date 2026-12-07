import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, isLocale } from './i18n/config'

/**
 * Every public URL is language-prefixed (/ar/..., /en/...).
 * Visitors hitting an un-prefixed URL go to their last chosen language
 * (cookie) or Arabic by default. Search engines always land on Arabic,
 * which is also the hreflang x-default.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const first = pathname.split('/')[1]
  if (isLocale(first)) return NextResponse.next()

  const cookie = request.cookies.get('NEXT_LOCALE')?.value
  const locale = isLocale(cookie) ? cookie : defaultLocale
  const url = request.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  url.search = search
  return NextResponse.redirect(url, 307)
}

export const config = {
  matcher: [
    // Skip Payload admin/API, Next internals and any file with an extension
    '/((?!admin|api|_next|brand|sitemap.xml|robots.txt|manifest.webmanifest|.*\\..*).*)',
  ],
}
