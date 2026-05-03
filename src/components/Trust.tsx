export default function Trust() {
  const testimonials = [
    {
      name: 'Murat K.',
      city: 'İstanbul, Kadıköy',
      rating: 5,
      text: 'Üç aylık yaz boyunca bir sinek girişi olmadı. Profiller çok sağlam, tül gergin duruyor. Montaj ekibi 40 dakikada tamamladı.',
    },
    {
      name: 'Selin A.',
      city: 'Ankara, Çankaya',
      rating: 5,
      text: 'Balkon kapısı için çift kanatlı plise siparişi verdim. Kargo 2 günde geldi, her şey kutusunda sapasağlamdı.',
    },
    {
      name: 'Emre T.',
      city: 'Almanya, München',
      rating: 5,
      text: '7 iş gününde kapıma geldi. Türkiye\'den Avrupa\'ya bu kadar hızlı geleceğini düşünmezdim. Kalitesi üst düzey.',
    },
    {
      name: 'Ayşe D.',
      city: 'İzmir, Bornova',
      rating: 5,
      text: 'Hem zip perde hem pileli sineklik aldım. İkisi de beklentimin çok üzerinde. Honeycomb perde de eklettim.',
    },
  ];

  const trustBadges = [
    { label: 'Türkiye Üretimi', sub: 'Yerli fabrikasyon', icon: '🏭' },
    { label: '2 Yıl Garanti', sub: 'Mekanik güvence', icon: '🛡️' },
    { label: 'ISO Belgeli', sub: 'Kalite yönetim sistemi', icon: '✅' },
    { label: 'Montaj Dahil', sub: '81 il servis ağı', icon: '🔧' },
    { label: 'Avrupa Teslimat', sub: '4–10 gün ekspres', icon: '✈️' },
    { label: 'Sıfır Hasar', sub: 'Demonte koruyucu ambalaj', icon: '📦' },
  ];

  return (
    <section id="guven" className="py-24 bg-white" aria-label="Güven Kanıtları">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="tag">Müşteri Deneyimleri</span>
          <h2 className="section-title mt-4">
            Gerçek Projeler, Gerçek Geri Bildirimler
          </h2>
          <p className="section-subtitle">
            Binlerce teslim edilen proje içinden derlenen değerlendirmeler. Her yorum, doğrulanmış sipariş sahibine aittir.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {testimonials.map((t) => (
            <div key={t.name} className="card bg-brand-cream border border-brand-green/10">
              <div className="flex gap-0.5 mb-3" aria-label={`${t.rating} yıldız`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#83bd81" aria-hidden="true">
                    <path d="M7 1l1.545 3.13 3.455.503-2.5 2.437.59 3.43L7 8.895l-3.09 1.605.59-3.43L2 4.633l3.455-.503L7 1z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-brand-dark leading-relaxed mb-4 italic">&quot;{t.text}&quot;</p>
              <div>
                <div className="font-bold text-brand-dark text-sm">{t.name}</div>
                <div className="text-xs text-brand-darkLight">{t.city}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {trustBadges.map((b) => (
            <div key={b.label} className="card text-center py-5 hover:border-brand-green border border-transparent transition-colors">
              <div className="text-2xl mb-2" aria-hidden="true">{b.icon}</div>
              <div className="font-bold text-brand-dark text-sm">{b.label}</div>
              <div className="text-xs text-brand-darkLight mt-0.5">{b.sub}</div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="font-bold text-brand-dark text-xl text-center mb-8">
            <a href="/" className="hover:text-brand-green transition-colors" title="Sineklik Sistemi Teknik Özellikler">
              Sineklik sistemi
            </a>{' '}
            teknik karşılaştırma tablosu
          </h3>
          <div className="overflow-x-auto rounded-2xl shadow-card">
            <table className="w-full text-sm" aria-label="Sineklik sistem karşılaştırması">
              <thead style={{ background: '#404e5e' }}>
                <tr>
                  {['Özellik', 'Sabit Sineklik', 'Rulo Sineklik', 'Pileli Sineklik (Fenetre)'].map((h) => (
                    <th key={h} className="text-left px-5 py-4 text-white font-semibold text-xs uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Açılır kapanır mı?', '❌ Hayır', '✅ Evet', '✅ Evet'],
                  ['Katlanır yapı', '❌', '❌', '✅ Akordeon'],
                  ['Mekanizma ömrü', '5–8 yıl', '3–5 yıl', '10+ yıl'],
                  ['Profil kalınlığı', 'Değişken', 'Değişken', '28 mm sabit'],
                  ['Tül materyali', 'Polyester', 'Polyester/Fiberglas', 'Premium fiberglas'],
                  ['Kargo ile teslimat', '✅', '✅', '✅ Demonte + montajlı'],
                  ['Avrupa teslimat', '❌', '❌', '✅ 4–10 gün'],
                  ['Garanti', '1 yıl', '1 yıl', '2 yıl'],
                ].map(([feat, s1, s2, s3], i) => (
                  <tr key={feat} className={i % 2 === 0 ? 'bg-white' : 'bg-brand-softGray'}>
                    <td className="px-5 py-3.5 font-semibold text-brand-dark">{feat}</td>
                    <td className="px-5 py-3.5 text-brand-darkLight">{s1}</td>
                    <td className="px-5 py-3.5 text-brand-darkLight">{s2}</td>
                    <td className="px-5 py-3.5 font-semibold text-brand-green">{s3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
