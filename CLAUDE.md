# CLAUDE.md — oakridge-wiki

Guía para agentes que trabajen en este repo. Idioma de comunicación y de contenido: **español**. Tono frío y técnico.

## Qué es

Sitio estático con dos partes: **landing promocional pública** (`/`) y **wiki interna** (`/wiki`). La wiki estática (Next.js `output: 'export'`) que consulta el contenido de narrativa y personajes del juego **Proyecto A — Copper Hill**. **No es la fuente de verdad del contenido**: la fuente es el repo `proyectA` (`docs/`, `docs/01_Historia_y_Guion/lore_visual/`, `assets/personajes/`). Este repo solo lo sincroniza y lo presenta.

## Reglas

- **Landing pública = sin spoilers.** Solo se muestra lo permitido en `src/config/site.ts` (`featuredCharacters`, `publicFactions`). No mostrar secretos, arcos finales, la facción oculta ni contenido «propuesta» en `/`. Ante la duda, no publicar.
- **Las rutas de la wiki usan la extensión `.wiki.tsx`** (`page.wiki.tsx`, `layout.wiki.tsx`) para que `NEXT_PUBLIC_WIKI=off` las excluya del build (`pageExtensions` en `next.config.ts`). Una ruta nueva de la wiki debe usar esa extensión.
- Todo enlace interno de la wiki empieza por `/wiki/`.

- **No editar a mano** `content/` ni `public/personajes/`: son salida de `pnpm sync`. Cambiar contenido = cambiarlo en `proyectA` y volver a sincronizar.
- TypeScript `strict`; sin `any` (regla ESLint activa). Respetar `noUncheckedIndexedAccess`.
- Server Components por defecto. `'use client'` solo para estado/efectos (hoy: `CharacterExplorer`).
- Estado cliente con **Zustand** (`src/stores/`). Estilos con **Tailwind v4** y tokens de `DESIGN.md`; no hardcodear colores.
- Clases de facción: usar `FACTION_CLASS` (`src/lib/faction.ts`); Tailwind no detecta clases construidas dinámicamente.
- Recursos de `public/` usados en `<img>` deben pasar por `asset()` (respeta `NEXT_PUBLIC_BASE_PATH`).
- Los enlaces entre markdown se resuelven en `src/lib/paths.ts` (`resolveWikiHref`). Cualquier cambio ahí requiere test en `tests/paths.test.ts`.
- No instalar dependencias sin pedirlo. Gestor: **pnpm**.
- Git: Conventional Commits, commits atómicos, ramas `feature/…`, `fix/…`, `refactor/…`.

## Validación antes de declarar éxito

```bash
pnpm check          # lint + typecheck + test + build
pnpm check:links    # enlaces internos de out/
NEXT_PUBLIC_WIKI=off pnpm build && NEXT_PUBLIC_WIKI=off pnpm check:links   # build público
```

## Mapa del código

- `scripts/sync-content.ts` — importa docs, `LORE` (evalúa los JS de `lore_visual` en un `vm`), índice de personajes y retratos. Mapa `LEGACY_IDS` para las 13 fichas históricas cuyo archivo no declara el N.º del directorio maestro.
- `src/lib/graph.ts` — grafo de personajes (aristas fusionadas de `rel`, diseño determinista por facción); `src/lib/timeline.ts` — años de arcos/historias y eje de la cronología. Ambos son puros y tienen tests.
- `src/lib/content.ts` — lectura en build (`server-only`): personajes, facciones, historias, docs.
- `src/lib/paths.ts` — slugs, carpetas de assets, resolución de enlaces.
- `src/app/**` — rutas estáticas con `generateStaticParams`.

## Contexto de dominio

- Juego: RPG policial 2D top-down, Godot 4, estaciones de 28 días. **El juego es continuo y no termina en el Año 5**: los 5 años son la _campaña base_ (contenido original). Nunca presentarlos como duración ni como final, ni en la landing ni en la wiki.
- Facciones (orden recomendado de la campaña base, no calendario fijo; cada una tiene presión 0–100 que sube si se la descuida): Pistones de Hierro (A1–2), Sindicato Pálido (A2–3), Banda del Terciopelo (A3–4), Cuervos del Bosque (A4–5), Red de la Placa Sucia (transversal, Cole). Principio de **vacío de poder**: al caer una banda emerge otra.
- Marcas _(propuesta)_ / _(nuevo)_ = contenido no aprobado; mostrarlo sin presentarlo como canon.
- Arte pixel art 32×32 por tile; retratos y sprites se renderizan con `image-rendering: pixelated`.
