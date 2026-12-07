type Props = { i18n?: { language?: string }; user?: { name?: string | null; email?: string } }

const copy = {
  ar: {
    hello: 'أهلًا بك في لوحة تحكم الموقع',
    intro:
      'كل ما يظهر في الموقع يُدار من هنا. لتعديل النسخة الإنجليزية، اختر "English" من قائمة اللغة أعلى أي صفحة تحرير.',
    links: [
      ['/admin/collections/leads', 'طلبات العملاء', 'تابع الطلبات الواردة من الموقع'],
      ['/admin/collections/pages', 'الصفحات', 'الرئيسية، من نحن، تواصل معنا...'],
      ['/admin/collections/services', 'الخدمات', 'أضف أو عدّل الخدمات وصفحاتها'],
      ['/admin/collections/projects', 'المشاريع', 'أضف صور ومشاريع منجزة'],
      ['/admin/collections/posts', 'المدونة', 'مقالات تقوّي ظهورك في Google'],
      ['/admin/globals/site-settings', 'الإعدادات', 'التواصل، السيو، الألوان'],
    ],
    view: 'عرض الموقع',
  },
  en: {
    hello: 'Welcome to the website dashboard',
    intro:
      'Everything on the website is managed here. To edit English content, switch the locale to “English” at the top of any edit screen.',
    links: [
      ['/admin/collections/leads', 'Leads', 'Follow up on website enquiries'],
      ['/admin/collections/pages', 'Pages', 'Home, About, Contact…'],
      ['/admin/collections/services', 'Services', 'Add or edit services and their pages'],
      ['/admin/collections/projects', 'Projects', 'Publish completed projects'],
      ['/admin/collections/posts', 'Blog', 'Articles that grow your Google reach'],
      ['/admin/globals/site-settings', 'Settings', 'Contact, SEO, colours'],
    ],
    view: 'View website',
  },
}

/** Dashboard welcome card — styled in (payload)/custom.scss so it adapts to phones. */
export default function Welcome({ i18n }: Props) {
  const c = i18n?.language === 'en' ? copy.en : copy.ar
  return (
    <div className="ahWelcome">
      <h2 className="ahWelcome__title">{c.hello}</h2>
      <p className="ahWelcome__intro">{c.intro}</p>
      <div className="ahWelcome__grid">
        {c.links.map(([href, title, text]) => (
          <a key={href} href={href} className="ahWelcome__link">
            <strong>{title}</strong>
            <span>{text}</span>
          </a>
        ))}
      </div>
      <a href="/" target="_blank" className="ahWelcome__site">
        {c.view} ↗
      </a>
    </div>
  )
}
