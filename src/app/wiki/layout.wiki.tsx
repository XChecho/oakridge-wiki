import type { Metadata } from 'next';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: { default: 'Wiki', template: '%s · Wiki Copper Hill' },
  robots: { index: false, follow: false },
};

export default function WikiLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="border-line bg-surface-2 text-muted border-b-2 px-4 py-2 text-center font-mono text-xs tracking-wide uppercase">
        Material interno con spoilers · contenido marcado «propuesta» no es canon
      </div>
      <main id="contenido" className="mx-auto max-w-6xl px-4 py-8">
        {children}
      </main>
    </>
  );
}
