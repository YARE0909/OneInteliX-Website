import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';

export const metadata: Metadata = {
  title: 'OneInteliX Ecosystem',
  description: 'Discover the OneInteliX Ecosystem: products, platform architecture, and vision.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-dvh bg-app text-fg antialiased">
        <ThemeProvider>
          {/* Background blobs */}
          <div className="relative flex min-h-dvh flex-col">
            <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
              <div className="bg-blur-layer" />
              <div className="bg-liquid-blob blob-1" />
              <div className="bg-liquid-blob blob-2" />
              <div className="bg-liquid-blob blob-3" />
              <div className="bg-grid-mask" />
            </div>

            <Header />

            <main className="container mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:py-14">
              {children}
            </main>

            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
