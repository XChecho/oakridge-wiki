'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import clsx from 'clsx';
import { FACTION_CLASS, FACTION_ORDER } from '@/lib/faction';
import type { FactionKey } from '@/lib/types';
import { matches, useFilters } from '@/stores/filters';
import { FactionBadge } from './FactionBadge';
import { Portrait } from './Portrait';

export interface ExplorerItem {
  id: string;
  slug: string;
  n: string;
  al?: string;
  rol: string;
  bio: string;
  f: FactionKey;
  b: string;
  mvp: boolean;
  folder: string;
  portrait?: string;
}

interface Props {
  items: ExplorerItem[];
  factionNames: Record<FactionKey, string>;
  blocks: Record<string, string>;
}

export function CharacterExplorer({ items, factionNames, blocks }: Props) {
  const filters = useFilters();
  const { query, faction, block, mvpOnly, setQuery, setFaction, setBlock, setMvpOnly, reset } =
    filters;
  const visible = useMemo(
    () => items.filter((c) => matches(c, { query, faction, block, mvpOnly })),
    [items, query, faction, block, mvpOnly],
  );
  const dirty = query !== '' || faction !== 'all' || block !== 'all' || mvpOnly;

  return (
    <section aria-label="Explorador de personajes">
      <div className="panel mb-6 grid gap-4 p-4">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex min-w-60 flex-1 flex-col gap-1 text-sm">
            <span className="text-muted font-mono text-xs tracking-wide uppercase">Buscar</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nombre, alias, rol o palabra de la biografía"
              className="border-line bg-bg text-ink placeholder:text-muted border-2 px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            <span className="text-muted font-mono text-xs tracking-wide uppercase">Bloque</span>
            <select
              value={block}
              onChange={(e) => setBlock(e.target.value)}
              className="border-line bg-bg text-ink border-2 px-3 py-2"
            >
              <option value="all">Todos</option>
              {Object.entries(blocks).map(([k, v]) => (
                <option key={k} value={k}>
                  {k} · {v}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 pb-2 text-sm">
            <input
              type="checkbox"
              checked={mvpOnly}
              onChange={(e) => setMvpOnly(e.target.checked)}
            />
            Solo MVP
          </label>
          {dirty && (
            <button
              type="button"
              onClick={reset}
              className="border-line hover:bg-surface-2 border-2 px-3 py-2 font-mono text-xs uppercase"
            >
              Limpiar
            </button>
          )}
        </div>
        <div role="group" aria-label="Filtrar por facción" className="flex flex-wrap gap-2">
          <FilterChip active={faction === 'all'} onClick={() => setFaction('all')}>
            Todas
          </FilterChip>
          {FACTION_ORDER.map((k) => (
            <FilterChip
              key={k}
              active={faction === k}
              onClick={() => setFaction(faction === k ? 'all' : k)}
              colorClass={FACTION_CLASS[k].text}
            >
              {factionNames[k]}
            </FilterChip>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="text-muted mb-4 font-mono text-xs tracking-wide uppercase">
        {visible.length} de {items.length} personajes
      </p>

      {visible.length === 0 ? (
        <p className="panel text-muted p-6">Ningún personaje coincide con los filtros.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => (
            <li key={c.id}>
              <Link
                href={`/wiki/personajes/${c.slug}/`}
                className="panel lift hover:border-accent flex h-full gap-3 p-3"
              >
                <div className="border-line size-20 shrink-0 overflow-hidden border-2">
                  <Portrait name={c.n} faction={c.f} folder={c.folder} file={c.portrait} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-muted font-mono text-[10px] tracking-widest">#{c.id}</p>
                  <h3 className="truncate text-base leading-tight font-bold">{c.n}</h3>
                  {c.al && <p className="text-muted truncate text-xs">«{c.al}»</p>}
                  <p className="text-muted mt-1 line-clamp-2 text-sm">{c.rol}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <FactionBadge faction={c.f} label={factionNames[c.f]} />
                    {c.mvp && (
                      <span className="text-amber font-mono text-[11px] tracking-wide uppercase">
                        MVP
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  children,
  colorClass,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  colorClass?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={clsx(
        'border-2 px-2.5 py-1 font-mono text-xs tracking-wide uppercase',
        active
          ? 'border-accent bg-accent text-accent-ink'
          : clsx('border-line hover:bg-surface-2', colorClass),
      )}
    >
      {children}
    </button>
  );
}
