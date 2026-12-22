# Plano del Mundo Abierto — Distrito Central (Zona MVP)

> Distribución vigente en el [Plano maestro 04](Plano_Maestro_04.md). El exterior de este documento queda como antecedente. El departamento del protagonista está ahora en el barrio Copper Hill, en el borde noroeste (ver Plano maestro 04); el interior descrito aquí sigue vigente. Se conservan las referencias de interiores.

> **Escala base:** Cada celda (`tile`) mide **`32 x 32 px`**.
> **Tamaño del mapa exterior MVP (Distrito Central):** **`80 x 60 tiles`** (`2560 x 1920 px`), equivalente a unas **4 pantallas de ancho × 5 pantallas de alto** en cámara base `640 x 360 px`. Es lo bastante amplio para conducir el **Sedán Patrulla** y hacer persecuciones, pero lo bastante compacto para recorrerlo a pie en tu vida personal.

---

## 1. Mapa General de Conexiones (Los 5 Distritos)

```mermaid
flowchart TB
    N["🏡 Suburbios Oakwood (Norte)<br/>Casas, Escuela, Gimnasio"]
    O["🌲 Carretera Rural y Bosque (Oeste)<br/>Convoyes y Prisión Blackwood"]
    C["🏛️ DISTRITO CENTRAL — MVP (Centro)<br/>Comisaría, Depto, Diner, Parque, Banco"]
    E["🎓 Campus de la Academia (Este)<br/>Prólogo y Entrenamiento"]
    S["🏭 Zona Industrial y Muelles (Sur)<br/>Taller de Sam, Bodegas, Puerto"]

    N <-->|"Main Ave Norte"| C
    O <-->|"Oakridge Blvd Oeste"| C
    C <-->|"Oakridge Blvd Este"| E
    C <-->|"Main Ave Sur"| S
```

---

## 2. Plano en Cuadrícula del Distrito Central (80 × 60 tiles)

### Reglas de Medidas Viales (para conducción y huida a pie)
- **Avenidas principales (2 carriles):** **4 tiles de asfalto** (`128 px`) + **1 tile de acera** (`32 px`) a cada lado = **6 tiles totales**. Caben 2 vehículos en paralelo para táctica de bloqueo.
- **Calles secundarias:** **3 tiles de asfalto** + **1 tile de acera** por lado.
- **Callejones peatonales:** **2 tiles de ancho** (`64 px`). El **Sedán Patrulla** (`64x48 px`) no entra cómodo; pensados para que sospechosos huyan a pie y debas bajar del carro.

### Distribución Espacial (Vista Top-Down 3/4)

```text
                      ▲ NORTE (hacia Suburbios Oakwood)
                      |  [Main Ave: 4 tiles asfalto]
    +-----------------+------+----------------------------------+
    | [Edif. Residencial]    |                                  |
    |  🏠 TU DEPARTAMENTO    |      🌳 PARQUE CENTRAL /         |
    |  (Estacionamiento)     |      🏟️ ESTADIO MUNICIPAL        |
    |                        |  (Partido / Cicloruta / Concierto|
    +---[Calle Secundaria]---+----------------------------------+
    |  🏪 Tiendas  | Callejón|  🏛️ COMISARÍA CENTRAL OPD        |
    |  💎 Joyería  | (2 tiles|  [Garage Sedán Patrulla]          |
 ◄--+--------------+---------+----------------------------------+--►
OESTE               === OAKRIDGE BLVD (4 tiles asfalto) ===        ESTE
(Carretera Rural     |  🍔 OAKRIDGE DINER  | 🏦 BANCO / MUSEO   | (Academia)
 y Prisión)          |   (Maya Lin)        |  + Ayuntamiento    |
    |                |  [Callejón Trasero] |                    |
    |                +---------------------+--------------------+
    |                |  🧱 Bloque Mixto    |  🚧 ESQUINA CALIENTE|
    |                |  (Comercios locales)|  (Venta ilegal MVP) |
    +----------------+---------------------+--------------------+
                     |  [Main Ave Sur]
                     ▼ SUR (hacia Zona Industrial, Taller de Sam y Muelles)
```

---

## 3. Puntos de Interés del Bloque MVP (Qué pasa en cada lugar)

| Ubicación (Exterior) | Coordenadas aproximadas (Tiles) | Función en el Juego |
| :--- | :--- | :--- |
| **Tu Departamento** | Noroeste (`x: 8..18, y: 8..16`) | Dormir/guardar día, cambiar ropa, pizarra de casos. |
| **Parque / Estadio** | Noreste (`x: 42..72, y: 6..24`) | **Evento Mediano MVP** (*Partido Fin de Semana* / punto de partida *Cicloruta Nocturna*). |
| **Comisaría Central + Garage** | Centro-Este (`x: 42..64, y: 26..36`) | Tomar turno, recoger **Sedán Patrulla**, entregar papeleo, celdas. |
| **Tiendas y Joyería** | Centro-Oeste (`x: 10..32, y: 26..34`) | **Evento Pequeño MVP 1** (*Hurto / Riña*) y huida al callejón trasero. |
| **Oakridge Diner** | Suroeste (`x: 14..30, y: 40..48`) | **Vida personal** con Maya Lin y Claire Bennett; café (recupera energía). |
| **Esquina Caliente Sur** | Sureste (`x: 44..66, y: 46..54`) | **Evento Pequeño MVP 2** (patrullaje diario contra venta ilegal). |

---

## 4. Plano de los 3 Interiores del MVP (Escenas Separadas)

En Godot, al entrar por una puerta haces una transición rápida (*fade*) hacia estas escenas independientes:

### A. Tu Departamento (`14 x 10 tiles` — `448 x 320 px`)
- **Zona izquierda:** Cama (interactuar → *Dormir y guardar*) + Armario (uniforme / civil).
- **Zona superior:** Pizarra de casos e hilos + ventana hacia la calle.
- **Zona derecha:** Cocina/cafetera (+Energía matutina) + mesa pequeña.
- **Abajo centro:** Puerta de salida al edificio.

### B. Hall y Área Operativa de la Comisaría (`24 x 16 tiles` — `768 x 512 px`)
- **Entrada (abajo):** Recepción y banca de espera ciudadana.
- **Izquierda:** Cabina de Despacho de **Elena Cruz** + Escritorio de **Papeleo del Turno**.
- **Arriba izquierda:** Oficina del **Capitán Miller** (briefings y evaluaciones).
- **Arriba derecha:** Vestidores / Armería básica + acceso a **Celdas de Retención** (2 celdas).
- **Derecha:** Puerta al **Garage de Patrullas** (sale directo al Sedán Patrulla en el exterior).

### C. Oakridge Diner (`16 x 12 tiles` — `512 x 384 px`)
- **Arriba:** Barra larga atendida por **Maya Lin** + cocina trasera con puerta al callejón.
- **Centro/Izquierda:** 4 mesas tipo *booth* americano (para charlas fuera de servicio con Vance, Claire o Maya).
- **Abajo:** Puerta principal a *Oakridge Blvd*.
