import type { FactionKey } from './types';

export const FACTION_ORDER: FactionKey[] = ['opd', 'civ', 'ins', 'pis', 'sin', 'ter', 'cue', 'pla'];

/** Clases estáticas (Tailwind no detecta nombres dinámicos). */
export const FACTION_CLASS: Record<FactionKey, { text: string; bg: string; border: string }> = {
  opd: { text: 'text-opd', bg: 'bg-opd', border: 'border-opd' },
  civ: { text: 'text-civ', bg: 'bg-civ', border: 'border-civ' },
  ins: { text: 'text-ins', bg: 'bg-ins', border: 'border-ins' },
  pis: { text: 'text-pis', bg: 'bg-pis', border: 'border-pis' },
  sin: { text: 'text-sin', bg: 'bg-sin', border: 'border-sin' },
  ter: { text: 'text-ter', bg: 'bg-ter', border: 'border-ter' },
  cue: { text: 'text-cue', bg: 'bg-cue', border: 'border-cue' },
  pla: { text: 'text-pla', bg: 'bg-pla', border: 'border-pla' },
};

export const GANG_KEYS: FactionKey[] = ['pis', 'sin', 'ter', 'cue', 'pla'];
