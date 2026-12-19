import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import characters from '../../content/characters.json';
import loreData from '../../content/lore.json';
import { docSegments, slugify, type LinkContext } from './paths';
import type { CharacterIndexEntry, Lore, LoreChar, LoreFaction, LoreStory } from './types';

const DOCS_ROOT = path.join(process.cwd(), 'content', 'docs');

export const lore = loreData as unknown as Lore;
export const characterIndex = characters as CharacterIndexEntry[];

const charById = new Map(lore.chars.map((c) => [c.id, c]));
const entryBySlug = new Map(characterIndex.map((e) => [e.slug, e]));
const entryById = new Map(characterIndex.map((e) => [e.id, e]));

export const characterByPath: ReadonlyMap<string, string> = new Map(
  characterIndex.map((e) => [e.file, e.slug]),
);

export interface Character {
  lore: LoreChar;
  entry: CharacterIndexEntry;
}

export function getCharacters(): Character[] {
  return characterIndex.map((entry) => ({ entry, lore: must(charById.get(entry.id), entry.id) }));
}

export function getCharacterBySlug(slug: string): Character | undefined {
  const entry = entryBySlug.get(slug);
  const l = entry && charById.get(entry.id);
  return entry && l ? { entry, lore: l } : undefined;
}

export function getCharacterSlugById(id: string): string | undefined {
  return entryById.get(id)?.slug;
}

export function getCharacterName(id: string): string {
  return charById.get(id)?.n ?? id;
}

export function getFaction(key: string): LoreFaction | undefined {
  return lore.factions.find((f) => f.k === key);
}

export function getStory(n: number): LoreStory | undefined {
  return lore.stories.find((s) => s.n === n);
}

/** Cuerpo markdown de una ficha de personaje, sin el H1 inicial. */
export function readCharacterMarkdown(entry: CharacterIndexEntry): string {
  return stripTitle(readDoc(entry.file));
}

export function readDoc(relPath: string): string {
  return fs.readFileSync(path.join(DOCS_ROOT, relPath), 'utf8');
}

export function stripTitle(md: string): string {
  return md.replace(/^\s*#\s+.+\n/, '');
}

export interface DocEntry {
  relPath: string;
  segments: string[];
  title: string;
  section: string;
}

function walk(dir: string, rel = ''): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const r = path.posix.join(rel, d.name);
    return d.isDirectory() ? walk(path.join(dir, d.name), r) : d.name.endsWith('.md') ? [r] : [];
  });
}

export function getDocs(): DocEntry[] {
  return walk(DOCS_ROOT)
    .filter((rel) => !characterByPath.has(rel) && !path.posix.basename(rel).startsWith('_'))
    .sort()
    .map((relPath) => {
      const md = readDoc(relPath);
      const title =
        md
          .match(/^#\s+(.+)$/m)?.[1]
          ?.replace(/[`*]/g, '')
          .trim() ?? path.posix.basename(relPath, '.md');
      const dir = path.posix.dirname(relPath);
      return {
        relPath,
        segments: docSegments(relPath),
        title,
        section: dir === '.' ? 'General' : dir.replace(/^\d+_/, '').replace(/_/g, ' '),
      };
    });
}

export function linkContext(from: string): LinkContext {
  return { from, characterByPath };
}

export function docHref(entry: DocEntry): string {
  return `/wiki/docs/${entry.segments.join('/')}/`;
}

function must<T>(value: T | undefined, what: string): T {
  if (value === undefined) throw new Error(`Falta dato de lore para ${what}`);
  return value;
}

export { slugify };
