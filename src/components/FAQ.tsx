'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'Pileli sineklik ile plise sineklik arasındaki fark nedir?',
    a: '"Pileli" ve "plise" aynı ürünü tanımlayan iki farklı kullanımdır. Fransızca "plissé" (katlı, pileli) sözcüğünden Türkçeye geçmiştir. Her ikisi de akordeon biçiminde katlanan tül yapısını ifade eder. Rulo sineklikten temel farkı: tül bir rulodan açılmak yerine katlanarak kenara toplanır; bu sayede mekanik yük yoktur ve ömür uzar.',
  },
  {
    q: 'Pileli sineklik hangi pencere tiplerine uyar?',
    a: 'PVC, alüminyum ve ahşap doğramalı pencerelerin tamamına montajlanabilir. Tek kanatlı, çift kanatlı, sürmeli ve sabit sistemler için farklı ray konfigürasyonları mevcuttur. Yalnızca "içe açılır" tip pencerelerde montaj tekniği farklılaşır; bu tür açıklıklarda ön çerçeve eklenerek çözüm üretilir.',
  },
  {
    q: 'Nasıl ölçü alıyorum? Ölçümleri yanlış verirsem ne olur?',
    a: 'Ölçüm için doğrama iç açıklığının genişlik ve yüksekliği yeterlidir. WhatsApp üzerinden fotoğraf ve ölçü gönderin; teknik ekibimiz tolerans hesaplamasını yapar. Yanlış ölçüm durumunda ilk 48 saat içinde bildirilen hatalar ücretsiz yeniden üretimle giderilir.',
  },
  {
    q: 'Teslimat sonrası montajı kendim yapabilir miyim?',
    a: 'Ürün kargoya verildiğinde bölge montaj ekibi otomatik olarak bilgilendirilir ve sizinle randevu için iletişime geçer. Montaj hizmeti fiyata dahildir; ek bir ücret alınmaz. Kendi imkânlarınızla monte etmek isterseniz; her pakette adım adım görsel kılavuz, vida seti ve montaj videosu QR kodu bulunur.',
  },
  {
    q: 'Avrupa\'ya gönderimde gümrük sorunu yaşar mıyım?',
    a: 'Hayır. AB menşe belgeleri ve ATR dolaşım belgesiyle sevk yapılır. Alüminyum profil ve fiberglas tülden oluşan bu ürün, AB\'nin tekstil veya tehlikeli madde kısıtlamalarına tabi değildir. Alıcı tarafında gümrük işlemi gerektirmeden kapı teslimatı gerçekleşir.',
  },
  {
    q: 'Tülün delinmesi veya yırtılması durumunda ne yapılır?',
    a: 'Garanti kapsamındaki mekanik arızalar yerinde servisle giderilir. Tül fiziksel hasarı (kesi, delik) garanti dışında olmakla birlikte yedek tül temin hizmeti verilir. Profil değiştirilmeksizin yalnızca tül yenilenerek maliyet minimumda tutulur.',
  },
  {
    q: 'Pileli sineklik temizliği nasıl yapılır?',
    a: 'Haftada bir kez nemli bez ya da mikrofiber bezle hafifçe silinmesi yeterlidir. Derin temizlik için ılık su ve birkaç damla sıvı sabun kullanılabilir; kuvvetli kimyasal solüsyonlar, asetonlu temizleyiciler ve yüksek basınçlı su kesinlikle uygulanmamalıdır. Tülün "katlanmış" konumda değil "açık" konumda temizlenmesi önerilir.',
  },
  {
    q: 'Kışın pileli sinekliği sökmek gerekiyor mu?',
    a: '-20°C\'ye kadar test edilmiş profillerimiz kış boyunca yerinde kalabilir. Ancak depolama mevsimi geçirmek isteyenler için ray vidalı montaj sistemi sayesinde 5 dakikada söküp tekrar takabilirsiniz. Ahşap doğramalı eski yapılarda kış döneminde depolamanızı öneririz.',
  },
  {
    q: 'Bayilik veya toplu sipariş için ayrı bir fiyatlandırma var mı?',
    a: '10 adedi aşan siparişlerde otomatik toplu fiyat uygulanır. Bölgesel bayilik başvurusu için WhatsApp\'tan "bayilik" yazarak başvurabilirsiniz. Bayilere demonstrasyon kiti, satış materyali ve öncelikli üretim hattı erişimi sağlanır.',
  },
  {
    q: 'Plise perdeler sinekliğe ek ne işe yarar?',
    a: 'Plise perde, böcek bariyeri olarak değil ışık ve mahremiyet kontrolü için kullanılır. Çatı pencereleri, Velux tarzı mansart camlar ve seralar için idealdir. İçine giren güneş ışığını difüze eder; doğrudan ışın yerine yumuşak, eşit aydınlık sağlar.',
  },
  {
    q: 'Zip perde ile pileli sineklik birlikte monte edilebilir mi?',
    a: 'Evet. Teras kapısına zip perde, içerideki pencereye pileli sineklik monte edilerek hem dış hava koşullarına hem iç böcek girişine karşı çift katlı koruma elde edilir. Fenetre Systems bu kombinasyonu "Çift Bariyer" paketi olarak da sunmaktadır.',
  },
  {
    q: 'Profil rengi seçenekleri neler?',
    a: 'Beyaz (RAL 9016), antrasit gri (RAL 7016), bej (RAL 1013) ve ağaç desenli folyo kaplamalı modeller standart stoktadır. Özel RAL renk talepleri ek 5 iş günü üretim süresiyle karşılanır. Renk seçimi profil ısı emilimini etkilediğinden güneye bakan cephelerde açık renk profil önerilir.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section id="sss" className="py-24 bg-white" aria-label="Sıkça Sorulan Sorular">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="tag">SSS</span>
          <h2 className="section-title mt-4">
            <a href="/" className="hover:text-brand-green transition-colors" title="Sineklik Nedir Sıkça Sorulan Sorular">
              Sineklik
            </a>{' '}
            Hakkında En Çok Sorulan Sorular
          </h2>
          <p className="section-subtitle">
            Yıllar içinde gelen binlerce sorunun en sık tekrarlananları. Her yanıt kısa değil; gerçekten işe yarar bilgi içeriyor.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                open === i ? 'border-brand-green/40 shadow-green' : 'border-gray-200 hover:border-brand-green/30'
              }`}
              itemScope
              itemType="https://schema.org/Question"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left bg-white group"
                onClick={() => toggle(i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span className="font-semibold text-brand-dark text-base pr-4 group-hover:text-brand-green transition-colors" itemProp="name">
                  {faq.q}
                </span>
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                    open === i ? 'bg-brand-green rotate-180' : 'bg-brand-softGray'
                  }`}
                  aria-hidden="true"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 5l4 4 4-4" stroke={open === i ? 'white' : '#404e5e'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
              <div
                id={`faq-answer-${i}`}
                className={`faq-content ${open === i ? 'open' : ''}`}
                itemScope
                itemType="https://schema.org/Answer"
              >
                <div className="px-6 pb-5 pt-0 bg-white border-t border-gray-100" itemProp="text">
                  <p className="text-sm text-brand-darkLight leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 p-6 bg-brand-cream rounded-2xl border border-brand-green/20 text-center">
          <p className="text-brand-dark font-medium mb-3">Yanıtını bulamadığın bir soru mu var?</p>
          <a
            href="https://wa.me/905403363873?text=Merhaba%2C%20bir%20sorum%20var."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            WhatsApp ile Sor
          </a>
        </div>
      </div>
    </section>
  );
}
