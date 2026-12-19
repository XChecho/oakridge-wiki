# Flota de Oakridge

[Diseños de referencia](referencias/patrulla_ABC_v1.png)

| Modelo | Alcance |
|---|---|
| B · Sedán de servicio | Única patrulla del MVP. Diseño elegido. 16 vistas en prueba local. |
| A · Sedán clásico | Producción e implementación después del MVP. |
| C · Interceptor | Producción e implementación después del MVP. |

[Prueba de escala con el oficial 408](referencias/patrulla_B_escala_v2.png)

## Simulador local

El modelo de la B usa una cámara ortográfica fija y 84 px entre ejes antes de aplicar la escala 0,5. El atlas activo assets/vehiculos/patrulla_b_16.png tiene cuatro filas de cuatro celdas de 160 × 160 px. El pivote local es (80, 98). Empieza al este y avanza en sentido horario cada 22,5°. Las antiguas ocho vistas quedan como referencia.

Los anclajes de ruedas y luces se proyectan desde el modelo en patrulla_b_16.json. Para regenerar el atlas y actualizar los anclajes del visor, ejecutar `node tools/movimiento/sedan16.cjs` con pngjs instalado y luego `node sites/portal/sync.cjs`. El circuito es una prueba web independiente de Godot.
