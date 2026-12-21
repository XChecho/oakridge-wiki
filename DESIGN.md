# DESIGN.md — Sistema de diseño de la wiki

Dirección: **expediente policial sobre interfaz de 16 bits**. Oscura por defecto, sobria, legible; el pixel art de los personajes es protagonista y la UI no compite con él.

## Principios

1. **Contenido primero.** Texto largo en columna de ~78 caracteres; tablas con scroll horizontal propio.
2. **Pixel art intacto.** Retratos y sprites siempre con `image-rendering: pixelated`, sin suavizado ni escalado fraccionario forzado.
3. **Facción = color.** Cada facción tiene un color fijo, usado en insignias, bordes y enlaces; nunca como único indicador (siempre con texto).
4. **Accesible.** Contraste AA, foco visible, navegación por teclado, `prefers-reduced-motion` respetado, enlace «Saltar al contenido».

## Tokens

Definidos en `src/app/globals.css` (`:root` + `@theme inline`). Modo oscuro por defecto; modo claro vía `prefers-color-scheme`.

| Token         | Oscuro    | Claro     | Uso                                 |
| :------------ | :-------- | :-------- | :---------------------------------- |
| `--bg`        | `#12161d` | `#eceff3` | Fondo de página                     |
| `--surface`   | `#181c24` | `#ffffff` | Paneles                             |
| `--surface-2` | `#20252f` | `#f4f6f9` | Encabezados de tabla, código, chips |
| `--ink`       | `#e8eef5` | `#16202b` | Texto principal                     |
| `--muted`     | `#8d97a5` | `#566272` | Texto secundario                    |
| `--line`      | `#3d4454` | `#c9d0da` | Bordes de 2 px                      |
| `--accent`    | `#2d7ff9` | `#1f4e8c` | Enlaces, foco, selección            |
| `--amber`     | `#e3b341` | `#8a6a12` | Citas, etiquetas, MVP               |
| `--alert`     | `#d9383a` | `#b3261e` | Estados críticos                    |

Base: paleta oficial de la Biblia de Arte 32×32 (`docs/06_Produccion_y_MVP/Biblia_de_Arte_32x32.md`), con el fondo oscurecido para contraste.

### Colores de facción

| Clave | Facción              | Oscuro    | Claro     |
| :---- | :------------------- | :-------- | :-------- |
| `opd` | OPD y Academia       | `#7fb0f0` | `#2a5ea8` |
| `civ` | Ciudad               | `#a3afbf` | `#5f6b7a` |
| `ins` | Instituciones        | `#b39be0` | `#6a4fa0` |
| `pis` | Pistones de Hierro   | `#e0803f` | `#b8531a` |
| `sin` | Sindicato Pálido     | `#6cc4b8` | `#2f8a80` |
| `ter` | Banda del Terciopelo | `#d070a4` | `#8a2b5e` |
| `cue` | Cuervos del Bosque   | `#8fb87a` | `#4b6b3a` |
| `pla` | Placa Sucia          | `#e0bd5a` | `#7a5f12` |

## Tipografía

- Sans de sistema para cuerpo; monoespaciada de sistema para etiquetas (`font-mono`, mayúsculas, `tracking-wide`, 10–12 px).
- Sin fuentes remotas: el build no depende de red y el sitio carga sin parpadeo.
- Escala: título de página `text-3xl` · sección `text-xl` · etiqueta `text-xs` mono.

## Componentes

- **`.panel`:** borde 2 px `--line`, radio 2 px, sombra dura de 3 px (sin desenfoque). Es la unidad visual base.
- **`.lift`:** hover que desplaza 1 px con `steps(3)`; solo sin `prefers-reduced-motion`.
- **`FactionBadge`:** borde 2 px + cuadro de color + texto en mayúsculas.
- **`Portrait`:** arte `pixelated` o marcador con iniciales y color de facción cuando falta el retrato.
- **`CharacterExplorer`:** búsqueda (sin tildes), bloque, facción (chips con `aria-pressed`), MVP; contador `aria-live`.
- **`Markdown` (`.md`):** `h2` con subrayado de 2 px, `blockquote` con barra ámbar, tablas con encabezados mono.

## Landing

- Secciones con ancla: `#inicio` (hero con retrato del protagonista), `#juego`, `#ciudad`, `#facciones`, `#personajes`, `#arte`, `#seguir`. Componente `Section` (etiqueta ámbar mono + título).
- Tono: promocional pero sobrio; sin superlativos ni capturas inventadas. El arte real es el protagonista.
- Facciones: tarjeta con barra lateral de color; las no públicas se muestran como «expediente restringido» (borde discontinuo, texto tachado).
- CTA: solo enlaces externos configurados en `src/config/site.ts`; sin formularios.
- Open Graph: `public/og.png` (512×512, retrato del protagonista ampliado sin suavizado).

## Layout

- Contenedor `max-w-6xl`, padding horizontal 16 px.
- Ficha de personaje: barra lateral de 18 rem (retrato, datos, vínculos) + columna de lectura; en móvil se apila.
- Rejillas: 1 columna móvil, 2 en `sm`/`md`, 3 en `lg` para personajes.

## Hacer / no hacer

- Hacer: reutilizar tokens y `FACTION_CLASS`; probar claro y oscuro.
- No hacer: negro puro, sombras difusas, gradientes decorativos, color de facción sin etiqueta textual.

## Pendiente

- Selector manual de tema (hoy sigue al sistema).

## Landing (`/`): excepción de estilo

La landing es el cartel del juego y **rompe a propósito** las reglas «sin gradientes ni sombras difusas» de la wiki. Todo su CSS vive en `src/app/landing.css` bajo `.landing`; no debe filtrarse a `/wiki`.

- **Siempre oscura** (tokens redefinidos en `.landing`), con luces de sirena rojo `--siren-r` / azul `--siren-b` y ámbar de acento.
- **Tipografía:** titulares en Anton (`next/font/google`, autoalojada en build, clase `.display`); cuerpo en la pila del sistema.
- **Formas:** secciones en bandas inclinadas (`clip-path`, `.sec--panel|siren` + `--down|--up`), tarjetas de esquinas cortadas (`.cut` / `Cut`), octógono con borde cónico giratorio en el hero, escalera de carrera, bento de distritos, cintas en marquesina, cinta de precaución.
- **Movimiento:** aparición al hacer scroll (`Reveal`), inclinación 3D (`Tilt`), contadores (`Counter`), paralaje del hero (`HeroStage`), barra de progreso y enlace activo en la cabecera. Botones (`.btn`) con barrido de brillo, escala y flecha en hover.
- **Accesibilidad:** con `prefers-reduced-motion` todo queda estático y visible; sin JS el contenido sigue visible (`@media (scripting: none)`); las formas decorativas son `aria-hidden`.
- **Sin spoilers:** las reglas de contenido de `src/config/site.ts` siguen vigentes.

## Wiki: grafo y cronología

- **Relaciones** (`/wiki/relaciones`): SVG propio, sin librerías. Nodo = círculo con iniciales y borde del color de facción; tamaño ∝ conexiones. Hover resalta vecinos y atenúa el resto; clic abre el detalle. Vista «Facciones» con 4 tipos de arista que no dependen solo del color (trazo distinto + rótulo).
- **Cronología** (`/wiki/cronologia`): eje de la campaña base (5 años × 4 estaciones; el juego continúa después); barra llena = banda activa, rayada = latente; matriz de hilos y tarjetas por año con selector de arco de personaje.
