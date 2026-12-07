/**
 * All starter pages, sections and global settings — shared by the seed
 * script (which writes them to the database) and used as the single source
 * of truth for the bilingual starter content.
 */
import { FAQ_ITEMS, L, SERVICES, type ImageKey } from './content'
import { rtAr, rtEn } from './lexical'

type Label = { ar: string; en: string }
export type SiteBuilder = {
  /** Image reference for a key (media id in the seed). */
  img: (key: ImageKey) => unknown
  /** Reference to another document by its seed key (id in the seed). */
  R: (relationTo: string, key: string) => unknown
  /** The work-gallery photos (media ids in the seed). */
  gallery: () => unknown[]
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Def = Record<string, any>

export function buildSite({ img, R, gallery }: SiteBuilder) {
  const ref = (relationTo: string, key: string, label?: Label) => ({
    ...(label ? { label } : {}),
    type: 'reference',
    reference: { relationTo, value: R(relationTo, key) },
  })
  const url = (u: string, label?: Label, newTab = false) => ({ ...(label ? { label } : {}), type: 'custom', url: u, newTab })

  const pages: Record<string, Def> = {}
  const globals: Record<string, Def> = {}

  /* ── Re-usable sections ── */
  const contactSection = {
    blockType: 'contact',
    anchor: 'contact',
    eyebrow: L('تواصل معنا', 'Contact us'),
    heading: L('جاهزون\n*لبناء مشروعك*', 'Ready to\n*build your project*'),
    description: L(
      'أرسل تفاصيل مشروعك وسيتواصل معك فريقنا لمناقشة احتياجك وترتيب المعاينة والخطوة التالية.',
      'Send us your project details and our team will get in touch to discuss your needs and arrange a site visit.',
    ),
    showOfficialData: true,
    showSocial: true,
  }
  const processSection = {
    blockType: 'process',
    eyebrow: L('رحلة مشروعك', 'Your project journey'),
    heading: L('خطوات واضحة،\n*ونتيجة تستحق*', 'Clear steps,\n*results that last*'),
    steps: [
      { icon: 'MessagesSquare', title: L('نستمع', 'Listen'), text: L('نفهم احتياجك ونعاين الموقع', 'We understand your needs and visit the site') },
      { icon: 'DraftingCompass', title: L('نخطط', 'Plan'), text: L('نعد التصور وعرض السعر والجدول الزمني', 'We prepare the concept, quotation and schedule') },
      { icon: 'HardHat', title: L('ننفذ', 'Build'), text: L('نبدأ التنفيذ بمتابعة هندسية يومية', 'We build with daily engineering supervision') },
      { icon: 'KeyRound', title: L('نسلّم', 'Hand over'), text: L('نفحص الجودة ونسلّم المشروع', 'We inspect quality and hand over the keys') },
    ],
  }
  const whySection = {
    blockType: 'whyUs',
    eyebrow: L('لماذا مؤسسة إطلالة الحجاز؟', 'Why Atlalat Hijaz?'),
    heading: L('لا نسلّم مبنى فقط،\nبل نسلّم *ثقة.*', 'We don’t just hand over a building —\nwe hand over *trust.*'),
    image: img('whyUs'),
    reasons: [
      { icon: 'Ruler', title: L('دقة', 'Precision'), text: L('تنفيذ مطابق للمخططات والمواصفات', 'Built exactly to drawings and specs') },
      { icon: 'ShieldCheck', title: L('أمان', 'Safety'), text: L('اشتراطات سلامة صارمة في كل موقع', 'Strict safety standards on every site') },
      { icon: 'Clock', title: L('التزام', 'Commitment'), text: L('جدول زمني واضح وتسليم في الموعد', 'A clear schedule, delivered on time') },
      { icon: 'Gem', title: L('جودة', 'Quality'), text: L('مواد موثوقة وتشطيب يليق بك', 'Reliable materials, refined finishing') },
    ],
  }
  const ctaSection = {
    blockType: 'cta',
    eyebrow: L('لديك مشروع قادم؟', 'Planning a project?'),
    heading: L('دعنا نبني فكرتك\nعلى *أساسٍ قوي.*', 'Let’s build your idea\non *solid ground.*'),
    description: L(
      'شاركنا تفاصيل مشروعك واحصل على استشارة أولية ومعاينة للموقع من فريق مؤسسة إطلالة الحجاز.',
      'Share your project details and get an initial consultation and site visit from the Atlalat Hijaz team.',
    ),
    primary: url('#contact', L('اطلب استشارتك', 'Request a consultation')),
    secondary: url('https://wa.me/966551184669', L('راسلنا واتساب', 'WhatsApp us'), true),
  }

  pages.about = {
    title: L('من نحن', 'About us'),
    slug: L('من-نحن', 'about'),
    meta: {
      title: L('من نحن | مؤسسة إطلالة الحجاز للمقاولات العامة في جدة', 'About Atlalat Hijaz | Atlalat Hijaz Contracting, Jeddah'),
      description: L(
        'تعرّف على مؤسسة إطلالة الحجاز للمقاولات العامة: مؤسسة سعودية مسجلة في جدة متخصصة في البناء والتشطيبات والترميم وإدارة المشاريع.',
        'Meet Atlalat Hijaz Contracting: a registered Saudi contractor in Jeddah specialising in construction, finishing, renovation and project management.',
      ),
    },
    layout: [
      {
        blockType: 'pageHeader',
        eyebrow: L('عن المؤسسة', 'About'),
        title: L('شريكك الموثوق\n*من الفكرة إلى الإنجاز*', 'Your trusted partner\n*from idea to handover*'),
        description: L(
          'مؤسسة سعودية مسجلة متخصصة في أعمال المقاولات، نعمل بمنهج واضح يضع العميل في قلب المشروع.',
          'A registered Saudi contracting establishment with a clear, client-first way of working.',
        ),
        image: img('about'),
      },
      {
        blockType: 'about',
        eyebrow: L('قصتنا', 'Our story'),
        heading: L('نؤمن أن كل مشروع\n*مسؤولية ووعد*', 'Every project is\n*a responsibility and a promise*'),
        lead: L(
          'في مؤسسة إطلالة الحجاز للمقاولات العامة، نؤمن أن الاحتراف يبدأ من وضوح التفاصيل قبل بدء التنفيذ.',
          'At Atlalat Hijaz we believe professionalism starts with clarity on every detail before work begins.',
        ),
        body: L(
          'نعمل بمنهج واضح يضع العميل في قلب المشروع، ونلتزم بمعايير الجودة والسلامة في كل مرحلة، من أول معاينة حتى تسليم المفتاح.',
          'Our process keeps the client at the centre, with quality and safety standards at every stage — from the first site visit to key handover.',
        ),
        image: img('residential'),
        badge: L('منشأة مسجلة رسميًا', 'Officially registered'),
        checks: [
          { text: L('حلول تناسب احتياج المشروع', 'Solutions fitted to your project') },
          { text: L('وضوح في مراحل العمل', 'Transparent work stages') },
          { text: L('اهتمام بالجودة والسلامة', 'Quality and safety focus') },
          { text: L('تواصل مباشر وسريع', 'Direct, fast communication') },
        ],
        quote: L(
          'هدفنا أن نكون شريك تنفيذ يعتمد عليه العميل، من أول تواصل حتى اكتمال المشروع.',
          'Our goal is to be the delivery partner clients rely on — from first contact to completion.',
        ),
      },
      whySection,
      processSection,
      ctaSection,
    ],
  }

  pages.contact = {
    title: L('تواصل معنا', 'Contact us'),
    slug: L('تواصل-معنا', 'contact'),
    meta: {
      title: L('تواصل معنا | اطلب عرض سعر — مؤسسة إطلالة الحجاز للمقاولات العامة', 'Contact Atlalat Hijaz | Request a Quote — Jeddah'),
      description: L(
        'اطلب عرض سعر لمشروعك في جدة: اتصل بنا أو راسلنا عبر واتساب أو أرسل تفاصيل مشروعك من خلال النموذج.',
        'Request a quotation for your project in Jeddah: call, WhatsApp, or send your project details through the form.',
      ),
    },
    layout: [
      {
        blockType: 'pageHeader',
        eyebrow: L('تواصل معنا', 'Contact'),
        title: L('لنبدأ الحديث\n*عن مشروعك*', 'Let’s talk\n*about your project*'),
        description: L('فريقنا جاهز للإجابة عن استفساراتك وترتيب معاينة للموقع.', 'Our team is ready to answer your questions and arrange a site visit.'),
      },
      { ...contactSection, showMap: true },
      {
        blockType: 'faq',
        eyebrow: L('الأسئلة الشائعة', 'FAQ'),
        heading: L('إجابات سريعة\n*قبل أن نبدأ*', 'Quick answers\n*before we start*'),
        items: FAQ_ITEMS.slice(2),
      },
    ],
  }

  pages.servicesPage = {
    title: L('خدماتنا', 'Our services'),
    slug: L('خدماتنا', 'our-services'),
    meta: {
      title: L('خدمات المقاولات في جدة | بناء، تشطيب، ترميم — Atlalat Hijaz', 'Contracting Services in Jeddah | Build, Finish, Renovate — Atlalat Hijaz'),
      description: L(
        'خدمات مؤسسة إطلالة الحجاز للمقاولات العامة في جدة: البناء والتشييد، الهدم والحفر، التشطيبات، الترميم، إدارة المشاريع والصيانة.',
        'Atlalat Hijaz services in Jeddah: construction, demolition & excavation, finishing, renovation, project management and maintenance.',
      ),
    },
    layout: [
      {
        blockType: 'pageHeader',
        eyebrow: L('خدماتنا', 'Services'),
        title: L('خبرة متكاملة\n*تخدم مشروعك*', 'Integrated expertise\n*for your project*'),
        description: L('حلول مدروسة تغطي كامل دورة المشروع، بمعايير تنفيذ تليق بطموحك.', 'Well-planned solutions covering the full project lifecycle.'),
        image: img('commercial'),
      },
      { blockType: 'servicesGrid', mode: 'all', limit: 50 },
      processSection,
      ctaSection,
    ],
  }

  pages.projectsPage = {
    title: L('مشاريعنا', 'Our projects'),
    slug: L('مشاريعنا', 'our-projects'),
    meta: {
      title: L('مشاريعنا | أعمال مؤسسة إطلالة الحجاز للمقاولات العامة', 'Our Projects | Atlalat Hijaz Contracting portfolio'),
      description: L('نماذج من مشاريع البناء والتشطيب والترميم التي نفذتها مؤسسة إطلالة الحجاز للمقاولات العامة.', 'Selected construction, finishing and renovation projects delivered by Atlalat Hijaz.'),
    },
    layout: [
      {
        blockType: 'pageHeader',
        eyebrow: L('مشاريعنا', 'Projects'),
        title: L('أعمال نفخر\n*بتسليمها*', 'Work we are\n*proud to hand over*'),
        image: img('residential'),
      },
      { blockType: 'projectsGrid', limit: 60 },
      {
        blockType: 'gallery',
        eyebrow: L('من مواقع العمل', 'From our sites'),
        heading: L('صور من *مشاريعنا*', 'Photos from *our projects*'),
        images: gallery(),
        featureFirst: true,
      },
      ctaSection,
    ],
  }

  pages.blogPage = {
    title: L('المدونة', 'Insights'),
    slug: L('المدونة', 'insights'),
    meta: {
      title: L('مدونة المقاولات | نصائح البناء والتشطيب والترميم — Atlalat Hijaz', 'Construction Insights | Building & Renovation Tips — Atlalat Hijaz'),
      description: L('مقالات ونصائح عملية حول البناء واختيار المقاول والتشطيبات والترميم في السعودية.', 'Practical articles on building, choosing a contractor, finishing and renovation in Saudi Arabia.'),
    },
    layout: [
      {
        blockType: 'pageHeader',
        eyebrow: L('المدونة', 'Insights'),
        title: L('معرفة تساعدك\n*على قرار أفضل*', 'Knowledge for\n*better decisions*'),
        description: L('أدلة ونصائح من خبرتنا الميدانية.', 'Guides and tips from our field experience.'),
      },
      { blockType: 'postsGrid', limit: 60 },
    ],
  }

  pages.privacy = {
    title: L('سياسة الخصوصية', 'Privacy policy'),
    slug: L('سياسة-الخصوصية', 'privacy-policy'),
    layout: [
      { blockType: 'pageHeader', title: L('سياسة الخصوصية', 'Privacy policy') },
      {
        blockType: 'content',
        narrow: true,
        content: L(
          rtAr([
            { p: 'نحترم خصوصيتك. توضح هذه الصفحة كيف نتعامل مع البيانات التي ترسلها عبر هذا الموقع. (يُرجى مراجعة هذا النص وتعديله بما يتوافق مع نظام حماية البيانات الشخصية في المملكة.)' },
            { h2: 'البيانات التي نجمعها' },
            { p: 'عند إرسال نموذج طلب عرض السعر نجمع: الاسم، رقم الجوال، البريد الإلكتروني (اختياري)، المدينة، ونبذة عن المشروع.' },
            { h2: 'كيف نستخدمها' },
            { p: 'نستخدم هذه البيانات فقط للتواصل معك بخصوص طلبك وتقديم عرض السعر، ولا نبيعها أو نشاركها مع أي طرف لأغراض تسويقية.' },
            { h2: 'التواصل' },
            { p: 'لأي استفسار حول بياناتك أو لطلب حذفها، تواصل معنا عبر بيانات التواصل في الموقع.' },
          ]),
          rtEn([
            { p: 'We respect your privacy. This page explains how we handle the information you send through this website. (Please review and adapt this text to the Saudi Personal Data Protection Law.)' },
            { h2: 'Data we collect' },
            { p: 'When you submit the quote form we collect your name, mobile number, email (optional), city and a short project description.' },
            { h2: 'How we use it' },
            { p: 'We only use this data to contact you about your request and prepare a quotation. We do not sell it or share it for marketing.' },
            { h2: 'Contact' },
            { p: 'For any question about your data, or to request deletion, contact us using the details on this website.' },
          ]),
        ),
      },
    ],
  }

  pages.home = {
    title: L('الرئيسية', 'Home'),
    slug: L('الرئيسية', 'home'),
    meta: {
      title: L(
        'مؤسسة إطلالة الحجاز للمقاولات العامة | مقاول بناء وتشطيبات وترميم في جدة',
        'Atlalat Hijaz Contracting | Building, Finishing & Renovation in Jeddah',
      ),
      description: L(
        'مؤسسة مقاولات سعودية مسجلة في جدة: بناء وتشييد الفلل والمباني، هدم وحفر، تشطيبات داخلية وخارجية، ترميم، إدارة مشاريع وصيانة. اطلب عرض سعر الآن.',
        'Registered Saudi contractor in Jeddah: villa and building construction, demolition, interior & exterior finishing, renovation, project management and maintenance.',
      ),
    },
    layout: [
      {
        blockType: 'hero',
        // Full-photo hero, as in the approved "Website preview v2"
        variant: 'overlay',
        slides: [img('slide1'), img('slide2'), img('slide3')].filter(Boolean),
        eyebrow: L('مؤسسة مقاولات سعودية مسجلة', 'Registered Saudi contracting establishment'),
        heading: L('نبني بثقة\n*وننفّذ بإتقان*', 'We build with trust,\n*deliver with precision.*'),
        description: L(
          'حلول مقاولات متكاملة للمشاريع السكنية والتجارية في جدة، بمنهج واضح يبدأ بفهم احتياجك وينتهي بتنفيذ يليق بتطلعاتك.',
          'Complete contracting solutions for residential and commercial projects in Jeddah — a clear process that starts with your needs and ends with work that meets your ambitions.',
        ),
        image: img('slide1') ?? img('hero'),
        primary: url('#contact', L('اطلب عرض سعر', 'Request a quote')),
        secondary: url('tel:+966551184669', L('تحدث معنا مباشرة', 'Talk to us directly')),
        assurances: [
          { text: L('تواصل مباشر', 'Direct communication') },
          { text: L('نطاق عمل واضح', 'Clear scope of work') },
          { text: L('متابعة حتى التسليم', 'Follow-through to handover') },
        ],
        highlights: [
          { icon: 'BadgeCheck', title: L('منشأة رسمية', 'Registered entity'), text: L('بيانات تجارية موثقة', 'Verified commercial data') },
          { icon: 'DraftingCompass', title: L('حلول متكاملة', 'End-to-end'), text: L('من التخطيط حتى التسليم', 'From planning to handover') },
          { icon: 'Headset', title: L('تواصل مباشر', 'Direct contact'), text: L('اتصال وواتساب', 'Phone & WhatsApp') },
        ],
      },
      { blockType: 'trustBar', eyebrow: L('مؤسسة موثوقة', 'A trusted establishment'), heading: L('بياناتنا الرسمية', 'Our official details') },
      {
        blockType: 'marquee',
        items: SERVICES.map((s) => ({ text: s.title })),
      },
      {
        blockType: 'about',
        eyebrow: L('عن المؤسسة', 'About us'),
        heading: L('شريكك الموثوق\n*من الفكرة إلى الإنجاز*', 'Your trusted partner\n*from idea to handover*'),
        lead: L(
          'في مؤسسة إطلالة الحجاز للمقاولات العامة، نؤمن أن كل مشروع هو مسؤولية ووعد، وأن الاحتراف يبدأ من وضوح التفاصيل قبل بدء التنفيذ.',
          'At Atlalat Hijaz Contracting, every project is a responsibility and a promise — and professionalism starts with clarity before work begins.',
        ),
        body: L(
          'نعمل بمنهج واضح يضع العميل في قلب المشروع، ونلتزم بمعايير الجودة والسلامة في كل مرحلة.',
          'We work with a clear, client-first process and uphold quality and safety standards at every stage.',
        ),
        image: img('about'),
        badge: L('منشأة مسجلة رسميًا', 'Officially registered'),
        checks: [
          { text: L('حلول تناسب احتياج المشروع', 'Solutions fitted to your project') },
          { text: L('وضوح في مراحل العمل', 'Transparent work stages') },
          { text: L('اهتمام بالجودة والسلامة', 'Quality and safety focus') },
          { text: L('تواصل مباشر وسريع', 'Direct, fast communication') },
        ],
        quote: L(
          'هدفنا أن نكون شريك تنفيذ يعتمد عليه العميل، من أول تواصل حتى اكتمال المشروع.',
          'Our goal is to be the delivery partner clients rely on — from first contact to completion.',
        ),
        link: ref('pages', 'about', L('تعرّف علينا أكثر', 'More about us')),
      },
      {
        blockType: 'servicesGrid',
        eyebrow: L('خدماتنا', 'Our services'),
        heading: L('خبرة متكاملة\n*تخدم مشروعك*', 'Integrated expertise\n*for your project*'),
        description: L('حلول مدروسة تغطي كامل دورة المشروع، بمعايير تنفيذ تليق بطموحك.', 'Well-planned solutions covering the full project lifecycle, built to the standard you expect.'),
        mode: 'all',
        limit: 6,
        link: url('/services', L('جميع الخدمات', 'All services')),
      },
      whySection,
      {
        blockType: 'sectors',
        eyebrow: L('مجالات أعمالنا', 'Sectors we serve'),
        heading: L('حلول تلائم\n*مختلف المشاريع*', 'Solutions for\n*every kind of project*'),
        description: L('نقدم خدماتنا للمشاريع السكنية والتجارية والإدارية، مع عناية بالتفاصيل في كل مرحلة.', 'We serve residential, commercial and office projects with care for detail at every stage.'),
        items: [
          {
            image: img('residential'),
            label: L('القطاع السكني', 'Residential'),
            title: L('فلل ومبانٍ سكنية', 'Villas & residential buildings'),
            text: L('بناء وتشطيب الفلل والعمائر السكنية بنظام تسليم مفتاح أو مراحل.', 'Turnkey or phased construction and finishing of villas and apartment buildings.'),
            link: ref('services', 'construction'),
          },
          {
            image: img('commercial'),
            label: L('القطاع التجاري', 'Commercial'),
            title: L('مبانٍ ومنشآت تجارية', 'Commercial buildings'),
            text: L('مبانٍ تجارية وإدارية بمعايير تنفيذ وجودة عالية.', 'Commercial and office buildings delivered to high standards.'),
            link: ref('services', 'management'),
          },
          {
            image: img('demolition'),
            label: L('الهدم والحفر', 'Demolition & excavation'),
            title: L('هدم وحفر وتجهيز المواقع', 'Demolition & site preparation'),
            text: L('هدم المباني، الحفر الصخري، الردم والدك ونقل المخلفات بمعداتنا.', 'Demolition, rock excavation, backfilling, compaction and debris removal with our own equipment.'),
            link: ref('services', 'demolition'),
          },
        ],
        link: url('#contact', L('ناقش مشروعك معنا', 'Discuss your project')),
      },
      {
        blockType: 'gallery',
        eyebrow: L('من مواقع العمل', 'From our sites'),
        heading: L('أعمالنا\n*على أرض الواقع*', 'Our work,\n*on the ground*'),
        description: L('صور حقيقية من مشاريع نفذها فريق مؤسسة إطلالة الحجاز للمقاولات العامة.', 'Real photos from projects delivered by the Atlalat Hijaz team.'),
        images: gallery(),
        limit: 8,
        featureFirst: true,
        link: url('/projects', L('شاهد جميع الصور', 'See all photos')),
      },
      {
        blockType: 'projectsGrid',
        eyebrow: L('أحدث مشاريعنا', 'Latest projects'),
        heading: L('أعمال نفخر\n*بتسليمها*', 'Work we are\n*proud to deliver*'),
        limit: 6,
        link: url('/projects', L('جميع المشاريع', 'All projects')),
      },
      processSection,
      { blockType: 'testimonials', eyebrow: L('آراء عملائنا', 'Client feedback'), heading: L('ثقة نعتز *بها*', 'Trust we *value*') },
      ctaSection,
      {
        blockType: 'faq',
        eyebrow: L('الأسئلة الشائعة', 'FAQ'),
        heading: L('إجابات سريعة\n*قبل أن نبدأ*', 'Quick answers\n*before we start*'),
        description: L('لم تجد إجابتك؟ تواصل معنا وسنجيب عن استفسارك.', 'Didn’t find your answer? Contact us and we’ll help.'),
        items: FAQ_ITEMS,
      },
      {
        blockType: 'postsGrid',
        eyebrow: L('من المدونة', 'From the blog'),
        heading: L('نصائح تساعدك\n*قبل أن تبني*', 'Advice to read\n*before you build*'),
        limit: 3,
        link: url('/blog', L('جميع المقالات', 'All articles')),
      },
      contactSection,
    ],
  }

  globals['site-settings'] = {
    siteName: L('مؤسسة إطلالة الحجاز للمقاولات العامة', 'Atlalat Hijaz General Contracting Est.'),
    tagline: L('نبني بثقة، وننفّذ بإتقان', 'We build with trust, deliver with precision'),
    homePage: R('pages', 'home'),
    servicesPage: R('pages', 'servicesPage'),
    projectsPage: R('pages', 'projectsPage'),
    blogPage: R('pages', 'blogPage'),
    phone: '+966551184669',
    phoneDisplay: '055 118 4669',
    whatsapp: '966551184669',
    city: L('جدة', 'Jeddah'),
    region: L('منطقة مكة المكرمة', 'Makkah Region'),
    areaServed: L('جدة ومنطقة مكة المكرمة', 'Jeddah & Makkah Region'),
    workingHours: L('السبت – الخميس، ٨ صباحًا – ٦ مساءً', 'Sat – Thu, 8:00 AM – 6:00 PM'),
    // ⚠️ Add the establishment's real official numbers in Dashboard → Site settings → Official data
    membershipNumber: '',
    commercialRegister: '',
    vatNumber: '',
    socials: [], // add the new accounts in Dashboard → Site settings → Social
    defaultTitle: L(
      'مؤسسة إطلالة الحجاز للمقاولات العامة | مقاول بناء وتشطيبات وترميم في جدة',
      'Atlalat Hijaz Contracting | Building, Finishing & Renovation in Jeddah',
    ),
    titleSuffix: L('| مؤسسة إطلالة الحجاز للمقاولات العامة', '| Atlalat Hijaz Contracting'),
    defaultDescription: L(
      'مؤسسة مقاولات سعودية مسجلة في جدة: بناء وتشييد، هدم وحفر، تشطيبات، ترميم، إدارة مشاريع وصيانة. تواصل مباشر وعرض سعر واضح.',
      'Registered Saudi contractor in Jeddah: construction, demolition, finishing, renovation, project management and maintenance.',
    ),
    primaryColor: '#0b2b55',
    accentColor: '#c0953e',
    darkColor: '#061730',
    showFloatingButtons: true,
  }

  globals['header'] = {
    topbar: { enabled: true, text: L('مؤسسة سعودية متخصصة في أعمال المقاولات', 'A Saudi establishment specialised in contracting') },
    nav: [
      url('/', L('الرئيسية', 'Home')),
      ref('pages', 'about', L('من نحن', 'About')),
      url('/services', L('خدماتنا', 'Services')),
      url('/projects', L('مشاريعنا', 'Projects')),
      url('/blog', L('المدونة', 'Insights')),
      ref('pages', 'contact', L('تواصل معنا', 'Contact')),
    ],
    cta: ref('pages', 'contact', L('اطلب عرض سعر', 'Request a quote')),
  }

  globals['footer'] = {
    about: L(
      'نبني بإتقان، ونلتزم بثقة، لنصنع معًا مشاريع تدوم. مؤسسة سعودية مسجلة متخصصة في البناء والتشطيبات والترميم وإدارة المشاريع.',
      'We build with precision and commit with integrity — creating projects that last. A registered Saudi contractor for construction, finishing, renovation and project management.',
    ),
    columns: [
      {
        title: L('روابط سريعة', 'Quick links'),
        links: [
          ref('pages', 'about', L('من نحن', 'About us')),
          url('/projects', L('مشاريعنا', 'Projects')),
          url('/blog', L('المدونة', 'Insights')),
          ref('pages', 'contact', L('تواصل معنا', 'Contact')),
          ref('pages', 'privacy', L('سياسة الخصوصية', 'Privacy policy')),
        ],
      },
      {
        title: L('خدماتنا', 'Services'),
        links: SERVICES.map((s) => ref('services', s.key, s.title)),
      },
    ],
    showOfficialData: true,
  }


  return { pages, globals }
}

/** Order matters: pages referenced by others are created first. */
export const PAGE_ORDER = ['about', 'contact', 'servicesPage', 'projectsPage', 'blogPage', 'privacy', 'home'] as const
