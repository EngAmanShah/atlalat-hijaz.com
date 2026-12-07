import type { CollectionConfig } from 'payload'
import { anyone, authenticated } from '../access'
import { t } from '../fields'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: t('ملف وسائط', 'Media'), plural: t('مكتبة الوسائط', 'Media library') },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  admin: { group: t('المحتوى', 'Content'), defaultColumns: ['filename', 'alt', 'updatedAt'] },
  upload: {
    staticDir: 'media',
    mimeTypes: ['image/*'],
    focalPoint: true,
    adminThumbnail: 'thumbnail',
    // Originals are capped and converted to WebP for fast page loads.
    resizeOptions: { width: 2400, withoutEnlargement: true },
    formatOptions: { format: 'webp', options: { quality: 82 } },
    imageSizes: [{ name: 'thumbnail', width: 480, height: 320, position: 'centre' }],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      localized: true,
      required: true,
      label: t('النص البديل (مهم للسيو)', 'Alt text (important for SEO)'),
      admin: {
        description: t(
          'صف الصورة بجملة قصيرة تتضمن كلمة مفتاحية، مثل: "أعمال تشطيب فيلا سكنية في جدة".',
          'Describe the image briefly, e.g. "Villa finishing works in Jeddah".',
        ),
      },
    },
    { name: 'caption', type: 'text', localized: true, label: t('تعليق', 'Caption') },
  ],
}
