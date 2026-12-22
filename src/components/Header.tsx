import Link from 'next/link';

const NAV = [
  { href: '/wiki/personajes/', label: 'Personajes' },
  { href: '/wiki/pandillas/', label: 'Pandillas' },
  { href: '/wiki/relaciones/', label: 'Relaciones' },
  { href: '/wiki/cronologia/', label: 'Cronología' },
  { href: '/wiki/presion/', label: 'Presión' },
  { href: '/wiki/historias/', label: 'Historias' },
  { href: '/wiki/docs/', label: 'Documentos' },
];

export function Header() {
  return (
    <header className="border-line bg-surface/95 sticky top-0 z-20 border-b-2 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/wiki/" className="font-mono text-sm font-bold tracking-widest uppercase">
          <span className="text-amber">★</span> Copper Hill{' '}
          <span className="text-muted">/ wiki</span>
        </Link>
        <nav aria-label="Principal" className="flex flex-wrap gap-1 text-sm">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="hover:bg-surface-2 hover:text-accent px-2.5 py-1 font-mono tracking-wide uppercase"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/"
          className="text-muted hover:text-accent ml-auto font-mono text-xs tracking-wide uppercase"
        >
          ← Sitio del juego
        </Link>
      </div>
    </header>
  );
}
