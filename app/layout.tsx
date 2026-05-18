import type { Metadata } from 'next';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://vehiclehealthanalysis.com'),
  title: 'Vehicle Health Analysis - AI Vehicle Health Insights',
  description:
    'AI-driven vehicle health checks. Receive instant reports with damage detection, condition scoring, and repair guidance.',
  openGraph: {
    title: 'Vehicle Health Analysis - AI Vehicle Health Insights',
    description:
      'AI-powered vehicle health reports with smart damage detection and condition insights.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-foreground antialiased font-sans" suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

