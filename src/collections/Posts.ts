import type { CollectionConfig } from 'payload'
import { anyone, authenticated } from '../access'
import { imageField, slugField, t } from '../fields'
import { revalidateHooks } from '../hooks/revalidate'
import { previewUrl } from './preview'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: t('مقال', 'Article'), plural: t('المدونة', 'Blog') },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  versions: { maxPerDoc: 25 },
  defaultSort: '-publishedAt',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt', 'updatedAt'],
    group: t('المحتوى', 'Content'),
    preview: (doc, { locale }) => previewUrl('posts', doc, locale),
    description: t(
      'المقالات المفيدة (أدلة، نصائح) من أقوى أدوات السيو. اكتب للعميل بلغة بسيطة وأجب عن أسئلته.',
      'Helpful articles are one of the strongest SEO tools. Answer real customer questions.',
    ),
  },
  hooks: revalidateHooks,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: t('المحتوى', 'Content'),
          fields: [
            { name: 'title', type: 'text', localized: true, required: true, label: t('العنوان', 'Title') },
            { name: 'excerpt', type: 'textarea', localized: true, required: true, label: t('ملخص', 'Summary') },
            imageField('coverImage'),
            { name: 'content', type: 'richText', localized: true, required: true, label: t('المقال', 'Article') },
          ],
        },
      ],
    },
    slugField(),
    {
      name: 'publishedAt',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      label: t('تاريخ النشر', 'Publish date'),
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly' } },
    },
    {
      name: 'author',
      type: 'text',
      localized: true,
      label: t('الكاتب', 'Author'),
      admin: { position: 'sidebar' },
    },
  ],
}
