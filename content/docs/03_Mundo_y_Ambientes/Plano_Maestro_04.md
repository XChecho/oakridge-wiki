# Oakridge · Plano maestro 04

**Distribución aprobada** · [Ver mapa 04](Oakridge_04.png) · [Registro de manzanas](manzanas_04.csv)

El centro tiene 16 manzanas en cuatro filas, numeradas de oeste a este desde el noroeste. El resto conserva calles curvas, laderas residenciales al noroeste, parque y estadio al noreste, río y bodegas al sur. La avenida del Valle entra desde el oeste y la avenida del Río bordea el centro al este y al sur. Se conservan los accesos a Oakwood, Bosque, Academia y Muelles.

![Plano aprobado](Oakridge_04.png)

> **Copper Hill** es el nombre del barrio de las laderas residenciales del noroeste (subbarrio de Oakwood). El resto de Oakwood conserva su nombre. El departamento del protagonista está en Copper Hill (decidido 2026-12-22). Para no alterar el mapa ni la fachada ya hecha, el edificio de apartamentos se mantiene en M02, que pasa a ser la entrada del barrio desde el centro; las laderas se extienden al noroeste de M01 y M02.

## Qué define cada referencia

- El mapa fija la distribución general. Los edificios dibujados son ilustrativos. La trama y los atajos se ajustarán al probar el movimiento. Las medidas anteriores de 80 × 60 y 160 × 160 quedan como antecedentes.
- El registro identifica cada manzana por fila y columna. Los usos son la distribución de trabajo de la propuesta 04. El rótulo OPD quedó desplazado al este en la ilustración. Se toma M12 como ubicación de trabajo para una sola comisaría.
- La [comisaría B, panel inferior](../arte/comisaria_opd_v2.png) fija el diseño de su fachada. Conservar vestíbulo acristalado, estructura grafito, ladrillo, marquesina azul con cara superior visible y letras OPD en el canto frontal, garaje lateral derecho.
- Usar la [biblia de arte](../06_Produccion_y_MVP/Biblia_de_Arte_32x32.md) para paleta, perspectiva y módulos de 32 px. Mantener los originales de personajes de 64 × 96, retratos de 128 × 128 y cuatro direcciones. Validar la escala en pantalla con la patrulla B y la cámara de 640 × 360 antes de producir fachadas en serie.

## Orden de producción

1. Trazar calles, aceras, parcelas y pasos peatonales con formas simples en Godot. Separar suelo, edificios, elementos que cubren al jugador y colisiones. Reservar las conexiones exteriores. No usar la ilustración como mapa de colisiones.
2. Probar M12, M11 y M10. Conducir desde el garaje hasta la avenida, rodear la manzana, bajar y cruzar a pie hacia la plaza. Verificar giros, visibilidad, entradas y que la patrulla no atraviese los atajos.
3. Registrar medidas en tiles y accesos comprobados. Construir primero el kit de calle y la comisaría B. Revisar una captura en la cámara del juego antes de repetir el proceso.
4. Priorizar apartamento, diner y escenarios de eventos. Consultar los [interiores originales](Plano_Distrito_Central.md). Reservar el resto sin exigir interiores para toda la ciudad.

## Ficha para cada edificio

Copiar esta ficha en la carpeta de referencias antes de diseñar. Adjuntar el mapa, la referencia visual aprobada y una captura de escala cuando exista. Conservar versiones anteriores y actualizar el enlace de la versión elegida al aprobarla.

- ID de manzana y edificio, nombre y función
- Parcela en tiles, calle frontal, orientación, puerta, garaje y conexiones peatonales
- Referencia visual vigente, materiales, colores y elementos que deben conservarse
- Archivos de fachada, interior, colisiones y captura con personaje
- Estado de aprobación visual y resultado de prueba jugable

## Exteriores en prueba · Lote 01

[Catálogo y medidas](../../assets/escenarios/edificios/LEEME.md) · [Lámina de referencia](../arte/exteriores_01.png)

La comisaría B se adaptó a la M12 con el garaje a la derecha. El Diner ocupa el lado norte de M09 y el apartamento del protagonista se propone en M02 (puerta de Copper Hill). Las medidas del registro para estas tres filas corresponden a la fachada, no a la manzana completa. Las tres adaptaciones quedan pendientes de revisión a escala de juego.
