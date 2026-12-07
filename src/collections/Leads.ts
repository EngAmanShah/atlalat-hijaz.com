import type { CollectionConfig } from 'payload'
import { authenticated, nobody } from '../access'
import { t } from '../fields'

/** Quote requests submitted from the website contact form. */
export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: t('طلب عرض سعر', 'Quote request'), plural: t('طلبات العملاء', 'Leads') },
  access: {
    // The public form writes through a server action (overrideAccess), never the open API.
    create: nobody,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  defaultSort: '-createdAt',
  admin: {
    useAsTitle: 'name',
    // Name, phone and status first: on a phone only the first columns are visible without scrolling.
    defaultColumns: ['name', 'phone', 'status', 'service', 'createdAt'],
    group: t('العملاء', 'CRM'),
    description: t(
      'كل طلب يُرسل من نموذج الموقع يظهر هنا. حدّث الحالة لمتابعة العملاء.',
      'Every website form submission lands here. Update the status to track follow-ups.',
    ),
  },
  fields: [
    {
      // One-tap Call / WhatsApp / Email, so leads can be followed up straight from a phone.
      name: 'contactActions',
      type: 'ui',
      admin: { components: { Field: '/components/admin/LeadActions' } },
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, label: t('الاسم', 'Name') },
        {
          name: 'phone',
          type: 'text',
          required: true,
          label: t('الجوال', 'Phone'),
          admin: { components: { Cell: '/components/admin/PhoneCell' } },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', label: t('البريد', 'Email') },
        { name: 'city', type: 'text', label: t('المدينة', 'City') },
      ],
    },
    { name: 'service', type: 'text', label: t('الخدمة المطلوبة', 'Requested service') },
    { name: 'message', type: 'textarea', label: t('تفاصيل المشروع', 'Project details') },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      label: t('الحالة', 'Status'),
      admin: { position: 'sidebar' },
      options: [
        { label: t('جديد', 'New'), value: 'new' },
        { label: t('تم التواصل', 'Contacted'), value: 'contacted' },
        { label: t('تمت المعاينة', 'Site visit done'), value: 'visited' },
        { label: t('أُرسل عرض السعر', 'Quoted'), value: 'quoted' },
        { label: t('تم التعاقد', 'Won'), value: 'won' },
        { label: t('مغلق', 'Closed'), value: 'lost' },
      ],
    },
    { name: 'notes', type: 'textarea', label: t('ملاحظات داخلية', 'Internal notes'), admin: { position: 'sidebar' } },
    {
      type: 'row',
      fields: [
        { name: 'visitorLocale', type: 'text', label: t('لغة الزائر', 'Visitor language'), admin: { readOnly: true } },
        { name: 'sourcePage', type: 'text', label: t('الصفحة', 'Source page'), admin: { readOnly: true } },
      ],
    },
  ],
}
