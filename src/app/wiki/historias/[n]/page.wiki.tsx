import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCharacterName, getCharacterSlugById, getStory, lore } from '@/lib/content';

interface Params {
  n: string;
}

export function generateStaticParams(): Params[] {
  return lore.stories.map((s) => ({ n: String(s.n) }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { n } = await params;
  return { title: getStory(Number(n))?.t ?? 'Historia' };
}

const LEVELS = ['Conocido', 'Confianza', 'Aliado'];

export default async function StoryPage({ params }: { params: Promise<Params> }) {
  const { n } = await params;
  const s = getStory(Number(n));
  if (!s) notFound();

  return (
    <article className="grid max-w-3xl gap-6">
      <header>
        <p className="text-muted font-mono text-xs tracking-widest uppercase">
          Historia {String(s.n).padStart(2, '0')} · {lore.storyTypes[s.tp] ?? s.tp} · {s.ini}
        </p>
        <h1 className="text-3xl font-bold">{s.t}</h1>
        <p className="mt-2 flex flex-wrap gap-x-3 text-sm">
          {s.who.map((id) => {
            const slug = getCharacterSlugById(id);
            return slug ? (
              <Link
                key={id}
                href={`/wiki/personajes/${slug}/`}
                className="text-accent font-semibold"
              >
                {getCharacterName(id)}
              </Link>
            ) : (
              <span key={id}>{getCharacterName(id)}</span>
            );
          })}
        </p>
      </header>
      <p className="text-lg">{s.premisa}</p>
      <section>
        <h2 className="mb-3 font-mono text-sm font-bold tracking-widest uppercase">Progresión</h2>
        <ol className="grid gap-3">
          {s.beats.map((b, i) => (
            <li key={b} className="panel p-4">
              <p className="text-amber mb-1 font-mono text-xs tracking-wide uppercase">
                Nivel {i + 1} · {LEVELS[i] ?? ''}
              </p>
              <p>{b}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className="grid gap-4 md:grid-cols-3">
        <Box title="Dilema" text={s.dilema} />
        <Box title="Recompensa" text={s.premio} />
        <Box title="Si se ignora" text={s.ignorar} />
      </div>
      <p className="text-muted font-mono text-xs tracking-wide uppercase">Hilo: {s.hilo}</p>
    </article>
  );
}

function Box({ title, text }: { title: string; text: string }) {
  return (
    <div className="panel p-4">
      <h2 className="text-muted mb-1 font-mono text-xs tracking-widest uppercase">{title}</h2>
      <p className="text-sm">{text}</p>
    </div>
  );
}
