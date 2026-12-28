import { getHomeData } from '@/lib/data';
import HomeClient from '@/components/public/HomeClient';

export const revalidate = 60;

export default async function HomePage() {
  const data = await getHomeData();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: data.settings.brandName,
    description: data.settings.seo?.metaDescription,
    telephone: data.settings.contact?.phone,
    email: data.settings.contact?.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.settings.contact?.address,
      addressLocality: 'Sultanbeyli',
      addressRegion: 'İstanbul',
      addressCountry: 'TR',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient data={data} />
    </>
  );
}
