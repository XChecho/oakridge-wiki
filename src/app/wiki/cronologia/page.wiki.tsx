import type { Metadata } from 'next';
import { TimelineView } from '@/components/TimelineView';
import { getCharacters, lore } from '@/lib/content';
import { storyYear } from '@/lib/timeline';

export const metadata: Metadata = { title: 'Cronología' };

export default function CronologiaPage() {
  const stories = lore.stories.flatMap((s) => {
    const year = storyYear(s.ini);
    return year ? [{ n: s.n, t: s.t, ini: s.ini, year }] : [];
  });
  const chars = getCharacters().map(({ lore: c, entry }) => ({
    id: c.id,
    n: c.n,
    slug: entry.slug,
    f: c.f,
    arc: c.arc,
  }));

  return (
    <>
      <h1 className="mb-1 text-3xl font-bold">Cronología</h1>
      <p className="text-muted mb-8 max-w-2xl">
        Campaña base de cinco años (el juego continúa después): qué banda domina cada etapa en el
        orden recomendado, cómo avanzan los hilos narrativos y qué ocurre año por año. Elige un
        personaje para seguir su arco sobre la misma línea.
      </p>
      <TimelineView
        years={lore.years}
        factions={lore.factions.map((f) => ({ k: f.k, n: f.n, act: f.act, lat: f.lat }))}
        threads={lore.threads}
        stories={stories}
        chars={chars}
      />
    </>
  );
}
