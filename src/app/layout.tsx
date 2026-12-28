import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { getHomeData } from '@/lib/data';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
});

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
    <html
      lang="tr"
      className={`${jakarta.variable} ${cormorant.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-alabaster text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
