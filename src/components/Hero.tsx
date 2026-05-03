'use client';

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-brand-cream bg-grid pt-20"
      aria-label="Ana Hero Bölümü"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #83bd81 0%, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #404e5e 0%, transparent 70%)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-brand-green/10 border border-brand-green/30 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse-slow" />
              <span className="text-sm font-semibold text-brand-greenDark">Türkiye&apos;nin Öncü Üreticisi</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-dark leading-[1.1] text-balance">
              <a href="/" className="hover:text-brand-green transition-colors" title="Pileli Sineklik Ana Sayfa">
                Pileli Sineklik
              </a>
              <span className="block text-brand-green mt-2">Sistemlerinde</span>
              <span className="block">Yeni Standart</span>
            </h1>

            <p className="mt-6 text-lg text-brand-darkLight leading-relaxed max-w-xl">
              Fenetre Systems bünyesinde üretilen{' '}
              <a href="/" className="font-semibold text-brand-green hover:underline" title="Plise Sineklik">
                plise sineklik
              </a>{' '}
              sistemleri; <strong>28 mm alüminyum profil</strong>, premium fiberglas tül ve çift yönlü ray mekanizmasıyla on yıllık dayanım garantisi sunar. Pencereniz artık böceklere karşı değil, estetiğe karşı da korunuyor.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://wa.me/905403363873?text=Merhaba%2C%20pileli%20sineklik%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Ücretsiz Ölçüm Talep Et
              </a>
              <a href="#urunler" className="btn-outline">
                Ürünleri Keşfet
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6">
              {[
                { val: '10+', label: 'Yıllık Üretim Deneyimi' },
                { val: '81 İl', label: 'Türkiye Geneli Hizmet' },
                { val: '4–10', label: 'Günde Avrupa Teslimat' },
                { val: '%100', label: 'Montaj Dahil' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-bold text-brand-green">{s.val}</div>
                  <div className="text-xs text-brand-darkLight mt-0.5 font-medium">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 rounded-3xl opacity-20 blur-3xl"
                style={{ background: 'linear-gradient(135deg, #83bd81, #404e5e)' }} />
              <div className="relative rounded-3xl overflow-hidden shadow-card-hover bg-white p-2">
                <div
                  className="w-full h-[420px] rounded-2xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #f0f7f0 0%, #e8f4e8 50%, #dceadc 100%)' }}
                  aria-label="Pileli sineklik ürün görseli"
                >
                  <div className="text-center px-8">
                    <div className="mx-auto mb-6" style={{ width: 120, height: 120 }}>
                      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <rect x="8" y="8" width="104" height="104" rx="12" stroke="#83bd81" strokeWidth="4" fill="#f8faf8" />
                        <rect x="8" y="8" width="104" height="104" rx="12" stroke="#83bd81" strokeWidth="4" fill="none"
                          strokeDasharray="6 6" opacity="0.3" />
                        {[18, 28, 38, 48, 58, 68, 78, 88, 98, 108].map((x, i) => (
                          <line key={i} x1={x} y1="8" x2={x} y2="112" stroke="#83bd81" strokeWidth="1" opacity="0.25" />
                        ))}
                        {[18, 28, 38, 48, 58, 68, 78, 88, 98, 108].map((y, i) => (
                          <line key={i} x1="8" y1={y} x2="112" y2={y} stroke="#404e5e" strokeWidth="0.8" opacity="0.15" />
                        ))}
                        <rect x="8" y="8" width="104" height="8" rx="4" fill="#404e5e" />
                        <rect x="8" y="104" width="104" height="8" rx="4" fill="#404e5e" />
                        <rect x="8" y="8" width="8" height="104" rx="4" fill="#404e5e" />
                        <rect x="104" y="8" width="8" height="104" rx="4" fill="#404e5e" />
                        <rect x="55" y="8" width="10" height="104" rx="3" fill="#83bd81" />
                        <circle cx="60" cy="60" r="8" fill="#83bd81" opacity="0.9" />
                        <path d="M56 60h8M60 56v8" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <p className="text-brand-dark font-bold text-xl">Pileli Sineklik</p>
                    <p className="text-brand-green text-sm mt-1 font-medium">28mm Alüminyum Profil</p>
                    <p className="text-brand-darkLight text-xs mt-2">Fiberglas Premium Tül • Çift Ray Sistemi</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: '#83bd81' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" aria-hidden="true">
                    <path d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold text-brand-dark">ISO Kalite Belgeli</div>
                  <div className="text-xs text-brand-darkLight">Türkiye Üretimi</div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: '#404e5e' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" aria-hidden="true">
                    <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold text-brand-dark">Avrupa Teslimat</div>
                  <div className="text-xs text-brand-darkLight">4–10 İş Günü</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
