import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
    ],
    sitemap: 'https://pilelisineklik.com.tr/sitemap.xml',
    host: 'https://pilelisineklik.com.tr',
  };
}
