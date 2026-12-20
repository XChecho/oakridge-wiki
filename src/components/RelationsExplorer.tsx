'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { FACTION_CLASS } from '@/lib/faction';
import { GRAPH_H, GRAPH_W, initials, type GraphEdge, type GraphNode } from '@/lib/graph';
import type { EdgeKind, FactionKey, LoreGraph } from '@/lib/types';

interface Props {
  nodes: GraphNode[];
  edges: GraphEdge[];
  factions: { key: FactionKey; name: string }[];
  macro: LoreGraph;
}

const EDGE_STYLE: Record<
  EdgeKind,
  { label: string; stroke: string; dash?: string; width: number }
> = {
  war: { label: 'Guerra / enfrentamiento', stroke: 'var(--alert)', width: 3 },
  pact: { label: 'Pacto / protección', stroke: 'var(--amber)', width: 3, dash: '10 5' },
  press: { label: 'Presión institucional', stroke: 'var(--accent)', width: 2.5, dash: '3 5' },
  scorn: { label: 'Desprecio', stroke: 'var(--muted)', width: 2, dash: '1 6' },
};

/** Posición del rótulo sobre la arista (0–1) para evitar solapes en el grafo macro. */
const LABEL_T: Record<string, number> = { 'sin|cue': 0.66, 'ter|sin': 0.38 };
/** Desplazamiento vertical del rótulo cuando la arista es corta y los nodos lo taparían. */
const LABEL_DY: Record<string, number> = { 'pis|sin': 38 };

const PAD = 40;

export function RelationsExplorer({ nodes, edges, factions, macro }: Props) {
  const [tab, setTab] = useState<'personajes' | 'facciones'>('personajes');
  return (
    <div>
      <div role="tablist" aria-label="Vista del grafo" className="mb-4 flex flex-wrap gap-2">
        {(
          [
            ['personajes', 'Personajes'],
            ['facciones', 'Facciones'],
          ] as const
        ).map(([k, label]) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={clsx(
              'border-2 px-4 py-1.5 font-mono text-xs tracking-wide uppercase',
              tab === k
                ? 'border-accent bg-accent text-accent-ink'
                : 'border-line hover:bg-surface-2',
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === 'personajes' ? (
        <CharacterGraphView nodes={nodes} edges={edges} factions={factions} />
      ) : (
        <FactionGraphView macro={macro} />
      )}
    </div>
  );
}

/* ───────────────────────── Grafo de personajes ───────────────────────── */

function CharacterGraphView({
  nodes,
  edges,
  factions,
}: Pick<Props, 'nodes' | 'edges' | 'factions'>) {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [off, setOff] = useState<ReadonlySet<FactionKey>>(new Set());
  const [query, setQuery] = useState('');
  const home = useMemo(() => fitView(nodes), [nodes]);
  const [vb, setVb] = useState(home);
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const adjacency = useMemo(() => {
    const m = new Map<string, Set<string>>();
    for (const e of edges) {
      m.set(e.a, (m.get(e.a) ?? new Set()).add(e.b));
      m.set(e.b, (m.get(e.b) ?? new Set()).add(e.a));
    }
    return m;
  }, [edges]);

  const active = hovered ?? selected;
  const neighbors = active ? (adjacency.get(active) ?? new Set<string>()) : null;
  const zoomed = vb.w < home.w * 0.62;
  const q = query.trim().toLowerCase();
  const matches = q
    ? nodes.filter((n) => `${n.name} ${n.alias ?? ''}`.toLowerCase().includes(q)).slice(0, 6)
    : [];
  const sel = selected ? byId.get(selected) : undefined;

  const zoom = (factor: number) =>
    setVb((v) => {
      const w = Math.max(home.w * 0.25, Math.min(home.w, v.w * factor));
      const h = (w / home.w) * home.h;
      return clamp({ x: v.x + (v.w - w) / 2, y: v.y + (v.h - h) / 2, w, h });
    });
  const reset = () => setVb(home);
  const focusOn = (n: GraphNode) => {
    setSelected(n.id);
    setVb((v) => {
      const w = Math.min(v.w, home.w * 0.55);
      const h = (w / home.w) * home.h;
      return clamp({ x: n.x - w / 2, y: n.y - h / 2, w, h });
    });
  };

  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    drag.current = { x: e.clientX, y: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    const svg = svgRef.current;
    if (!d || !svg) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 4) return;
    d.moved = true;
    const scale = vb.w / svg.clientWidth;
    d.x = e.clientX;
    d.y = e.clientY;
    setVb((v) => clamp({ ...v, x: v.x - dx * scale, y: v.y - dy * scale }));
  };
  const onUp = () => {
    // Un clic sin arrastre en el fondo limpia la selección.
    if (drag.current && !drag.current.moved) setSelected(null);
    drag.current = null;
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <label className="sr-only" htmlFor="rel-q">
            Buscar personaje
          </label>
          <input
            id="rel-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar personaje…"
            className="border-line bg-surface focus:border-accent w-56 border-2 px-3 py-1.5 font-mono text-sm outline-none"
          />
          {matches.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                focusOn(n);
                setQuery('');
              }}
              className={clsx(
                'hover:bg-surface-2 border-2 px-2 py-1 font-mono text-xs',
                FACTION_CLASS[n.faction].border,
                FACTION_CLASS[n.faction].text,
              )}
            >
              {n.name}
            </button>
          ))}
        </div>
        <ul className="mb-3 flex flex-wrap gap-1.5" aria-label="Filtrar por facción">
          {factions.map((f) => {
            const on = !off.has(f.key);
            return (
              <li key={f.key}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() =>
                    setOff((prev) => {
                      const next = new Set(prev);
                      if (next.has(f.key)) next.delete(f.key);
                      else next.add(f.key);
                      return next;
                    })
                  }
                  className={clsx(
                    'inline-flex items-center gap-1.5 border-2 px-2 py-0.5 font-mono text-[11px] tracking-wide uppercase',
                    FACTION_CLASS[f.key].border,
                    on ? FACTION_CLASS[f.key].text : 'text-muted line-through opacity-50',
                  )}
                >
                  <span aria-hidden className={clsx('size-2', FACTION_CLASS[f.key].bg)} />
                  {f.name}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="panel relative overflow-hidden">
          <svg
            ref={svgRef}
            viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
            role="img"
            aria-label="Grafo de relaciones entre personajes. Usa la lista lateral para explorar con teclado."
            className="block h-auto w-full cursor-grab touch-none select-none active:cursor-grabbing"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <g>
              {edges.map((e) => {
                const a = byId.get(e.a);
                const b = byId.get(e.b);
                if (!a || !b) return null;
                const hidden = off.has(a.faction) || off.has(b.faction);
                const lit = active && (e.a === active || e.b === active);
                return (
                  <line
                    key={`${e.a}|${e.b}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={lit ? 'var(--amber)' : 'var(--line)'}
                    strokeWidth={lit ? 3 : 1.4}
                    opacity={hidden ? 0 : lit ? 1 : active ? 0.07 : 0.55}
                    style={{ transition: 'opacity .2s' }}
                  />
                );
              })}
            </g>
            <g>
              {nodes.map((n) => {
                const hidden = off.has(n.faction);
                const isActive = n.id === active;
                const isNeighbor = neighbors?.has(n.id) ?? false;
                const dim = active ? !isActive && !isNeighbor : false;
                const showLabel = isActive || isNeighbor || zoomed || n.degree >= 8;
                return (
                  <g
                    key={n.id}
                    transform={`translate(${n.x} ${n.y})`}
                    opacity={hidden ? 0.06 : dim ? 0.2 : 1}
                    style={{ transition: 'opacity .2s', cursor: 'pointer' }}
                    onPointerEnter={() => setHovered(n.id)}
                    onPointerLeave={() => setHovered(null)}
                    onPointerDown={(ev) => ev.stopPropagation()}
                    onClick={(ev) => {
                      ev.stopPropagation();
                      setSelected((s) => (s === n.id ? null : n.id));
                    }}
                  >
                    <circle
                      r={n.r}
                      fill="var(--surface)"
                      stroke={`var(--c-${n.faction})`}
                      strokeWidth={n.id === selected ? 6 : isActive ? 5 : 3}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={Math.max(10, n.r * 0.8)}
                      fontWeight={700}
                      fill={`var(--c-${n.faction})`}
                      style={{ pointerEvents: 'none', fontFamily: 'var(--font-mono)' }}
                    >
                      {initials(n.name)}
                    </text>
                    {showLabel && !hidden && (
                      <text
                        y={n.r + 20}
                        textAnchor="middle"
                        fontSize={20}
                        fill="var(--ink)"
                        stroke="var(--bg)"
                        strokeWidth={5}
                        paintOrder="stroke"
                        style={{ pointerEvents: 'none' }}
                      >
                        {n.name}
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          </svg>
          <div className="absolute top-2 right-2 grid gap-1">
            {(
              [
                ['+', 'Acercar', () => zoom(0.7)],
                ['−', 'Alejar', () => zoom(1 / 0.7)],
                ['⟲', 'Restablecer vista', reset],
              ] as const
            ).map(([sym, label, fn]) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                title={label}
                onClick={fn}
                className="border-line bg-surface hover:bg-surface-2 size-8 border-2 font-mono text-sm"
              >
                {sym}
              </button>
            ))}
          </div>
        </div>
        <p className="text-muted mt-2 text-xs">
          {nodes.length} personajes · {edges.length} vínculos. Arrastra para mover, pasa el cursor
          para ver conexiones y pulsa un nodo para abrir su detalle.
        </p>
      </div>

      <aside aria-live="polite" className="panel h-fit p-4">
        {sel ? (
          <NodeDetail node={sel} edges={edges} byId={byId} onPick={(n) => focusOn(n)} />
        ) : (
          <div>
            <h2 className="font-mono text-sm font-bold tracking-widest uppercase">Detalle</h2>
            <p className="text-muted mt-2 text-sm">
              Selecciona un personaje para ver con quién se relaciona y cómo. Los círculos más
              grandes son los más conectados.
            </p>
            <h3 className="mt-4 font-mono text-xs font-bold tracking-widest uppercase">
              Más conectados
            </h3>
            <ol className="mt-2 grid gap-1 text-sm">
              {[...nodes]
                .sort((a, b) => b.degree - a.degree)
                .slice(0, 8)
                .map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => focusOn(n)}
                      className="hover:bg-surface-2 flex w-full items-center justify-between gap-2 px-1 py-0.5 text-left"
                    >
                      <span className={FACTION_CLASS[n.faction].text}>{n.name}</span>
                      <span className="text-muted font-mono text-xs">{n.degree}</span>
                    </button>
                  </li>
                ))}
            </ol>
          </div>
        )}
      </aside>
    </div>
  );
}

function NodeDetail({
  node,
  edges,
  byId,
  onPick,
}: {
  node: GraphNode;
  edges: GraphEdge[];
  byId: Map<string, GraphNode>;
  onPick: (n: GraphNode) => void;
}) {
  const links = edges
    .filter((e) => e.a === node.id || e.b === node.id)
    .map((e) => {
      const otherId = e.a === node.id ? e.b : e.a;
      return {
        other: byId.get(otherId),
        mine: e.labels.find((l) => l.from === node.id)?.text,
        theirs: e.labels.find((l) => l.from === otherId)?.text,
      };
    })
    .filter((l): l is typeof l & { other: GraphNode } => Boolean(l.other))
    .sort((a, b) => a.other.name.localeCompare(b.other.name));

  return (
    <div>
      <p
        className={clsx(
          'font-mono text-xs tracking-widest uppercase',
          FACTION_CLASS[node.faction].text,
        )}
      >
        {node.rol}
      </p>
      <h2 className="text-xl font-bold">{node.name}</h2>
      {node.alias && <p className="text-muted text-sm">«{node.alias}»</p>}
      {node.slug && (
        <Link
          href={`/wiki/personajes/${node.slug}/`}
          className="text-accent mt-2 inline-block font-mono text-xs tracking-wide uppercase underline underline-offset-4"
        >
          Ver ficha completa →
        </Link>
      )}
      <h3 className="mt-4 font-mono text-xs font-bold tracking-widest uppercase">
        Vínculos ({links.length})
      </h3>
      <ul className="mt-2 grid gap-2">
        {links.map(({ other, mine, theirs }) => (
          <li
            key={other.id}
            className="border-line border-l-4 pl-2 text-sm"
            style={{ borderColor: `var(--c-${other.faction})` }}
          >
            <button
              type="button"
              onClick={() => onPick(other)}
              className={clsx('font-bold hover:underline', FACTION_CLASS[other.faction].text)}
            >
              {other.name}
            </button>
            {mine && <p className="text-muted">→ {mine}</p>}
            {theirs && <p className="text-muted">← {theirs}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Encuadre inicial: caja que contiene todos los nodos con un margen. */
function fitView(nodes: GraphNode[]) {
  const m = 60;
  const x0 = Math.min(...nodes.map((n) => n.x - n.r)) - m;
  const y0 = Math.min(...nodes.map((n) => n.y - n.r)) - m;
  const x1 = Math.max(...nodes.map((n) => n.x + n.r)) + m;
  const y1 = Math.max(...nodes.map((n) => n.y + n.r)) + m + 20;
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}

function clamp(v: { x: number; y: number; w: number; h: number }) {
  return {
    ...v,
    x: Math.max(-PAD, Math.min(GRAPH_W - v.w + PAD, v.x)),
    y: Math.max(-PAD, Math.min(GRAPH_H - v.h + PAD, v.y)),
  };
}

/* ───────────────────────── Grafo de facciones ───────────────────────── */

function FactionGraphView({ macro }: { macro: LoreGraph }) {
  const [hover, setHover] = useState<string | null>(null);
  const W = 780;
  const H = 480;
  const nodes = macro.nodes;

  const renderEdges = (part: 'line' | 'label') =>
    macro.edges.map(([a, b, kind, text]) => {
      const na = nodes[a];
      const nb = nodes[b];
      if (!na || !nb) return null;
      const st = EDGE_STYLE[kind];
      const key = `${a}|${b}`;
      const t = LABEL_T[key] ?? 0.5;
      const mx = na.x + (nb.x - na.x) * t;
      const my = na.y + (nb.y - na.y) * t + (LABEL_DY[key] ?? 0);
      const lit = hover === a || hover === b;
      const dim = hover && !lit;
      return (
        <g key={`${part}-${key}`} opacity={dim ? 0.12 : 1} style={{ transition: 'opacity .2s' }}>
          {part === 'line' ? (
            <line
              x1={na.x}
              y1={na.y}
              x2={nb.x}
              y2={nb.y}
              stroke={st.stroke}
              strokeWidth={lit ? st.width + 1.5 : st.width}
              strokeDasharray={st.dash}
              strokeLinecap="round"
            />
          ) : (
            <g transform={`translate(${mx} ${my})`}>
              <rect
                x={-text.length * 3.1 - 6}
                y={-10}
                width={text.length * 6.2 + 12}
                height={20}
                fill="var(--surface)"
                stroke={st.stroke}
                strokeWidth={1.5}
              />
              <text textAnchor="middle" dominantBaseline="central" fontSize={11} fill="var(--ink)">
                {text}
              </text>
            </g>
          )}
        </g>
      );
    });

  const link = (id: string) =>
    id in FACTION_CLASS && id !== 'opd' && id !== 'civ' && id !== 'ins' ? id : null;

  return (
    <div>
      <div className="panel overflow-hidden">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Mapa de alianzas y conflictos entre facciones"
          className="block h-auto w-full"
        >
          {renderEdges('line')}
          {Object.entries(nodes).map(([id, n]) => {
            const href = link(id);
            const body = (
              <g
                transform={`translate(${n.x} ${n.y})`}
                onPointerEnter={() => setHover(id)}
                onPointerLeave={() => setHover(null)}
                style={{ cursor: href ? 'pointer' : 'default' }}
              >
                <rect
                  x={-62}
                  y={-20}
                  width={124}
                  height={40}
                  fill="var(--surface-2)"
                  stroke={`var(--c-${n.c})`}
                  strokeWidth={hover === id ? 5 : 3}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={13}
                  fontWeight={700}
                  fill={`var(--c-${n.c})`}
                  style={{ fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}
                >
                  {n.l}
                </text>
              </g>
            );
            return href ? (
              <a key={id} href={`/wiki/pandillas/${href}/`}>
                <title>{`Ver ${n.l}`}</title>
                {body}
              </a>
            ) : (
              <g key={id}>{body}</g>
            );
          })}
          {renderEdges('label')}
        </svg>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2" aria-label="Leyenda">
        {(Object.entries(EDGE_STYLE) as [EdgeKind, (typeof EDGE_STYLE)[EdgeKind]][]).map(
          ([k, s]) => (
            <li key={k} className="flex items-center gap-2 text-sm">
              <svg width="36" height="8" aria-hidden>
                <line
                  x1="0"
                  y1="4"
                  x2="36"
                  y2="4"
                  stroke={s.stroke}
                  strokeWidth={s.width}
                  strokeDasharray={s.dash}
                  strokeLinecap="round"
                />
              </svg>
              {s.label}
            </li>
          ),
        )}
      </ul>
      <p className="text-muted mt-2 text-xs">
        Pasa el cursor sobre una facción para resaltar sus conexiones; las bandas enlazan a su
        página.
      </p>
    </div>
  );
}
