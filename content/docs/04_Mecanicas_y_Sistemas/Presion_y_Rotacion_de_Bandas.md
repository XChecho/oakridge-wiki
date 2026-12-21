# Presión por Banda, Rotación y Juego Continuo

> **Canon (decidido 2026-12-20):** el juego **no termina en el Año 5**. Es continuo y cíclico, como *Stardew Valley*: hay eventos cada estación, y lo que no se hace en un año puede hacerse en el siguiente. Los **5 años** son la cantidad de **contenido original** (la *campaña base*): lo que vive el jugador si lo hace todo desde el Año 1. Después la historia sigue sin final.
>
> Los valores numéricos de este documento son **propuesta de diseño** y deben balancearse en pruebas.

---

## 1. Principio

La ciudad nunca está «resuelta». Cada banda tiene una **presión** que sube si se la ignora y baja si se la atiende. El jugador no puede centrarse en una sola: **debe rotar la atención** para que ninguna se fortalezca del todo.

## 2. Presión por banda (0–100)

| Efecto | Cambio de presión |
| :--- | :--- |
| Pasa el tiempo sin atender a la banda | **Sube** de forma pasiva cada semana (más rápido cuanto mayor sea la presión de otras bandas ya derrotadas). |
| Arresto limpio, decomiso o visita a prisión ligada a la banda | **Baja** un poco y suma **hilos** (ver `Bandas_y_Jefes.md`). |
| Operativo exitoso contra el jefe | **Baja** mucho: la banda se desintegra temporalmente. |
| Desarticular una banda | Las **demás suben** (vacío de poder): se reparten el territorio. |
| Evento de la banda no atendido (ver §4) | **Sube** de golpe. |

### Umbrales (propuesta)

| Presión | Estado | Consecuencia en la ciudad |
| :--- | :--- | :--- |
| 0–25 | **Latente** | Eventos pequeños esporádicos. |
| 26–50 | **Activa** | Zonas calientes, eventos pequeños diarios. |
| 51–75 | **Fuerte** | Eventos medianos extra; sube el costo de patrullar sus zonas; testigos más reacios. |
| 76–100 | **Dominante** | Eventos grandes de la banda **se adelantan o se repiten**; pierde confianza la reputación de Ciudad; hay riesgo de perder control de un distrito. |

## 3. Jefes por umbral, no por año

- El jefe de cada banda se revela cuando se acumulan los **hilos** necesarios, **no** en una fecha fija.
- El orden de la historia original (Pistones → Sindicato → Terciopelo → Cuervos) es el **orden recomendado de la campaña base**: sigue la cadena narrativa del vacío de poder. Si el jugador lo altera, la cadena se adapta.
- Un jefe derrotado **puede regresar**: su banda se reorganiza si su presión vuelve a subir (con un lugarteniente o un nuevo líder). Los jefes ya conocidos no desaparecen del juego.

## 4. Eventos recuperables

- Cada evento (Pequeño, Mediano o Grande) tiene una **ventana** dentro de su estación.
- Si no se atiende en el Año N, **reaparece en el Año N+1** en la misma estación, y la banda ligada gana presión.
- Un evento Grande ignorado dos veces seguidas se convierte en un **problema persistente** de la ciudad (por ejemplo, un distrito en disputa) hasta resolverlo.
- Los eventos de historia (cadenas de misiones de NPCs, arcos de personajes) **no caducan**: esperan al jugador y cambian de tono si pasa demasiado tiempo.

## 5. Corrupción interna (La Red de la Placa Sucia)

- Deja de ser «el arco final». Es un **hilo largo y transversal**: se activa por condiciones (hilos acumulados, reputación en Comisaría, casos con inconsistencias), no por el Año 4.
- Su desenlace (la caída de Cole) es el **cierre de la campaña base**, no del juego. Tras él, la Red puede resurgir con otra cabeza.

## 6. Evaluación anual (Invierno, día 28)

- Es un **balance de la ciudad**, no un examen que bloquee el avance.
- Resume: presión por banda, reputaciones (Comisaría y Ciudad), casos pendientes y eventos no atendidos.
- Puede otorgar ascensos o amonestaciones según el desempeño.

## 7. Examen de Detective

- Sigue siendo **postergable** y es una decisión del jugador (ver `03_Roadmap_5_Anos.md`).
- Aprobarlo no termina el juego: cambia el **rol** y la perspectiva de los casos.

## 8. Qué queda fijo y qué es flexible

| Fijo | Flexible |
| :--- | :--- |
| Estaciones de 28 días y eventos ancla del calendario. | Cuándo cae cada jefe. |
| Prólogo y Año 1 (tutorial con Vance). | Qué banda domina cada etapa. |
| Personajes, rutinas y niveles de amistad. | Dificultad de cada banda (depende de su presión). |
| Cadena narrativa de la campaña base. | Final de la campaña base (puede quedar sin cerrar mientras se sigue jugando). |
