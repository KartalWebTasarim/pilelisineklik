export default function Process() {
  const steps = [
    {
      step: '01',
      title: 'Ücretsiz Ölçüm ve Keşif',
      body: 'WhatsApp veya telefon üzerinden ulaştığınızda teknik ekibimiz önce pencerenizin tipini sorar. Sonrasında bölgenizdeki montaj uzmanı randevu alarak yerinde ölçüm yapar. Hiçbir aşamada ön ödeme talep edilmez.',
      icon: (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" stroke="#83bd81" strokeWidth="2" fill="#83bd81" fillOpacity="0.08" />
          <path d="M10 22l4-10 4 10M12 18h4" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      step: '02',
      title: 'Tasarım ve Onay',
      body: 'Ölçüler fabrikaya iletilir. Renk, profil tipi ve tül türü seçenekleri dijital katalogla sunulur. Onay vermeden üretim başlamaz. Bu aşamada değişiklik hakkınız var.',
      icon: (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" stroke="#404e5e" strokeWidth="2" fill="#404e5e" fillOpacity="0.08" />
          <rect x="11" y="9" width="10" height="14" rx="2" stroke="#404e5e" strokeWidth="2" />
          <path d="M13 13h6M13 16h4" stroke="#404e5e" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      step: '03',
      title: 'CNC Üretim – 48 Saat',
      body: 'Gebze fabrikamızdaki CNC kesim hatlarında profilleriniz mm hassasiyetiyle kesilir. Tül gerilim testi, çerçeve düzlemsellik kontrolü ve mekanik hareket testi üç ayrı aşamada yapılır.',
      icon: (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" stroke="#83bd81" strokeWidth="2" fill="#83bd81" fillOpacity="0.08" />
          <path d="M10 22V16l6-8 6 8v6" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 22v-4h6v4" stroke="#83bd81" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      step: '04',
      title: 'Güvenli Paketleme',
      body: 'Demonte hâldeki parçalar; köpük şerit, streç ve çift kartonla katmanlı ambalajlanır. Her paket içine montaj kılavuzu, vida seti ve profil ek parçaları yerleştirilir.',
      icon: (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" stroke="#404e5e" strokeWidth="2" fill="#404e5e" fillOpacity="0.08" />
          <rect x="9" y="12" width="14" height="10" rx="2" stroke="#404e5e" strokeWidth="2" />
          <path d="M13 12V10a3 3 0 016 0v2" stroke="#404e5e" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      step: '05',
      title: 'Hızlı Teslimat',
      body: 'Türkiye için anlaşmalı kargo ile 1–3 iş günü içinde adres teslim gerçekleşir. Avrupa ülkeleri için uluslararası ekspres lojistik ağımızla 4–10 gün içinde kapınıza ulaşır. Takip kodu anında paylaşılır.',
      icon: (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" stroke="#83bd81" strokeWidth="2" fill="#83bd81" fillOpacity="0.08" />
          <path d="M8 19h10l4-8H10" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="22" r="1.5" stroke="#83bd81" strokeWidth="1.5" />
          <circle cx="20" cy="22" r="1.5" stroke="#83bd81" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      step: '06',
      title: 'Profesyonel Montaj',
      body: 'Kargo tesliminin ardından bölge montaj ekibi sizinle iletişime geçer. Ortalama 30–45 dakika süren montaj işlemi tamamlanır, sistem çalıştırılır ve kullanım teslimi yapılır. Garanti belgesi yerinde imzalanır.',
      icon: (
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" stroke="#404e5e" strokeWidth="2" fill="#404e5e" fillOpacity="0.08" />
          <path d="M11 21l2-2 6-6-2-2-6 6-2 2 2 2z" stroke="#404e5e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M19 11l2 2" stroke="#404e5e" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <section id="surec" className="py-24 bg-white" aria-label="Nasıl Çalışır – Süreç">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="tag">Sipariş Süreci</span>
          <h2 className="section-title mt-4">
            Ölçümden Montaja 6 Adımda{' '}
            <a href="/" className="text-brand-green hover:underline" title="Pileli Sineklik Montaj">
              Pileli Sineklik
            </a>
          </h2>
          <p className="section-subtitle">
            Sipariş deneyimini mümkün olduğunca sade tutmak tasarımımızın bir parçası. Her adım belgelenmiş, her aşamada müşteri bilgilendirilir.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-brand-green via-brand-dark to-brand-green opacity-20" aria-hidden="true" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <div key={s.step} className="card relative group">
                <div className="absolute top-4 right-4 text-4xl font-bold opacity-5 text-brand-dark select-none">{s.step}</div>
                <div className="flex items-start gap-4 mb-3">
                  <div className="w-8 h-8 flex-shrink-0">{s.icon}</div>
                  <span className="text-xs font-bold text-brand-green bg-brand-green/10 px-2.5 py-1 rounded-full">Adım {i + 1}</span>
                </div>
                <h3 className="font-bold text-brand-dark text-base mb-2">{s.title}</h3>
                <p className="text-sm text-brand-darkLight leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 rounded-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #83bd81 0%, #5fa05d 100%)' }}>
          <div className="px-8 py-10 md:px-14 md:py-12 grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-white mb-3">Hemen Teklif Alın — Tamamen Ücretsiz</h3>
              <p className="text-white/85 text-sm leading-relaxed">
                Pencere adedini ve açıklık ölçülerini WhatsApp üzerinden paylaşın; 30 dakika içinde fiyat teklifi hazır. Montaj bölgenize bakılmaksızın Türkiye genelinde geçerlidir.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20pileli%20sineklik%20i%C3%A7in%20teklif%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white text-brand-greenDark font-bold px-6 py-3.5 rounded-full hover:bg-brand-cream transition-colors shadow-green"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp ile Teklif Al
              </a>
              <a
                href="tel:+905403363873"
                className="inline-flex items-center justify-center gap-2 bg-white/15 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/25 transition-colors border border-white/30"
              >
                Hemen Ara: 0540 336 38 73
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
