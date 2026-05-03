export default function Regions() {
  const trRegions = [
    {
      name: 'Marmara Bölgesi',
      cities: 'İstanbul, Kocaeli, Bursa, Sakarya, Tekirdağ, Edirne',
      note: 'Depo yakınlığı sayesinde 24 saat teslimat imkânı',
      accent: '#83bd81',
    },
    {
      name: 'Ege Bölgesi',
      cities: 'İzmir, Manisa, Aydın, Denizli, Muğla, Afyonkarahisar',
      note: 'Sahil projelerinde UV dayanımlı profil opsiyonu',
      accent: '#5fa05d',
    },
    {
      name: 'Akdeniz Bölgesi',
      cities: 'Antalya, Mersin, Adana, Hatay, Isparta, Burdur',
      note: 'Turizm tesisleri için öncelikli teslimat protokolü',
      accent: '#404e5e',
    },
    {
      name: 'İç Anadolu Bölgesi',
      cities: 'Ankara, Konya, Kayseri, Eskişehir, Sivas, Nevşehir',
      note: 'Karasal iklim için termal dayanımlı profil seçeneği',
      accent: '#83bd81',
    },
    {
      name: 'Karadeniz Bölgesi',
      cities: 'Trabzon, Samsun, Ordu, Rize, Giresun, Zonguldak',
      note: 'Nemli iklim koşullarına uygun anodize kaplama',
      accent: '#5fa05d',
    },
    {
      name: 'Güneydoğu Anadolu',
      cities: 'Gaziantep, Şanlıurfa, Diyarbakır, Adıyaman, Mardin',
      note: 'Yüksek ısı bölgelerinde ısı bariyerli profil önceliği',
      accent: '#404e5e',
    },
    {
      name: 'Doğu Anadolu Bölgesi',
      cities: 'Erzurum, Malatya, Elazığ, Van, Erzincan, Ağrı',
      note: 'Kış koşullarına uygun güçlendirilmiş profil',
      accent: '#83bd81',
    },
  ];

  const europeCountries = [
    'Almanya', 'Hollanda', 'Fransa', 'Belçika', 'Avusturya',
    'İsviçre', 'İtalya', 'İspanya', 'Portekiz', 'Danimarka',
    'İsveç', 'Norveç', 'Finlandiya', 'Polonya', 'Çek Cumhuriyeti',
    'Slovakya', 'Macaristan', 'Romanya', 'Bulgaristan', 'Yunanistan',
  ];

  return (
    <section id="bolgeler" className="py-24 bg-brand-softGray" aria-label="Hizmet Bölgeleri">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="tag">Hizmet Coğrafyası</span>
          <h2 className="section-title mt-4">
            Türkiye&apos;nin 81 İlinden Avrupa&apos;nın 20+ Ülkesine
          </h2>
          <p className="section-subtitle">
            Gebze&apos;deki merkez fabrikamızdan çıkan her{' '}
            <a href="/" className="font-semibold text-brand-green hover:underline" title="Pileli Sineklik Türkiye">
              pileli sineklik
            </a>{' '}
            sistemi, Türkiye genelinde montajlı, Avrupa&apos;ya ise hızlı ekspres lojistikle teslim edilir. Bölgesel iklim koşullarına göre profil ve tül seçimi önerilir.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16">
          {trRegions.map((r) => (
            <div key={r.name} className="card bg-white hover:-translate-y-0.5 transition-transform">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: r.accent }} />
                <h3 className="font-bold text-brand-dark text-sm">{r.name}</h3>
              </div>
              <p className="text-xs text-brand-darkLight mb-2 leading-relaxed">{r.cities}</p>
              <p className="text-xs font-medium text-brand-green">{r.note}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-card p-8 md:p-10">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h3 className="font-bold text-brand-dark text-2xl mb-3">
                Avrupa&apos;ya{' '}
                <strong className="text-brand-green">4–10 Günde</strong> Adres Teslimat
              </h3>
              <p className="text-brand-darkLight text-sm leading-relaxed mb-5">
                Tüm Avrupa ülkelerine ihracat belgeli, gümrük işlemleri tamamlanmış şekilde ürün gönderilebilir. Büyük alüminyum parçalar boyut kısıtlamasını aşmamak için özel demonte paketlemeyle sevk edilir. Müşteri adresinde montaj talimatları Türkçe, İngilizce ve Almanca olarak sağlanır.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 p-3 bg-brand-softGray rounded-xl">
                  <span className="font-bold text-brand-green text-2xl">4–6</span>
                  <span className="text-sm text-brand-dark font-medium">Gün: Almanya, Avusturya, İsviçre, Hollanda</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-brand-softGray rounded-xl">
                  <span className="font-bold text-brand-dark text-2xl">6–8</span>
                  <span className="text-sm text-brand-dark font-medium">Gün: Fransa, İtalya, İspanya, Belçika, Polonya</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-brand-softGray rounded-xl">
                  <span className="font-bold text-brand-green text-2xl">8–10</span>
                  <span className="text-sm text-brand-dark font-medium">Gün: Portekiz, İskandinav ülkeler, Balkanlar</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-brand-dark text-base mb-4">Hizmet Verilen Avrupa Ülkeleri</h3>
              <div className="flex flex-wrap gap-2">
                {europeCountries.map((country) => (
                  <span
                    key={country}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-brand-green/10 text-brand-greenDark border border-brand-green/20"
                  >
                    {country}
                  </span>
                ))}
              </div>
              <div className="mt-6 p-4 bg-brand-cream rounded-xl border border-brand-green/20">
                <p className="text-xs text-brand-dark font-medium leading-relaxed">
                  <strong>Not:</strong> Listede bulunmayan Avrupa ülkelerine teslimat için lütfen WhatsApp üzerinden iletişime geçin. Tüm siparişlerde tahmini teslimat tarihi sipariş onayıyla birlikte bildirilir.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid sm:grid-cols-3 gap-5">
          {[
            { title: 'Pazar Büyüklüğü', value: 'Türkiye Sineklik Pazarı', detail: 'Her yıl büyüyen konut ve ticari yapı sektörüyle birlikte sineklik pazarı yıllık %12–15 büyüme gösteriyor. Pileli modeller toplam satışın %38\'ini oluşturuyor.' },
            { title: 'İhracat Payı', value: 'Avrupa Hedef Pazar', detail: 'Türkiye menşeli alüminyum sineklik sistemleri, Almanya ve Hollanda\'da Türk diasporası başta olmak üzere geniş bir müşteri kitlesine ulaşıyor.' },
            { title: 'Büyüme Trendi', value: 'Yıllık %12–15', detail: 'İklim değişikliğiyle birlikte artan sıcaklıklar ve kene-sivrisinek gibi vektör kaynaklı hastalık riski, pencere koruma sistemlerine talebi her yıl artırıyor.' },
          ].map((s) => (
            <div key={s.title} className="card bg-white">
              <div className="tag mb-3">{s.title}</div>
              <div className="font-bold text-brand-dark text-base mb-2">{s.value}</div>
              <p className="text-xs text-brand-darkLight leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
