export const locales = ['ar', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'ar'

export const localeMeta: Record<
  Locale,
  { label: string; short: string; dir: 'rtl' | 'ltr'; hreflang: string; ogLocale: string }
> = {
  ar: { label: 'العربية', short: 'ع', dir: 'rtl', hreflang: 'ar-SA', ogLocale: 'ar_SA' },
  en: { label: 'English', short: 'EN', dir: 'ltr', hreflang: 'en', ogLocale: 'en_US' },
}

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (locales as readonly string[]).includes(value)

export const otherLocale = (locale: Locale): Locale => (locale === 'ar' ? 'en' : 'ar')

/**
 * Small interface strings (buttons, breadcrumbs, form validation).
 * Every piece of marketing copy lives in the CMS; these are only the
 * "chrome" around it so the site never shows an empty label.
 */
export const dictionary = {
  ar: {
    home: 'الرئيسية',
    services: 'خدماتنا',
    projects: 'مشاريعنا',
    blog: 'المدونة',
    readMore: 'اقرأ المزيد',
    viewDetails: 'عرض التفاصيل',
    allServices: 'جميع الخدمات',
    allProjects: 'جميع المشاريع',
    allPosts: 'جميع المقالات',
    relatedServices: 'خدمات ذات صلة',
    relatedServicesHeading: 'خدمات أخرى\n*قد تحتاجها*',
    morePostsHeading: 'مقالات أخرى\n*قد تفيدك*',
    serviceIncludes: 'ما تشمله الخدمة',
    faq: 'الأسئلة الشائعة',
    requestQuote: 'اطلب عرض سعر',
    callUs: 'اتصل بنا',
    whatsapp: 'واتساب',
    email: 'البريد الإلكتروني',
    phone: 'الهاتف',
    address: 'العنوان',
    workingHours: 'ساعات العمل',
    location: 'الموقع',
    year: 'السنة',
    client: 'العميل',
    category: 'التصنيف',
    area: 'المساحة',
    gallery: 'معرض الصور',
    projectDetails: 'بيانات المشروع',
    publishedOn: 'نُشر في',
    minRead: 'دقائق قراءة',
    backToTop: 'العودة للأعلى',
    menu: 'القائمة',
    close: 'إغلاق',
    skipToContent: 'تخطَّ إلى المحتوى',
    switchLanguage: 'English',
    membership: 'رقم العضوية',
    commercialRegister: 'السجل التجاري',
    vatNumber: 'الرقم الضريبي',
    followUs: 'تابعنا',
    contactUs: 'تواصل معنا',
    servicesWatermark: 'خدمات',
    allRights: 'جميع الحقوق محفوظة.',
    notFoundTitle: 'الصفحة غير موجودة',
    notFoundText: 'ربما نُقلت الصفحة أو تغيّر رابطها. يمكنك العودة إلى الرئيسية أو التواصل معنا مباشرة.',
    backHome: 'العودة للرئيسية',
    noProjects: 'سيتم نشر مشاريعنا قريبًا.',
    prevPhoto: 'الصورة السابقة',
    nextPhoto: 'الصورة التالية',
    openPhoto: 'عرض الصورة',
    noPosts: 'لا توجد مقالات منشورة بعد.',
    needHelp: 'هل تحتاج هذه الخدمة؟',
    needHelpText: 'تحدّث مع فريقنا واحصل على معاينة وعرض سعر واضح.',
    form: {
      name: 'الاسم الكامل',
      namePh: 'اكتب اسمك',
      phone: 'رقم الجوال',
      phonePh: '05xxxxxxxx',
      email: 'البريد الإلكتروني (اختياري)',
      emailPh: 'name@example.com',
      city: 'المدينة',
      cityPh: 'جدة',
      service: 'نوع المشروع',
      servicePh: 'اختر نوع الخدمة',
      other: 'أخرى',
      message: 'نبذة عن المشروع',
      messagePh: 'نوع المبنى، المساحة التقريبية، الموعد المتوقع...',
      submit: 'إرسال الطلب',
      sending: 'جارٍ الإرسال...',
      success: 'تم استلام طلبك بنجاح، وسيتواصل معك فريقنا قريبًا.',
      continueWhatsapp: 'أكمل المحادثة عبر واتساب',
      error: 'تعذّر إرسال الطلب. حاول مرة أخرى أو تواصل معنا عبر واتساب.',
      invalidName: 'يرجى كتابة الاسم.',
      invalidPhone: 'يرجى إدخال رقم جوال سعودي صحيح.',
      invalidEmail: 'البريد الإلكتروني غير صحيح.',
      privacy: 'نستخدم بياناتك للتواصل معك بخصوص طلبك فقط.',
      waGreeting: 'السلام عليكم، أرغب في طلب عرض سعر.',
    },
  },
  en: {
    home: 'Home',
    services: 'Services',
    projects: 'Projects',
    blog: 'Insights',
    readMore: 'Read more',
    viewDetails: 'View details',
    allServices: 'All services',
    allProjects: 'All projects',
    allPosts: 'All articles',
    relatedServices: 'Related services',
    relatedServicesHeading: 'Other services\n*you may need*',
    morePostsHeading: 'More articles\n*worth reading*',
    serviceIncludes: 'What the service covers',
    faq: 'Frequently asked questions',
    requestQuote: 'Request a quote',
    callUs: 'Call us',
    whatsapp: 'WhatsApp',
    email: 'Email',
    phone: 'Phone',
    address: 'Address',
    workingHours: 'Working hours',
    location: 'Location',
    year: 'Year',
    client: 'Client',
    category: 'Category',
    area: 'Area',
    gallery: 'Gallery',
    projectDetails: 'Project facts',
    publishedOn: 'Published',
    minRead: 'min read',
    backToTop: 'Back to top',
    menu: 'Menu',
    close: 'Close',
    skipToContent: 'Skip to content',
    switchLanguage: 'العربية',
    membership: 'Membership No.',
    commercialRegister: 'Commercial Reg.',
    vatNumber: 'VAT No.',
    followUs: 'Follow us',
    contactUs: 'Contact',
    servicesWatermark: 'SERVICES',
    allRights: 'All rights reserved.',
    notFoundTitle: 'Page not found',
    notFoundText: 'The page may have moved or its link changed. Head back home or contact us directly.',
    backHome: 'Back to home',
    noProjects: 'Our project portfolio is coming soon.',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    openPhoto: 'View photo',
    noPosts: 'No articles published yet.',
    needHelp: 'Need this service?',
    needHelpText: 'Talk to our team and get a site visit and a clear quotation.',
    form: {
      name: 'Full name',
      namePh: 'Your name',
      phone: 'Mobile number',
      phonePh: '05xxxxxxxx',
      email: 'Email (optional)',
      emailPh: 'name@example.com',
      city: 'City',
      cityPh: 'Jeddah',
      service: 'Project type',
      servicePh: 'Select a service',
      other: 'Other',
      message: 'About the project',
      messagePh: 'Building type, approximate area, expected timeline...',
      submit: 'Send request',
      sending: 'Sending...',
      success: 'Your request has been received. Our team will contact you shortly.',
      continueWhatsapp: 'Continue on WhatsApp',
      error: 'Something went wrong. Please try again or reach us on WhatsApp.',
      invalidName: 'Please enter your name.',
      invalidPhone: 'Please enter a valid Saudi mobile number.',
      invalidEmail: 'Email address is not valid.',
      privacy: 'We only use your details to contact you about this request.',
      waGreeting: 'Hello, I would like to request a quotation.',
    },
  },
} as const

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> }
export type Dictionary = Widen<(typeof dictionary)['ar']>

/** Built-in defaults. On the site use `getLabels()` (lib/data), which applies the dashboard's "Interface text" edits. */
export const getDictionary = (locale: Locale): Dictionary => dictionary[locale] as Dictionary

/** Overlays non-empty values edited in the dashboard on top of the built-in defaults. */
export function mergeLabels(base: Dictionary, overrides: unknown): Dictionary {
  const merge = (b: Record<string, unknown>, o: unknown): Record<string, unknown> => {
    const src = o && typeof o === 'object' ? (o as Record<string, unknown>) : {}
    const out: Record<string, unknown> = {}
    for (const [key, value] of Object.entries(b)) {
      const v = src[key]
      if (value && typeof value === 'object') out[key] = merge(value as Record<string, unknown>, v)
      else out[key] = typeof v === 'string' && v.trim() ? v : value
    }
    return out
  }
  return merge(base as unknown as Record<string, unknown>, overrides) as unknown as Dictionary
}
