export type FactionKey = 'opd' | 'civ' | 'ins' | 'pis' | 'sin' | 'ter' | 'cue' | 'pla';

export interface LoreChar {
  id: string;
  n: string;
  al?: string;
  ed?: number | string;
  rol: string;
  f: FactionKey;
  b: string;
  mvp?: boolean;
  look: string;
  bio: string;
  cv: string[];
  mot: string;
  sec: string;
  rel: [string, string][];
  arc: [string, string][];
  q: string;
  hook: string;
}

export interface LoreFaction {
  k: FactionKey;
  n: string;
  en?: string;
  icon?: string;
  act: [number, number];
  lat: [number, number] | null;
  lema: string;
  sintesis: string;
  origen: [string, string][];
  ideo: string;
  tiers: [string, string][];
  terr: string;
  delitos: string;
  firma: string;
  visual: string;
  riv: [FactionKey, string][];
  caida: string;
  hilos: string[];
  miembros: string[];
}

export interface LoreStory {
  n: number;
  t: string;
  who: string[];
  tp: string;
  ini: string;
  premisa: string;
  beats: string[];
  dilema: string;
  premio: string;
  ignorar: string;
  hilo: string;
}

export interface LoreYear {
  y: number;
  t: string;
  rango: string;
  bandas: string;
  resumen: string;
  hitos: string[];
  pistas?: string[];
}

export type EdgeKind = 'war' | 'pact' | 'press' | 'scorn';

/** Grafo macro de facciones (coordenadas en un lienzo de ~780×470). */
export interface LoreGraph {
  nodes: Record<string, { x: number; y: number; l: string; c: FactionKey }>;
  edges: [string, string, EdgeKind, string][];
}

/** Hilo narrativo: avance por año (clave = número de año). */
export interface LoreThread {
  n: string;
  c: FactionKey;
  p: Record<string, string>;
}

export interface Lore {
  chars: LoreChar[];
  factionMeta: Record<FactionKey, { n: string; c: FactionKey }>;
  blocks: Record<string, string>;
  factions: LoreFaction[];
  stories: LoreStory[];
  storyTypes: Record<string, string>;
  years: LoreYear[];
  graph: LoreGraph;
  threads: LoreThread[];
}

export interface Portrait {
  file: string;
  label: string;
}

export interface SpriteSheet {
  file: string;
  label: string;
  frameW: number;
  frameH: number;
  cols: number;
  /** Nombre de cada fila de la hoja (dirección o estado). */
  rows: string[];
}

export interface CharacterIndexEntry {
  id: string;
  slug: string;
  /** Ruta del `.md` relativa a `content/docs`. */
  file: string;
  /** Carpeta de assets (`assets/personajes/<folder>/`). */
  folder: string;
  portraits: Portrait[];
  sprite: string | null;
  sheets: SpriteSheet[];
  /** Versiones del armario por capas disponibles (p. ej. `v2`, `v3`). */
  wardrobe: string[];
}
