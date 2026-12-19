import Link from 'next/link';

const NAV = [
  { href: '/personajes/', label: 'Personajes' },
  { href: '/pandillas/', label: 'Pandillas' },
  { href: '/historias/', label: 'Historias' },
  { href: '/docs/', label: 'Documentos' },
];

export function Header() {
  return (
    <header className="border-line bg-surface/95 sticky top-0 z-20 border-b-2 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="font-mono text-sm font-bold tracking-widest uppercase">
          <span className="text-amber">★</span> Oakridge PD{' '}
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
      </div>
    </header>
  );
}
