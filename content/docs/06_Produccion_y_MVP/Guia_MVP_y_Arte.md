# Guía de Pre-Producción: MVP, Mundo Abierto y Especificaciones de Arte

> Antes de dibujar sprites finales o escribir todos los eventos de la campaña base de 5 años, necesitamos fijar **cuál es el MVP jugable** y **las reglas técnicas del Pixel Art** para que todo encaje perfectamente en Godot 4 sin rehacer trabajo.

---

## 1. Definición del MVP (Vertical Slice Jugable)

En lugar de construir los 5 años y 5 distritos de golpe, el **MVP** demuestra el bucle completo del juego en pequeño:

- **Contenido temporal:** **3 días jugables de Primavera (Año 1)** (o Prólogo corto + Día 1 y 2).
- **Mapa abierto MVP:** **Distrito Central (bloque compacto)** + **3 interiores** (Tu Departamento en Copper Hill, Comisaría Central, *Oakridge Diner*). El edificio queda en el borde noroeste del bloque compacto, así que el MVP no necesita un mapa extra.
- **Elenco MVP (5 personajes):** Protagonista (uniforme y civil), Sargento Vance (FTO), Capitán Miller, Maya Lin y 2–3 civiles/sospechosos genéricos (con variación de color).
- **Vehículo MVP:** 1 **Sedán Patrulla** funcional (subir/bajar, conducir, sirena; la camioneta 4x4 queda para desbloqueo posterior).
- **Herramientas MVP:** Radio (llamados de Elena), Gas Pimienta, Esposas + Derechos Miranda, y Papeleo rápido al final del turno.
- **Eventos MVP:**
  - **2 Eventos Pequeños** en tiempo real (ej. choque o robo en tienda + venta ilegal en esquina).
  - **1 Evento Mediano** que detiene el reloj (ej. *Cicloruta Nocturna* o *Partido de Fin de Semana*).

---

## 2. Especificaciones Técnicas de Arte (Biblia Visual)

> **Regla de oro:** Todos los artistas/herramientas deben usar exactamente la misma escala de píxeles y perspectiva antes de producir un solo asset final.

### A. Cámara, Perspectiva y Cuadrícula (Propuesta estándar estilo *Stardew Valley*)
- **Perspectiva:** **Top-Down 3/4** (se ve el techo y la fachada frontal de edificios; los personajes muestran cuerpo completo y rostro).
- **Resolución base del juego:** `640 x 360 px` (escala entera perfecta x3 a `1920x1080` y x2 a `1280x720`).
- **Tamaño de Tile (cuadrícula base):** **`32 x 32 px`** (definido para mayor detalle en uniformes, vehículos y armas).
  - *Personajes:* `32 x 48 px` (proporción 1 tile de ancho x 1.5 tiles de alto).
  - *Vehículos:* Sedán Patrulla `64 x 48 px` (horizontal) / `48 x 64 px` (vertical); Camioneta 4x4 `80 x 48 px`.
- **Paleta de color:** Fijar 1 paleta unificada (ej. 32–64 colores con tonos urbanos ligeramente desaturados + acentos vibrantes en luces de sirena y señales).

### B. Reglas de Personajes y Animaciones
- **Personajes.** Usamos las cuatro vistas originales de frente, espalda, derecha e izquierda. Conservamos las animaciones aprobadas de cada personaje. Las pruebas de 8 y 16 direcciones quedan archivadas fuera del MVP.
- **Patrulla.** La cantidad de vistas se decidirá al probar los giros dentro del juego con la cámara y la escala del mapa.
- **Animaciones mínimas para MVP:**
  1. `idle` (2–4 frames).
  2. `walk` (4 frames por dirección).
  3. *(Luego)* `aim_pistol` / `pepper_spray` / `cuffing`.
- **Retratos de diálogo (Portraits):** Cuadrados (`64 x 64 px` o `96 x 96 px`) con **3 expresiones iniciales**: Neutral, Serio/Enojado, Sonriendo/Aliviado.

### C. Reglas del Mundo Abierto y Escenarios
- **Arquitectura en Godot:**
  - **Exterior:** Un mapa abierto continuo (`TileMapLayer`) dividido por calles anchas (para persecuciones en camioneta) y callejones estrechos (para huir a pie).
  - **Interiores y Eventos Grandes:** Escenas separadas; entrar por una puerta hace un *fade* rápido al interior (igual que *Stardew Valley*), manteniendo el mapa exterior ligero y ordenado.
- **Módulos de Tileset MVP:**
  - Suelo: Asfalto (recto, curvas, cruces peatonales), acera con bordillo, tierra/parque, pasto.
  - Edificios: Kit modular de paredes, ventanas, techos + carteles clave (`POLICE`, `DINER`, `APTS`).
  - Props urbanos: Semáforos, hidrantes, bancas, botes de basura, farolas (con punto de luz nocturna).

---

## 3. Checklist de Producción Antes de los Eventos (Orden Recomendado)

1. **Distribución aprobada** en el [Plano maestro 04](../03_Mundo_y_Ambientes/Plano_Maestro_04.md). Pendiente de validar dimensiones y recorridos en Godot.
2. **Biblia de Arte (`32 x 32 px`):** Paleta oficial de 32 colores, layouts de spritesheets y lista exacta de archivos Lote 1 en [Biblia de Arte Pixel Art (`32 x 32 px`)](Biblia_de_Arte_32x32.md).
3. **Prototipo "Cajas Grises" en Godot (sin esperar al arte final):** Probar cámara, caminar, subir al Sedán Patrulla, reloj de 28 días y colisiones mientras el arte se dibuja en paralelo.
4. **Lista de Arte MVP (Lote 1):**
   - Tileset básico `32x32` de calle + acera + 3 edificios clave.
   - Spritesheet base del Protagonista + Vance + **Sedán Patrulla**.
   - Retratos de Miller, Vance, Elena y Maya.
5. **Audio Mínimo MVP:** 1 música tranquila de patrulla/día, sirena corta, beep de radio, pasos, clic de papeleo.
