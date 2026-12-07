import type { CollectionConfig } from 'payload'
import { anyone, authenticated } from '../access'
import { t } from '../fields'
import { revalidateHooks } from '../hooks/revalidate'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: { singular: t('رأي عميل', 'Testimonial'), plural: t('آراء العملاء', 'Testimonials') },
  access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
  defaultSort: 'order',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'rating'],
    group: t('المحتوى', 'Content'),
    description: t('أضف آراء عملاء حقيقيين فقط (بموافقتهم).', 'Only add genuine testimonials (with permission).'),
  },
  hooks: revalidateHooks,
  fields: [
    { name: 'name', type: 'text', localized: true, required: true, label: t('اسم العميل', 'Client name') },
    { name: 'role', type: 'text', localized: true, label: t('الصفة / المشروع', 'Role / project') },
    { name: 'quote', type: 'textarea', localized: true, required: true, label: t('الرأي', 'Quote') },
    {
      name: 'rating',
      type: 'select',
      defaultValue: '5',
      label: t('التقييم', 'Rating'),
      options: ['5', '4', '3'].map((v) => ({ label: `${v} ★`, value: v })),
    },
    { name: 'order', type: 'number', defaultValue: 10, label: t('الترتيب', 'Order'), admin: { position: 'sidebar' } },
  ],
}
