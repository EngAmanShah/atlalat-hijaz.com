import type { Field, GroupField, TextField } from 'payload'
import { ICON_OPTIONS } from '../lib/icons'
import { slugify } from '../lib/slugify'

/** Bilingual label helper for the admin UI. */
export const t = (ar: string, en: string) => ({ ar, en })

export const slugField = (source = 'title'): TextField => ({
  name: 'slug',
  type: 'text',
  localized: true,
  index: true,
  required: true,
  label: t('رابط الصفحة (Slug)', 'URL slug'),
  admin: {
    position: 'sidebar',
    description: t(
      'يُولَّد تلقائيًا من العنوان. للسيو: استخدم كلمات مفتاحية قصيرة بالعربية في النسخة العربية (مثال: ترميم-فلل-جدة).',
      'Auto-generated from the title. Keep it short and keyword-rich (e.g. villa-renovation-jeddah).',
    ),
  },
  hooks: {
    beforeValidate: [
      ({ value, siblingData }) => {
        if (typeof value === 'string' && value.trim()) return slugify(value)
        const fallback = siblingData?.[source]
        return typeof fallback === 'string' ? slugify(fallback) : value
      },
    ],
  },
})

export const iconField = (name = 'icon'): Field => ({
  name,
  type: 'select',
  label: t('الأيقونة', 'Icon'),
  options: ICON_OPTIONS.map((o) => ({ label: o.label, value: o.value })),
})

/** Fields shared by every link (menu item, button, card link). */
export const linkFields = ({ withLabel = true }: { withLabel?: boolean } = {}): Field[] => [
  ...(withLabel
    ? ([
        { name: 'label', type: 'text', localized: true, label: t('نص الرابط', 'Label') },
      ] as Field[])
    : []),
  {
    type: 'row',
    fields: [
      {
        name: 'type',
        type: 'radio',
        defaultValue: 'custom',
        label: t('نوع الرابط', 'Link type'),
        options: [
          { label: t('رابط مخصص', 'Custom URL'), value: 'custom' },
          { label: t('صفحة من الموقع', 'Site content'), value: 'reference' },
        ],
        admin: { layout: 'horizontal' },
      },
      {
        name: 'newTab',
        type: 'checkbox',
        label: t('فتح في تبويب جديد', 'Open in new tab'),
        admin: { style: { alignSelf: 'flex-end' } },
      },
    ],
  },
  {
    name: 'reference',
    type: 'relationship',
    label: t('اختر الصفحة', 'Choose content'),
    relationTo: ['pages', 'services', 'projects', 'posts'],
    admin: { condition: (_: unknown, sibling: Record<string, unknown>) => sibling?.type === 'reference' },
  },
  {
    name: 'url',
    type: 'text',
    label: t('الرابط', 'URL'),
    admin: {
      condition: (_: unknown, sibling: Record<string, unknown>) => sibling?.type !== 'reference',
      description: t(
        'أمثلة: ‎/services‎ (تُضاف اللغة تلقائيًا) — ‎#contact‎ — ‎https://wa.me/966551184669‎ — ‎tel:+966551184669',
        'Examples: /services (language prefix added automatically), #contact, https://…, tel:+966…',
      ),
    },
  },
]

export const linkGroup = (
  name: string,
  label: { ar: string; en: string },
  opts: { withLabel?: boolean } = {},
): GroupField => ({
  name,
  type: 'group',
  label,
  fields: linkFields(opts),
})

/* ── Section text helpers used across blocks ───────────────────── */

export const eyebrowField: Field = {
  name: 'eyebrow',
  type: 'text',
  localized: true,
  label: t('عنوان صغير فوق العنوان', 'Eyebrow'),
}

export const headingField = (required = false): Field => ({
  name: 'heading',
  type: 'textarea',
  localized: true,
  required,
  label: t('العنوان', 'Heading'),
  admin: {
    rows: 2,
    description: t(
      'سطر جديد = سطر جديد في العنوان. ضع الكلمة بين نجمتين *هكذا* لتظهر باللون الذهبي.',
      'New line = line break. Wrap words in *asterisks* to highlight them in gold.',
    ),
  },
})

export const descriptionField: Field = {
  name: 'description',
  type: 'textarea',
  localized: true,
  label: t('الوصف', 'Description'),
  admin: { rows: 3 },
}

export const imageField = (name = 'image', required = false): Field => ({
  name,
  type: 'upload',
  relationTo: 'media',
  required,
  label: t('الصورة', 'Image'),
})

export const textItems = (name: string, label: { ar: string; en: string }): Field => ({
  name,
  type: 'array',
  label,
  labels: { singular: t('عنصر', 'Item'), plural: t('عناصر', 'Items') },
  fields: [{ name: 'text', type: 'text', localized: true, required: true, label: t('النص', 'Text') }],
})

export const iconCards = (name: string, label: { ar: string; en: string }): Field => ({
  name,
  type: 'array',
  label,
  labels: { singular: t('بطاقة', 'Card'), plural: t('بطاقات', 'Cards') },
  fields: [
    iconField(),
    { name: 'title', type: 'text', localized: true, required: true, label: t('العنوان', 'Title') },
    { name: 'text', type: 'textarea', localized: true, label: t('النص', 'Text'), admin: { rows: 2 } },
  ],
})
