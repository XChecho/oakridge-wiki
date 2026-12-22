# Biblia de Arte Pixel Art (`32 x 32 px`) — Copper Hill

> **Objetivo:** Esta guía fija todas las reglas visuales para que cualquier sprite, tileset, retrato o vehículo que se dibuje o genere encaje al 100% dentro de **Godot 4** sin mezclar estilos ni proporciones.

---

## 1. Reglas Base de Proporción y Cámara

- **Resolución base del juego:** `640 x 360 px` (aspecto 16:9, escalado entero `Nearest` / sin filtro borroso).
- **Cuadrícula del mundo (Tile):** **`32 x 32 px`**.
- **Perspectiva:** **Top-Down 3/4** (estilo *Stardew Valley* / *Eastward*):
  - Los muros frontales de edificios muestran altura (**2 a 3 tiles de pared** = `64–96 px`) + **1–2 tiles de techo** arriba.
  - Los vehículos y personajes se dibujan viendo ligeramente desde arriba, mostrando rostro, torso, piernas y techo del carro.
- **Iluminación global:** Luz principal desde **arriba a la izquierda (45°)**.
- **Contornos (*Outlines*):** **Nunca usar negro puro `#000000`**. Usar contornos tintados oscuros (ej. `#141824` para ropa/metal y `#2B1D19` para piel/madera).
- **Sombras en suelo:** Se dibujan aparte o en transparencia oscura (`#0F1423` al `35%` de opacidad): elipse suave bajo los pies y rectángulo redondeado bajo los vehículos.

---

## 2. Paleta Oficial de Color de Oakridge (Base 32 Colores)

> **Regla:** Los fondos/calles usan tonos **ligeramente apagados** para que los personajes, las patrullas, los sospechosos y las luces de sirena destaquen al instante.

### Asfalto, Acera y Ciudad
- `#181C24` — Sombra profunda / Contorno frío
- `#2B303C` — Asfalto oscuro (calle)
- `#3D4454` — Asfalto claro / desgaste
- `#656E7E` — Acera gris sombra
- `#8D97A5` — Acera principal
- `#B8C0CC` — Borde de acera / líneas blancas desgastadas
- `#E3B341` — Líneas viales amarillas / placa policial

### Uniforme Oakridge PD y Vehículos
- `#13233F` — Azul marino sombra (uniforme / patrulla)
- `#1F3B6E` — Azul policial base
- `#3860A8` — Azul policial luz
- `#E8EEF5` — Blanco carrocería / camisa mando
- `#C2CEDB` — Blanco sombra carrocería

### Edificios (Ladrillo, Madera, Vidrio)
- `#4A2521` — Ladrillo sombra
- `#7A3B32` — Ladrillo rojo base (*Comisaría / Diner*)
- `#A65646` — Ladrillo luz
- `#593E2B` — Madera oscura / puertas
- `#8C6242` — Madera media
- `#4D85A8` — Vidrio ventana base
- `#8AC4E0` — Reflejo de vidrio

### Pieles Base (Combinables)
- `#F2C6A0` / `#D69971` — Piel clara (luz / sombra)
- `#C6865C` / `#965A38` — Piel media (luz / sombra)
- `#73442E` / `#4A291C` — Piel oscura (luz / sombra)

### Naturaleza (Base Primavera) y Alertas
- `#234A2D` — Árbol sombra
- `#397343` — Pasto / follaje base
- `#62A358` — Pasto / follaje luz
- `#D9383A` — Rojo sirena / Alerta Código Rojo / HP
- `#2D7FF9` — Azul sirena / HUD Policía
- `#F29F3D` — Ámbar / Luz de Diner / Advertencia

> *Cambio de estaciones:* En **Otoño**, los verdes pasan a ocres/naranjas (`#B86B2B`, `#D4933E`) y la luz general se tiñe levemente fría; en **Invierno**, se añade nieve blanca-azulada (`#DCE8F2`, `#B2C7DB`) sobre techos, pasto y bordes de calle.

---

## 3. Especificaciones de Spritesheets y Retratos

### A. Personajes (`32 x 48 px` por frame)
Cada personaje ocupa un lienzo de **`32 px` de ancho × `48 px` de alto** (los pies apoyan en los `4 px` inferiores).

- **Distribución del Spritesheet (`128 x 192 px` mínimo por personaje):**
  - **Fila 1 (`y: 0`):** `Idle` — 2 frames mirando Abajo, 2 frames mirando Arriba *(o 4 frames Abajo)*.
  - **Fila 2 (`y: 48`):** `Walk Abajo` — 4 frames.
  - **Fila 3 (`y: 96`):** `Walk Arriba` — 4 frames.
  - **Fila 4 (`y: 144`):** `Walk Derecha` — 4 frames *(en Godot se espeja horizontalmente para caminar a la Izquierda)*.
- **Opcional Fase 2 (Acción):** Fila extra con `aim_pistol` (brazo extendido), `pepper_spray` y `cuffing`.

### B. Vehículos (Sedán Patrulla y Civiles)
- **Sedán Patrulla (Vista horizontal):** **`64 x 48 px`** (2 tiles de largo × 1.5 tiles de alto).
- **Sedán Patrulla (Vista vertical — arriba / abajo):** **`48 x 64 px`**.
- **Camioneta 4x4 (Post-MVP):** **`80 x 48 px`** (horizontal) / **`48 x 80 px`** (vertical).
- **Frames de animación de Patrulla:**
  1. `Normal` (luces apagadas).
  2. `Sirena A` (luz roja encendida, azul apagada).
  3. `Sirena B` (luz azul encendida, roja apagada).

### C. Retratos de Diálogo (`64 x 64 px`)
- Estilo busto (cabeza + hombros + cuello del uniforme/ropa).
- Fondo transparente (el cuadro de diálogo en Godot pone el fondo).
- **3 expresiones MVP por personaje:** `_neutral.png`, `_serio.png`, `_alegre.png` (opcional `_alerta.png`).

---

## 4. Checklist de Tileset Mínimo (`32 x 32 px`) para el Distrito Central

Para armar todo el mapa exterior MVP (`80 x 60 tiles`) necesitas dibujar solo **~26 tiles modulares**:

1. **Vías (8 tiles):** Asfalto liso, línea amarilla horizontal, línea amarilla vertical, paso peatonal (cebra H/V), borde de asfalto con alcantarilla, cruce sin líneas, mancha/grieta de asfalto.
2. **Aceras y Parque (6 tiles):** Acera lisa, 4 esquinas/bordillos de acera (arriba, abajo, izq, der), pasto liso + pasto con florecitas de primavera.
3. **Edificios Modulares (8 tiles):** Pared ladrillo rojo (Comisaría/Diner), pared concreto claro (Banco/Deptos), techo plano oscuro con borde, ventana tienda grande, ventana departamento, puerta doble comisaría, puerta sencilla, cartel pixel art (`OPD`, `DINER`, `APTS`).
4. **Props Urbanos (6 tiles):** Árbol de primavera (`32x64 px` = 1×2 tiles), farola urbana (`32x64 px`), hidrante rojo, banca de parque, bote de basura, cono naranja policial.

---

## 5. Lista Priorizada de Producción — Lote 1 (MVP)

Sube o guarda los primeros archivos respetando estas rutas exactas dentro de `assets/`:

| Categoría | Archivo exacto en `assets/` | Medida |
| :--- | :--- | :--- |
| **Protagonista** | `assets/personajes/protagonista/char_prota_uniforme_sheet.png` | `128 x 192 px` |
| **Protagonista (Civil)** | `assets/personajes/protagonista/char_prota_civil_sheet.png` | `128 x 192 px` |
| **Sargento Vance** | `assets/personajes/sargento_vance/char_vance_sheet.png` | `128 x 192 px` |
| **Maya Lin** | `assets/personajes/maya_lin/char_maya_sheet.png` | `128 x 192 px` |
| **Sospechoso / Civil base** | `assets/personajes/civil_base/char_civil_sheet.png` | `128 x 192 px` |
| **Retratos MVP** | `assets/personajes/<nombre>/char_<nombre>_retrato_<expr>.png` | `64 x 64 px` |
| **Sedán Patrulla** | `assets/vehiculos/veh_sedan_patrulla_sheet.png` | `64 x 48` / `48 x 64 px` |
| **Auto Civil Genérico** | `assets/vehiculos/veh_civil_sedan_sheet.png` | `64 x 48` / `48 x 64 px` |
| **Tileset Exterior MVP** | `assets/escenarios/tileset_oakridge_centro_32x32.png` | Grilla `32 x 32 px` |
| **Tileset Interiores MVP** | `assets/escenarios/tileset_interiores_32x32.png` | Grilla `32 x 32 px` |
