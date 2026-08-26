import type { Metadata } from 'next';
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display-var',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body-var',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "DOOLLY — Filmmaker & Visual Storyteller | Marrakech",
  description: "Cinematic films. Commercial visuals. Unforgettable stories. DOOLLY is a filmmaker and visual storyteller based in Marrakech, Morocco, available worldwide.",
  keywords: ["DOOLLY", "filmmaker", "cinematographer", "visual storyteller", "Marrakech", "Morocco", "commercial films", "automotive cinematography", "luxury real estate films"],
  icons: {
    icon: "/profile.png",
    shortcut: "/profile.png",
    apple: "/profile.png",
  },
  openGraph: {
    title: "DOOLLY — Filmmaker & Visual Storyteller",
    description: "Cinematic films. Commercial visuals. Unforgettable stories.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased bg-[#050807] text-white">
        {/* Film Grain Overlay — always on top */}
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
