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

export default function Welcome({ i18n }: Props) {
  const c = i18n?.language === 'en' ? copy.en : copy.ar
  return (
    <div
      style={{
        marginBottom: 32,
        padding: 28,
        borderRadius: 14,
        background: 'linear-gradient(120deg,#061730,#0b2b55)',
        color: '#fff',
      }}
    >
      <h2 style={{ margin: '0 0 8px', color: '#fff' }}>{c.hello}</h2>
      <p style={{ margin: '0 0 22px', opacity: 0.85, maxWidth: 720, lineHeight: 1.7 }}>{c.intro}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>
        {c.links.map(([href, title, text]) => (
          <a
            key={href}
            href={href}
            style={{
              padding: '14px 16px',
              borderRadius: 10,
              background: 'rgba(255,255,255,.08)',
              border: '1px solid rgba(255,255,255,.14)',
              color: '#fff',
              textDecoration: 'none',
            }}
          >
            <strong style={{ display: 'block', color: '#e3c88f' }}>{title}</strong>
            <span style={{ fontSize: 13, opacity: 0.8 }}>{text}</span>
          </a>
        ))}
      </div>
      <a href="/" target="_blank" style={{ display: 'inline-block', marginTop: 18, color: '#e3c88f' }}>
        {c.view} ↗
      </a>
    </div>
  )
}
