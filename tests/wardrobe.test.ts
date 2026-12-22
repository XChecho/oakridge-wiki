import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { layersFor, PRESETS, SLOTS } from '../src/lib/wardrobe';

const dir = path.join(__dirname, '../public/personajes/protagonista/armario');

describe('armario civil', () => {
  it('usa los brazos cuando no hay chaqueta', () => {
    expect(layersFor({ shirt: 'roja', jacket: '', pants: 'gris', shoes: 'negros' })).toEqual([
      'gris',
      'negros',
      'roja',
      'brazos',
      'manos',
      'cabeza',
    ]);
  });

  it.each(['v2', 'v3'])('tiene en %s todas las capas del catálogo', (version) => {
    const ids = [...SLOTS.flatMap((s) => s.options.map(([id]) => id)), 'brazos', 'manos', 'cabeza'];
    for (const id of ids.filter(Boolean)) {
      expect(fs.existsSync(path.join(dir, version, `${id}.png`)), id).toBe(true);
    }
  });

  it('solo define conjuntos con prendas del catálogo', () => {
    for (const { outfit } of PRESETS) {
      for (const s of SLOTS) expect(s.options.map(([id]) => id)).toContain(outfit[s.key]);
    }
  });
});
