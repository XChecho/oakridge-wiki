# Oakridge PD — Landing y Wiki

Sitio estático de **Proyecto A — Oakridge PD** (RPG policial 2D pixel art, Godot 4) con dos partes:

- **`/` — Landing promocional pública:** premisa, bucle diario, carrera, ciudad, facciones (sin spoilers), reparto con arte y paleta.
- **`/wiki` — Wiki interna:** 60 personajes con ficha y arte, pandillas, 16 historias de NPC y todos los documentos de diseño. Contiene spoilers, está marcada `noindex` y se puede excluir del build público.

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

## Landing pública vs. wiki completa

| Build              | Comando                           | Resultado                                                                         |
| :----------------- | :-------------------------------- | :-------------------------------------------------------------------------------- |
| Completo (interno) | `pnpm build`                      | Landing en `/` + wiki en `/wiki`.                                                 |
| Público            | `NEXT_PUBLIC_WIKI=off pnpm build` | Solo la landing. Las rutas de la wiki (`*.wiki.tsx`) no se compilan ni se emiten. |

**Publicar siempre el build público** salvo que se decida exponer la wiki: contiene secretos, finales de arco y contenido marcado «propuesta».

### Configurar la landing

Todo en [`src/config/site.ts`](src/config/site.ts):

- `links`: canales externos (itch.io, Steam, Discord, X, YouTube). Vacío = los botones y la sección no se muestran. No se recolectan datos.
- `featuredCharacters`: N.º de directorio maestro de los personajes visibles (solo con arte y sin spoilers).
- `publicFactions`: facciones visibles; el resto aparece como «expediente restringido».
- `NEXT_PUBLIC_SITE_URL` (variable de entorno): URL pública para Open Graph.
- `public/og.png` se genera con `python3 scripts/make-og.py` (retrato ampliado 8×, solo stdlib).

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
src/app/            landing (/) y layout raíz
src/app/wiki/       wiki (*.wiki.tsx): /wiki, /wiki/personajes, /wiki/pandillas, /wiki/historias, /wiki/docs
src/components/landing/  cabecera y secciones de la landing
src/config/         site.ts (configuración pública de la landing)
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
- Los enlaces entre `.md` se reescriben en build: ficha de personaje → `/wiki/personajes/<slug>/`, otro `.md` → `/wiki/docs/...`.
- Recursos fuera de la wiki (PDF, imágenes del repo del juego) se muestran como texto.

## Roadmap

- Grafo de relaciones y línea de tiempo (existen en `lore_visual` del repo del juego).
- Búsqueda global.
- Cuadro de continuidad (colisiones de nombres e inconsistencias).
