import type { Metadata } from 'next';
import { Inter, Noto_Sans_SC } from 'next/font/google';
import './globals.css';
import { NavigationHeader } from '@/components/ui/navigation-header';
import { Providers } from '@/providers'; // <-- Ligne corrigée

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  variable: '--font-noto-sans-sc',
});

export const metadata: Metadata = {
  title: 'Mandarin Trainer - Apprendre le chinois',
  description: 'Application moderne pour apprendre la prononciation chinoise avec aide phonétique française',
  keywords: ['chinois', 'mandarin', 'prononciation', 'tons', 'apprentissage', 'français'],
  authors: [{ name: 'Mandarin Trainer' }],
  robots: 'index, follow',
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${notoSansSC.variable}`}>
      <head>
        <script src="/data_hsk3.js" defer></script>
      </head>
      <body className="font-inter antialiased bg-gray-50 text-gray-900">
        <Providers>
          <div className="min-h-screen flex flex-col">
            <NavigationHeader />
            <main className="flex-1">
              {children}
            </main>
            <footer className="bg-gray-900 text-white py-8">
              <div className="container mx-auto px-4 text-center">
                <p>&copy; 2025 Mandarin Trainer. Tous droits réservés.</p>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}