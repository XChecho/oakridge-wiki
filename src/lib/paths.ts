import path from 'node:path/posix';

/** Quita tildes, pasa a minúsculas y separa con guiones: `Capitan_Miller` → `capitan-miller`. */
export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\.md$/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Carpeta de assets por convención: `Ray_Kowalski.md` → `ray_kowalski`. */
export function assetFolder(fileName: string): string {
  return fileName
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\.md$/i, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

export const CHARACTERS_DIR = '02_Personajes';
/** Fichas que no son personajes dentro de `02_Personajes`. */
export const NON_CHARACTER_FILES = new Set(['Lista_Relaciones.md', '_Plantilla_Personaje.md']);

export interface LinkContext {
  /** Ruta del documento origen relativa a `content/docs`, p. ej. `02_Personajes/Ray_Kowalski.md`. */
  from: string;
  /** Mapa `ruta/relativa.md` → slug de personaje. */
  characterByPath: ReadonlyMap<string, string>;
}

/**
 * Convierte un enlace relativo de markdown en una ruta de la wiki.
 * Devuelve `null` si el enlace no es interno (externo, ancla pura o mailto).
 */
export function resolveWikiHref(href: string, ctx: LinkContext): string | null {
  if (!href || href.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(href)) return null;
  const [rawPath = '', hash] = href.split('#');
  if (!rawPath) return null;
  const target = path.normalize(path.join(path.dirname(ctx.from), decodeURI(rawPath)));
  const suffix = hash ? `#${hash}` : '';
  // Fuera de `content/docs` (p. ej. `../../assets/...`): no es una página de la wiki.
  if (target.startsWith('..')) return null;
  const character = ctx.characterByPath.get(target);
  if (character) return `/wiki/personajes/${character}/${suffix}`;
  if (target.endsWith('.md')) {
    return `/wiki/docs/${target.replace(/\.md$/i, '').split('/').map(slugify).join('/')}/${suffix}`;
  }
  return null;
}

/** Ruta del documento → segmentos de URL: `01_Historia_y_Guion/05_Historias_NPC.md` → `['01-historia-y-guion','05-historias-npc']`. */
export function docSegments(relPath: string): string[] {
  return relPath.replace(/\.md$/i, '').split('/').map(slugify);
}
