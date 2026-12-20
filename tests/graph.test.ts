import { describe, expect, it } from 'vitest';
import lore from '../content/lore.json';
import { buildCharacterGraph, GRAPH_H, GRAPH_W } from '../src/lib/graph';
import { axisPercent, parseArcYears, storyYear } from '../src/lib/timeline';
import type { LoreChar } from '../src/lib/types';

const chars = lore.chars as unknown as LoreChar[];

describe('grafo de personajes', () => {
  const g = buildCharacterGraph(chars, (id) => `slug-${id}`);

  it('incluye a todos los personajes', () => {
    expect(g.nodes).toHaveLength(chars.length);
  });

  it('no deja aristas colgantes ni duplicadas', () => {
    const ids = new Set(g.nodes.map((n) => n.id));
    const seen = new Set<string>();
    for (const e of g.edges) {
      expect(ids.has(e.a) && ids.has(e.b)).toBe(true);
      expect(e.a < e.b).toBe(true);
      const k = `${e.a}|${e.b}`;
      expect(seen.has(k)).toBe(false);
      seen.add(k);
      expect(e.labels.length).toBeGreaterThan(0);
    }
  });

  it('coloca cada nodo dentro del lienzo y sin solaparse con otro', () => {
    for (const n of g.nodes) {
      expect(n.x - n.r).toBeGreaterThanOrEqual(0);
      expect(n.y - n.r).toBeGreaterThanOrEqual(0);
      expect(n.x + n.r).toBeLessThanOrEqual(GRAPH_W);
      expect(n.y + n.r).toBeLessThanOrEqual(GRAPH_H);
    }
    for (const [i, a] of g.nodes.entries()) {
      for (const b of g.nodes.slice(i + 1)) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        expect(d, `${a.name} / ${b.name}`).toBeGreaterThan(a.r + b.r - 2);
      }
    }
  });
});

describe('cronología', () => {
  it('interpreta las etiquetas de año de los arcos', () => {
    expect(parseArcYears('A1')).toEqual({ from: 1, to: 1 });
    expect(parseArcYears('A2–3')).toEqual({ from: 2, to: 3 });
    expect(parseArcYears('A1 Otoño')).toEqual({ from: 1, to: 1 });
    expect(parseArcYears('A3+')).toEqual({ from: 3, to: 5 });
    expect(parseArcYears('Prólogo')).toBeNull();
  });

  it('todas las historias tienen año de inicio', () => {
    for (const s of lore.stories) expect(storyYear(s.ini), s.t).not.toBeNull();
  });

  it('el eje va de 0 a 100 %', () => {
    expect(axisPercent(1)).toBe(0);
    expect(axisPercent(6)).toBe(100);
    expect(axisPercent(3.5)).toBe(50);
  });
});
