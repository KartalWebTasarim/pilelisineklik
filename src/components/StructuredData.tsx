export default function StructuredData() {
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://pilelisineklik.com.tr/#business',
    name: 'Fenetre Systems – Pileli Sineklik',
    description:
      'Türkiye\'nin lider pileli sineklik ve plise perde üreticisi. Gebze/Kocaeli merkezli fabrika. 81 ile montajlı teslimat, Avrupa\'ya 4-10 gün ekspres.',
    url: 'https://pilelisineklik.com.tr',
    telephone: '+905403363873',
    email: 'info@fenetresystems.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Cumhuriyet Mah. 2233 Sok. No:4/A',
      addressLocality: 'Gebze',
      addressRegion: 'Kocaeli',
      addressCountry: 'TR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 40.8027,
      longitude: 29.4310,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '08:00',
      closes: '19:00',
    },
    sameAs: [
      'https://www.facebook.com/FenetreSystems/',
      'https://www.instagram.com/fenetresystems/',
      'https://x.com/FenetreSystems',
      'https://www.linkedin.com/company/fenetresystems/',
      'https://www.youtube.com/@FenetreSystems',
      'https://www.fenetresystems.com',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Pileli Sineklik ve Perde Sistemleri',
      itemListElement: [
        { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Pileli Sineklik' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Plise Sineklik' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Plise Perde' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Jaluzi Perde' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Düet Perde' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Honeycomb Perde' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Zip Perde' } },
      ],
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Pileli sineklik ile plise sineklik arasındaki fark nedir?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: '"Pileli" ve "plise" aynı ürünü tanımlayan iki farklı kullanımdır. Fransızca "plissé" sözcüğünden Türkçeye geçmiştir. Her ikisi de akordeon biçiminde katlanan tül yapısını ifade eder.',
        },
      },
      {
        '@type': 'Question',
        name: 'Pileli sineklik hangi pencere tiplerine uyar?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'PVC, alüminyum ve ahşap doğramalı pencerelerin tamamına montajlanabilir. Tek kanatlı, çift kanatlı, sürmeli ve sabit sistemler için farklı ray konfigürasyonları mevcuttur.',
        },
      },
      {
        '@type': 'Question',
        name: 'Teslimat sonrası montajı kendim yapabilir miyim?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ürün kargoya verildiğinde bölge montaj ekibi otomatik olarak bilgilendirilir ve sizinle randevu için iletişime geçer. Montaj hizmeti fiyata dahildir.',
        },
      },
    ],
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: 'https://pilelisineklik.com.tr' },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
