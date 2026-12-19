# Oakridge PD — Wiki

Sitio estático de consulta para **Proyecto A — Oakridge PD** (RPG policial 2D pixel art, Godot 4). Presenta los 60 personajes con ficha y arte, las pandillas, las 16 historias de NPC y todos los documentos de diseño del repo del juego.

- **Stack:** Next.js (App Router, `output: 'export'`), React, TypeScript `strict`, Tailwind CSS v4, Zustand, `react-markdown` + `remark-gfm`.
- **Contenido:** no se escribe aquí. Se sincroniza desde el repo del juego (`proyectA`) con `pnpm sync` y se versiona en `content/` y `public/personajes/`.

## Requisitos

- Node.js ≥ 20.9 (ver `.nvmrc`) y pnpm.
- Una copia local del repo del juego para sincronizar (por defecto `../proyectA`).

## Inicio rápido

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

El repo ya incluye el contenido sincronizado, por lo que `pnpm dev` y `pnpm build` funcionan sin el repo del juego.

## Comandos

| Comando                                      | Qué hace                                                                                      |
| :------------------------------------------- | :-------------------------------------------------------------------------------------------- |
| `pnpm dev`                                   | Servidor de desarrollo.                                                                       |
| `pnpm build`                                 | Genera el sitio estático en `out/`.                                                           |
| `pnpm start`                                 | Sirve `out/` en `http://127.0.0.1:4173` (puerto opcional: `node scripts/serve-out.mjs 5000`). |
| `pnpm sync`                                  | Importa docs, lore y retratos desde el repo del juego.                                        |
| `pnpm check:links`                           | Verifica los enlaces internos de `out/` (requiere `pnpm build`).                              |
| `pnpm lint` · `pnpm typecheck` · `pnpm test` | Calidad.                                                                                      |
| `pnpm check`                                 | Lint + tipos + tests + build.                                                                 |

## Flujo de trabajo con el repo del juego

```
proyectA/ (docs .md, lore_visual/*.js, assets/personajes/)
        │   PROYECTA_PATH=../proyectA pnpm sync
        ▼
oakridge-wiki/content/docs/**         ← markdown espejo de docs/
oakridge-wiki/content/lore.json       ← datos de lore_visual (personajes, facciones, historias)
oakridge-wiki/content/characters.json ← índice id → ficha → retratos
oakridge-wiki/public/personajes/**    ← retratos y sprite idle
```

1. En el repo del juego se edita una ficha o se añade arte.
2. `pnpm sync` en este repo; revisar `git diff`.
3. `pnpm check` y commit (`docs:` para contenido, `feat:`/`fix:` para código).

### Arte de personajes (worktree de diseño)

El sitio detecta arte por convención, sin cambios de código:

- Carpeta: `assets/personajes/<nombre_del_archivo_de_la_ficha_en_minusculas>/` (ej. `Ray_Kowalski.md` → `ray_kowalski/`).
- Retratos: cualquier `*.png` cuyo nombre contenga `retrato` (el primero en orden alfabético es el principal).
- Sprite: `*_idle_down.png`.
- Sin arte, se muestra un marcador con iniciales y color de facción.

## Estructura

```
src/app/            rutas: /, /personajes, /pandillas, /historias, /docs
src/components/     Markdown, Portrait, CharacterExplorer (client), FactionBadge, Header
src/lib/            paths (slugs y enlaces), content (lectura en build), faction, types
src/stores/         filtros del explorador (Zustand)
scripts/            sync-content, check-links, serve-out
content/ · public/personajes/   contenido sincronizado (generado, versionado)
tests/              Vitest
```

## Despliegue

El resultado de `pnpm build` es estático (`out/`). Para servirlo bajo una subruta (p. ej. GitHub Pages en `/oakridge-wiki`):

```bash
NEXT_PUBLIC_BASE_PATH=/oakridge-wiki pnpm build
```

## Convenciones del contenido

- Lo marcado como _(propuesta)_ o _(nuevo)_ no es canon: requiere aprobación.
- Los enlaces entre `.md` se reescriben en build: ficha de personaje → `/personajes/<slug>/`, otro `.md` → `/docs/...`.
- Recursos fuera de la wiki (PDF, imágenes del repo del juego) se muestran como texto.

## Roadmap

- Grafo de relaciones y línea de tiempo (existen en `lore_visual` del repo del juego).
- Búsqueda global.
- Cuadro de continuidad (colisiones de nombres e inconsistencias).
