import Link from 'next/link';
import { site } from '@/config/site';
import { WIKI_ENABLED } from '@/lib/flags';

const NAV = [
  { href: '#juego', label: 'El juego' },
  { href: '#ciudad', label: 'Ciudad' },
  { href: '#facciones', label: 'Facciones' },
  { href: '#personajes', label: 'Personajes' },
  { href: '#arte', label: 'Arte' },
];

export function SiteHeader() {
  return (
    <header className="border-line bg-surface/95 sticky top-0 z-20 border-b-2 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <a href="#inicio" className="font-mono text-sm font-bold tracking-widest uppercase">
          <span className="text-amber">★</span> {site.name}
        </a>
        <nav aria-label="Principal" className="flex flex-wrap gap-1 text-sm">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="hover:bg-surface-2 hover:text-accent px-2.5 py-1 font-mono tracking-wide uppercase"
            >
              {n.label}
            </a>
          ))}
        </nav>
        {WIKI_ENABLED && (
          <Link
            href="/wiki/"
            className="border-line hover:bg-surface-2 ml-auto border-2 px-3 py-1 font-mono text-xs tracking-wide uppercase"
          >
            Wiki
          </Link>
        )}
      </div>
    </header>
  );
}
