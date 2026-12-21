import { describe, expect, it } from 'vitest';
import { assetFolder, docSegments, resolveWikiHref, slugify } from '../src/lib/paths';

const characterByPath = new Map([
  ['02_Personajes/Ray_Kowalski.md', 'ray-kowalski'],
  ['02_Personajes/Sargento_Vance.md', 'sargento-vance'],
]);
const ctx = { from: '02_Personajes/Ray_Kowalski.md', characterByPath };

describe('slugify / assetFolder', () => {
  it('normaliza tildes y separadores', () => {
    expect(slugify('Capitan_Miller.md')).toBe('capitan-miller');
    expect(slugify('01_Historia_y_Guion')).toBe('01-historia-y-guion');
    expect(slugify('Año 1')).toBe('ano-1');
    expect(assetFolder('Hector_Navarro.md')).toBe('hector_navarro');
  });
});

describe('resolveWikiHref', () => {
  it('enlaza fichas de personajes', () => {
    expect(resolveWikiHref('Sargento_Vance.md', ctx)).toBe('/wiki/personajes/sargento-vance/');
  });
  it('enlaza documentos relativos con ancla', () => {
    expect(resolveWikiHref('../01_Historia_y_Guion/05_Historias_NPC.md#h', ctx)).toBe(
      '/wiki/docs/01-historia-y-guion/05-historias-npc/#h',
    );
  });
  it('ignora externos, mailto y anclas', () => {
    expect(resolveWikiHref('https://x.dev', ctx)).toBeNull();
    expect(resolveWikiHref('mailto:a@b.c', ctx)).toBeNull();
    expect(resolveWikiHref('#sec', ctx)).toBeNull();
  });
  it('no resuelve recursos que no son markdown', () => {
    expect(resolveWikiHref('../../assets/README.png', ctx)).toBeNull();
    expect(resolveWikiHref('../../assets/escenarios/LEEME.md', ctx)).toBeNull();
  });
});

describe('docSegments', () => {
  it('genera segmentos de URL', () => {
    expect(docSegments('05_Enemigos_y_Casos/Bandas_y_Jefes.md')).toEqual([
      '05-enemigos-y-casos',
      'bandas-y-jefes',
    ]);
  });
});
