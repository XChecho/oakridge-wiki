import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SpriteViewer } from '@/components/SpriteViewer';
import { Wardrobe } from '@/components/Wardrobe';
import { FactionBadge } from '@/components/FactionBadge';
import { Markdown } from '@/components/Markdown';
import { Portrait } from '@/components/Portrait';
import { asset } from '@/lib/assets';
import {
  getCharacterBySlug,
  getCharacterSlugById,
  getCharacters,
  linkContext,
  lore,
  readCharacterMarkdown,
} from '@/lib/content';

interface Params {
  slug: string;
}

export function generateStaticParams(): Params[] {
  return getCharacters().map(({ entry }) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCharacterBySlug(slug);
  return { title: c?.lore.n ?? 'Personaje', description: c?.lore.rol };
}

export default async function CharacterPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const character = getCharacterBySlug(slug);
  if (!character) notFound();
  const { lore: c, entry } = character;

  const all = getCharacters();
  const i = all.findIndex((x) => x.entry.slug === slug);
  const prev = all[(i - 1 + all.length) % all.length];
  const next = all[(i + 1) % all.length];
  const body = readCharacterMarkdown(entry);
  const factionName = lore.factionMeta[c.f].n;
  const gang = lore.factions.find((f) => f.k === c.f);

  return (
    <article className="grid gap-8 lg:grid-cols-[18rem_1fr]">
      <aside className="grid content-start gap-4">
        <div className="panel aspect-square overflow-hidden">
          <Portrait
            name={c.n}
            faction={c.f}
            folder={entry.folder}
            file={entry.portraits[0]?.file}
          />
        </div>
        {entry.portraits.length > 1 && (
          <ul className="grid grid-cols-3 gap-2">
            {entry.portraits.slice(1).map((p) => (
              <li key={p.file} className="panel aspect-square overflow-hidden" title={p.label}>
                <Portrait name={c.n} faction={c.f} folder={entry.folder} file={p.file} />
              </li>
            ))}
          </ul>
        )}
        {entry.sprite && (
          <div className="panel flex items-center gap-3 p-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- sprite pixel art estático */}
            <img
              src={asset(`/personajes/${entry.folder}/${entry.sprite}`)}
              alt={`Sprite de ${c.n}`}
              className="pixel h-24 w-auto"
            />
            <span className="text-muted font-mono text-xs tracking-wide uppercase">
              Sprite idle
            </span>
          </div>
        )}
        {entry.sheets.map((sheet) => (
          <SpriteViewer
            key={sheet.file}
            name={c.n}
            src={asset(`/personajes/${entry.folder}/${sheet.file}`)}
            sheet={sheet}
          />
        ))}
        {entry.wardrobe.length > 0 && (
          <Wardrobe
            name={c.n}
            base={asset(`/personajes/${entry.folder}/armario`)}
            versions={entry.wardrobe}
          />
        )}
        <dl className="panel grid gap-2 p-4 text-sm">
          <Row k="N.º" v={`#${c.id}`} />
          <Row k="Rol" v={c.rol} />
          {c.ed !== undefined && <Row k="Edad" v={String(c.ed)} />}
          <Row k="Bloque" v={`${c.b} · ${lore.blocks[c.b] ?? ''}`} />
          <div className="flex items-center justify-between gap-2">
            <dt className="text-muted font-mono text-xs tracking-wide uppercase">Facción</dt>
            <dd>
              {gang ? (
                <Link href={`/wiki/pandillas/${gang.k}/`}>
                  <FactionBadge faction={c.f} label={factionName} />
                </Link>
              ) : (
                <FactionBadge faction={c.f} label={factionName} />
              )}
            </dd>
          </div>
          {c.mvp && <Row k="Etapa" v="MVP" />}
        </dl>
        {c.rel.length > 0 && (
          <div className="panel p-4 text-sm">
            <h2 className="text-muted mb-2 font-mono text-xs tracking-wide uppercase">Vínculos</h2>
            <ul className="grid gap-1.5">
              {c.rel.map(([id, label]) => {
                const target = getCharacterSlugById(id);
                const name = lore.chars.find((x) => x.id === id)?.n ?? id;
                return (
                  <li key={`${id}-${label}`}>
                    {target ? (
                      <Link
                        href={`/wiki/personajes/${target}/`}
                        className="text-accent font-semibold"
                      >
                        {name}
                      </Link>
                    ) : (
                      name
                    )}
                    <span className="text-muted"> — {label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </aside>

      <div className="min-w-0">
        <p className="text-muted font-mono text-xs tracking-widest uppercase">Expediente #{c.id}</p>
        <h1 className="text-3xl font-bold">{c.n}</h1>
        {c.al && <p className="text-muted text-lg">«{c.al}»</p>}
        {c.q && (
          <blockquote className="border-amber my-5 border-l-4 pl-4 text-lg italic">
            {c.q}
          </blockquote>
        )}
        <Markdown source={body} ctx={linkContext(entry.file)} />
        <nav
          aria-label="Navegación entre fichas"
          className="mt-10 flex justify-between gap-4 text-sm"
        >
          {prev && (
            <Link href={`/wiki/personajes/${prev.entry.slug}/`} className="panel lift px-3 py-2">
              ← {prev.lore.n}
            </Link>
          )}
          {next && (
            <Link href={`/wiki/personajes/${next.entry.slug}/`} className="panel lift px-3 py-2">
              {next.lore.n} →
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-muted font-mono text-xs tracking-wide uppercase">{k}</dt>
      <dd className="text-right">{v}</dd>
    </div>
  );
}
