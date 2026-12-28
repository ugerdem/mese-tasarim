import type { Metadata } from 'next';
import './globals.css';
import { getHomeData } from '@/lib/data';

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getHomeData();
  return {
    title: settings.seo?.metaTitle || 'Meşe Ahşap Tasarım | CNC Kesim & Mimari Ahşap',
    description:
      settings.seo?.metaDescription ||
      'Sultanbeyli / İstanbul merkezli profesyonel ahşap CNC kesim ve mimari ahşap üretim atölyesi.',
    openGraph: {
      title: settings.seo?.metaTitle || 'Meşe Ahşap Tasarım',
      description: settings.seo?.metaDescription,
      type: 'website',
      locale: 'tr_TR',
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-alabaster text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
