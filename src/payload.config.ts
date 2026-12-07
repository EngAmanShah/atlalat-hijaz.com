import path from 'path'
import { fileURLToPath } from 'url'
import sharp from 'sharp'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { ar } from '@payloadcms/translations/languages/ar'
import { en } from '@payloadcms/translations/languages/en'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Services } from './collections/Services'
import { Projects } from './collections/Projects'
import { Posts } from './collections/Posts'
import { Testimonials } from './collections/Testimonials'
import { Leads } from './collections/Leads'
import { SiteSettings, Header, Footer, UiLabels } from './globals'
import { previewUrl } from './collections/preview'
import type { RoutedCollection } from './lib/paths'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || '',
  secret: process.env.PAYLOAD_SECRET || '',

  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' — لوحة تحكم إطلالة الحجاز',
      icons: [{ rel: 'icon', type: 'image/png', url: '/brand/favicon.png' }],
    },
    components: {
      graphics: {
        Logo: '/components/admin/Logo',
        Icon: '/components/admin/Icon',
      },
      beforeDashboard: ['/components/admin/Welcome'],
    },
  },

  // Content languages (what visitors see). Arabic is the default and RTL.
  localization: {
    locales: [
      { code: 'ar', label: { ar: 'العربية', en: 'Arabic' }, rtl: true },
      { code: 'en', label: { ar: 'الإنجليزية', en: 'English' } },
    ],
    defaultLocale: 'ar',
    fallback: true,
  },

  // Dashboard interface languages.
  i18n: {
    supportedLanguages: { ar, en },
    fallbackLanguage: 'ar',
  },

  collections: [Pages, Services, Projects, Posts, Testimonials, Media, Leads, Users],
  globals: [SiteSettings, Header, Footer, UiLabels],

  editor: lexicalEditor(),

  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
  }),

  sharp,

  plugins: [
    seoPlugin({
      collections: ['pages', 'services', 'projects', 'posts'],
      uploadsCollection: 'media',
      tabbedUI: true,
      // Uses "Title suffix" from Site settings → SEO, so the company name is managed in the dashboard.
      generateTitle: async ({ doc, locale, req }) => {
        const title = (doc as { title?: string })?.title ?? ''
        const loc = locale === 'en' ? 'en' : 'ar'
        let suffix = ''
        try {
          const s = (await req.payload.findGlobal({ slug: 'site-settings', locale: loc, depth: 0 })) as {
            titleSuffix?: string | null
            siteName?: string | null
          }
          suffix = s.titleSuffix?.trim() || (s.siteName ? `| ${s.siteName}` : '')
        } catch {
          // settings not readable — fall back to the bare title
        }
        return `${title} ${suffix}`.trim()
      },
      generateDescription: ({ doc }) => (doc as { excerpt?: string })?.excerpt ?? '',
      generateURL: ({ doc, collectionConfig, locale }) =>
        previewUrl((collectionConfig?.slug ?? 'pages') as RoutedCollection, doc as Record<string, unknown>, locale),
      fields: ({ defaultFields }) => [
        ...defaultFields.map((field) =>
          'name' in field && (field.name === 'title' || field.name === 'description')
            ? { ...field, localized: true }
            : field,
        ),
        {
          name: 'noIndex',
          type: 'checkbox',
          label: { ar: 'إخفاء هذه الصفحة عن Google', en: 'Hide this page from Google (noindex)' },
        },
      ],
    }),
  ],

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
})
