export default function Applications() {
  const applications = [
    {
      title: 'Konut Pencereleri',
      subtitle: 'Villa & Daire',
      desc: 'PVC ve alüminyum doğrama sistemlerine uyumlu pileli sineklik, kanat tipinden bağımsız olarak montajlanır. Hafif dokunuşla açılan mekanizma, her yaştan kullanıcıya kolaylık sunar.',
      items: ['Tek kanat pencere', 'İki kanat sürme', 'Sabit cam önü'],
      bg: '#f0f7f0',
      accent: '#83bd81',
    },
    {
      title: 'Balkon Kapıları',
      subtitle: 'Geniş Açıklık',
      desc: 'Yüksekliği 2,5 metreye kadar uzanan balkon kapılarında çift kanatlı plise sineklik uygulanır. Kapı açıldığında sistem tamamen kenara çekilir; kullanım alanından hiç yer çalmaz.',
      items: ['2,5 m yükseklik uyumu', 'Çift kanat senkron', 'Alt süpürgelik uyumlu'],
      bg: '#eef2f6',
      accent: '#404e5e',
    },
    {
      title: 'Ticari Yapılar',
      subtitle: 'Ofis & Mağaza',
      desc: 'Hastane, okul, otel ve ofis projelerinde toplu sipariş avantajıyla birlikte teknik proje desteği verilir. Yangın çıkış pencerelerinde özel çerçevesiz model tercih edilmektedir.',
      items: ['Toplu proje fiyatı', 'Teknik şartname desteği', 'Hızlı kurumsal teslimat'],
      bg: '#f5f0f7',
      accent: '#5fa05d',
    },
    {
      title: 'Teras & Çatı Katı',
      subtitle: 'Zip Perde Uygulaması',
      desc: 'Teraslarda zip perde sistemi, güçlü rüzgara karşı kenar raylar üzerinde sabit kalır. Akşam yaşam alanlarını hem böcekten hem güneşten aynı anda koruyan çift işlevli bir çözümdür.',
      items: ['Rüzgar sınıfı III', 'Motorlu opsiyonel', 'Dış cephe sınıfı malzeme'],
      bg: '#f7f5f0',
      accent: '#83bd81',
    },
  ];

  return (
    <section id="uygulamalar" className="py-24 bg-brand-softGray" aria-label="Uygulama Örnekleri">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="tag">Kullanım Alanları</span>
          <h2 className="section-title mt-4">
            Her Yapı Tipine Özel{' '}
            <a href="/" className="text-brand-green hover:underline" title="Plise Perde Uygulama">
              Plise Perde
            </a>{' '}
            ve Sineklik Çözümleri
          </h2>
          <p className="section-subtitle">
            Konut projesinden hastaneye, tek dairelik siparişten 500 ünitelik toplu projeye aynı mühendislik titizliğiyle yaklaşıyoruz. Aşağıdaki uygulama alanları en sık karşılaştığımız proje türlerini özetliyor.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {applications.map((app) => (
            <article
              key={app.title}
              className="rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 bg-white"
            >
              <div className="h-3" style={{ background: app.accent }} />
              <div className="p-6">
                <span className="text-xs font-semibold px-3 py-1 rounded-full mb-3 inline-block"
                  style={{ background: `${app.accent}15`, color: app.accent }}>
                  {app.subtitle}
                </span>
                <h3 className="font-bold text-brand-dark text-lg mb-2">{app.title}</h3>
                <p className="text-sm text-brand-darkLight leading-relaxed mb-4">{app.desc}</p>
                <ul className="space-y-1.5">
                  {app.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-brand-dark font-medium">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <circle cx="7" cy="7" r="6" stroke={app.accent} strokeWidth="1.5" fill={`${app.accent}15`} />
                        <path d="M4.5 7l2 2 3-3" stroke={app.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl shadow-card p-8">
            <h3 className="font-bold text-brand-dark text-xl mb-4">
              <strong>Malzeme Kalitesi:</strong>{' '}
              <a href="/" className="text-brand-green hover:underline" title="Pileli Sineklik Malzeme">
                Pileli sineklik
              </a>{' '}
              profil ve tül özellikleri
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse" aria-label="Pileli sineklik malzeme özellikleri">
                <thead>
                  <tr className="bg-brand-softGray">
                    <th className="text-left p-3 font-semibold text-brand-dark rounded-l-lg">Bileşen</th>
                    <th className="text-left p-3 font-semibold text-brand-dark">Standart Kalite</th>
                    <th className="text-left p-3 font-semibold text-brand-dark rounded-r-lg">Fenetre Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Profil kalınlığı', '1,2 mm', '1,6 mm'],
                    ['Profil genişliği', '23 mm', '28 mm'],
                    ['Tül materyali', 'Polyester', 'Fiberglas'],
                    ['Tül göz açıklığı', '1,2 × 1,2 mm', '0,9 × 0,9 mm'],
                    ['Boya kaplama', 'Elektrostatik', 'Toz boya + UV'],
                    ['Garanti', '1 yıl', '2 yıl'],
                  ].map(([comp, std, prem], i) => (
                    <tr key={comp} className={i % 2 === 0 ? 'bg-white' : 'bg-brand-cream'}>
                      <td className="p-3 font-medium text-brand-dark">{comp}</td>
                      <td className="p-3 text-brand-darkLight">{std}</td>
                      <td className="p-3 font-semibold text-brand-green">{prem}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-card p-8">
            <h3 className="font-bold text-brand-dark text-xl mb-4">Hangi Durumda Hangi Ürün?</h3>
            <ol className="space-y-3">
              {[
                { no: '1', text: 'Dar pencere — 90 cm altı: Tek kanatlı pileli sineklik yeterlidir.' },
                { no: '2', text: 'Geniş balkon — 150 cm üzeri: Çift kanatlı plise sineklik veya zip perde önerilir.' },
                { no: '3', text: 'Çatı penceresi: Plise perde, mansart açıya göre montajlanır.' },
                { no: '4', text: 'Ofis: Jaluzi veya düet perde güneş kontrolü için idealdir.' },
                { no: '5', text: 'Teras ve dış mekan: Zip perde rüzgar sınıfı III standartını karşılar.' },
                { no: '6', text: 'Yüksek enerji tasarrufu hedefi: Honeycomb perde A++ sınıfında yer alır.' },
              ].map((item) => (
                <li key={item.no} className="flex items-start gap-3 text-sm text-brand-darkLight">
                  <span className="w-6 h-6 rounded-full bg-brand-green/15 text-brand-greenDark font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    {item.no}
                  </span>
                  {item.text}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
