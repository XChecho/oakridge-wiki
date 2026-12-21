import { describe, expect, it } from 'vitest';
import { applyPressure, pressureState } from '../src/lib/pressure';

describe('presión por banda', () => {
  it('clasifica los umbrales del documento', () => {
    expect(pressureState(0)).toBe('latente');
    expect(pressureState(25)).toBe('latente');
    expect(pressureState(26)).toBe('activa');
    expect(pressureState(50)).toBe('activa');
    expect(pressureState(51)).toBe('fuerte');
    expect(pressureState(75)).toBe('fuerte');
    expect(pressureState(76)).toBe('dominante');
    expect(pressureState(100)).toBe('dominante');
  });

  it('sube sin atender, con tope en 100, sin mutar el estado', () => {
    const s = { pis: 90, sin: 10 };
    const n = applyPressure(s, { type: 'weeks', n: 10 });
    expect(n.pis).toBe(100);
    expect(n.sin).toBe(30);
    expect(s.pis).toBe(90);
  });

  it('desarticular baja la banda y sube las demás (vacío de poder)', () => {
    const n = applyPressure({ pis: 80, sin: 20, ter: 98 }, { type: 'dismantle', gang: 'pis' });
    expect(n.pis).toBe(10);
    expect(n.sin).toBe(28);
    expect(n.ter).toBe(100);
  });

  it('un operativo contra el jefe no baja de 0', () => {
    expect(applyPressure({ cue: 20 }, { type: 'boss', gang: 'cue' }).cue).toBe(0);
  });
});
