import type { Field, GlobalConfig } from 'payload'
import { anyone, authenticated } from '../access'
import { linkFields, linkGroup, t } from '../fields'
import { revalidateGlobal } from '../hooks/revalidate'
import { SOCIAL_PLATFORM_OPTIONS } from '../lib/social'
import { dictionary } from '../i18n/config'

const hexColor = (name: string, label: { ar: string; en: string }, defaultValue: string): Field => ({
  name,
  type: 'text',
  label,
  defaultValue,
  validate: (value: unknown) =>
    !value || /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(value)) || 'Use a hex colour like #0b2b55',
  admin: { width: '33%', description: t('صيغة HEX مثل #0b2b55', 'Hex, e.g. #0b2b55') },
})

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: t('إعدادات الموقع', 'Site settings'),
  access: { read: anyone, update: authenticated },
  admin: { group: t('الإعدادات', 'Settings') },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: t('عام', 'General'),
          fields: [
            { name: 'siteName', type: 'text', localized: true, required: true, label: t('اسم المؤسسة', 'Company name') },
            { name: 'tagline', type: 'text', localized: true, label: t('الشعار النصي', 'Tagline') },
            {
              name: 'alternateName',
              type: 'text',
              localized: true,
              label: t('اسم المؤسسة باللغة الأخرى', 'Company name in the other language'),
              admin: {
                description: t(
                  'يظهر أسفل التذييل وفي بيانات Google. في النسخة العربية اكتب الاسم الإنجليزي، وفي الإنجليزية اكتب الاسم العربي.',
                  'Shown at the foot of the site and in Google data. On Arabic content enter the English name; on English content the Arabic name.',
                ),
              },
            },
            {
              name: 'homePage',
              type: 'relationship',
              relationTo: 'pages',
              label: t('الصفحة الرئيسية', 'Home page'),
              admin: { description: t('الصفحة التي تظهر على الرابط الرئيسي ‎/ar‎ و ‎/en‎', 'Page shown at /ar and /en') },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'servicesPage',
                  type: 'relationship',
                  relationTo: 'pages',
                  label: t('صفحة الخدمات', 'Services page'),
                  admin: { description: t('تظهر على ‎/services‎', 'Shown at /services') },
                },
                {
                  name: 'projectsPage',
                  type: 'relationship',
                  relationTo: 'pages',
                  label: t('صفحة المشاريع', 'Projects page'),
                  admin: { description: t('تظهر على ‎/projects‎', 'Shown at /projects') },
                },
                {
                  name: 'blogPage',
                  type: 'relationship',
                  relationTo: 'pages',
                  label: t('صفحة المدونة', 'Blog page'),
                  admin: { description: t('تظهر على ‎/blog‎', 'Shown at /blog') },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'logo', type: 'upload', relationTo: 'media', label: t('الشعار (خلفية فاتحة)', 'Logo (light background)') },
                { name: 'logoOnDark', type: 'upload', relationTo: 'media', label: t('الشعار (خلفية داكنة)', 'Logo (dark background)') },
              ],
            },
          ],
        },
        {
          label: t('التواصل', 'Contact'),
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'phone', type: 'text', label: t('رقم الهاتف (دولي)', 'Phone (intl)') },
                { name: 'phoneDisplay', type: 'text', label: t('رقم الهاتف كما يظهر', 'Phone as displayed') },
                { name: 'whatsapp', type: 'text', label: t('واتساب (أرقام فقط)', 'WhatsApp (digits only)') },
              ],
            },
            { name: 'email', type: 'email', label: t('البريد الإلكتروني', 'Email') },
            {
              type: 'row',
              fields: [
                { name: 'city', type: 'text', localized: true, label: t('المدينة', 'City') },
                { name: 'region', type: 'text', localized: true, label: t('المنطقة', 'Region') },
              ],
            },
            { name: 'address', type: 'text', localized: true, label: t('العنوان التفصيلي', 'Street address') },
            {
              name: 'areaServed',
              type: 'text',
              localized: true,
              label: t('نطاق الخدمة', 'Service area'),
              admin: { description: t('مثال: جدة ومنطقة مكة المكرمة', 'e.g. Jeddah & Makkah Region') },
            },
            { name: 'workingHours', type: 'text', localized: true, label: t('ساعات العمل', 'Working hours') },
            {
              type: 'row',
              fields: [
                { name: 'latitude', type: 'number', label: t('خط العرض', 'Latitude') },
                { name: 'longitude', type: 'number', label: t('خط الطول', 'Longitude') },
              ],
            },
            {
              name: 'mapsUrl',
              type: 'text',
              label: t('رابط Google Maps (ملف النشاط)', 'Google Maps / Business Profile URL'),
              admin: { description: t('مهم جدًا للسيو المحلي — أنشئ ملفًا تجاريًا على Google وضع رابطه هنا.', 'Key for local SEO.') },
            },
            { name: 'mapEmbedUrl', type: 'text', label: t('رابط تضمين الخريطة (iframe src)', 'Map embed URL') },
          ],
        },
        {
          label: t('البيانات الرسمية', 'Official data'),
          fields: [
            { name: 'membershipNumber', type: 'text', label: t('رقم العضوية', 'Membership No.') },
            { name: 'commercialRegister', type: 'text', label: t('السجل التجاري', 'Commercial registration') },
            { name: 'vatNumber', type: 'text', label: t('الرقم الضريبي', 'VAT number') },
          ],
        },
        {
          label: t('التواصل الاجتماعي', 'Social'),
          fields: [
            {
              name: 'socials',
              type: 'array',
              label: t('الحسابات', 'Accounts'),
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'platform', type: 'select', required: true, options: SOCIAL_PLATFORM_OPTIONS, label: t('المنصة', 'Platform') },
                    { name: 'url', type: 'text', required: true, label: t('الرابط', 'URL') },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: t('السيو والتتبع', 'SEO & tracking'),
          fields: [
            {
              name: 'defaultTitle',
              type: 'text',
              localized: true,
              label: t('عنوان الموقع الافتراضي', 'Default title'),
              admin: { description: t('يظهر في نتائج Google للصفحة الرئيسية (50–60 حرفًا).', 'Home page title in Google (50–60 chars).') },
            },
            {
              name: 'titleSuffix',
              type: 'text',
              localized: true,
              label: t('لاحقة عناوين الصفحات', 'Title suffix'),
              admin: { description: t('تُضاف بعد عنوان كل صفحة، مثل: "| مؤسسة إطلالة الحجاز"', 'Appended to page titles.') },
            },
            {
              name: 'defaultDescription',
              type: 'textarea',
              localized: true,
              label: t('الوصف الافتراضي', 'Default description'),
              admin: { description: t('120–160 حرفًا، يتضمن الخدمة والمدينة.', '120–160 chars incl. service + city.') },
            },
            { name: 'ogImage', type: 'upload', relationTo: 'media', label: t('صورة المشاركة الافتراضية (1200×630)', 'Default share image (1200×630)') },
            {
              type: 'row',
              fields: [
                { name: 'googleVerification', type: 'text', label: 'Google Search Console' },
                { name: 'bingVerification', type: 'text', label: 'Bing Webmaster' },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'gaId', type: 'text', label: 'Google Analytics 4 (G-XXXX)' },
                { name: 'gtmId', type: 'text', label: 'Google Tag Manager (GTM-XXXX)' },
              ],
            },
            {
              name: 'noIndex',
              type: 'checkbox',
              label: t('إخفاء الموقع عن محركات البحث (للتجربة فقط)', 'Hide site from search engines (staging only)'),
            },
          ],
        },
        {
          label: t('المظهر', 'Appearance'),
          fields: [
            {
              type: 'row',
              fields: [
                hexColor('primaryColor', t('اللون الأساسي', 'Primary colour'), '#0b2b55'),
                hexColor('accentColor', t('اللون الذهبي', 'Accent colour'), '#c0953e'),
                hexColor('darkColor', t('اللون الداكن', 'Dark colour'), '#061730'),
              ],
            },
            {
              name: 'showFloatingButtons',
              type: 'checkbox',
              defaultValue: true,
              label: t('إظهار أزرار الاتصال وواتساب العائمة', 'Show floating call/WhatsApp buttons'),
            },
          ],
        },
      ],
    },
  ],
}

export const Header: GlobalConfig = {
  slug: 'header',
  label: t('القائمة العلوية', 'Header & menu'),
  access: { read: anyone, update: authenticated },
  admin: { group: t('الإعدادات', 'Settings') },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'topbar',
      type: 'group',
      label: t('الشريط العلوي', 'Top bar'),
      fields: [
        { name: 'enabled', type: 'checkbox', defaultValue: true, label: t('إظهار', 'Show') },
        { name: 'text', type: 'text', localized: true, label: t('النص', 'Text') },
      ],
    },
    {
      name: 'nav',
      type: 'array',
      label: t('روابط القائمة', 'Menu links'),
      labels: { singular: t('رابط', 'Link'), plural: t('روابط', 'Links') },
      fields: linkFields(),
    },
    linkGroup('cta', t('زر القائمة البارز', 'Menu button')),
  ],
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: t('التذييل', 'Footer'),
  access: { read: anyone, update: authenticated },
  admin: { group: t('الإعدادات', 'Settings') },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    { name: 'about', type: 'textarea', localized: true, label: t('نبذة قصيرة', 'Short about text') },
    {
      name: 'columns',
      type: 'array',
      label: t('أعمدة الروابط', 'Link columns'),
      maxRows: 3,
      fields: [
        { name: 'title', type: 'text', localized: true, required: true, label: t('عنوان العمود', 'Column title') },
        { name: 'links', type: 'array', label: t('الروابط', 'Links'), fields: linkFields() },
      ],
    },
    { name: 'showOfficialData', type: 'checkbox', defaultValue: true, label: t('عرض البيانات الرسمية', 'Show official data') },
    { name: 'copyright', type: 'text', localized: true, label: t('نص الحقوق', 'Copyright text') },
    {
      name: 'showAlternateName',
      type: 'checkbox',
      defaultValue: true,
      label: t('عرض اسم المؤسسة باللغة الأخرى أسفل التذييل', 'Show the company name in the other language at the bottom'),
    },
  ],
}

/* ── Interface text: every small label on the site (buttons, form, breadcrumbs…) ── */

type Dict = { [key: string]: string | Dict }

const GROUP_LABELS: Record<string, { ar: string; en: string }> = {
  form: t('نموذج طلب عرض السعر', 'Quote request form'),
}

/** One localized text field per built-in label; the default wording is shown as the field label. */
const labelFields = (ar: Dict, en: Dict): Field[] =>
  Object.keys(ar).map((key): Field => {
    const a = ar[key]
    const e = en[key]
    if (typeof a === 'object') {
      return { name: key, type: 'group', label: GROUP_LABELS[key] ?? key, fields: labelFields(a, e as Dict) }
    }
    return {
      name: key,
      type: 'text',
      localized: true,
      label: { ar: String(a).replace(/[\n*]/g, ' '), en: String(e).replace(/[\n*]/g, ' ') },
    }
  })

export const UiLabels: GlobalConfig = {
  slug: 'ui-labels',
  label: t('نصوص الواجهة', 'Interface text'),
  access: { read: anyone, update: authenticated },
  admin: {
    group: t('الإعدادات', 'Settings'),
    description: t(
      'كل النصوص الصغيرة في الموقع (الأزرار، النموذج، رسائل الخطأ…). اسم كل حقل هو النص الحالي — اكتب نصًا جديدًا لاستبداله، أو اتركه فارغًا لاستخدام الافتراضي. اختر اللغة من الأعلى لتعديل النسخة الإنجليزية.',
      'Every small label on the site (buttons, form, error messages…). Each field is titled with the current wording — type new text to replace it, or leave it empty to keep the default. Switch the locale at the top to edit the English version.',
    ),
  },
  hooks: { afterChange: [revalidateGlobal] },
  fields: labelFields(dictionary.ar as unknown as Dict, dictionary.en as unknown as Dict),
}
