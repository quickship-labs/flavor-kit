import type { Metadata } from 'next';
import Script from 'next/script';
import { siteConfig } from '@/lib/config';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'FlavorKit - Free Cooking Tools & Kitchen Companion',
    template: '%s | FlavorKit',
  },
  description: siteConfig.description,
  keywords: 'cooking tools, kitchen converter, food substitutions, cooking time calculator, meal planner, nutrition calculator, recipe helper',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {siteConfig.adsensePublisherId && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsensePublisherId}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
      </head>
      <body className="bg-orange-50 text-gray-900 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
