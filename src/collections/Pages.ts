import type { CollectionConfig } from 'payload'
import { anyone, authenticated } from '../access'
import { allBlocks } from '../blocks/config'
import { slugField, t } from '../fields'
import { revalidateHooks } from '../hooks/revalidate'
import { previewUrl } from './preview'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: t('صفحة', 'Page'), plural: t('الصفحات', 'Pages') },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  versions: { maxPerDoc: 25 },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: t('المحتوى', 'Content'),
    preview: (doc, { locale }) => previewUrl('pages', doc, locale),
    description: t(
      'ابنِ أي صفحة بسحب الأقسام وترتيبها. بدّل اللغة من أعلى الصفحة لكتابة النسخة الإنجليزية.',
      'Build any page from sections. Switch the locale at the top to edit the English version.',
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
            {
              name: 'layout',
              type: 'blocks',
              label: t('أقسام الصفحة', 'Page sections'),
              labels: { singular: t('قسم', 'Section'), plural: t('أقسام', 'Sections') },
              blocks: allBlocks,
            },
          ],
        },
      ],
    },
    slugField(),
  ],
}
