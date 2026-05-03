'use client';

const products = [
  {
    id: 'pileli-sineklik',
    name: 'Pileli Sineklik',
    slug: 'pileli-sineklik',
    tag: 'En Çok Tercih',
    color: '#83bd81',
    desc: 'Akordeon katlama sistemiyle çalışan pileli sineklik, geniş pencere ve kapı açıklıklarında tam bağımsız hareket sunar. Alüminyum profil üzerinde kaymayan tül yapısı, uzun kullanım ömrü sağlar.',
    features: ['28 mm alüminyum profil', 'Çift yönlü açılış', 'Sessiz hareket mekanizması', 'Özel ölçüye üretim'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#83bd81" fillOpacity="0.12" />
        <rect x="4" y="4" width="40" height="40" rx="6" stroke="#83bd81" strokeWidth="2" />
        {[10, 16, 22, 28, 34, 40].map((x, i) => (
          <line key={i} x1={x} y1="4" x2={x} y2="44" stroke="#83bd81" strokeWidth="1.2" opacity="0.5" />
        ))}
        <rect x="4" y="4" width="40" height="5" rx="3" fill="#404e5e" />
        <rect x="4" y="39" width="40" height="5" rx="3" fill="#404e5e" />
        <rect x="22" y="4" width="4" height="40" rx="2" fill="#83bd81" />
      </svg>
    ),
  },
  {
    id: 'plise-sineklik',
    name: 'Plise Sineklik',
    slug: 'plise-sineklik',
    tag: 'Kapı & Pencere',
    color: '#5fa05d',
    desc: 'Yatay kayan plise sineklik; balkon kapıları ve geniş sürme sistemler için üretilir. İp ve makara mekanizmasıyla pürüzsüz hareket eder. Tek veya çift kanat seçeneğiyle her açıklığa uyar.',
    features: ['İp-makara sistemi', 'Tek/çift kanat', 'Balkon uyumlu', 'UV dayanımlı tül'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#5fa05d" fillOpacity="0.12" />
        <rect x="4" y="4" width="40" height="40" rx="6" stroke="#5fa05d" strokeWidth="2" />
        <rect x="4" y="4" width="20" height="40" rx="3" fill="#5fa05d" fillOpacity="0.08" stroke="#5fa05d" strokeWidth="1.5" />
        {[8, 12, 16, 20].map((x, i) => (
          <line key={i} x1={x} y1="6" x2={x} y2="42" stroke="#5fa05d" strokeWidth="1" opacity="0.5" />
        ))}
        <circle cx="22" cy="24" r="3" fill="#404e5e" />
      </svg>
    ),
  },
  {
    id: 'plise-perde',
    name: 'Plise Perde',
    slug: 'plise-perde',
    tag: 'Işık Kontrolü',
    color: '#404e5e',
    desc: 'Pileli kumaş yapısıyla çatı pencereleri ve mansart açıklıklara özel üretilen plise perde, ışığı yumuşatır. Işık geçirgen ile karartma kumaş seçenekleri mevcuttur.',
    features: ['Çatı pencere uyumlu', 'Karartma seçeneği', 'Plise kumaş yapısı', '50+ renk seçeneği'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#404e5e" fillOpacity="0.1" />
        <rect x="4" y="4" width="40" height="40" rx="6" stroke="#404e5e" strokeWidth="2" />
        {[10, 16, 22, 28, 34].map((y, i) => (
          <rect key={i} x="8" y={y} width="32" height="4" rx="2" fill="#404e5e" fillOpacity={0.15 + i * 0.06} />
        ))}
        <circle cx="24" cy="8" r="2" fill="#404e5e" />
      </svg>
    ),
  },
  {
    id: 'jaluzi-perde',
    name: 'Jaluzi Perde',
    slug: 'jaluzi-perde',
    tag: 'Klasik & Modern',
    color: '#83bd81',
    desc: 'Alüminyum lamelli yapısıyla güneş açısını milimetrik ayarlayan jaluzi perde, ofis ve konutlarda hem ısı hem görsel konfor sağlar. 16–25–35–50 mm lamel genişliğiyle mevcuttur.',
    features: ['16–50 mm lamel', 'Açı ayarlı kontrol', 'Alüminyum lamel', 'Motorlu seçenek'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#83bd81" fillOpacity="0.1" />
        <rect x="4" y="4" width="40" height="40" rx="6" stroke="#83bd81" strokeWidth="2" />
        {[12, 18, 24, 30, 36].map((y, i) => (
          <rect key={i} x="8" y={y} width="32" height="3" rx="1.5" fill="#83bd81" fillOpacity={0.6} />
        ))}
        <line x1="24" y1="4" x2="24" y2="44" stroke="#83bd81" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    id: 'duet-perde',
    name: 'Düet Perde',
    slug: 'duet-perde',
    tag: 'İki Katmanlı',
    color: '#5fa05d',
    desc: 'Tek kumaşta hem opak hem transparan şeritler barındıran düet perde, güneş kontrolünü mükemmelleştirir. Opak şerit öne getirilince karartma modu, transparan şerit öne getirilince difüz ışık modu aktif olur.',
    features: ['Çift katmanlı kumaş', 'Kolay geçiş modu', 'Gün ışığı difüzörü', 'Zincir akülü sistem'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#5fa05d" fillOpacity="0.1" />
        <rect x="4" y="4" width="40" height="40" rx="6" stroke="#5fa05d" strokeWidth="2" />
        {[10, 18, 26, 34].map((y, i) => (
          <g key={i}>
            <rect x="8" y={y} width="32" height="4" rx="2" fill="#5fa05d" fillOpacity="0.5" />
            <rect x="8" y={y + 4} width="32" height="4" rx="2" fill="#5fa05d" fillOpacity="0.2" />
          </g>
        ))}
      </svg>
    ),
  },
  {
    id: 'honeycomb-perde',
    name: 'Honeycomb Perde',
    slug: 'honeycomb-perde',
    tag: 'Isı Yalıtımlı',
    color: '#404e5e',
    desc: 'Bal peteği hücre yapısıyla oluşturulan honeycomb perde, içinde hava hapsettirir. Bu sayede hem ısı yalıtımı hem akustik denge sağlar. Enerji tasarrufu hesaplanabilir düzeyde olup A++ sınıfı binalara uygundur.',
    features: ['Bal peteği hücre', 'Isı yalıtımlı yapı', 'Ses emici özellik', 'A++ yapı uyumlu'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#404e5e" fillOpacity="0.1" />
        <rect x="4" y="4" width="40" height="40" rx="6" stroke="#404e5e" strokeWidth="2" />
        {[[14, 10], [28, 10], [7, 22], [21, 22], [35, 22], [14, 34], [28, 34]].map(([cx, cy], i) => (
          <polygon key={i}
            points={`${cx},${cy - 6} ${cx + 5},${cy - 3} ${cx + 5},${cy + 3} ${cx},${cy + 6} ${cx - 5},${cy + 3} ${cx - 5},${cy - 3}`}
            stroke="#404e5e" strokeWidth="1.5" fill="none" opacity="0.6"
          />
        ))}
      </svg>
    ),
  },
  {
    id: 'zip-perde',
    name: 'Zip Perde',
    slug: 'zip-perde',
    tag: 'Dış Cephe',
    color: '#83bd81',
    desc: 'Kenar raylara zip sistemiyle kilitlenip açılan bu perde, rüzgar yükü altında bile titreşmez. Güçlü güneş, yağmur ve kum fırtınasına karşı koruma sağlar. Otel teras, kafe ve villa projelerinde sıklıkla uygulanır.',
    features: ['Kenar zip kilidi', 'Rüzgar dirençli', 'Motorlu seçenek', 'Dış cephe sınıfı'],
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#83bd81" fillOpacity="0.1" />
        <rect x="4" y="4" width="40" height="40" rx="6" stroke="#83bd81" strokeWidth="2" />
        <rect x="8" y="4" width="4" height="40" rx="2" fill="#404e5e" />
        <rect x="36" y="4" width="4" height="40" rx="2" fill="#404e5e" />
        {[10, 16, 22, 28, 34].map((y, i) => (
          <rect key={i} x="12" y={y} width="24" height="3.5" rx="1.5" fill="#83bd81" fillOpacity="0.6" />
        ))}
        {[10, 16, 22, 28, 34].map((y, i) => (
          <g key={i}>
            <circle cx="12" cy={y + 1.75} r="1.5" fill="#404e5e" />
            <circle cx="36" cy={y + 1.75} r="1.5" fill="#404e5e" />
          </g>
        ))}
      </svg>
    ),
  },
];

export default function Products() {
  return (
    <section id="urunler" className="py-24 bg-white" aria-label="Ürünlerimiz">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="tag">Ürün Ailemiz</span>
          <h2 className="section-title mt-4">
            Pencereden Teras Kapısına,{' '}
            <a href="/" className="text-brand-green hover:underline" title="Sineklik Sistemleri">
              Sineklik
            </a>{' '}
            ve Perde Çözümleri
          </h2>
          <p className="section-subtitle">
            Fenetre Systems; konuttan kurumsal projeye, tek pencereden çok katlı yapıya kadar{' '}
            <strong>yedi farklı ürün ailesiyle</strong> yaşam alanlarını yeniden tanımlıyor. Her sistem, ölçüye özel üretilip montajlı teslim edilir.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => (
            <article
              key={p.id}
              className="card group hover:-translate-y-1 cursor-pointer border border-transparent hover:border-brand-green/20"
              aria-label={p.name}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14">{p.icon}</div>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{ background: `${p.color}18`, color: p.color }}
                >
                  {p.tag}
                </span>
              </div>
              <h3 className="font-bold text-brand-dark text-lg mb-2">
                <a href="/" className="hover:text-brand-green transition-colors" title={p.name}>
                  {p.name}
                </a>
              </h3>
              <p className="text-sm text-brand-darkLight leading-relaxed mb-4">{p.desc}</p>
              <ul className="space-y-1.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-brand-dark font-medium">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.color }} />
                    {f}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20%C3%BCr%C3%BCnler%20hakk%C4%B1nda%20fiyat%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Tüm Ürünler İçin Fiyat Al
          </a>
        </div>
      </div>
    </section>
  );
}
