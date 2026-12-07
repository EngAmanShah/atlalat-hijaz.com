import type { Block } from 'payload'
import {
  descriptionField,
  eyebrowField,
  headingField,
  iconCards,
  iconField,
  imageField,
  linkFields,
  linkGroup,
  t,
  textItems,
} from '../fields'

const block = (
  slug: string,
  label: { ar: string; en: string },
  fields: Block['fields'],
  interfaceName: string,
): Block => ({
  slug,
  interfaceName,
  labels: { singular: label, plural: label },
  fields: [
    ...fields,
    {
      name: 'anchor',
      type: 'text',
      label: t('معرّف القسم (اختياري)', 'Section anchor (optional)'),
      admin: {
        description: t(
          'مثال: contact — يتيح الرابط ‎#contact‎ للانتقال لهذا القسم.',
          'e.g. contact — lets links like #contact scroll to this section.',
        ),
      },
    },
  ],
})

export const HeroBlock = block(
  'hero',
  t('الواجهة الرئيسية (Hero)', 'Hero'),
  [
    {
      name: 'variant',
      type: 'radio',
      defaultValue: 'split',
      label: t('شكل الواجهة', 'Layout'),
      options: [
        { label: t('نص + سلايدر صور (خلفية فاتحة)', 'Text + photo slider (light)'), value: 'split' },
        { label: t('صورة بعرض الشاشة (خلفية داكنة)', 'Full-width photo (dark)'), value: 'overlay' },
      ],
      admin: { layout: 'horizontal' },
    },
    eyebrowField,
    headingField(true),
    descriptionField,
    {
      name: 'slides',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      label: t('صور السلايدر', 'Slider photos'),
      admin: {
        condition: (_: unknown, s: Record<string, unknown>) => s?.variant !== 'overlay',
        description: t(
          'صور أفقية لمبانٍ مميزة (يفضّل 1600×1300). تتبدّل تلقائيًا كل 5 ثوانٍ. اسحبها لترتيبها.',
          'Landscape building photos (~1600×1300). They rotate every 5 seconds. Drag to reorder.',
        ),
      },
    },
    {
      ...imageField('image', false),
      label: t('صورة الخلفية', 'Background photo'),
      admin: { condition: (_: unknown, s: Record<string, unknown>) => s?.variant === 'overlay' },
    } as Block['fields'][number],
    {
      type: 'row',
      fields: [
        linkGroup('primary', t('الزر الأساسي', 'Primary button')),
        linkGroup('secondary', t('الزر الثانوي', 'Secondary button')),
      ],
    },
    textItems('assurances', t('نقاط الطمأنة (أسفل الأزرار)', 'Assurance points')),
    iconCards('highlights', t('بطاقات مميزة (أسفل الواجهة)', 'Highlight cards')),
  ],
  'HeroBlock',
)

export const PageHeaderBlock = block(
  'pageHeader',
  t('ترويسة صفحة', 'Page header'),
  [
    eyebrowField,
    { ...headingField(true), name: 'title' } as Block['fields'][number],
    descriptionField,
    imageField('image'),
  ],
  'PageHeaderBlock',
)

export const TrustBarBlock = block(
  'trustBar',
  t('شريط البيانات الرسمية', 'Official data bar'),
  [
    {
      ...eyebrowField,
      admin: {
        description: t(
          'تُعرض الأرقام (العضوية، السجل التجاري، الرقم الضريبي) تلقائيًا من إعدادات الموقع ← البيانات الرسمية.',
          'Numbers are pulled automatically from Site Settings → Official data.',
        ),
      },
    } as Block['fields'][number],
    headingField(),
  ],
  'TrustBarBlock',
)

export const MarqueeBlock = block(
  'marquee',
  t('شريط متحرك', 'Marquee'),
  [textItems('items', t('العناصر', 'Items'))],
  'MarqueeBlock',
)

export const AboutBlock = block(
  'about',
  t('من نحن (نص + صورة)', 'About (text + image)'),
  [
    eyebrowField,
    headingField(true),
    { name: 'lead', type: 'textarea', localized: true, label: t('فقرة رئيسية', 'Lead paragraph') },
    { name: 'body', type: 'textarea', localized: true, label: t('نص إضافي', 'Body') },
    imageField('image'),
    {
      name: 'badge',
      type: 'text',
      localized: true,
      label: t('شارة على الصورة', 'Image badge'),
    },
    textItems('checks', t('نقاط مميزة', 'Checklist')),
    { name: 'quote', type: 'textarea', localized: true, label: t('اقتباس', 'Quote') },
    linkGroup('link', t('رابط', 'Link')),
  ],
  'AboutBlock',
)

export const ServicesGridBlock = block(
  'servicesGrid',
  t('شبكة الخدمات', 'Services grid'),
  [
    eyebrowField,
    headingField(),
    descriptionField,
    {
      name: 'mode',
      type: 'radio',
      defaultValue: 'all',
      label: t('الخدمات المعروضة', 'Which services'),
      options: [
        { label: t('كل الخدمات (حسب الترتيب)', 'All services (by order)'), value: 'all' },
        { label: t('خدمات مختارة', 'Hand-picked'), value: 'selected' },
      ],
      admin: { layout: 'horizontal' },
    },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
      label: t('اختر الخدمات', 'Choose services'),
      admin: { condition: (_: unknown, s: Record<string, unknown>) => s?.mode === 'selected' },
    },
    { name: 'limit', type: 'number', defaultValue: 6, label: t('العدد الأقصى', 'Max items') },
    {
      name: 'cardStyle',
      type: 'radio',
      defaultValue: 'image',
      label: t('شكل البطاقات', 'Card style'),
      options: [
        { label: t('صورة + أيقونة', 'Photo + icon'), value: 'image' },
        { label: t('أيقونة فقط', 'Icon only'), value: 'icon' },
      ],
      admin: {
        layout: 'horizontal',
        description: t(
          'صورة كل خدمة تُغيَّر من: الخدمات ← اختر الخدمة ← الصورة.',
          'Each card uses the image set on the service (Services → service → Image).',
        ),
      },
    },
    linkGroup('link', t('رابط "كل الخدمات"', '"All services" link')),
  ],
  'ServicesGridBlock',
)

export const WhyUsBlock = block(
  'whyUs',
  t('لماذا نحن (خلفية داكنة)', 'Why us (dark)'),
  [eyebrowField, headingField(true), descriptionField, imageField('image'), iconCards('reasons', t('الأسباب', 'Reasons'))],
  'WhyUsBlock',
)

export const SectorsBlock = block(
  'sectors',
  t('مجالات الأعمال (بطاقات صور)', 'Sectors (image cards)'),
  [
    eyebrowField,
    headingField(),
    descriptionField,
    {
      name: 'items',
      type: 'array',
      label: t('البطاقات', 'Cards'),
      fields: [
        imageField('image'),
        { name: 'label', type: 'text', localized: true, label: t('تصنيف صغير', 'Small label') },
        { name: 'title', type: 'text', localized: true, required: true, label: t('العنوان', 'Title') },
        { name: 'text', type: 'textarea', localized: true, label: t('وصف قصير', 'Short text') },
        { name: 'link', type: 'group', label: t('الرابط', 'Link'), fields: linkFields({ withLabel: false }) },
      ],
    },
    linkGroup('link', t('زر أسفل القسم', 'Button below')),
  ],
  'SectorsBlock',
)

export const ProjectsGridBlock = block(
  'projectsGrid',
  t('أحدث المشاريع', 'Latest projects'),
  [
    eyebrowField,
    headingField(),
    descriptionField,
    { name: 'limit', type: 'number', defaultValue: 6, label: t('العدد', 'Count') },
    { name: 'featuredOnly', type: 'checkbox', label: t('المشاريع المميزة فقط', 'Featured only') },
    linkGroup('link', t('رابط "كل المشاريع"', '"All projects" link')),
  ],
  'ProjectsGridBlock',
)

export const GalleryBlock = block(
  'gallery',
  t('معرض صور من مواقع العمل', 'Work photo gallery'),
  [
    eyebrowField,
    headingField(),
    descriptionField,
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      required: true,
      label: t('الصور', 'Photos'),
      admin: {
        description: t(
          'اسحب الصور لترتيبها. النص البديل لكل صورة يظهر كتعليق عند فتحها. الصور الطولية تأخذ مساحة أطول تلقائيًا.',
          'Drag to reorder. Each photo’s alt text is shown as its caption. Portrait photos get a taller tile automatically.',
        ),
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'limit',
          type: 'number',
          defaultValue: 0,
          label: t('عدد الصور المعروضة (0 = الكل)', 'Photos to show (0 = all)'),
        },
        { name: 'featureFirst', type: 'checkbox', defaultValue: true, label: t('تكبير الصورة الأولى', 'Make the first photo large') },
      ],
    },
    linkGroup('link', t('زر أسفل المعرض', 'Button below')),
  ],
  'GalleryBlock',
)

export const ProcessBlock = block(
  'process',
  t('مراحل العمل', 'Process steps'),
  [eyebrowField, headingField(), descriptionField, iconCards('steps', t('الخطوات', 'Steps'))],
  'ProcessBlock',
)

export const StatsBlock = block(
  'stats',
  t('أرقام وإحصاءات', 'Stats'),
  [
    eyebrowField,
    headingField(),
    {
      name: 'items',
      type: 'array',
      label: t('الأرقام', 'Numbers'),
      admin: {
        description: t(
          'أدخل أرقامًا حقيقية فقط (مثل عدد المشاريع المنجزة أو سنوات الخبرة).',
          'Only use real, verifiable numbers.',
        ),
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'value', type: 'number', required: true, label: t('الرقم', 'Value') },
            { name: 'prefix', type: 'text', label: t('قبل الرقم', 'Prefix'), admin: { width: '20%' } },
            { name: 'suffix', type: 'text', localized: true, label: t('بعد الرقم', 'Suffix'), admin: { width: '20%' } },
          ],
        },
        { name: 'label', type: 'text', localized: true, required: true, label: t('الوصف', 'Label') },
      ],
    },
  ],
  'StatsBlock',
)

export const TestimonialsBlock = block(
  'testimonials',
  t('آراء العملاء', 'Testimonials'),
  [
    eyebrowField,
    headingField(),
    { name: 'limit', type: 'number', defaultValue: 6, label: t('العدد', 'Count') },
  ],
  'TestimonialsBlock',
)

export const CtaBlock = block(
  'cta',
  t('دعوة لاتخاذ إجراء (CTA)', 'Call to action'),
  [
    eyebrowField,
    headingField(true),
    descriptionField,
    {
      type: 'row',
      fields: [
        linkGroup('primary', t('الزر الأساسي', 'Primary button')),
        linkGroup('secondary', t('الزر الثانوي', 'Secondary button')),
      ],
    },
  ],
  'CtaBlock',
)

export const FaqBlock = block(
  'faq',
  t('الأسئلة الشائعة', 'FAQ'),
  [
    eyebrowField,
    headingField(),
    descriptionField,
    {
      name: 'items',
      type: 'array',
      label: t('الأسئلة', 'Questions'),
      admin: {
        description: t(
          'تُضاف هذه الأسئلة تلقائيًا كبيانات منظمة (FAQ Schema) لتحسين الظهور في Google.',
          'Automatically output as FAQPage structured data for Google.',
        ),
      },
      fields: [
        { name: 'question', type: 'text', localized: true, required: true, label: t('السؤال', 'Question') },
        { name: 'answer', type: 'textarea', localized: true, required: true, label: t('الإجابة', 'Answer') },
      ],
    },
  ],
  'FaqBlock',
)

export const ContactBlock = block(
  'contact',
  t('نموذج التواصل', 'Contact form'),
  [
    eyebrowField,
    headingField(),
    descriptionField,
    {
      type: 'row',
      fields: [
        { name: 'showOfficialData', type: 'checkbox', defaultValue: true, label: t('عرض البيانات الرسمية', 'Show official data') },
        { name: 'showSocial', type: 'checkbox', defaultValue: true, label: t('عرض حسابات التواصل', 'Show social links') },
        { name: 'showMap', type: 'checkbox', defaultValue: false, label: t('عرض الخريطة', 'Show map') },
      ],
    },
  ],
  'ContactBlock',
)

export const ContentBlock = block(
  'content',
  t('محتوى نصي حر', 'Rich text'),
  [
    { name: 'content', type: 'richText', localized: true, label: t('المحتوى', 'Content') },
    { name: 'narrow', type: 'checkbox', defaultValue: true, label: t('عرض ضيق مريح للقراءة', 'Narrow reading width') },
  ],
  'ContentBlock',
)

export const PostsGridBlock = block(
  'postsGrid',
  t('أحدث المقالات', 'Latest articles'),
  [
    eyebrowField,
    headingField(),
    descriptionField,
    { name: 'limit', type: 'number', defaultValue: 3, label: t('العدد', 'Count') },
    linkGroup('link', t('رابط "كل المقالات"', '"All articles" link')),
  ],
  'PostsGridBlock',
)

export const allBlocks: Block[] = [
  HeroBlock,
  PageHeaderBlock,
  TrustBarBlock,
  MarqueeBlock,
  AboutBlock,
  ServicesGridBlock,
  WhyUsBlock,
  SectorsBlock,
  ProjectsGridBlock,
  GalleryBlock,
  ProcessBlock,
  StatsBlock,
  TestimonialsBlock,
  CtaBlock,
  FaqBlock,
  ContactBlock,
  ContentBlock,
  PostsGridBlock,
]

export { iconField }
