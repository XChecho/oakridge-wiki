/** Comprueba que todo enlace interno de `out/` apunte a una página o recurso existente. */
import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(import.meta.dirname, '..', 'out');
if (!fs.existsSync(OUT)) {
  console.error('✗ Falta out/. Ejecuta `pnpm build` primero.');
  process.exit(1);
}

function* htmlFiles(dir: string): Generator<string> {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
let broken = 0;
let checked = 0;
for (const file of htmlFiles(OUT)) {
  const html = fs.readFileSync(file, 'utf8');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    let href = decodeURI(m[1] ?? '');
    if (base && href.startsWith(base)) href = href.slice(base.length);
    if (href.startsWith('/_next/') || href === '') continue;
    checked++;
    const target = path.join(OUT, href);
    const ok =
      fs.existsSync(target) &&
      (fs.statSync(target).isFile() || fs.existsSync(path.join(target, 'index.html')));
    if (!ok) {
      broken++;
      console.error(`✗ ${path.relative(OUT, file)} → ${href}`);
    }
  }
}
console.log(
  broken ? `✗ ${broken} enlaces rotos de ${checked}` : `✓ ${checked} enlaces internos válidos`,
);
process.exit(broken ? 1 : 0);
