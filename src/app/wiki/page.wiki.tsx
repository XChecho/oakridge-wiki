import Link from 'next/link';
import clsx from 'clsx';
import { FACTION_CLASS } from '@/lib/faction';
import { getCharacters, getDocs, lore } from '@/lib/content';

export default function Home() {
  const stats = [
    { label: 'Personajes', value: getCharacters().length, href: '/wiki/personajes/' },
    { label: 'Pandillas', value: lore.factions.length, href: '/wiki/pandillas/' },
    { label: 'Historias NPC', value: lore.stories.length, href: '/wiki/historias/' },
    { label: 'Documentos', value: getDocs().length, href: '/wiki/docs/' },
  ];

  return (
    <div className="grid gap-10">
      <section>
        <p className="text-amber font-mono text-xs tracking-widest uppercase">Proyecto A</p>
        <h1 className="text-4xl font-bold sm:text-5xl">Oakridge PD</h1>
        <p className="text-muted mt-3 max-w-2xl text-lg">
          Wiki de consulta del RPG policial 2D pixel art: personajes, pandillas, historias y
          documentos de diseño en un solo lugar. Cinco años, cuatro estaciones por año, un
          ecosistema criminal que se reacomoda cuando cae un jefe.
        </p>
      </section>

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className="panel lift block p-4">
              <p className="font-mono text-3xl font-bold">{s.value}</p>
              <p className="text-muted font-mono text-xs tracking-wide uppercase">{s.label}</p>
            </Link>
          </li>
        ))}
      </ul>

      <section>
        <h2 className="mb-3 font-mono text-sm font-bold tracking-widest uppercase">
          Línea de tiempo criminal
        </h2>
        <ol className="grid gap-3">
          {lore.years.map((y) => (
            <li key={y.y} className="panel p-4">
              <p className="text-muted font-mono text-xs tracking-widest uppercase">
                Año {y.y} · {y.rango}
              </p>
              <h3 className="font-bold">{y.t}</h3>
              <p className="text-muted text-sm">{y.resumen}</p>
              <p className="mt-1 text-xs">Bandas: {y.bandas}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="mb-3 font-mono text-sm font-bold tracking-widest uppercase">Facciones</h2>
        <ul className="flex flex-wrap gap-2">
          {lore.factions.map((f) => (
            <li key={f.k}>
              <Link
                href={`/wiki/pandillas/${f.k}/`}
                className={clsx(
                  'hover:bg-surface-2 border-2 px-3 py-1.5 font-mono text-xs tracking-wide uppercase',
                  FACTION_CLASS[f.k].border,
                  FACTION_CLASS[f.k].text,
                )}
              >
                {f.n}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
