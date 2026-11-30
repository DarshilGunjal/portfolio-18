import type { Metadata } from 'next';
import './globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';
import { Navbar } from '@/components/Navbar';
import { ContactFooter } from '@/components/ContactFooter';
import { CookieBanner } from '@/components/CookieBanner';

export const metadata: Metadata = {
  title: 'darshil.studio — AI Products & Digital Systems',
  description:
    'Portfolio of Darshil Gunjal — designing and building AI products, RAG systems, n8n automations, and quantitative alphas.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@300;400;500;600&family=UnifrakturMaguntia&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><circle cx='16' cy='16' r='13' fill='%23ff1400'/></svg>"
        />
      </head>
      <body className="bg-[#0f0000] text-white antialiased">
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
          <ContactFooter />
          <CookieBanner />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
