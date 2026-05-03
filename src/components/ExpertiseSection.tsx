export default function ExpertiseSection() {
  return (
    <section id="uzmanlik" className="py-24 bg-white" aria-label="Deneyim ve Uzmanlık">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <span className="tag">Sektörel Birikim</span>
            <h2 className="section-title mt-4">
              <a href="/" className="hover:text-brand-green transition-colors" title="Pencere Sinekliği Uzmanlığı">
                Pencere sinekliği
              </a>{' '}
              üretiminde kazanılan{' '}
              <strong>10 yılın</strong> ağırlığı
            </h2>
            <p className="mt-5 text-brand-darkLight leading-relaxed">
              Kocaeli Gebze&apos;deki fabrikamız, 2013 yılından bu yana alüminyum profil kesim, tül germe ve mekanik montaj konularında üretim yapıyor. Bu süreçte yalnızca Türkiye&apos;ye değil; Almanya, Hollanda ve Avusturya başta olmak üzere Avrupa pazarına da ihracat gerçekleştirdik.
            </p>
            <p className="mt-4 text-brand-darkLight leading-relaxed">
              Sahada edinilen her hata kayıt altına alınır. Hangi ray kanalında iplik kopuğu olduğu, hangi profil batchinde tolerans sorunu yaşandığı, hangi bölgede montaj şikâyeti geldiği veri olarak işlenir. Bu nedenle tasarım değişiklikleri teori değil; gerçek kullanım verisine dayanır.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5">
              {[
                { label: 'Üretim Kapasitesi', val: '500+', sub: 'Aylık üretim adedi' },
                { label: 'Aktif Bayi', val: '40+', sub: 'Türkiye geneli' },
                { label: 'İhracat Ülkesi', val: '25+', sub: 'Avrupa hedef pazar' },
                { label: 'Müşteri Memnuniyeti', val: '98%', sub: 'Doğrulanmış geri bildirim' },
              ].map((s) => (
                <div key={s.label} className="card bg-brand-softGray">
                  <div className="text-2xl font-bold text-brand-green mb-1">{s.val}</div>
                  <div className="font-semibold text-brand-dark text-sm">{s.label}</div>
                  <div className="text-xs text-brand-darkLight mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-card p-6 border-l-4 border-brand-green">
              <h3 className="font-bold text-brand-dark text-base mb-3">
                <a href="/" className="hover:text-brand-green transition-colors" title="Alüminyum Sineklik Profil">
                  Alüminyum profil
                </a>{' '}
                seçiminin doğru yapılması neden kritik?
              </h3>
              <p className="text-sm text-brand-darkLight leading-relaxed">
                Piyasada yaygın kullanılan 1,2 mm et kalınlığındaki profiller, 3–4 yılda çerçeve düzlemini kaybeder ve tül gevşer. Fenetre Systems&apos;ın tercih ettiği 1,6 mm profil; yük altında şekil değişikliği yaşamaz. Açıklık ne kadar büyükse bu fark o kadar belirginleşir.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-card p-6 border-l-4 border-brand-dark">
              <h3 className="font-bold text-brand-dark text-base mb-3">Fiberglas tülün polyester tüle üstünlüğü</h3>
              <p className="text-sm text-brand-darkLight leading-relaxed mb-3">
                Polyester tül, UV ışınımıyla 2–3 yılda sararır ve iplik arası açıklıklar genişler; böcek geçişine zemin hazırlar. Fiberglas tül ise ısıya boyutsallığını korur, renge renk sabit kalır ve göz açıklığı değişmez.
              </p>
              <ul className="space-y-1.5">
                {[
                  'UV stabilitesi: 10+ yıl renk sabitliği',
                  'Isı genleşme katsayısı: Alüminyuma yakın',
                  'Göz açıklığı: 0,9 × 0,9 mm — sivrisineği engeller',
                  'Ağırlık: Polyesterden %15 hafif',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-brand-dark">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-card p-6 border-l-4 border-brand-green">
              <h3 className="font-bold text-brand-dark text-base mb-3">Ray sistemi ve ip mekanizması</h3>
              <p className="text-sm text-brand-darkLight leading-relaxed">
                Pileli sineklik açılırken ip sistemi, tülü eşit gerilimde katlar; kapanırken kenara toplanır. Aralarında tek fark olan şudur: kaliteli ip halatın uzun süre elastikiyetini koruması. Fenetre&apos;nin tercihi Avusturya menşeli polyamid halat; UV ve neme karşı dayanımı standart taşıyıcı iplere göre iki katıdır.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
