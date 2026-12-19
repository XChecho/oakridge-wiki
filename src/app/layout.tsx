import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Oakridge PD — Wiki', template: '%s · Oakridge PD Wiki' },
  description:
    'Wiki de consulta de Proyecto A: personajes, pandillas, historias y documentos de diseño del RPG policial Oakridge PD.',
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
        <Header />
        <main id="contenido" className="mx-auto max-w-6xl px-4 py-8">
          {children}
        </main>
        <footer className="text-muted mx-auto max-w-6xl px-4 py-8 font-mono text-xs">
          Proyecto A — Oakridge PD. Contenido en revisión: lo marcado «propuesta» no es canon.
        </footer>
      </body>
    </html>
  );
}
