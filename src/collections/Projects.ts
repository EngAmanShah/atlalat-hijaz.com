import type { CollectionConfig } from 'payload'
import { anyone, authenticated } from '../access'
import { imageField, slugField, t } from '../fields'
import { revalidateHooks } from '../hooks/revalidate'
import { previewUrl } from './preview'
import { PROJECT_CATEGORIES } from '../lib/categories'


export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: t('مشروع', 'Project'), plural: t('المشاريع', 'Projects') },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  versions: { maxPerDoc: 25 },
  defaultSort: '-year',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'year', 'featured'],
    group: t('المحتوى', 'Content'),
    preview: (doc, { locale }) => previewUrl('projects', doc, locale),
  },
  hooks: revalidateHooks,
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: t('المحتوى', 'Content'),
          fields: [
            { name: 'title', type: 'text', localized: true, required: true, label: t('اسم المشروع', 'Project name') },
            { name: 'excerpt', type: 'textarea', localized: true, label: t('وصف مختصر', 'Short description') },
            imageField('coverImage', true),
            {
              name: 'gallery',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              label: t('معرض الصور', 'Gallery'),
            },
            { name: 'content', type: 'richText', localized: true, label: t('تفاصيل المشروع', 'Project story') },
          ],
        },
        {
          label: t('بيانات المشروع', 'Facts'),
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'category',
                  type: 'select',
                  label: t('التصنيف', 'Category'),
                  options: PROJECT_CATEGORIES.map((c) => ({ label: t(c.ar, c.en), value: c.value })),
                },
                { name: 'year', type: 'text', label: t('سنة التنفيذ', 'Year') },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'location', type: 'text', localized: true, label: t('الموقع', 'Location') },
                { name: 'client', type: 'text', localized: true, label: t('العميل', 'Client') },
                { name: 'area', type: 'text', localized: true, label: t('المساحة', 'Area') },
              ],
            },
            {
              name: 'services',
              type: 'relationship',
              relationTo: 'services',
              hasMany: true,
              label: t('الخدمات المنفذة', 'Services delivered'),
            },
          ],
        },
      ],
    },
    slugField(),
    { name: 'featured', type: 'checkbox', label: t('مشروع مميز', 'Featured'), admin: { position: 'sidebar' } },
  ],
}
