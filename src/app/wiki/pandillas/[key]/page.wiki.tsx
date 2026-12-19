import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import clsx from 'clsx';
import { FACTION_CLASS } from '@/lib/faction';
import { getCharacterSlugById, getFaction, lore } from '@/lib/content';

interface Params {
  key: string;
}

export function generateStaticParams(): Params[] {
  return lore.factions.map((f) => ({ key: f.k }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { key } = await params;
  return { title: getFaction(key)?.n ?? 'Pandilla' };
}

export default async function GangPage({ params }: { params: Promise<Params> }) {
  const { key } = await params;
  const f = getFaction(key);
  if (!f) notFound();
  const members = f.miembros.map((id) => lore.chars.find((c) => c.id === id)).filter(Boolean);

  return (
    <article className="grid gap-8">
      <header className={clsx('border-l-8 pl-4', FACTION_CLASS[f.k].border)}>
        <p className="text-muted font-mono text-xs tracking-widest uppercase">
          {f.en} · Año {f.act[0]}–{f.act[1]}
          {f.lat ? ` · latente desde el año ${f.lat[0]}` : ''}
        </p>
        <h1 className={clsx('text-3xl font-bold', FACTION_CLASS[f.k].text)}>{f.n}</h1>
        <p className="mt-1 text-lg italic">«{f.lema}»</p>
        <p className="text-muted mt-2 max-w-3xl">{f.sintesis}</p>
      </header>

      <Section title="Origen">
        <ol className="grid gap-3">
          {f.origen.map(([when, what]) => (
            <li key={when + what} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
              <span className="text-amber font-mono text-xs tracking-wide uppercase">{when}</span>
              <span>{what}</span>
            </li>
          ))}
        </ol>
      </Section>

      <div className="grid gap-8 md:grid-cols-2">
        <Section title="Ideología">
          <p>{f.ideo}</p>
        </Section>
        <Section title="Territorio y delitos">
          <p>{f.terr}</p>
          <p className="text-muted mt-2">{f.delitos}</p>
        </Section>
        <Section title="Firma y estética">
          <p>{f.firma}</p>
          <p className="text-muted mt-2">{f.visual}</p>
        </Section>
        <Section title="Caída">
          <p>{f.caida}</p>
        </Section>
      </div>

      <Section title="Estructura">
        <dl className="grid gap-3">
          {f.tiers.map(([role, text]) => (
            <div key={role} className="grid gap-1 sm:grid-cols-[9rem_1fr]">
              <dt className="text-muted font-mono text-xs tracking-wide uppercase">{role}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Rivalidades">
        <ul className="grid gap-2">
          {f.riv.map(([k, text]) => {
            const rival = getFaction(k);
            return (
              <li key={k + text}>
                {rival ? (
                  <Link
                    href={`/wiki/pandillas/${k}/`}
                    className={clsx('font-bold', FACTION_CLASS[k].text)}
                  >
                    {rival.n}
                  </Link>
                ) : (
                  <strong>{lore.factionMeta[k]?.n ?? k}</strong>
                )}
                <span className="text-muted"> — {text}</span>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Hilos de investigación">
        <ul className="list-square list-inside">
          {f.hilos.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </Section>

      <Section title={`Miembros (${members.length})`}>
        <ul className="grid gap-2 sm:grid-cols-2">
          {members.map((m) => {
            if (!m) return null;
            const slug = getCharacterSlugById(m.id);
            return (
              <li key={m.id} className="panel p-3">
                {slug ? (
                  <Link href={`/wiki/personajes/${slug}/`} className="text-accent font-bold">
                    {m.n}
                  </Link>
                ) : (
                  <strong>{m.n}</strong>
                )}
                <p className="text-muted text-sm">{m.rol}</p>
              </li>
            );
          })}
        </ul>
      </Section>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="border-line mb-3 border-b-2 pb-1 font-mono text-sm font-bold tracking-widest uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}
