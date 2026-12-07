import type { MetadataRoute } from 'next'
import { getSettings } from '@/lib/data'
import { serverUrl } from '@/lib/paths'

export const revalidate = 3600

export default async function robots(): Promise<MetadataRoute.Robots> {
  let hidden = false
  try {
    hidden = Boolean((await getSettings('ar')).noIndex)
  } catch {}
  return {
    rules: hidden
      ? [{ userAgent: '*', disallow: '/' }]
      : [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] }],
    sitemap: `${serverUrl()}/sitemap.xml`,
    host: serverUrl(),
  }
}
