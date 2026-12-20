import type { FactionKey, LoreChar } from './types';

export const GRAPH_W = 1500;
export const GRAPH_H = 1050;

/** Centro de cada grupo en el lienzo: arriba la Placa Sucia, al centro el OPD, abajo las bandas. */
const CLUSTER_CENTER: Record<FactionKey, [number, number]> = {
  opd: [775, 400],
  civ: [300, 288],
  ins: [250, 675],
  pla: [1250, 250],
  pis: [550, 825],
  sin: [862, 850],
  ter: [1188, 675],
  cue: [1362, 912],
};

export interface GraphNode {
  id: string;
  name: string;
  alias?: string;
  rol: string;
  faction: FactionKey;
  slug: string;
  x: number;
  y: number;
  r: number;
  degree: number;
}

export interface EdgeLabel {
  from: string;
  to: string;
  text: string;
}

export interface GraphEdge {
  a: string;
  b: string;
  labels: EdgeLabel[];
}

export interface CharacterGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

/**
 * Construye el grafo de personajes a partir de `rel`. Las relaciones son dirigidas en los datos
 * (cada ficha declara las suyas); aquí se fusionan en aristas no dirigidas conservando ambas
 * etiquetas. El diseño es determinista (espiral de girasol por grupo), sin librerías de física.
 */
export function buildCharacterGraph(
  chars: LoreChar[],
  slugOf: (id: string) => string | undefined,
): CharacterGraph {
  const ids = new Set(chars.map((c) => c.id));
  const edgeMap = new Map<string, GraphEdge>();
  const degree = new Map<string, number>();

  for (const c of chars) {
    for (const [other, text] of c.rel) {
      if (!ids.has(other) || other === c.id) continue;
      const [a, b] = c.id < other ? [c.id, other] : [other, c.id];
      const key = `${a}|${b}`;
      let edge = edgeMap.get(key);
      if (!edge) {
        edge = { a, b, labels: [] };
        edgeMap.set(key, edge);
        degree.set(a, (degree.get(a) ?? 0) + 1);
        degree.set(b, (degree.get(b) ?? 0) + 1);
      }
      edge.labels.push({ from: c.id, to: other, text });
    }
  }

  const byFaction = new Map<FactionKey, LoreChar[]>();
  for (const c of chars) byFaction.set(c.f, [...(byFaction.get(c.f) ?? []), c]);

  const nodes: GraphNode[] = [];
  const SPACING = 46;
  for (const [faction, members] of byFaction) {
    const [cx, cy] = CLUSTER_CENTER[faction];
    // Los más conectados al centro del grupo.
    const sorted = [...members].sort(
      (m, n) => (degree.get(n.id) ?? 0) - (degree.get(m.id) ?? 0) || m.id.localeCompare(n.id),
    );
    sorted.forEach((c, i) => {
      const radius = SPACING * Math.sqrt(i + 0.35);
      const angle = i * 2.399963; // ángulo áureo
      const deg = degree.get(c.id) ?? 0;
      nodes.push({
        id: c.id,
        name: c.n,
        alias: c.al,
        rol: c.rol,
        faction,
        slug: slugOf(c.id) ?? '',
        x: Math.round(cx + radius * Math.cos(angle)),
        y: Math.round(cy + radius * Math.sin(angle)),
        r: 15 + Math.min(deg, 10) * 1.1,
        degree: deg,
      });
    });
  }
  return { nodes, edges: [...edgeMap.values()] };
}
