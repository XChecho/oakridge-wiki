# Minijuegos, Tácticas de Persecución e IA de NPCs

> En lugar de que todo se resuelva presionando un solo botón, las acciones clave del policía tienen **toma de decisiones tácticas** y **minijuegos cortos e intensos** que escalan con tus atributos RPG.

---

## 1. Toma de Decisiones en Persecuciones y Llamados

### A. Decidir a qué llamado acudir
- Cuando llegan múltiples avisos por radio, el tiempo corre.
- **Factores de decisión:** Distancia en el mapa, gravedad (ej. *Código Rojo: fuga de convoy* vs. *discusión vecinal*), y consejo de tu FTO en el Año 1.
- **Consecuencia:** Ignorar un llamado urgente puede empeorar el control de una zona o causar heridos; llegar tarde cambia el estado de la escena (el sospechoso ya huyó o tomó rehenes).

### B. Persecución: ¿A pie o en Carro?
- **Quedarse en patrulla/camioneta:** Ventaja en avenidas largas; desventaja si el sospechoso entra a callejones estrechos, parques o edificios donde el vehículo no cabe.
- **Bajar y correr a pie:** Exige gestionar tu **Estamina/Vigor**; si bajas demasiado lejos del vehículo, quedas expuesto sin cobertura ni acceso rápido a la radio del carro o arma larga.

### C. Táctica Vehicular: ¿Detrás o en Paralelo?
- **Ir justo detrás (Persecución directa):**
  - Mantienes contacto visual constante y puedes intentar maniobra de detención (PIT) cuando tengas el nivel de *Conducción* necesario.
  - *Riesgo:* El sospechoso puede frenar de golpe, lanzar obstáculos o llevarte a una emboscada.
- **Ir en paralelo / Cortar calles:**
  - Usas calles adyacentes para adelantarte y bloquear la intersección siguiente (o coordinar con otra patrulla por radio).
  - *Riesgo:* Puedes perder línea de visión si el sospechoso gira inesperadamente por un callejón.

---

## 2. Comportamiento Futuro de IA de NPCs (Para que no sea sencillo)

Para evitar enemigos predecibles, la IA de sospechosos tendrá estados claros en Godot:
- **Evaluación de entorno:** Si hay callejones cerca, priorizan huir a pie; si están en avenida, buscan vehículo o toman rehenes.
- **Fintas y escondites:** Al romper línea de visión detrás de edificios o contenedores, pueden agacharse y esconderse (obligándote a usar la **Linterna** e **Investigación** para hallarlos).
- **Resistencia contextual:** Un vendedor de fentanilo puede intentar tragarse o tirar la droga antes de que lo alcances; un fugitivo de convoy busca inmediatamente robar un auto civil o buscar cobertura armada.
- **Coordinación en banda:** En niveles altos, mientras uno te distrae o huye, otro intenta flanquear o destruir evidencia.

---

## 3. Catálogo de Minijuegos

| Acción | Mecánica del Minijuego (Propuesta) | Stat RPG que ayuda | Estado |
| :--- | :--- | :--- | :--- |
| **Pelea / Derribo (Takedown)** | Secuencia rápida de ritmo/dirección o barra de fuerza/equilibrio (esquivar golpe + derribo limpio sin pasarse de fuerza). | **Táctica / Vigor** | Diseño base |
| **Poner Esposas** | Mantener presión / alinear un indicador en zona verde mientras el sospechoso forcejea (más rápido si antes usaste gas pimienta o lo cansaste). | **Táctica / Vigor** | Diseño base |
| **Aplicar Gas Pimienta (OC)** | Apuntado rápido en cono corto + calcular distancia y dirección del viento/movimiento; si fallas cerca, te afecta parcialmente la visión. | **Táctica / Destreza** | Diseño base |
| **Lectura de Derechos y Papeleo** | Ordenar frases clave / marcar cargos y evidencias reales en tarjeta rápida. | **Persuasión / Investigación** | Diseño base |
| **Examen de Detective** | Cuestionario situacional y deductivo por rondas. Los casos resueltos en los años previos desbloquean **Ayudas de Experiencia** (pistas o descarte de respuestas). | **Todos los stats + Historial** | Diseño base |
| **Combate con Disparos (Armas)** | **Cursor libre en tiempo real con proyección del disparo.** Al apuntar aparece una línea/cono de proyección desde el cañón hacia el cursor: la precisión del cono se cierra según tu quietud y atributo *Táctica*; incluye cobertura y retroceso distinto entre pistola y arma larga. | **Táctica / Vigor** | **Definido** |
