# 00 — Documento de Diseño General (GDD)

> **Título:** *Copper Hill* (definido 2026-12-22; *Proyecto A* es el nombre de código). La ciudad del juego sigue llamándose Oakridge.
> **Género:** Simulador de vida policial + RPG 2D Pixel Art (Vista Top-Down)
> **Motor:** Godot 4.x (GDScript)
> **Inspiración principal:** Estructura diaria/estacional de *Stardew Valley* + patrullaje de *The Precinct* / *Beat Cop* + investigación ligera de *LA Noire*.

---

## 1. Concepto Central

Eres un nuevo recluta que ingresa a la policía de una ciudad estadounidense de tamaño medio (**Oakridge**). El título alude a **Copper Hill**, el barrio residencial de las laderas del noroeste. El juego combina **dos vidas en paralelo**:

1. **El Turno Policial:** Conducir patrullas y camionetas, atender emergencias por radio, usar herramientas progresivas (desde gas pimienta hasta armas largas en casos extremos), leer derechos, arrestar sospechosos y hacer el papeleo real.
2. **La Vida Personal y Progresión RPG:** Al terminar el turno, te quitas el uniforme. Administras tu sueldo, mejoras tu departamento, entrenas tus atributos, construyes amistades o rivalidades con vecinos y compañeros, y decides qué tipo de policía quieres ser.

---

## 2. Pilares de Diseño

1. **No linealidad por Estaciones y Años:**
   - Cada año tiene **4 estaciones** (Primavera, Verano, Otoño, Invierno) de **28 días** cada una (ajustable según pruebas).
   - No hay un "Game Over" por tardar; la ciudad respira, cambian los crímenes según el clima y cada año escalas en rango y complejidad de casos.
2. **Realismo accesible (Procedimiento con propósito):**
   - No basta con atrapar a alguien: leer los **Derechos Miranda** y llenar bien el **reporte/papeleo** determina si el sospechoso queda preso o sale libre por tecnicismo.
3. **Progresión RPG significativa:**
   - Tus acciones diarias suben habilidades que desbloquean mejores vehículos, diálogos, pistas ocultas y ascensos.
4. **Doble Reputación:**
   - **Reputación Institucional (Comisaría):** Protocolo, arrestos limpios, cero quejas.
   - **Reputación Comunitaria (Ciudad):** Cercanía con vecinos, criterio justo, ayuda fuera de servicio.

---

## 3. El Bucle Diario (Core Loop)

| Franja Horaria | Actividad Principal | Ejemplos |
| :--- | :--- | :--- |
| **06:00 – 07:30** | **Mañana en casa** | Despertar, café/desayuno (buff de energía), revisar noticias/clima, vestirse. |
| **08:00 – 16:00** | **Turno Policial** | Briefing con el Capitán, recoger vehículo, patrullar distritos, responder radio, arrestos. |
| **16:00 – 17:00** | **Cierre en Comisaría** | Entregar papeleo del día, guardar evidencia, cobrar bonos, charlar con compañeros. |
| **17:00 – 00:00** | **Vida Personal** | Gimnasio, campo de tiro, compras, citas/amistades, investigar pistas en tu pizarra. |
| **00:00 – 02:00** | **Descanso** | Dormir en casa → **Guardado automático + Resumen de XP y Dinero del día**. |

---

## 4. Escala de Carrera (Campaña base de 5 años — Versión 1)

> **Juego continuo:** el juego **no termina en el Año 5**. Funciona como *Stardew Valley*: eventos cada estación, y lo que no se hizo en un año puede hacerse en el siguiente. Los **5 años** son el **contenido original** (campaña base) si el jugador lo hace todo desde el Año 1; después la historia sigue de forma cíclica. Si el jugador se centra en una sola banda, las otras se fortalecen y las desatendidas generan problemas más graves: hay que rotar la atención (ver [Presión y Rotación de Bandas](04_Mecanicas_y_Sistemas/Presion_y_Rotacion_de_Bandas.md)).
>
> **Alcance de la Versión 1:** Toda la carrera de **Patrullero hasta Oficial Senior (campaña base de 5 años)** y el **Examen de Detective**. Las misiones completas del rol **Detective** se construirán en la **Versión 2** (aunque si el jugador aprueba antes el examen tras cumplir el mínimo de años, los casos se adaptarán desde otra perspectiva).

- **Prólogo (Semana 0):** **Cadete en la Academia** (Tutorial jugable completo).
- **Año 1 — El Novato (Rookie):** Patrullas siempre con un Oficial Entrenador (**FTO: Sargento Vance**). Aprendes a priorizar llamados, decidir tácticas de persecución (a pie vs. vehículo, detrás vs. paralelo) y dominar los minijuegos básicos.
- **Años 2 y 3 — Oficial de Patrulla (Mínimo 2 años):** Autonomía para elegir ruta y llamados. Aparecen escoltas de convoyes de prisiones (~2 veces/semana), liberación diaria de zonas de droga (fentanilo), visitas a cárceles por información y captura de primeros jefes locales.
- **Años 4 y 5 — Oficial Senior / Rumbo a Detective:**
  - Al cumplir el mínimo de años como patrullero, puedes **presentar el Examen de Detective** o **postergarlo** voluntariamente.
  - **Mecánica de experiencia:** Cuanto más tiempo sigas patrullando y más casos hayas resuelto, **más fácil será el examen** (desbloqueas ayudas y pistas basadas en situaciones reales vividas).
  - Arcos avanzados: **corrupción policial interna**, chivos expiatorios, guerras entre nuevas bandas que ocupan el vacío de capos capturados.

---

## 5. Enlaces relacionados

- [01 — Prólogo: La Academia](01_Historia_y_Guion/01_Prologo_Academia.md)
- [02 — Arco Narrativo del Año 1](01_Historia_y_Guion/02_Arco_Ano_1.md)
- [03 — Roadmap de 5 Años (campaña base) y Examen de Detective](01_Historia_y_Guion/03_Roadmap_5_Anos.md)
- [Presión por Banda, Rotación y Juego Continuo](04_Mecanicas_y_Sistemas/Presion_y_Rotacion_de_Bandas.md)
- [Minijuegos, Tácticas de Persecución e IA](04_Mecanicas_y_Sistemas/Minijuegos_y_Tacticas.md)
- [Equipamiento, Vehículos y Armas](04_Mecanicas_y_Sistemas/Equipamiento_y_Armas.md)
- [Estaciones, Años y Eventos](04_Mecanicas_y_Sistemas/Estaciones_y_Eventos.md)
