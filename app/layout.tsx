import type {Metadata} from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Architect AI - Workflow Evolution',
  description: 'Automated decomposition and architectural mapping powered by AI.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} dark`}>
      <body suppressHydrationWarning className="bg-[#050505] text-[#e5e2e3] font-sans antialiased selection:bg-[#00D1FF]/20">
        {children}
      </body>
    </html>
  );
}

