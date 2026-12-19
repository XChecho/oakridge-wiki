import { create } from 'zustand';
import type { FactionKey } from '@/lib/types';

interface FilterState {
  query: string;
  faction: FactionKey | 'all';
  block: string | 'all';
  mvpOnly: boolean;
  setQuery: (q: string) => void;
  setFaction: (f: FactionKey | 'all') => void;
  setBlock: (b: string | 'all') => void;
  setMvpOnly: (v: boolean) => void;
  reset: () => void;
}

const initial = { query: '', faction: 'all', block: 'all', mvpOnly: false } as const;

export const useFilters = create<FilterState>((set) => ({
  ...initial,
  setQuery: (query) => set({ query }),
  setFaction: (faction) => set({ faction }),
  setBlock: (block) => set({ block }),
  setMvpOnly: (mvpOnly) => set({ mvpOnly }),
  reset: () => set({ ...initial }),
}));

export interface Filterable {
  n: string;
  al?: string;
  rol: string;
  bio: string;
  f: FactionKey;
  b: string;
  mvp?: boolean;
}

export function matches(
  c: Filterable,
  s: Pick<FilterState, 'query' | 'faction' | 'block' | 'mvpOnly'>,
): boolean {
  if (s.faction !== 'all' && c.f !== s.faction) return false;
  if (s.block !== 'all' && c.b !== s.block) return false;
  if (s.mvpOnly && !c.mvp) return false;
  const q = normalize(s.query.trim());
  if (!q) return true;
  return normalize(`${c.n} ${c.al ?? ''} ${c.rol} ${c.bio}`).includes(q);
}

function normalize(t: string): string {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
