import { describe, expect, it } from 'vitest';
import characters from '../content/characters.json';
import lore from '../content/lore.json';
import { site } from '../src/config/site';

describe('configuración pública de la landing', () => {
  it('solo muestra personajes que existen y tienen retrato', () => {
    for (const id of site.featuredCharacters) {
      const entry = characters.find((c) => c.id === id);
      expect(entry, `personaje ${id}`).toBeDefined();
      expect(entry?.portraits.length, `retrato de ${id}`).toBeGreaterThan(0);
    }
  });

  it('no expone la facción oculta (Placa Sucia)', () => {
    expect(site.publicFactions as readonly string[]).not.toContain('pla');
    for (const k of site.publicFactions) {
      expect(lore.factions.some((f) => f.k === k)).toBe(true);
    }
  });

  it('no muestra al antagonista interno entre los personajes destacados', () => {
    const cole = lore.chars.find((c) => c.n.includes('Cole'));
    expect(site.featuredCharacters as readonly string[]).not.toContain(cole?.id);
  });
});
