/**
 * Sincroniza el contenido desde el repo del juego (`proyectA`) hacia este repo.
 *
 *   PROYECTA_PATH=../proyectA pnpm sync
 *
 * Genera: content/docs/** (markdown), content/lore.json, content/characters.json y
 * public/personajes/<carpeta>/ (retratos y sprite idle). Todo es reproducible y se versiona
 * para que el repo compile sin acceso al repo del juego.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { CHARACTERS_DIR, NON_CHARACTER_FILES, assetFolder, slugify } from '../src/lib/paths';
import type { CharacterIndexEntry, Lore, Portrait, SpriteSheet } from '../src/lib/types';

const ROOT = path.resolve(import.meta.dirname, '..');
const SOURCE = path.resolve(ROOT, process.env.PROYECTA_PATH ?? '../proyectA');
const DOCS = path.join(SOURCE, 'docs');
const LORE_DIR = path.join(DOCS, '01_Historia_y_Guion', 'lore_visual');
const OUT_DOCS = path.join(ROOT, 'content', 'docs');
const OUT_PUBLIC = path.join(ROOT, 'public', 'personajes');
const SKIP_DIRS = new Set(['lore_visual', 'referencias', 'armario', 'movimiento', 'radio']);

/** Fichas históricas cuyo nombre de archivo no corresponde a la numeración del directorio maestro. */
const LEGACY_IDS: Record<string, string> = {
  '01': 'Protagonista.md',
  '02': 'Capitan_Miller.md',
  '03': 'Sargento_Vance.md',
  '04': 'Elena_Cruz.md',
  '05': 'Teniente_Harlan_Cole.md',
  '13': 'Maya_Lin.md',
  '14': 'Sam_Morales.md',
  '25': 'Claire_Bennett.md',
  '26': 'Frank_Donovan.md',
  '33': 'Viktor_Kovacs.md',
  '41': 'Mateo_Salgado.md',
  '48': 'Nadia_Sterling.md',
  '54': 'Dante_Briggs.md',
};

function fail(msg: string): never {
  console.error(`✗ ${msg}`);
  process.exit(1);
}

function walkMarkdown(dir: string, rel = ''): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      out.push(...walkMarkdown(path.join(dir, entry.name), path.posix.join(rel, entry.name)));
    } else if (entry.name.endsWith('.md')) {
      out.push(path.posix.join(rel, entry.name));
    }
  }
  return out;
}

function loadLore(): Lore {
  const sandbox: Record<string, unknown> = {};
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  for (const file of ['lore-chars-1.js', 'lore-chars-2.js', 'lore-world.js']) {
    const p = path.join(LORE_DIR, file);
    if (!fs.existsSync(p)) fail(`No existe ${p}`);
    vm.runInContext(fs.readFileSync(p, 'utf8'), sandbox, { filename: file });
  }
  const lore = (sandbox.LORE ?? (sandbox.window as Record<string, unknown>).LORE) as
    Lore | undefined;
  if (!lore?.chars?.length) fail('LORE.chars vacío tras evaluar los JS de lore_visual');
  return JSON.parse(JSON.stringify(lore)) as Lore;
}

/** Archivos PNG de la carpeta; si existe `v2/` (arte más detallado), sus archivos sustituyen a los de la raíz. */
function sourceFiles(srcDir: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const dir of [srcDir, path.join(srcDir, 'v2')]) {
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (f.endsWith('.png') && fs.statSync(path.join(dir, f)).isFile()) {
        map.set(f, path.join(dir, f));
      }
    }
  }
  return map;
}

/** Ancho y alto de un PNG (cabecera IHDR). */
function pngSize(file: string): { w: number; h: number } {
  const head = fs.readFileSync(file).subarray(16, 24);
  return { w: head.readUInt32BE(0), h: head.readUInt32BE(4) };
}

const WALK_ROWS = ['Frente', 'Espalda', 'Derecha', 'Izquierda'];
const RADIO_ROWS = ['Neutral', 'Alerta', 'Preocupada'];

/** Hojas animables: caminata (celdas 64×96) y radio (celdas 128×128). */
function collectSheets(folder: string): SpriteSheet[] {
  const srcDir = path.join(SOURCE, 'assets', 'personajes', folder);
  if (!fs.existsSync(srcDir)) return [];
  const sheets: SpriteSheet[] = [];
  const add = (src: string, out: string, label: string, fw: number, fh: number, rows: string[]) => {
    const { w, h } = pngSize(src);
    if (w % fw !== 0 || h !== fh * rows.length) fail(`Hoja con medidas inesperadas: ${src}`);
    fs.mkdirSync(path.join(OUT_PUBLIC, folder), { recursive: true });
    fs.copyFileSync(src, path.join(OUT_PUBLIC, folder, out));
    sheets.push({ file: out, label, frameW: fw, frameH: fh, cols: w / fw, rows });
  };

  // v3 es una propuesta de proporciones en revisión: se muestra aparte, sin sustituir a v2.
  const v3 = path.join(srcDir, 'v3');
  const hasV3 = fs.existsSync(v3);
  for (const [f, src] of sourceFiles(srcDir)) {
    if (/_walk\.png$/i.test(f)) {
      add(src, f, hasV3 ? 'Caminata (v2, actual)' : 'Caminata', 64, 96, WALK_ROWS);
    } else if (/_radio\.png$/i.test(f)) {
      add(src, f, 'Radio', 128, 128, RADIO_ROWS);
    }
  }
  if (hasV3) {
    for (const f of fs.readdirSync(v3).filter((n) => /_walk\.png$/i.test(n))) {
      add(path.join(v3, f), `v3_${f}`, 'Caminata (v3, en revisión)', 64, 96, WALK_ROWS);
    }
  }
  return sheets;
}

/** Capas del armario civil (512×576: 8 columnas × 6 filas), por versión de proporciones. */
function collectWardrobe(folder: string): string[] {
  const base = path.join(SOURCE, 'assets', 'personajes', folder);
  const sources: [string, string][] = [
    ['v2', path.join(base, 'armario', 'animado')],
    ['v3', path.join(base, 'v3', 'civil')],
  ];
  const versions: string[] = [];
  for (const [version, dir] of sources) {
    if (!fs.existsSync(dir)) continue;
    const out = path.join(OUT_PUBLIC, folder, 'armario', version);
    fs.mkdirSync(out, { recursive: true });
    for (const f of fs.readdirSync(dir).filter((n) => n.endsWith('.png'))) {
      const { w, h } = pngSize(path.join(dir, f));
      if (w !== 512 || h !== 576) fail(`Capa con medidas inesperadas: ${path.join(dir, f)}`);
      fs.copyFileSync(path.join(dir, f), path.join(out, f));
    }
    versions.push(version);
  }
  return versions;
}

function collectPortraits(folder: string): { portraits: Portrait[]; sprite: string | null } {
  const srcDir = path.join(SOURCE, 'assets', 'personajes', folder);
  if (!fs.existsSync(srcDir)) return { portraits: [], sprite: null };
  const outDir = path.join(OUT_PUBLIC, folder);
  const files = sourceFiles(srcDir);
  const portraits: Portrait[] = [];
  let sprite: string | null = null;
  for (const f of [...files.keys()].sort()) {
    const isPortrait = /retrato/i.test(f);
    // Sprite de pie y de frente: `*_idle_down.png`, o `*_uniforme.png` (protagonista v2).
    const isSprite = /(idle_down|_uniforme)\.png$/i.test(f);
    if (!isPortrait && !isSprite) continue;
    fs.mkdirSync(outDir, { recursive: true });
    fs.copyFileSync(files.get(f) as string, path.join(outDir, f));
    if (isPortrait) {
      const base =
        f
          .replace(/\.png$/i, '')
          .split('retrato')
          .pop()
          ?.replace(/^_/, '') || 'base';
      // Los retratos de ropa civil se distinguen de los de uniforme.
      const label = /_civil_/i.test(f) ? `civil ${base}` : base;
      portraits.push({ file: f, label });
    } else {
      sprite = f;
    }
  }
  // Uniforme primero: los consumidores usan `portraits[0]` como retrato principal.
  portraits.sort(
    (a, b) => Number(a.label.startsWith('civil')) - Number(b.label.startsWith('civil')),
  );
  return { portraits, sprite };
}

function main(): void {
  if (!fs.existsSync(DOCS)) fail(`No encuentro ${DOCS}. Define PROYECTA_PATH.`);

  // 1. Markdown de docs/
  fs.rmSync(OUT_DOCS, { recursive: true, force: true });
  const files = walkMarkdown(DOCS);
  for (const rel of files) {
    const dest = path.join(OUT_DOCS, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(path.join(DOCS, rel), dest);
  }

  // 2. Lore
  const lore = loadLore();
  fs.writeFileSync(path.join(ROOT, 'content', 'lore.json'), JSON.stringify(lore, null, 1));

  // 3. Índice de personajes (id → ficha)
  const byId = new Map<string, string>();
  for (const [id, file] of Object.entries(LEGACY_IDS)) byId.set(id, file);
  const charFiles = fs
    .readdirSync(path.join(DOCS, CHARACTERS_DIR))
    .filter((f) => f.endsWith('.md') && !NON_CHARACTER_FILES.has(f));
  for (const f of charFiles) {
    const text = fs.readFileSync(path.join(DOCS, CHARACTERS_DIR, f), 'utf8');
    const m = text.match(/N\.º en directorio maestro:\*\*\s*(\d+)/);
    if (m?.[1]) byId.set(m[1], f);
  }
  fs.rmSync(OUT_PUBLIC, { recursive: true, force: true });
  const index: CharacterIndexEntry[] = [];
  const missing: string[] = [];
  for (const c of lore.chars) {
    const file = byId.get(c.id);
    if (!file || !charFiles.includes(file)) {
      missing.push(`${c.id} ${c.n}`);
      continue;
    }
    const folder = assetFolder(file);
    const { portraits, sprite } = collectPortraits(folder);
    index.push({
      id: c.id,
      slug: slugify(file),
      file: path.posix.join(CHARACTERS_DIR, file),
      folder,
      portraits,
      sprite,
      sheets: collectSheets(folder),
      wardrobe: collectWardrobe(folder),
    });
  }
  if (missing.length) fail(`Personajes sin ficha .md: ${missing.join(', ')}`);
  fs.writeFileSync(path.join(ROOT, 'content', 'characters.json'), JSON.stringify(index, null, 1));

  const withArt = index.filter((e) => e.portraits.length).length;
  console.log(
    `✓ ${files.length} docs · ${lore.chars.length} personajes (${withArt} con retrato) · ` +
      `${lore.stories.length} historias · ${lore.factions.length} facciones`,
  );
}

main();
