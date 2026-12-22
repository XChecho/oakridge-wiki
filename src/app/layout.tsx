import type { Metadata, Viewport } from 'next';
import { site } from '@/config/site';
import './globals.css';

export const viewport: Viewport = { themeColor: '#12161d' };

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title: { default: `${site.name} — RPG policial 2D pixel art`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} — RPG policial 2D pixel art`,
    description: site.description,
    type: 'website',
    locale: 'es_ES',
    images: [
      { url: '/og.png', width: 512, height: 512, alt: 'Retrato del protagonista de Copper Hill' },
    ],
  },
  twitter: {
    card: 'summary',
    title: site.name,
    description: site.description,
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a
          href="#contenido"
          className="focus:bg-accent focus:text-accent-ink sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-2"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
