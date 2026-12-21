import type { FactionKey } from './types';

/** Valores de la PROPUESTA de diseño (Presion_y_Rotacion_de_Bandas.md). Se balancean en pruebas. */
export const PRESSURE = {
  min: 0,
  max: 100,
  weeklyDrift: 2,
  arrest: -4,
  bossOperation: -35,
  vacuumOnDismantle: 8,
  ignoredEvent: 12,
  dismantledFloor: 10,
} as const;

export type PressureState = 'latente' | 'activa' | 'fuerte' | 'dominante';

export const STATE_LABEL: Record<PressureState, string> = {
  latente: 'Latente',
  activa: 'Activa',
  fuerte: 'Fuerte',
  dominante: 'Dominante',
};

export const STATE_EFFECT: Record<PressureState, string> = {
  latente: 'Eventos pequeños esporádicos.',
  activa: 'Zonas calientes, eventos pequeños diarios.',
  fuerte: 'Eventos medianos extra; sube el costo de patrullar sus zonas; testigos más reacios.',
  dominante:
    'Sus eventos grandes se adelantan o se repiten; cae la reputación en Ciudad; riesgo de perder un distrito.',
};

export type PressureMap = Record<string, number>;

export function clampPressure(v: number): number {
  return Math.max(PRESSURE.min, Math.min(PRESSURE.max, Math.round(v)));
}

export function pressureState(v: number): PressureState {
  if (v <= 25) return 'latente';
  if (v <= 50) return 'activa';
  if (v <= 75) return 'fuerte';
  return 'dominante';
}

export type PressureAction =
  | { type: 'weeks'; n: number }
  | { type: 'arrest'; gang: FactionKey }
  | { type: 'boss'; gang: FactionKey }
  | { type: 'dismantle'; gang: FactionKey }
  | { type: 'ignored'; gang: FactionKey };

/** Función pura: aplica una acción y devuelve un estado nuevo. */
export function applyPressure(state: PressureMap, a: PressureAction): PressureMap {
  const next: PressureMap = { ...state };
  const add = (k: string, d: number) => {
    next[k] = clampPressure((next[k] ?? 0) + d);
  };
  switch (a.type) {
    case 'weeks':
      for (const k of Object.keys(next)) add(k, PRESSURE.weeklyDrift * a.n);
      break;
    case 'arrest':
      add(a.gang, PRESSURE.arrest);
      break;
    case 'boss':
      add(a.gang, PRESSURE.bossOperation);
      break;
    case 'ignored':
      add(a.gang, PRESSURE.ignoredEvent);
      break;
    case 'dismantle':
      for (const k of Object.keys(next)) {
        if (k === a.gang) next[k] = Math.min(next[k] ?? 0, PRESSURE.dismantledFloor);
        else add(k, PRESSURE.vacuumOnDismantle);
      }
      break;
  }
  return next;
}
