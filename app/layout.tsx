import type { Metadata } from 'next';
import './globals.css';
import Providers from './providers';
import Navbar from '@/components/layout/Navbar';

export const metadata: Metadata = {
  title: {
    default: 'AgriShield — Smart Today, Secure Tomorrow',
    template: '%s | AgriShield',
  },
  description:
    'AgriShield is a smart agriculture platform for Pakistani farmers providing crop guidance, weather data, voice assistance, and market rates.',
  keywords: ['agriculture', 'Pakistan', 'crops', 'farming', 'weather', 'Urdu'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-gray-50 min-h-screen font-sans">
        <Providers>
          <Navbar />
          <main className="min-h-[calc(100vh-4rem)]">{children}</main>
          <footer className="text-center py-6 text-sm text-gray-400 border-t border-gray-100 bg-white mt-12">
            © 2026 AgriShield — Smart Today, Secure Tomorrow 🌾
          </footer>
        </Providers>
      </body>
    </html>
  );
}
