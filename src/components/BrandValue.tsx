export default function BrandValue() {
  const pillars = [
    {
      icon: (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#83bd81" strokeWidth="2" fill="#83bd81" fillOpacity="0.08" />
          <path d="M13 20l5 5 9-9" stroke="#83bd81" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: 'Türkiye Üretimi Güvencesi',
      body: 'Her profil, her vida ve her rulo Gebze fabrikamızda Türkiye standartlarında üretilir. Yurt dışı kaynaklı ham malzeme kullanmıyoruz; yerli tedarik zinciriyle hem kaliteyi hem teslimat hızını kontrol altında tutuyoruz.',
    },
    {
      icon: (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#404e5e" strokeWidth="2" fill="#404e5e" fillOpacity="0.08" />
          <path d="M20 11v9l5 3" stroke="#404e5e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="20" cy="20" r="8" stroke="#404e5e" strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>
      ),
      title: '48 Saat Üretim & Sevkiyat',
      body: 'Sipariş onayının ardından 48 saat içinde üretim tamamlanır, anlaşmalı kargo ağıyla Türkiye\'nin 81 iline demonte ve paketli olarak teslim edilir. Montaj randevusu sipariş aşamasında alınır.',
    },
    {
      icon: (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#83bd81" strokeWidth="2" fill="#83bd81" fillOpacity="0.08" />
          <path d="M14 26l12-12M18 14l-4 4 4 4M22 22l4-4-4-4" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: 'Demonte Ambalaj, Sıfır Hasar',
      body: 'Ürünler müşteri adresine ayrı parçalar hâlinde, köpük ve karton tabakalı özel koruyucu ambalajla teslim edilir. Demonte teslimat sayesinde kargo hasarı oranı sıfırın altına inmiş durumda.',
    },
    {
      icon: (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#404e5e" strokeWidth="2" fill="#404e5e" fillOpacity="0.08" />
          <path d="M15 28V18l5-7 5 7v10" stroke="#404e5e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="17" y="22" width="6" height="6" rx="1" stroke="#404e5e" strokeWidth="1.5" />
        </svg>
      ),
      title: 'Ölçüye Özel Üretim',
      body: 'Standart beden yoktur. Her sipariş, müşterinin ilettiği mm hassasiyetindeki ölçüye göre CNC kesimli profillerle imal edilir. Satın aldığınız ürün, pencerenizin DNA\'sına göre doğar.',
    },
    {
      icon: (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#83bd81" strokeWidth="2" fill="#83bd81" fillOpacity="0.08" />
          <path d="M20 13a7 7 0 100 14 7 7 0 000-14z" stroke="#83bd81" strokeWidth="2" />
          <path d="M20 16v4l3 2" stroke="#83bd81" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
      title: '2 Yıl Mekanik Garanti',
      body: 'Ray sistemi, ip mekanizması ve profil bütünlüğü üzerinde 2 yıl tam garanti verilir. Garanti kapsamı yalnızca kağıt üzerinde değil; servis ekibi yerinde müdahale eder.',
    },
    {
      icon: (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="18" stroke="#404e5e" strokeWidth="2" fill="#404e5e" fillOpacity="0.08" />
          <path d="M14 20h12M20 14l6 6-6 6" stroke="#404e5e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: 'Avrupa\'ya Sınır Tanımayan Lojistik',
      body: 'Almanya, Hollanda, Fransa, Belçika ve daha 20 Avrupa ülkesine 4–10 iş günü içinde adrese teslim yapılır. Gümrük belgelemeleri ve ihracat evrakları tarafımızca hazırlanır.',
    },
  ];

  return (
    <section id="marka" className="py-24 bg-brand-softGray" aria-label="Marka Değeri">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center mb-16">
          <div>
            <span className="tag">Neden Fenetre Systems?</span>
            <h2 className="section-title mt-4">
              <a href="/" className="hover:text-brand-green transition-colors" title="Sineklik Firmaları">
                Sineklik firmaları
              </a>{' '}
              arasında fark yaratan altı temel ilke
            </h2>
            <p className="section-subtitle">
              Bir sineklik sistemi satın almak yalnızca tel veya profil satın almak değildir. Pencerenizin her mevsim güvenle çalışmasını garantileyen bir mühendislik kararıdır. Fenetre Systems bu kararın arkasında duruyor.
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-card">
                <span className="text-3xl font-bold text-brand-green">10+</span>
                <span className="text-sm text-brand-dark font-medium">Yıllık sektörel birikim ve sahada kazanılmış deneyim</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-card">
                <span className="text-3xl font-bold text-brand-dark">81</span>
                <span className="text-sm text-brand-dark font-medium">Türkiye geneli aktif montaj ve servis noktası</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-card">
                <span className="text-3xl font-bold text-brand-green">25+</span>
                <span className="text-sm text-brand-dark font-medium">Avrupa ülkesine doğrudan ihracat ağı</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              className="rounded-3xl p-8 shadow-card-hover"
              style={{ background: 'linear-gradient(135deg, #404e5e 0%, #536070 100%)' }}
            >
              <p className="text-white text-lg font-semibold leading-relaxed mb-6">
                &quot;Pileli sineklik üretiminde kullandığımız fiberglas tül, standart polyester tüle kıyasla{' '}
                <strong className="text-brand-green">3 kat daha uzun ömürlüdür.</strong> Isı genleşmesine karşı boyutsallığını korur; güneşin morötesi etkisiyle sararma ve kırılma yaşanmaz.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-green flex items-center justify-center font-bold text-white text-sm">FS</div>
                <div>
                  <div className="text-white font-bold text-sm">Fenetre Systems</div>
                  <div className="text-gray-400 text-xs">Ar-Ge &amp; Üretim Birimi</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((p) => (
            <div key={p.title} className="card bg-white group hover:border-brand-green border border-transparent transition-colors duration-300">
              <div className="w-10 h-10 mb-4">{p.icon}</div>
              <h3 className="font-bold text-brand-dark text-base mb-2">{p.title}</h3>
              <p className="text-sm text-brand-darkLight leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
