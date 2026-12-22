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
  const tools = [
    {
      href: '/wiki/relaciones/',
      title: 'Grafo de relaciones',
      text: 'Quién se conecta con quién: personajes y facciones, con búsqueda y filtros.',
    },
    {
      href: '/wiki/cronologia/',
      title: 'Cronología',
      text: 'La campaña base de cinco años: orden recomendado de bandas, hilos narrativos y arcos.',
    },
    {
      href: '/wiki/presion/',
      title: 'Presión por banda',
      text: 'Simulador: qué pasa con las bandas si las ignoras, las atiendes o desarticulas una.',
    },
  ];

  return (
    <div className="grid gap-10">
      <section>
        <p className="text-amber font-mono text-xs tracking-widest uppercase">Proyecto A</p>
        <h1 className="text-4xl font-bold sm:text-5xl">Copper Hill</h1>
        <p className="text-muted mt-3 max-w-2xl text-lg">
          Wiki de consulta del RPG policial 2D pixel art: personajes, pandillas, historias y
          documentos de diseño en un solo lugar. Un juego continuo (la campaña base cubre cinco
          años), cuatro estaciones que se repiten y un ecosistema criminal que se reacomoda cuando
          cae un jefe o se descuida una banda.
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

      <ul className="grid gap-4 md:grid-cols-3">
        {tools.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="panel lift block h-full p-5">
              <h2 className="text-lg font-bold">{t.title} →</h2>
              <p className="text-muted mt-1 text-sm">{t.text}</p>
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
