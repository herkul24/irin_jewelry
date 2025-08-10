
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '../components/providers';
import Header from '../components/header';
import Footer from '../components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'IRIN Jewelry - Exquisite Schmuckkollektion',
  description: 'Entdecken Sie unsere exquisite Schmuckkollektion mit handverlesenen Perlen, Sterling Silber und zeitlosen Designs. Workshops und personalisierte Beratung verfügbar.',
  keywords: 'Schmuck, Perlen, Sterling Silber, Handmade, Workshop, Zürich, Schweiz',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen flex flex-col bg-gray-50`}>
        <Providers>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
