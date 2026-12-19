import type { Metadata } from 'next';
import Link from 'next/link';
import { getCharacterName, lore } from '@/lib/content';

export const metadata: Metadata = { title: 'Historias de NPC' };

export default function StoriesPage() {
  return (
    <>
      <h1 className="mb-1 text-3xl font-bold">Historias de NPC</h1>
      <p className="text-muted mb-6 max-w-2xl">
        {lore.stories.length} historias con tres niveles de amistad, dilema y consecuencia de
        ignorarlas.
      </p>
      <ul className="grid gap-4 md:grid-cols-2">
        {lore.stories.map((s) => (
          <li key={s.n}>
            <Link href={`/wiki/historias/${s.n}/`} className="panel lift block h-full p-5">
              <p className="text-muted font-mono text-xs tracking-widest uppercase">
                {String(s.n).padStart(2, '0')} · {lore.storyTypes[s.tp] ?? s.tp} · {s.ini}
              </p>
              <h2 className="text-lg font-bold">{s.t}</h2>
              <p className="text-muted mt-1 line-clamp-3 text-sm">{s.premisa}</p>
              <p className="mt-2 text-xs">{s.who.map(getCharacterName).join(' · ')}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
