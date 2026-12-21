'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { useState } from 'react';
import { FACTION_CLASS } from '@/lib/faction';
import { axisPercent, parseArcYears } from '@/lib/timeline';
import type { FactionKey } from '@/lib/types';

export interface TimelineProps {
  years: {
    y: number;
    t: string;
    rango: string;
    bandas: string;
    resumen: string;
    hitos: string[];
    pistas?: string[];
  }[];
  factions: {
    k: FactionKey;
    n: string;
    act: [number, number];
    lat: [number, number] | null;
  }[];
  threads: { n: string; c: FactionKey; p: Record<string, string> }[];
  stories: { n: number; t: string; ini: string; year: number }[];
  chars: { id: string; n: string; slug: string; f: FactionKey; arc: [string, string][] }[];
}

const YEARS = [1, 2, 3, 4, 5];
const SEASONS = ['P', 'V', 'O', 'I'];

export function TimelineView({ years, factions, threads, stories, chars }: TimelineProps) {
  const [charId, setCharId] = useState('');
  const char = chars.find((c) => c.id === charId);

  return (
    <div className="grid gap-12">
      {/* ── Diagrama de facciones ── */}
      <section aria-labelledby="gantt-t">
        <h2 id="gantt-t" className="mb-1 font-mono text-sm font-bold tracking-widest uppercase">
          Quién manda en cada momento
        </h2>
        <p className="text-muted mb-4 max-w-3xl text-sm">
          Orden recomendado de la campaña base, no un calendario fijo: el juego continúa después.
          Barra llena: la banda está activa. Barra rayada: presencia latente, antes de que dé el
          salto. Cuando cae una, la siguiente ocupa el vacío de poder; si descuidas una, gana
          presión y vuelve.
        </p>
        <div className="panel overflow-x-auto p-4">
          <div className="min-w-[44rem]">
            <div className="grid grid-cols-[10.5rem_1fr] gap-x-3">
              <span />
              <Axis />
              {factions.map((f) => (
                <FactionRow key={f.k} f={f} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Hilos narrativos ── */}
      <section aria-labelledby="hilos-t">
        <h2 id="hilos-t" className="mb-1 font-mono text-sm font-bold tracking-widest uppercase">
          Hilos narrativos por año
        </h2>
        <p className="text-muted mb-4 max-w-3xl text-sm">
          Pistas que se siembran y se pagan a lo largo de la carrera. Una celda vacía significa que
          el hilo descansa ese año.
        </p>
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[52rem] border-collapse text-sm">
            <thead>
              <tr>
                <th
                  scope="col"
                  className="border-line bg-surface-2 border-2 p-2 text-left font-mono text-xs uppercase"
                >
                  Hilo
                </th>
                {YEARS.map((y) => (
                  <th
                    key={y}
                    scope="col"
                    className="border-line bg-surface-2 border-2 p-2 text-left font-mono text-xs uppercase"
                  >
                    Año {y}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {threads.map((t) => (
                <tr key={t.n}>
                  <th
                    scope="row"
                    className={clsx(
                      'border-line border-2 border-l-8 p-2 text-left align-top',
                      FACTION_CLASS[t.c].border,
                      FACTION_CLASS[t.c].text,
                    )}
                  >
                    {t.n}
                  </th>
                  {YEARS.map((y) => (
                    <td key={y} className="border-line border-2 p-2 align-top">
                      {t.p[String(y)] ?? <span className="text-muted">—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Año por año ── */}
      <section aria-labelledby="anos-t">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="anos-t" className="font-mono text-sm font-bold tracking-widest uppercase">
              Año por año
            </h2>
            <nav aria-label="Saltar a un año" className="mt-2 flex flex-wrap gap-2">
              {years.map((y) => (
                <a
                  key={y.y}
                  href={`#ano-${y.y}`}
                  className="border-line hover:bg-surface-2 border-2 px-3 py-1 font-mono text-xs uppercase"
                >
                  Año {y.y}
                </a>
              ))}
            </nav>
          </div>
          <div>
            <label htmlFor="tl-char" className="text-muted block font-mono text-xs uppercase">
              Seguir el arco de un personaje
            </label>
            <select
              id="tl-char"
              value={charId}
              onChange={(e) => setCharId(e.target.value)}
              className="border-line bg-surface mt-1 w-64 max-w-full border-2 px-2 py-1.5 text-sm"
            >
              <option value="">— Ninguno —</option>
              {chars
                .filter((c) => c.arc.length > 0)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.n}
                  </option>
                ))}
            </select>
          </div>
        </div>

        {char && (
          <p className="text-muted mb-4 text-sm">
            Mostrando el arco de{' '}
            <Link
              href={`/wiki/personajes/${char.slug}/`}
              className={clsx('font-bold underline underline-offset-4', FACTION_CLASS[char.f].text)}
            >
              {char.n}
            </Link>
            .{' '}
            {char.arc.some(([l]) => !parseArcYears(l)) && (
              <>
                Sin año fijo:{' '}
                {char.arc
                  .filter(([l]) => !parseArcYears(l))
                  .map(([l, t]) => `${l}: ${t}`)
                  .join(' · ')}
                .
              </>
            )}
          </p>
        )}

        <ol
          className="relative grid gap-6 border-l-4 border-dashed pl-5 sm:pl-8"
          style={{ borderColor: 'var(--line)' }}
        >
          {years.map((y) => {
            const arcs =
              char?.arc.filter(([label]) => {
                const span = parseArcYears(label);
                return span && y.y >= span.from && y.y <= span.to;
              }) ?? [];
            const ys = stories.filter((s) => s.year === y.y);
            return (
              <li key={y.y} id={`ano-${y.y}`} className="relative scroll-mt-20">
                <span
                  aria-hidden
                  className="bg-amber border-bg absolute top-5 -left-[2.05rem] grid size-6 place-items-center border-4 font-mono text-[10px] font-bold text-black sm:-left-[2.65rem]"
                  style={{ rotate: '45deg' }}
                />
                <article className="panel p-5">
                  <p className="text-muted font-mono text-xs tracking-widest uppercase">
                    Año {y.y} · {y.rango}
                  </p>
                  <h3 className="text-2xl font-bold">{y.t}</h3>
                  <p className="mt-1 text-sm">
                    <span className="text-muted">Bandas:</span> {y.bandas}
                  </p>
                  <p className="text-muted mt-3 max-w-3xl">{y.resumen}</p>

                  <div className="mt-4 grid gap-5 md:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-xs font-bold tracking-widest uppercase">
                        Hitos
                      </h4>
                      <ul className="mt-2 list-[square] pl-5 text-sm">
                        {y.hitos.map((h) => (
                          <li key={h} className="mt-1">
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {y.pistas && y.pistas.length > 0 && (
                      <div>
                        <h4 className="font-mono text-xs font-bold tracking-widest uppercase">
                          Pistas sembradas
                        </h4>
                        <ul className="mt-2 list-[square] pl-5 text-sm">
                          {y.pistas.map((h) => (
                            <li key={h} className="mt-1">
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {ys.length > 0 && (
                    <div className="mt-4">
                      <h4 className="font-mono text-xs font-bold tracking-widest uppercase">
                        Historias NPC que empiezan
                      </h4>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {ys.map((s) => (
                          <li key={s.n}>
                            <Link
                              href={`/wiki/historias/${s.n}/`}
                              className="border-line hover:bg-surface-2 inline-block border-2 px-2 py-1 text-xs"
                            >
                              <span className="text-muted font-mono">{s.ini}</span> · {s.t}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {char && (
                    <div
                      className="mt-4 border-2 border-dashed p-3"
                      style={{ borderColor: `var(--c-${char.f})` }}
                    >
                      <h4
                        className={clsx(
                          'font-mono text-xs font-bold tracking-widest uppercase',
                          FACTION_CLASS[char.f].text,
                        )}
                      >
                        {char.n}
                      </h4>
                      {arcs.length > 0 ? (
                        <ul className="mt-1 text-sm">
                          {arcs.map(([label, text]) => (
                            <li key={label + text}>
                              <span className="text-muted font-mono text-xs">{label}</span> — {text}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-muted mt-1 text-sm">Sin eventos propios este año.</p>
                      )}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

/** Cabecera del eje: 5 años con sus 4 estaciones. */
function Axis() {
  return (
    <div className="grid grid-cols-5 pb-2" aria-hidden>
      {YEARS.map((y) => (
        <div key={y} className="border-line border-l-2 px-1">
          <p className="font-mono text-xs font-bold uppercase">Año {y}</p>
          <p className="text-muted grid grid-cols-4 font-mono text-[10px]">
            {SEASONS.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </p>
        </div>
      ))}
    </div>
  );
}

function FactionRow({ f }: { f: TimelineProps['factions'][number] }) {
  const bar = (from: number, to: number) => ({
    left: `${axisPercent(from)}%`,
    width: `${Math.max(1.5, axisPercent(to) - axisPercent(from))}%`,
  });
  return (
    <>
      <Link
        href={`/wiki/pandillas/${f.k}/`}
        className={clsx(
          'self-center py-2 pr-2 text-sm font-bold hover:underline',
          FACTION_CLASS[f.k].text,
        )}
      >
        {f.n}
      </Link>
      <div
        className="relative h-10 self-center"
        style={{
          backgroundImage:
            'linear-gradient(90deg, var(--line) 2px, transparent 2px), linear-gradient(90deg, color-mix(in srgb, var(--line) 45%, transparent) 1px, transparent 1px)',
          backgroundSize: '20% 100%, 5% 100%',
        }}
      >
        {f.lat && (
          <span
            className="absolute top-2.5 h-5 border-2 border-dashed opacity-80"
            title={`Latente: año ${f.lat[0]} → ${f.lat[1]}`}
            style={{
              ...bar(f.lat[0], f.lat[1]),
              borderColor: `var(--c-${f.k})`,
              background: `repeating-linear-gradient(-45deg, color-mix(in srgb, var(--c-${f.k}) 35%, transparent) 0 4px, transparent 4px 8px)`,
            }}
          />
        )}
        <span
          className="absolute top-2 h-6"
          title={`Activa: año ${f.act[0]} → ${f.act[1]}`}
          style={{ ...bar(f.act[0], f.act[1]), background: `var(--c-${f.k})` }}
        />
      </div>
    </>
  );
}
