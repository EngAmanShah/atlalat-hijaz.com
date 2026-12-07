import type { CollectionConfig, Field } from 'payload'
import { anyone, authenticated } from '../access'
import { iconField, imageField, slugField, t } from '../fields'
import { revalidateHooks } from '../hooks/revalidate'
import { previewUrl } from './preview'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: t('خدمة', 'Service'), plural: t('الخدمات', 'Services') },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  versions: { maxPerDoc: 25 },
  defaultSort: 'order',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'order', 'featured', 'updatedAt'],
    group: t('المحتوى', 'Content'),
    preview: (doc, { locale }) => previewUrl('services', doc, locale),
  },
  hooks: revalidateHooks,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: t('المحتوى', 'Content'),
          fields: [
            { name: 'title', type: 'text', localized: true, required: true, label: t('اسم الخدمة', 'Service name') },
            {
              name: 'excerpt',
              type: 'textarea',
              localized: true,
              required: true,
              label: t('وصف مختصر', 'Short description'),
              admin: { rows: 3, description: t('يظهر في البطاقات ويُستخدم كوصف ميتا افتراضي.', 'Shown on cards; default meta description.') },
            },
            {
              type: 'row',
              fields: [
                iconField(),
                {
                  ...imageField('image'),
                  label: t('صورة الخدمة', 'Service photo'),
                  admin: {
                    description: t(
                      'تظهر في بطاقة الخدمة وخلفية صفحتها. يُفضّل صورة أفقية 1600×1000 من مشاريعكم.',
                      'Used on the service card and page header. Landscape ~1600×1000 works best.',
                    ),
                  },
                } as Field,
              ],
            },
            {
              name: 'content',
              type: 'richText',
              localized: true,
              label: t('تفاصيل الخدمة', 'Service details'),
            },
            {
              name: 'features',
              type: 'array',
              label: t('ما تشمله الخدمة', 'What is included'),
              fields: [{ name: 'text', type: 'text', localized: true, required: true, label: t('البند', 'Item') }],
            },
            {
              name: 'faqs',
              type: 'array',
              label: t('أسئلة شائعة عن الخدمة', 'Service FAQs'),
              fields: [
                { name: 'question', type: 'text', localized: true, required: true, label: t('السؤال', 'Question') },
                { name: 'answer', type: 'textarea', localized: true, required: true, label: t('الإجابة', 'Answer') },
              ],
            },
          ],
        },
      ],
    },
    slugField(),
    {
      name: 'order',
      type: 'number',
      defaultValue: 10,
      label: t('الترتيب', 'Sort order'),
      admin: { position: 'sidebar', description: t('الأصغر يظهر أولًا', 'Lower shows first') },
    },
    { name: 'featured', type: 'checkbox', label: t('خدمة مميزة', 'Featured'), admin: { position: 'sidebar' } },
  ],
}
