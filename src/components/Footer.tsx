export default function Footer() {
  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/FenetreSystems/',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/fenetresystems/',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: 'Twitter / X',
      href: 'https://x.com/FenetreSystems',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/fenetresystems/',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      name: 'Pinterest',
      href: 'https://tr.pinterest.com/fenetresystems/',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@FenetreSystems',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
          <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
        </svg>
      ),
    },
  ];

  const internalLinks = [
    { label: 'Pileli Sineklik', href: '/' },
    { label: 'Plise Sineklik', href: '/' },
    { label: 'Sineklik Firmaları', href: '/' },
    { label: 'Plise Perde', href: '/' },
    { label: 'Jaluzi Perde', href: '/' },
    { label: 'Honeycomb Perde', href: '/' },
    { label: 'Zip Perde', href: '/' },
    { label: 'Akordeon Sineklik', href: '/' },
    { label: 'Düet Perde', href: '/' },
    { label: 'Sineklik Montaj', href: '/' },
  ];

  return (
    <footer className="bg-white border-t border-gray-100" aria-label="Sayfa Altı – Fenetre Systems">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="/" className="flex items-center gap-2.5 mb-4" aria-label="Fenetre Systems Ana Sayfa">
              <span className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: '#83bd81' }}>
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="18" height="18" rx="3" stroke="white" strokeWidth="2" />
                  <path d="M6 11h10M6 7h10M6 15h6" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
              <div>
                <span className="font-bold text-brand-dark text-base leading-tight block">Pileli Sineklik</span>
                <span className="text-xs text-brand-green font-medium leading-none">Fenetre Systems</span>
              </div>
            </a>
            <p className="text-sm text-brand-darkLight leading-relaxed mb-5">
              Türkiye&apos;nin öncü pileli sineklik üreticisi. Gebze merkez fabrikamızdan 81 ile montajlı, Avrupa&apos;ya hızlı teslimat.
            </p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-brand-softGray hover:bg-brand-green hover:text-white text-brand-dark flex items-center justify-center transition-all duration-200"
                  aria-label={s.name}
                  title={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-brand-dark text-sm mb-5">Ürünler</h3>
            <ul className="space-y-2">
              {[
                'Pileli Sineklik',
                'Plise Sineklik',
                'Plise Perde',
                'Jaluzi Perde',
                'Düet Perde',
                'Honeycomb Perde',
                'Zip Perde',
              ].map((p) => (
                <li key={p}>
                  <a href="/" className="text-sm text-brand-darkLight hover:text-brand-green transition-colors" title={p}>
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-brand-dark text-sm mb-5">Hızlı Erişim</h3>
            <ul className="space-y-2">
              {[
                { label: 'Ürünlerimiz', href: '#urunler' },
                { label: 'Neden Biz?', href: '#marka' },
                { label: 'Nasıl Çalışır?', href: '#surec' },
                { label: 'Uygulama Alanları', href: '#uygulamalar' },
                { label: 'Güven & Referanslar', href: '#guven' },
                { label: 'Hizmet Bölgeleri', href: '#bolgeler' },
                { label: 'SSS', href: '#sss' },
                { label: 'Bayilik', href: 'https://wa.me/905403363873?text=Bayilik' },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-brand-darkLight hover:text-brand-green transition-colors" title={l.label}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-brand-dark text-sm mb-5">İletişim</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+905403363873" className="flex items-center gap-2 text-sm text-brand-darkLight hover:text-brand-green transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 11.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.1a16 16 0 006 6l.46-.46a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  +90 540 336 38 73
                </a>
              </li>
              <li>
                <a href="mailto:info@fenetresystems.com" className="flex items-center gap-2 text-sm text-brand-darkLight hover:text-brand-green transition-colors">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  info@fenetresystems.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-brand-darkLight">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 flex-shrink-0" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Cumhuriyet Mah. 2233 Sok. No:4/A Gebze / Kocaeli</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8">
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-brand-darkLight mb-3 uppercase tracking-wide">Site İç Bağlantıları</h3>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {internalLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="text-xs text-brand-darkLight hover:text-brand-green transition-colors"
                  title={l.label}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-xs text-brand-darkLight">
              © {new Date().getFullYear()} Pileli Sineklik – Tüm hakları saklıdır. Üretici:{' '}
              <a
                href="https://www.fenetresystems.com"
                target="_blank"
                rel="dofollow"
                className="font-semibold text-brand-green hover:underline"
                title="Fenetre Systems Resmi Web Sitesi"
              >
                Fenetre Systems
              </a>
            </p>
            <p className="text-xs text-brand-darkLight">
              pilelisineklik.com.tr — Gebze / Kocaeli, Türkiye
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
