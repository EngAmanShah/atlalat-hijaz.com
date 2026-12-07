/**
 * Bilingual starter content. Every `{ ar, en }` pair becomes the Arabic and
 * English value of the same field. Edit anything later from the dashboard.
 *
 * NOTE: No invented numbers, clients, projects or testimonials — add the real
 * ones from the dashboard (Projects, Testimonials, Stats section).
 */
import { rtAr, rtEn } from './lexical'

export const L = <T,>(ar: T, en: T) => ({ ar, en })

/* ── Images: the same photos used on the original website (Unsplash).
   Replace with your own project photos any time from the dashboard. ── */
export const IMAGES = {
  hero: {
    url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2200&q=80',
    alt: L('فريق العمل أثناء صب خرسانة بشة الأساسات بمضخات الخرسانة', 'Our crew pouring a raft foundation with concrete pumps'),
  },
  about: {
    url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80',
    alt: L('تسليح البشة والجدران الاستنادية في أحد مشاريع المؤسسة', 'Raft and retaining-wall reinforcement on one of our projects'),
  },
  whyUs: {
    url: 'https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&w=2200&q=80',
    alt: L('حديد تسليح لبشة الأساسات في أحد مشاريعنا', 'Raft foundation reinforcement on one of our sites'),
  },
  residential: {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    alt: L('فيلا سكنية قيد الإنشاء — مرحلة الهيكل الخرساني', 'Villa under construction — concrete frame stage'),
  },
  commercial: {
    url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=80',
    alt: L('مبنى متعدد الأدوار قيد الإنشاء خلف سياج الموقع', 'Multi-storey building under construction behind site hoarding'),
  },
  interior: {
    url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80',
    alt: L('تشطيبات داخلية لمساحة مكتبية', 'Interior fit-out of an office space'),
  },
  slide1: {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    alt: L('فيلا سكنية حديثة بواجهات زجاجية وتشطيبات فاخرة', 'Modern villa with glass facades and premium finishing'),
  },
  slide2: {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    alt: L('فيلا سكنية في مرحلة الهيكل الخرساني', 'Villa at the concrete-frame stage'),
  },
  slide3: {
    url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1600&q=80',
    alt: L('مبنى متعدد الأدوار من أعمال المؤسسة', 'Multi-storey building by Atlalat Hijaz'),
  },
  construction: {
    url: 'https://unsplash.com/photos/construction-workers-with-shovels-on-site-Un-6cY9lYpA/download?force=true&w=1800',
    alt: L('هيكل خرساني لمبنى من ثلاثة أدوار مع أعمال البلوك', 'Three-storey concrete frame with blockwork'),
  },
  demolition: {
    url: 'https://unsplash.com/photos/excavator-demolishing-a-building-with-debris-pile-pgkl6PXbKE4/download?force=true&w=1800',
    alt: L('حفارات بكسارات هيدروليكية تهدم مبنى خرسانيًا', 'Excavators with hydraulic breakers demolishing a concrete building'),
  },
  finishing: {
    url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80',
    alt: L('أعمال دهانات وتشطيبات داخلية', 'Interior painting and finishing works'),
  },
  excavation: {
    url: 'https://unsplash.com/photos/excavator-demolishing-a-building-with-debris-pile-pgkl6PXbKE4/download?force=true&w=1800',
    alt: L('حفار يهدم مبنى قديمًا ضمن أعمال الهدم', 'Excavator demolishing an old building'),
  },
  renovation: {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
    alt: L('أعمال ترميم وتجديد مبنى', 'Building renovation works'),
  },
  planning: {
    url: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1400&q=80',
    alt: L('تسليح البشة والجدران الاستنادية بعد أعمال العزل', 'Raft and retaining-wall reinforcement after waterproofing'),
  },
  maintenance: {
    url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=80',
    alt: L('فني صيانة يعمل على أنظمة المبنى', 'Technician maintaining building systems'),
  },
} as const

export type ImageKey = keyof typeof IMAGES

/* ── Services ─────────────────────────────────────────────────── */

export const SERVICES = [
  {
    key: 'construction',
    order: 1,
    icon: 'Building2',
    image: 'construction' as ImageKey,
    title: L('البناء والتشييد', 'Construction & Building'),
    slug: L('مقاولات-البناء-والتشييد', 'construction-contracting'),
    excerpt: L(
      'تنفيذ متكامل للمشاريع السكنية والتجارية في جدة، من أعمال الحفر والأساسات والهيكل الخرساني حتى التسليم النهائي.',
      'End-to-end delivery of residential and commercial projects in Jeddah — from excavation and foundations to the concrete structure and final handover.',
    ),
    meta: L(
      { title: 'مقاول بناء في جدة | البناء والتشييد — مؤسسة إطلالة الحجاز', description: 'مقاولات بناء وتشييد فلل ومبانٍ سكنية وتجارية في جدة: حفر، أساسات، هيكل خرساني، وتسليم مفتاح بمتابعة هندسية وجدول زمني واضح.' },
      { title: 'Building Contractor in Jeddah | Construction — Atlalat Hijaz', description: 'Villa, residential and commercial construction in Jeddah: excavation, foundations, concrete structure and turnkey handover with engineering supervision.' },
    ),
    content: L(
      rtAr([
        { p: 'نتولى في **مؤسسة إطلالة الحجاز للمقاولات العامة** تنفيذ مشاريع البناء والتشييد بمختلف أحجامها، بدءًا من دراسة الموقع والمخططات وحتى تسليم المبنى جاهزًا للاستخدام. نعمل وفق المخططات المعتمدة واشتراطات كود البناء السعودي، مع متابعة هندسية يومية في الموقع.' },
        { h2: 'ماذا ننفّذ؟' },
        { ul: ['الفلل والمباني السكنية', 'العمائر والمجمعات السكنية', 'المباني التجارية والإدارية', 'الملاحق والتوسعات'] },
        { h2: 'كيف نعمل؟' },
        { p: 'نبدأ بمعاينة الموقع ومراجعة المخططات، ثم نقدم عرض سعر بنطاق عمل واضح وجدول زمني مرحلي. خلال التنفيذ نوفر تقارير تقدم دورية، ونلتزم بفحص الجودة في كل مرحلة قبل الانتقال للتي تليها.' },
      ]),
      rtEn([
        { p: 'At **Atlalat Hijaz General Contracting Establishment** we deliver construction projects of every size — from site study and drawings to handing over a building ready for use. We build to approved drawings and the Saudi Building Code, with daily engineering supervision on site.' },
        { h2: 'What we build' },
        { ul: ['Villas and residential buildings', 'Apartment buildings and compounds', 'Commercial and office buildings', 'Annexes and extensions'] },
        { h2: 'How we work' },
        { p: 'We start with a site visit and drawing review, then provide a quotation with a clear scope and phased schedule. During construction we share regular progress updates and run quality checks at every stage before moving to the next.' },
      ]),
    ),
    features: [
      L('أعمال الحفر والردم والأساسات', 'Excavation, backfilling and foundations'),
      L('الهيكل الخرساني والمباني', 'Concrete structure and blockwork'),
      L('أعمال العزل المائي والحراري', 'Waterproofing and thermal insulation'),
      L('التمديدات الكهربائية والصحية', 'Electrical and plumbing installations'),
      L('التشطيب والتسليم النهائي', 'Finishing and final handover'),
    ],
    faqs: [
      {
        question: L('هل تنفذون بناء الفلل بنظام تسليم مفتاح؟', 'Do you build villas on a turnkey basis?'),
        answer: L('نعم، يمكننا تنفيذ المشروع كاملًا من الأساسات حتى التشطيب والتسليم، أو تنفيذ مرحلة محددة مثل العظم فقط حسب احتياجك.', 'Yes. We can deliver the full project from foundations to finishing and handover, or a specific phase such as the structure only.'),
      },
      {
        question: L('هل تلتزمون بالمخططات المعتمدة من البلدية؟', 'Do you follow municipality-approved drawings?'),
        answer: L('نعم، نلتزم بالمخططات المعتمدة واشتراطات الجهات المختصة، ونراجعها معك قبل البدء لتفادي أي تعديلات أثناء التنفيذ.', 'Yes. We follow approved drawings and authority requirements, and review them with you before starting to avoid changes mid-build.'),
      },
    ],
  },
  {
    key: 'demolition',
    order: 2,
    icon: 'Shovel',
    image: 'excavation' as ImageKey,
    title: L('أعمال الهدم والحفر', 'Demolition & Excavation'),
    slug: L('أعمال-الهدم-والحفر', 'demolition-excavation'),
    excerpt: L(
      'هدم وإزالة المباني وأعمال الحفر بمختلف أنواعها، مع الالتزام الكامل بمتطلبات السلامة ونطاق العمل المتفق عليه.',
      'Building demolition, removal and all types of excavation — with full compliance with safety requirements and the agreed scope.',
    ),
    meta: L(
      { title: 'هدم مباني وحفر في جدة | مؤسسة إطلالة الحجاز للمقاولات العامة', description: 'خدمات هدم وإزالة المباني وأعمال الحفر والتسوية في جدة بمعدات مناسبة واشتراطات سلامة صارمة ونقل المخلفات.' },
      { title: 'Demolition & Excavation in Jeddah | Atlalat Hijaz Contracting', description: 'Building demolition, site clearing, excavation and levelling in Jeddah with the right equipment, strict safety and debris removal.' },
    ),
    content: L(
      rtAr([
        { p: 'نُنفّذ أعمال الهدم الكلي والجزئي وإزالة المباني القديمة، إلى جانب أعمال الحفر والتسوية لتجهيز المواقع للبناء. نخطط لكل عملية مسبقًا لحماية الموقع والمجاورين وضمان سير العمل بأمان.' },
        { h2: 'السلامة أولًا' },
        { p: 'نعزل منطقة العمل، ونفصل الخدمات قبل البدء، ونستخدم المعدات المناسبة لطبيعة المبنى والتربة، مع نقل المخلفات إلى المواقع المخصصة.' },
      ]),
      rtEn([
        { p: 'We carry out full and partial demolition and removal of old buildings, together with excavation and levelling to prepare sites for construction. Every operation is planned in advance to protect the site and neighbours.' },
        { h2: 'Safety first' },
        { p: 'We cordon off the work zone, disconnect utilities before starting, use equipment suited to the structure and soil, and remove debris to designated sites.' },
      ]),
    ),
    features: [
      L('هدم كلي وجزئي للمباني', 'Full and partial demolition'),
      L('حفر وتسوية المواقع', 'Excavation and site levelling'),
      L('إزالة ونقل المخلفات', 'Debris removal and transport'),
      L('تجهيز الموقع لبدء البناء', 'Site preparation for construction'),
    ],
    faqs: [
      {
        question: L('هل تتولون نقل مخلفات الهدم؟', 'Do you handle demolition debris?'),
        answer: L('نعم، يشمل نطاق العمل عادةً إزالة المخلفات ونقلها، ويُحدد ذلك بوضوح في عرض السعر.', 'Yes. Debris removal and transport are normally part of the scope and are stated clearly in the quotation.'),
      },
    ],
  },
  {
    key: 'finishing',
    order: 3,
    icon: 'PaintRoller',
    image: 'finishing' as ImageKey,
    title: L('التشطيبات المتكاملة', 'Complete Finishing Works'),
    slug: L('تشطيبات-داخلية-وخارجية', 'finishing-works'),
    excerpt: L(
      'تشطيبات داخلية وخارجية عصرية تشمل الواجهات والأرضيات والجبس والدهانات والأعمال الخشبية بجودة تليق بمشروعك.',
      'Modern interior and exterior finishing — facades, flooring, gypsum, paint and joinery — at a quality that fits your project.',
    ),
    meta: L(
      { title: 'تشطيبات فلل وشقق في جدة | تشطيب داخلي وخارجي — Atlalat Hijaz', description: 'شركة تشطيبات في جدة: واجهات، أرضيات، جبس بورد، دهانات، وأعمال خشبية للفلل والشقق والمكاتب بجودة عالية والتزام بالموعد.' },
      { title: 'Villa & Apartment Finishing in Jeddah | Atlalat Hijaz', description: 'Finishing contractor in Jeddah: facades, flooring, gypsum, paint and joinery for villas, apartments and offices — quality work, on time.' },
    ),
    content: L(
      rtAr([
        { p: 'التشطيب هو ما يراه الجميع؛ لذلك نوليه عناية خاصة في اختيار المواد ودقة التنفيذ. نساعدك في اختيار الخامات المناسبة لميزانيتك، وننفذ الأعمال بتنسيق كامل بين جميع البنود.' },
        { h2: 'نطاق التشطيبات' },
        { ul: ['الواجهات (حجر، كلادينج، دهانات خارجية)', 'الأرضيات (بورسلان، رخام، باركيه)', 'أسقف الجبس والإضاءة', 'الدهانات الداخلية وورق الجدران', 'الأبواب والأعمال الخشبية'] },
      ]),
      rtEn([
        { p: 'Finishing is what everyone sees, so we give special care to material selection and precise execution. We help you choose materials that fit your budget and coordinate every trade on site.' },
        { h2: 'Finishing scope' },
        { ul: ['Facades (stone, cladding, exterior paint)', 'Flooring (porcelain, marble, parquet)', 'Gypsum ceilings and lighting', 'Interior paint and wallpaper', 'Doors and joinery'] },
      ]),
    ),
    features: [
      L('تشطيب الواجهات الخارجية', 'Exterior facades'),
      L('الأرضيات والسيراميك والرخام', 'Flooring, tiles and marble'),
      L('أسقف الجبس بورد والديكورات', 'Gypsum ceilings and features'),
      L('الدهانات الداخلية والخارجية', 'Interior and exterior paint'),
      L('الأبواب والأعمال الخشبية', 'Doors and joinery'),
    ],
    faqs: [
      {
        question: L('هل تساعدون في اختيار المواد؟', 'Do you help choose materials?'),
        answer: L('نعم، نقدم خيارات متعددة تناسب ميزانيتك وذوقك، ونوضح الفروقات بينها قبل اعتمادها.', 'Yes. We present several options for your budget and taste and explain the differences before you approve.'),
      },
    ],
  },
  {
    key: 'renovation',
    order: 4,
    icon: 'Sparkles',
    image: 'renovation' as ImageKey,
    title: L('الترميم والتجديد', 'Renovation & Restoration'),
    slug: L('ترميم-وتجديد-المباني', 'renovation-restoration'),
    excerpt: L(
      'إعادة تأهيل المباني ورفع كفاءتها الإنشائية والجمالية مع الحفاظ على قيمة الأصل وإطالة عمره.',
      'Rehabilitating buildings to restore their structural and aesthetic performance while protecting and extending the asset’s value.',
    ),
    meta: L(
      { title: 'ترميم فلل ومباني في جدة | الترميم والتجديد — Atlalat Hijaz', description: 'ترميم الفلل والمباني القديمة في جدة: معالجة التشققات والرطوبة، تجديد الواجهات والتشطيبات، ورفع كفاءة المبنى.' },
      { title: 'Villa & Building Renovation in Jeddah | Atlalat Hijaz', description: 'Renovation of villas and older buildings in Jeddah: crack and damp repair, facade and interior upgrades, improved building performance.' },
    ),
    content: L(
      rtAr([
        { p: 'نقيّم حالة المبنى أولًا لتحديد أسباب المشكلات لا أعراضها فقط، ثم نضع خطة ترميم واضحة بالأولويات والتكلفة. نتعامل مع التشققات والرطوبة وتلف العزل وتجديد التشطيبات والواجهات.' },
        { h2: 'متى تحتاج إلى الترميم؟' },
        { ul: ['ظهور تشققات في الجدران أو الأسقف', 'تسربات مياه أو رطوبة متكررة', 'تقادم التشطيبات والواجهات', 'الرغبة في تغيير توزيع المساحات'] },
      ]),
      rtEn([
        { p: 'We assess the building first to find the causes of problems — not only the symptoms — then set out a clear renovation plan with priorities and costs. We handle cracks, damp, failed insulation and finishing and facade upgrades.' },
        { h2: 'When do you need renovation?' },
        { ul: ['Cracks in walls or ceilings', 'Recurring leaks or damp', 'Dated finishes and facades', 'Wanting to re-plan spaces'] },
      ]),
    ),
    features: [
      L('تقييم حالة المبنى', 'Building condition assessment'),
      L('معالجة التشققات والرطوبة', 'Crack and damp repair'),
      L('تجديد العزل المائي', 'Waterproofing renewal'),
      L('تحديث الواجهات والتشطيبات', 'Facade and finishing upgrades'),
    ],
    faqs: [
      {
        question: L('هل يمكن الترميم أثناء السكن في المبنى؟', 'Can renovation happen while we live in the building?'),
        answer: L('في كثير من الحالات نعم، نقسم الأعمال إلى مراحل لتقليل الإزعاج، ونوضح ذلك في خطة التنفيذ.', 'Often yes. We phase the works to minimise disruption and set this out in the execution plan.'),
      },
    ],
  },
  {
    key: 'management',
    order: 5,
    icon: 'ClipboardCheck',
    image: 'planning' as ImageKey,
    title: L('إدارة المشاريع', 'Project Management'),
    slug: L('إدارة-المشاريع-الإنشائية', 'project-management'),
    excerpt: L(
      'تخطيط ومتابعة وضبط الجودة والتكاليف والجداول الزمنية حتى إغلاق المشروع بنجاح.',
      'Planning, monitoring and controlling quality, cost and schedule through to successful project close-out.',
    ),
    meta: L(
      { title: 'إدارة المشاريع الإنشائية في جدة | Atlalat Hijaz للمقاولات', description: 'إدارة مشاريع البناء: تخطيط، جدولة، ضبط التكاليف والجودة، وتنسيق المقاولين حتى التسليم في جدة والمملكة.' },
      { title: 'Construction Project Management in Jeddah | Atlalat Hijaz', description: 'Construction project management: planning, scheduling, cost and quality control and contractor coordination through handover.' },
    ),
    content: L(
      rtAr([
        { p: 'نمثل مصلحتك في المشروع: نخطط المراحل، ونتابع التنفيذ، ونضبط الجودة والتكلفة والجدول الزمني، وننسق بين جميع الأطراف حتى التسليم.' },
        { h2: 'ما الذي تحصل عليه؟' },
        { ul: ['خطة تنفيذ وجدول زمني مرحلي', 'تقارير تقدم دورية وواضحة', 'ضبط الجودة واستلام الأعمال', 'متابعة التكاليف والتغييرات'] },
      ]),
      rtEn([
        { p: 'We represent your interests on the project: planning phases, supervising execution, controlling quality, cost and schedule, and coordinating all parties until handover.' },
        { h2: 'What you get' },
        { ul: ['Execution plan and phased schedule', 'Clear, regular progress reports', 'Quality control and works inspection', 'Cost and change tracking'] },
      ]),
    ),
    features: [
      L('التخطيط والجدولة', 'Planning and scheduling'),
      L('ضبط الجودة والتكاليف', 'Quality and cost control'),
      L('تنسيق المقاولين والموردين', 'Contractor and supplier coordination'),
      L('تقارير تقدم دورية', 'Regular progress reporting'),
    ],
    faqs: [],
  },
  {
    key: 'maintenance',
    order: 6,
    icon: 'Wrench',
    image: 'maintenance' as ImageKey,
    title: L('الصيانة والتشغيل', 'Maintenance & Operation'),
    slug: L('صيانة-المباني-والمرافق', 'building-maintenance'),
    excerpt: L(
      'حلول صيانة وقائية وتصحيحية موثوقة للمباني والمرافق تضمن استمرارية التشغيل وتحافظ على قيمة العقار.',
      'Reliable preventive and corrective maintenance for buildings and facilities that keeps them running and protects property value.',
    ),
    meta: L(
      { title: 'صيانة مباني في جدة | صيانة وقائية وتشغيل — Atlalat Hijaz', description: 'عقود وخدمات صيانة المباني والمرافق في جدة: صيانة وقائية وتصحيحية للأعمال المدنية والكهربائية والسباكة.' },
      { title: 'Building Maintenance in Jeddah | Atlalat Hijaz Contracting', description: 'Building and facility maintenance in Jeddah: preventive and corrective maintenance for civil, electrical and plumbing works.' },
    ),
    content: L(
      rtAr([
        { p: 'نقدم خدمات صيانة دورية وطارئة للمباني السكنية والتجارية، تشمل الأعمال المدنية والكهربائية والسباكة والعزل، مع إمكانية التعاقد السنوي.' },
      ]),
      rtEn([
        { p: 'We provide scheduled and emergency maintenance for residential and commercial buildings — civil, electrical, plumbing and insulation works — with annual contract options.' },
      ]),
    ),
    features: [
      L('صيانة وقائية مجدولة', 'Scheduled preventive maintenance'),
      L('صيانة تصحيحية وطارئة', 'Corrective and emergency repairs'),
      L('أعمال الكهرباء والسباكة', 'Electrical and plumbing'),
      L('عقود صيانة سنوية', 'Annual maintenance contracts'),
    ],
    faqs: [],
  },
]

/* ── Blog posts (helpful, evergreen — good for Arabic SEO) ─────── */

export const POSTS = [
  {
    image: 'about' as ImageKey,
    daysAgo: 20,
    title: L('كيف تختار مقاول بناء موثوق في جدة؟ دليل عملي', 'How to Choose a Reliable Building Contractor in Jeddah'),
    slug: L('كيف-تختار-مقاول-بناء-موثوق-في-جدة', 'choose-reliable-building-contractor-jeddah'),
    excerpt: L(
      'اختيار المقاول هو أهم قرار في مشروعك. إليك النقاط التي تساعدك على المقارنة واختيار مقاول يحمي وقتك وميزانيتك.',
      'Choosing your contractor is the biggest decision in your project. Here is what to check to protect your time and budget.',
    ),
    content: L(
      rtAr([
        { p: 'سواء كنت تبني فيلا أو ترمم مبنى قائمًا، فإن اختيار المقاول المناسب يحدد جودة النتيجة والتزام المشروع بالوقت والميزانية. هذه أهم النقاط التي ننصح عملاءنا بمراجعتها قبل التوقيع.' },
        { h2: '١. تحقق من السجل التجاري والبيانات الرسمية' },
        { p: 'اطلب رقم السجل التجاري والرقم الضريبي وتأكد من صلاحيتهما. المنشأة المسجلة رسميًا تمنحك حماية نظامية ووضوحًا في التعامل والفواتير.' },
        { h2: '٢. اطلب عرض سعر مفصلًا' },
        { p: 'العرض الجيد يوضح نطاق العمل بندًا بندًا، والمواد المستخدمة، ومراحل الدفع المرتبطة بإنجاز فعلي. تجنب العروض المختصرة التي تترك تفاصيل مهمة مفتوحة.' },
        { h2: '٣. اسأل عن خطة التنفيذ والجدول الزمني' },
        { ul: ['كم مرحلة يمر بها المشروع؟', 'من المسؤول عن المتابعة اليومية في الموقع؟', 'كيف ستصلك تقارير التقدم؟'] },
        { h2: '٤. راجع أعمالًا سابقة' },
        { p: 'اطلب صورًا لمشاريع منفذة، وإن أمكن زُر أحدها. جودة التشطيب والتفاصيل الصغيرة تكشف الكثير عن طريقة العمل.' },
        { h2: '٥. وضوح العقد' },
        { p: 'تأكد أن العقد يتضمن نطاق العمل، والمدة، وآلية التعامل مع التعديلات، وفترة الضمان. الوضوح من البداية يمنع الخلافات لاحقًا.' },
        { quote: 'نصيحتنا: لا تختر المقاول على أساس السعر الأقل فقط؛ اختر من يقدم لك الوضوح والالتزام.' },
      ]),
      rtEn([
        { p: 'Whether you are building a villa or renovating an existing building, the right contractor determines the quality of the result and whether the project stays on time and budget. These are the points we advise clients to review before signing.' },
        { h2: '1. Verify the commercial registration' },
        { p: 'Ask for the commercial registration and VAT numbers and confirm they are valid. A formally registered establishment gives you legal protection and clear invoicing.' },
        { h2: '2. Ask for a detailed quotation' },
        { p: 'A good quotation lists the scope item by item, the materials used, and payment stages tied to real progress. Avoid short quotes that leave important details open.' },
        { h2: '3. Ask about the execution plan and schedule' },
        { ul: ['How many phases will the project have?', 'Who supervises the site day to day?', 'How will you receive progress updates?'] },
        { h2: '4. Review previous work' },
        { p: 'Ask for photos of completed projects and, if possible, visit one. Finishing quality and small details reveal a lot about how a contractor works.' },
        { h2: '5. A clear contract' },
        { p: 'Make sure the contract covers scope, duration, how changes are handled and the warranty period. Clarity at the start prevents disputes later.' },
        { quote: 'Our advice: don’t choose on the lowest price alone — choose the contractor who gives you clarity and commitment.' },
      ]),
    ),
  },
  {
    image: 'residential' as ImageKey,
    daysAgo: 12,
    title: L('مراحل بناء الفيلا من الحفر حتى التسليم', 'Villa Construction Stages: From Excavation to Handover'),
    slug: L('مراحل-بناء-الفيلا', 'villa-construction-stages'),
    excerpt: L(
      'تعرّف على المراحل الأساسية لبناء الفيلا بالترتيب، وما الذي يجب متابعته في كل مرحلة لضمان جودة التنفيذ.',
      'The main stages of building a villa in order — and what to check at each one to make sure the work is done right.',
    ),
    content: L(
      rtAr([
        { p: 'فهم مراحل البناء يساعدك على متابعة مشروعك بثقة، ومعرفة متى تكون المراجعة والاستلام ضروريين.' },
        { h2: 'المرحلة الأولى: التجهيز والحفر' },
        { p: 'تبدأ بتسوية الموقع وتحديد المحاور ثم أعمال الحفر حسب المخططات وتقرير فحص التربة.' },
        { h2: 'المرحلة الثانية: الأساسات' },
        { p: 'صب القواعد والميدات وأعمال العزل للأساسات. هذه المرحلة لا تحتمل الأخطاء، ويُنصح بمراجعتها هندسيًا قبل كل صبة.' },
        { h2: 'المرحلة الثالثة: الهيكل الخرساني (العظم)' },
        { p: 'الأعمدة والأسقف والجدران. يتم خلالها تنفيذ تمديدات الكهرباء والسباكة المخفية في الوقت الصحيح.' },
        { h2: 'المرحلة الرابعة: العزل والتمديدات' },
        { p: 'العزل المائي والحراري للأسطح، واستكمال التمديدات الكهربائية والصحية والتكييف.' },
        { h2: 'المرحلة الخامسة: التشطيبات' },
        { ul: ['اللياسة والجبس', 'الأرضيات والسيراميك', 'الدهانات والواجهات', 'الأبواب والنوافذ والإضاءة'] },
        { h2: 'المرحلة السادسة: الفحص والتسليم' },
        { p: 'فحص شامل لجميع البنود، ومعالجة الملاحظات، ثم تسليم المفتاح مع المخططات النهائية وتفاصيل الضمان.' },
      ]),
      rtEn([
        { p: 'Understanding the construction stages helps you follow your project with confidence and know when reviews and sign-offs matter.' },
        { h2: 'Stage 1: Site preparation and excavation' },
        { p: 'Levelling the site, setting out the grid lines, then excavating according to the drawings and soil report.' },
        { h2: 'Stage 2: Foundations' },
        { p: 'Footings, ground beams and foundation waterproofing. There is no room for error here — an engineering check before each pour is recommended.' },
        { h2: 'Stage 3: Concrete structure' },
        { p: 'Columns, slabs and walls — with concealed electrical and plumbing conduits placed at the right time.' },
        { h2: 'Stage 4: Insulation and MEP' },
        { p: 'Roof waterproofing and thermal insulation, plus completing electrical, plumbing and HVAC installations.' },
        { h2: 'Stage 5: Finishing' },
        { ul: ['Plaster and gypsum', 'Flooring and tiling', 'Paint and facades', 'Doors, windows and lighting'] },
        { h2: 'Stage 6: Inspection and handover' },
        { p: 'A full inspection of every item, snag fixing, then key handover with as-built drawings and warranty details.' },
      ]),
    ),
  },
  {
    image: 'renovation' as ImageKey,
    daysAgo: 5,
    title: L('متى يحتاج المبنى إلى ترميم؟ علامات لا تتجاهلها', 'When Does a Building Need Renovation? Signs Not to Ignore'),
    slug: L('متى-يحتاج-المبنى-الى-ترميم', 'when-building-needs-renovation'),
    excerpt: L(
      'التشققات والرطوبة وتقشر الدهان قد تكون إشارات مبكرة لمشكلات أكبر. تعرف على العلامات ومتى يجب التدخل.',
      'Cracks, damp and peeling paint can be early warnings of bigger problems. Learn the signs and when to act.',
    ),
    content: L(
      rtAr([
        { p: 'التدخل المبكر في الترميم يوفر الكثير من التكاليف ويحمي سلامة المبنى. هذه أبرز العلامات التي تستدعي التقييم.' },
        { h2: 'التشققات' },
        { p: 'ليست كل التشققات خطيرة، لكن التشققات المائلة أو المتسعة مع الوقت تحتاج إلى تقييم هندسي لمعرفة سببها.' },
        { h2: 'الرطوبة والتسربات' },
        { p: 'البقع وتقشر الدهان ورائحة الرطوبة غالبًا تشير إلى خلل في العزل أو التمديدات، وتجاهلها يؤثر على الحديد والخرسانة.' },
        { h2: 'تقادم التشطيبات' },
        { p: 'تجديد الواجهات والأرضيات والإضاءة يرفع قيمة العقار ويحسن تجربة السكن أو العمل فيه.' },
        { quote: 'إذا لاحظت أيًا من هذه العلامات، اطلب معاينة لتحديد السبب قبل معالجة الأعراض.' },
      ]),
      rtEn([
        { p: 'Acting early on renovation saves significant cost and protects the building. These are the main signs that call for an assessment.' },
        { h2: 'Cracks' },
        { p: 'Not every crack is serious, but diagonal cracks or cracks that widen over time need an engineering assessment to find the cause.' },
        { h2: 'Damp and leaks' },
        { p: 'Stains, peeling paint and a damp smell usually point to failed waterproofing or plumbing — ignoring them affects steel and concrete.' },
        { h2: 'Dated finishes' },
        { p: 'Renewing facades, flooring and lighting raises property value and improves the experience of living or working there.' },
        { quote: 'If you notice any of these signs, request a site visit to find the cause before treating the symptoms.' },
      ]),
    ),
  },
]

/* ── Shared section content ────────────────────────────────────── */

export const FAQ_ITEMS = [
  {
    question: L('ما أنواع المشاريع التي تنفذها مؤسسة إطلالة الحجاز للمقاولات العامة؟', 'What kinds of projects does Atlalat Hijaz deliver?'),
    answer: L(
      'ننفذ المشاريع السكنية والتجارية والإدارية، وأعمال الهدم والحفر والتشطيبات والترميم والصيانة، للأفراد والجهات.',
      'Residential, commercial and office projects, plus demolition, excavation, finishing, renovation and maintenance — for individuals and organisations.',
    ),
  },
  {
    question: L('هل تقدمون خدمة تسليم مفتاح؟', 'Do you offer turnkey delivery?'),
    answer: L(
      'نعم، ندير المشروع كاملًا من دراسة الاحتياج والتسعير حتى التنفيذ والتسليم، أو ننفذ مرحلة محددة حسب رغبتك.',
      'Yes. We manage the whole journey from needs assessment and pricing to construction and handover — or deliver a specific phase if you prefer.',
    ),
  },
  {
    question: L('كيف أحصل على عرض سعر؟', 'How do I get a quotation?'),
    answer: L(
      'أرسل تفاصيل مشروعك عبر نموذج التواصل أو واتساب، وسيتواصل معك فريقنا لترتيب المعاينة وتقديم عرض سعر واضح.',
      'Send your project details via the contact form or WhatsApp and our team will arrange a site visit and provide a clear quotation.',
    ),
  },
  {
    question: L('هل تلتزمون بجدول زمني للمشروع؟', 'Do you commit to a project schedule?'),
    answer: L(
      'نضع لكل مشروع خطة تنفيذ ومراحل تسليم واضحة، مع متابعة دورية للتقدم والجودة والتكاليف.',
      'Every project gets an execution plan with clear delivery stages and regular tracking of progress, quality and cost.',
    ),
  },
  {
    question: L('في أي المدن تعملون؟', 'Which cities do you work in?'),
    answer: L(
      'مقرنا في جدة، ونخدم المشاريع في جدة ومنطقة مكة المكرمة، ويمكن مناقشة المشاريع في مدن أخرى بالمملكة.',
      'We are based in Jeddah and serve projects across Jeddah and the Makkah Region; projects in other Saudi cities can be discussed.',
    ),
  },
  {
    question: L('هل المؤسسة مسجلة رسميًا؟', 'Is the establishment officially registered?'),
    answer: L(
      'نعم، مؤسسة إطلالة الحجاز للمقاولات العامة منشأة سعودية مسجلة بسجل تجاري ورقم ضريبي.',
      'Yes. Atlalat Hijaz is a registered Saudi establishment with a commercial registration and VAT number.',
    ),
  },
]

/* ── Work gallery: real site photos (src/seed/images/gallery/NN.jpg) ── */
export const GALLERY = [
  L('هيكل خرساني لمبنى سكني من ثلاثة أدوار', 'Three-storey residential concrete frame'),
  L('حفارات تهدم مبنى قديمًا', 'Excavators demolishing an old building'),
  L('أعمال الهيكل الإنشائي لفيلا سكنية', 'Structural works on a villa'),
  L('فريق العمل أثناء تجهيز التسليح وصب الخرسانة', 'Crew preparing rebar and pouring concrete'),
  L('هدم مبنى وإزالة الأنقاض', 'Building demolition and debris removal'),
  L('حفر صخري بالكسارات الهيدروليكية', 'Rock excavation with hydraulic breakers'),
  L('حديد تسليح لبشة الأساسات', 'Raft foundation reinforcement'),
  L('مبنى قيد الإنشاء خلف سياج الموقع', 'Building under construction behind site hoarding'),
  L('حفر خندق بجوار مبنى قيد الإنشاء', 'Trench excavation next to a building'),
  L('توريد مواد الردم إلى الموقع', 'Delivering backfill material to site'),
  L('تسليح البشة والجدران بعد العزل', 'Raft and wall reinforcement after waterproofing'),
  L('هدم مبنى بالحفار', 'Demolishing a building with an excavator'),
  L('عزل القبو بالبيتومين', 'Basement bitumen waterproofing'),
  L('تحميل مخلفات الحفر على الشاحنات', 'Loading excavated material onto trucks'),
  L('لودر صغير لأعمال التسوية', 'Skid-steer loader levelling the site'),
  L('دك التربة بالهراس', 'Soil compaction with a vibratory roller'),
]
