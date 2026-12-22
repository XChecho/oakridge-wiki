# 04 — Contexto Narrativo General, Pandillas, Historias de NPCs y Elenco Completo (60 Personajes)

> **Propósito de este documento (Guía para otro Worktree / Sesión de Guión):**
> Este archivo concentra **todo el contexto narrativo, estructura de bandas, rivalidades, 16 historias desarrolladas de NPCs secundarios y un directorio maestro de 60 personajes** de *Proyecto A (Oakridge PD)*.
> Está diseñado para que puedas abrirlo en otra rama o sesión de trabajo y profundizar en **hojas de vida, diálogos, guiones por temporada, relaciones y misiones** sin perder coherencia con el resto del proyecto.

---

## 1. Contexto General del Juego (Lo que se va a construir)

- **Título:** *Copper Hill* (nombre de código: *Proyecto A*; la ciudad sigue siendo Oakridge)
- **Género y Referentes:** RPG policial + Simulador de vida en **2D Pixel Art (`32 x 32 px`)** estilo *Stardew Valley*, con estructura de carrera policial inspirada en *The Rookie*, patrullaje de *The Precinct* / *Beat Cop* e investigación ligera.
- **Ciudad:** **Oakridge**, ciudad estadounidense mediana de 5 zonas conectadas:
  1. **Distrito Central (Downtown):** Comisaría Central OPD, Ayuntamiento, *Oakridge Diner*, Bar *El Ancla*, Banco, Museo, Joyería, Parque/Estadio y Esquina Caliente Sur.
  2. **Campus de la Academia (Este):** Prólogo jugable (4 módulos) y centro de entrenamiento libre.
  3. **Suburbios Oakwood (Norte):** Residencias, escuela primaria, gimnasio comunitario. Incluye el barrio **Copper Hill** (laderas del noroeste) que da nombre al juego y donde está el departamento del protagonista.
  4. **Zona Industrial y Muelles (Sur):** Bodegas viejas, puerto, Taller Mecánico de Sam Morales.
  5. **Carretera Rural, Bosque y Prisión Estatal de Blackwood (Oeste):** Convoyes penitenciarios, fugas y cabañas aisladas.
- **Estructura Temporal (Versión 1 = campaña base de 5 años; el juego es continuo y no termina en el Año 5):**
  - Cada año tiene **4 estaciones de 28 días** (112 días/año; 560 días en total).
  - **Año 1 (El Novato / Rookie):** Patrullas siempre con tu FTO (**Sargento Marcus Vance**), aprendes a priorizar llamados, persecuciones (a pie vs. vehículo, detrás vs. paralelo) y uso progresivo de la fuerza (gas pimienta, pistola, arma larga en patrulla, Derechos Miranda y papeleo).
  - **Años 2 y 3 (Oficial de Patrulla — mínimo 2 años):** Autonomía total, escoltas de convoyes penitenciarios (~2/semana), liberación diaria de zonas calientes de fentanilo, visitas a la cárcel por información.
  - **Años 4 y 5 (Oficial Senior + Examen de Detective postergable):** Puedes presentar el Examen de Detective o postergarlo para acumular **Ayudas de Experiencia** que lo hacen más fácil. Se destapan casos de **chivos expiatorios** y **corrupción policial interna**.
  - **Versión 2 (Futura expansión):** Misiones dedicadas como **Detective**.
- **Tres Niveles de Eventos:**
  - **Grandes (Congelan reloj):** Comic-Con, Concierto, Robo a Joyería, Toma de Rehenes en Museo, Robo al Banco.
  - **Medianos (Congelan reloj, ≥ 2/semana):** Partidos deportivos fin de semana, Cicloruta Nocturna, Convoyes de Prisión (limpio, accidente/fuga, emboscada), Allanamientos.
  - **Pequeños (Tiempo real):** Choques, hurtos, riñas, venta diaria de fentanilo en zonas calientes.

### 📌 Guía para profundizar en otro Worktree
Cuando trabajes estas historias en otro worktree:
1. Para fichas completas individuales usa la plantilla `_Plantilla_Personaje.md` en `docs/02_Personajes/`.
2. Para convertir una historia en misión o evento usa `_Plantilla_Caso.md` en `docs/05_Enemigos_y_Casos/`.
3. Respeta el **Principio del Ecosistema Vivo:** ningún jefe cae sin atar hilos previos, y al desintegrar una banda surge un vacío de poder que aprovecha la siguiente. Cada banda tiene una presión que sube si se ignora (ver `Presion_y_Rotacion_de_Bandas.md`).

---

## 2. Origen, Argumentos y Rivalidades de las Pandillas y la Red de Corrupción

### 🔧 1. *Los Pistones de Hierro* (Iron Pistons) — Años 1 a 2
- **Origen (Cómo se crearon):** Nacieron hace 8 años cuando el viejo astillero y dos fábricas automotrices de Oakridge cerraron. Varios mecánicos, ex-estibadores y corredores clandestinos liderados por **Viktor Kovacs** empezaron robando piezas de camiones para revenderlas por el río. Lo que comenzó como "supervivencia obrera" mutó en mafia de contrabando y extorsión.
- **Argumento / Ideología:** *"La ciudad nos dejó sin trabajo; ahora cobramos el peaje."* Desprecian a los "trajes" del Distrito Central y ven a los policías novatos como estorbos ingenuos.
- **Estructura:** Jefatura directa de Viktor + corredores jóvenes en camionetas negras sin placas (**Eddie Vargas**) + mecánicos presionados en la Zona Industrial.
- **Rivalidad clave:** Odian al **Sindicato Pálido** porque la venta callejera de fentanilo atrae patrullajes constantes a los muelles y espanta sus cargas de contrabando. También presionan a **Sam Morales** por negarse a troquelar chasis robados.

### 💊 2. *El Sindicato Pálido* (Pale Syndicate) — Años 2 a 3
- **Origen (Cómo se crearon):** Formado tras el cierre de una planta farmacéutica regional. **Mateo Salgado**, ex-técnico de laboratorio, se asoció con distribuidores callejeros y abogados sin escrúpulos para sintetizar lotes baratos de fentanilo y pastillas de diseño dirigidas a jóvenes, conciertos y barrios vulnerables.
- **Argumento / Ideología:** *"Nosotros solo vendemos alivio en una ciudad aburrida; si cae alguien, que pague el eslabón más débil."* Operan como empresa fría y calculan pérdidas legales antes que tiros.
- **Estructura:** Cúpula corporativa oculta (Salgado + abogados) → coordinadores de zona (**Toby Reyes**) → vendedores desechables y **chivos expiatorios** reclutados entre adictos o menores con deudas.
- **Rivalidad clave:** Chocan con *Los Pistones* por el control de bodegas del puerto y tienen un pacto sucio con el **Teniente Harlan Cole** (pagan por protección de ciertas esquinas). Al caer Salgado, el vacío deja sus rutas expuestas a *Los Cuervos del Bosque*.

### 💎 3. *La Banda del Terciopelo* (Velvet Crew) — Años 3 a 4
- **Origen (Cómo se crearon):** No nacieron en la calle. **Nadia Sterling**, ex-auditora de seguridad bancaria y museos, fue despedida injustamente tras denunciar fallas en una empresa privada contratista del Ayuntamiento. Decidió probar que podía vulnerar cada sistema que diseñó, reclutando a ex-militares, expertos en alarmas y conductores de precisión.
- **Argumento / Ideología:** *"Si los bancos y el Ayuntamiento roban con papeles, nosotros lo hacemos con cronómetro."* Evitan matar civiles si pueden negociar, pero usan amenazas reales con rehenes para ganar tiempo.
- **Estructura:** Célula pequeña, profesional y compartimentada (nadie conoce el nombre real del otro, solo alias).
- **Rivalidad clave:** Desprecian a las bandas callejeras (*Sindicato* y *Cuervos*) porque las consideran ruidosas y sin clase. Compran horarios de cambio de turno policial a **Harlan Cole**, aunque Nadia no confía en él y guarda grabaciones de respaldo.

### 🦅 4. *Los Cuervos del Bosque* (Hollow Crows) — Años 4 a 5
- **Origen (Cómo se crearon):** Nacen en las carreteras forestales del Oeste cuando **Dante Briggs** escapa durante un accidente/emboscada de un convoy penitenciario hacia Blackwood. Reúne a ex-reos fugados, cazadores furtivos y células dispersas que quedaron huérfanas tras la caída del *Sindicato Pálido*.
- **Argumento / Ideología:** *"El asfalto es de la placa; el bosque y la carretera nocturna son nuestros."* Son brutales, paranoicos y operan en movimiento constante (camionetas móviles en vez de esquinas fijas).
- **Estructura:** Guerrilla criminal rural-urbana con vigías en carreteras, asaltantes de convoyes y secuestradores por rescate.
- **Rivalidad clave:** Tienen guerra abierta con lo que queda del *Sindicato Pálido* en prisión (lucha por quién cobra a los reos en Blackwood) y representan la amenaza armada más directa para el protagonista y **Frank Donovan**.

### 🕵️ 5. *La Red de la Placa Sucia* (Corrupción Interna) — Hilo Transversal Años 2 a 5
- **Origen (Cómo se creó):** Hace años, **Harlan Cole** y dos policías veteranos aceptaron un primer soborno para extraviar una prueba contra un donante de la campaña del alcalde. Ese favor se volvió adicción al dinero fácil: hoy filtran rutas de convoyes, archivan reportes incómodos y fabrican **chivos expiatorios** para mantener estadísticas "perfectas".
- **Rivalidad clave:** Chocan silenciosamente con el **Sargento Vance** (cuyo antiguo compañero murió por una filtración de Cole), el **Capitán Miller** (cuando empieza a sospechar) y **Claire Bennett** (prensa).

---

## 3. 16 Historias Desarrolladas de NPCs Secundarios (Vida de Ciudad, Bar, Policía y Vecinos)

> Base lista para convertir en misiones secundarias, cadenas de amistad estilo *Stardew Valley* o subtramas estacionales.

1. **Oficial Rookie Rival — Mateo "Flash" Jenkins (Policía):** Entró contigo en la Academia. Busca ascender rápido haciendo arrestos llamativos sin importar si viola derechos o maltrata vecinos. *Arco:* Puedes competir con él o demostrarle en una crisis real que el protocolo salva vidas; si no lo frenas, Harlan Cole intenta reclutarlo para la Placa Sucia.
2. **Veterano Quemado — Oficial Ray Kowalski (Policía):** A 6 meses de jubilarse, solo quiere pasar turnos tranquilos en el escritorio. *Arco:* Guarda un archivo viejo de hace 10 años sobre la muerte del compañero de Vance; si te ganas su respeto llevándole café y cubriéndole guardias, te entrega la llave del archivo antiguo.
3. **Bartender del Bar "El Ancla" — Rosa Delgado (Bar):** Atiende el bar nocturno cerca de los muelles donde van obreros, camioneros y policías fuera de servicio. *Arco:* Su hermano menor está endeudado con *Toby Reyes* vendiendo pastillas; si la ayudas sin hundir a su familia, su bar se convierte en tu mejor fuente de rumores nocturnos.
4. **Músico / Mesero del Bar — Lucas "Cuerdas" Vance (Bar / Familia):** Sobrino distanciado del Sargento Vance que toca guitarra los viernes en *El Ancla*. *Arco:* Atestigua un intercambio de *Los Pistones* tras el bar; convencerlo de declarar sirve para reconciliarlo con su tío Marcus.
5. **Vecino del Piso 3B — Don Ernesto Valdivia (Vecino):** Carpintero retirado que vive frente a tu departamento y vigila la calle desde su balcón. *Arco:* Al principio se queja del ruido de tu radio, pero cuando evitas que un estafador le robe sus ahorros en Otoño, se vuelve "los ojos del bloque" y te avisa cuando rondan autos sospechosos.
6. **Vecina Joven — Sofía Mendoza (Vecina / Estudiante):** Vecina del 2A que trabaja de noche en una farmacia 24h y estudia enfermería. *Arco:* Sufre intentos de asalto o presión para desviar insumos médicos hacia el *Sindicato Pálido*; proteger su ruta de regreso crea un vínculo cercano de vida personal.
7. **Paramédica — Dra. Nora Hayes (Hospital / Emergencias):** Llega en ambulancia a choques, sobredosis de fentanilo y tiroteos. *Arco:* Te enseña señales médicas para distinguir sobredosis reales de simulaciones y te alerta cuando aumentan los lotes contaminados en un distrito.
8. **Abogado Defensor — Julian Thorne (Juzgados):** Defensor estrella contratado por *Mateo Salgado*. *Arco:* Revisa cada coma de tus reportes; si olvidas Derechos Miranda o llenas mal el papeleo, logra soltar sospechosos y se burla en el pasillo. Si lo vences con pruebas sólidas, pierde prestigio ante el Sindicato.
9. **Dueño de la Joyería — Arthur Sterling-Hayes *(sin parentesco con Nadia)* (Comerciante):** Joyero tradicional del centro que niega pagar extorsión. *Arco:* Víctima clave en Otoño del Año 1 (secuestro o amenaza) y blanco del Robo a Joyería en Año 3.
10. **Organizadora Comunitaria — Brenda Cho (Eventos / Cicloruta):** Coordina los partidos barriales del estadio y co-organiza la *Cicloruta Nocturna* con Maya Lin. *Arco:* Si cubres bien los eventos Medianos, logra que el vecindario financie cámaras en las esquinas calientes.
11. **Reo Arrepentido — Héctor "Tinta" Navarro (Prisión Blackwood):** Ex-falsificador de placas que ya cumple condena en Blackwood. *Arco:* En **visitas a la cárcel** con Frank Donovan, te cambia información de talleres clandestinos de *Los Pistones* por libros de dibujo o protección ante los Cuervos.
12. **Chivo Expiatorio — Kevin Park (Civil / Joven):** Mensajero en bicicleta arrestado con una mochila que supuestamente tenía fentanilo. *Arco:* Su captura cierra rápido un caso que Cole presiona por archivar; si investigas con Claire Bennett, descubres que un policía corrupto le cambió la mochila.
13. **Entrenador del Gimnasio Municipal — "Coach" Briggs *(tío honesto de Dante)* (Vida Personal):** Ex-boxeador que dirige el gimnasio donde entrenas Vigor/Táctica después del turno. *Arco:* Siente vergüenza por el camino criminal de su sobrino Dante Briggs; en el Año 4–5 se debate entre ayudarte a ubicar la cabaña familiar o protegerlo.
14. **Fiscal Adjunta — Vanessa Ortiz (Justicia):** Fiscal joven que quiere limpiar Oakridge pero choca con expedientes alterados desde la comisaría. *Arco:* Tu aliada legal en Años 4–5 para obtener órdenes de allanamiento secretas contra **Harlan Cole**.
15. **Conductor de Grúa — "Big" Al Kowalczyk (Carretera / Tráfico):** Recoge autos chocados en persecuciones y convoyes volcados. *Arco:* Encuentra casquillos o rastros ocultos en los maleteros antes de que pasen al depósito corrupto de la ciudad.
16. **Alcalde — Richard Holloway (Ayuntamiento):** Político obsesionado con vender Oakridge como "ciudad segura" para atraer inversión. *Arco:* Presiona a Miller para inflar arrestos rápidos (lo que alimenta la cultura de chivos expiatorios) y oculta su relación pasada con Cole.

---

## 4. Directorio Maestro de 60 Personajes de Oakridge

> Inventario completo (`01` al `60`) con nombre, edad, rol, breve descripción visual/personal e historia semilla para expandir en el otro worktree. *(Los marcados con `[MVP]` tienen prioridad artística en Lote 1).*

### Bloque A — Departamento de Policía de Oakridge (OPD) y Academia (01–12)

| # | Nombre / Apodo | Edad | Rol / Ubicación | Descripción e Historia Semilla |
| :---: | :--- | :---: | :--- | :--- |
| **01** | **Protagonista (#408)** `[MVP]` | 25 | Oficial Novato → Senior | Ex-paramédico, mecánico o estudiante de derecho. Busca hacer carrera limpia en Oakridge. |
| **02** | **Capitán Arthur Miller** `[MVP]` | 54 | Jefe de Comisaría | Camisa blanca, bigote canoso, taza de café. Veterano honesto presionado por el alcalde. |
| **03** | **Sargento Marcus Vance** `[MVP]` | 42 | FTO / Instructor | Cicatriz en brazo, aviadores en bolsillo. Perdió un compañero por filtración interna; mentor clave. |
| **04** | **Elena Cruz** `[MVP Retrato]` | 29 | Despachadora de Radio | Moño con lápiz, polo azul claro. Prima de Sam Morales; memoria fotográfica para placas y registros. |
| **05** | **Teniente Harlan Cole** | 50 | Archivo / Placa Sucia | Uniforme impecable, reloj de oro. Antagonista interno que filtra rutas y encubre droga. |
| **06** | **Mateo "Flash" Jenkins** | 24 | Oficial Novato Rival | Pelo engominado, ego alto. Busca ascensos rápidos saltándose protocolo; tentado por Cole. |
| **07** | **Oficial Ray Kowalski** | 59 | Veterano de Escritorio | Bigote caído, sobrepeso leve. A meses de retirarse; guarda archivos clave de hace 10 años. |
| **08** | **Oficial Priya Nair** | 30 | Unidad K9 / Patrulla | Atlética, trenza larga, chaleco táctico. Compañera confiable en allanamientos de Año 2+. |
| **09** | **Sgt. Gloria Castellanos** | 46 | Instructora de Tiro | Voz firme, gafas protectoras. Entrena en la Academia el uso de pistola y arma larga. |
| **10** | **Oficial Derek Shaw** | 34 | Patrulla Nocturna | Callado, ojeras permanentes. Sospechoso de aceptar sobornos menores en esquinas de fentanilo. |
| **11** | **Dr. Samuel Cho** | 49 | Médico Forense | Bata blanca bajo chaqueta oscura, lupa. Analiza pureza de fentanilo y balística de casos graves. |
| **12** | **Cadete Amy Bell** | 22 | Recluta Año 3 | Novata entusiasta a quien tú mismo entrenas ocasionalmente cuando asciendes a Patrullero Senior. |

### Bloque B — Vecinos, Bar, Comercio Local y Vida Personal (13–24)

| # | Nombre / Apodo | Edad | Rol / Ubicación | Descripción e Historia Semilla |
| :---: | :--- | :---: | :--- | :--- |
| **13** | **Maya Lin** `[MVP]` | 33 | Dueña *Oakridge Diner* | Delantal rojo, libreta. Corazón del barrio, organiza la Cicloruta Nocturna; vínculo cercano posible. |
| **14** | **Sam "Tuercas" Morales** | 35 | Mecánico (Zona Ind.) | Overol con grasa, tatuaje pistón. Primo de Elena; repara patrullas y resiste presiones de *Pistones*. |
| **15** | **Rosa Delgado** | 38 | Bartender Bar *El Ancla* | Tatuajes en brazos, pañuelo oscuro. Escucha todo de noche; su hermano cae en deuda con traficantes. |
| **16** | **Lucas "Cuerdas" Vance** | 23 | Músico / Mesero del Bar | Chaqueta denim, estuche de guitarra. Sobrino rebelde de Vance; testigo clave en los muelles. |
| **17** | **Don Ernesto Valdivia** | 68 | Vecino (Piso 3B) | Suéter tejido, bastón. Carpintero jubilado; vigila la cuadra desde su balcón y adopta al novato. |
| **18** | **Sofía Mendoza** | 23 | Vecina / Estudiante Enf. | Mochila médica, ojeras de estudio. Trabaja en farmacia 24h presionada por ladrones de fármacos. |
| **19** | **Dra. Nora Hayes** | 36 | Paramédica Principal | Uniforme rojo/azul EMS, cabello corto. Atiende sobredosis y choques; enseña primeros auxilios. |
| **20** | **Coach Leonard Briggs** | 58 | Entrenador Gimnasio | Sudadera gris, vendajes en manos. Ex-boxeador honesto y tío avergonzado de Dante Briggs. |
| **21** | **Arthur Hayes** | 61 | Joyero del Centro | Lentes de aumento, chaleco de sastre. Víctima de extorsión en Año 1 y del atraco de Año 3. |
| **22** | **Brenda Cho** | 40 | Líder Comunitaria | Chaleco reflectante en eventos, tabla de notas. Coordina partidos del estadio y ciclorutas. |
| **23** | **"Big" Al Kowalczyk** | 48 | Conductor de Grúa | Gorra naranja, chaqueta gruesa. Remolca autos siniestrados; descubre pistas ocultas en chatarra. |
| **24** | **Sra. Martha Higgins** | 72 | Dueña Tienda Esquina | Gafas con cadena, delantal floral. Primera en reportar hurtos pequeños y niños perdidos. |

### Bloque C — Prensa, Ayuntamiento, Juzgados y Prisión Blackwood (25–32)

| # | Nombre / Apodo | Edad | Rol / Ubicación | Descripción e Historia Semilla |
| :---: | :--- | :---: | :--- | :--- |
| **25** | **Claire Bennett** | 31 | Periodista (*Chronicle*) | Gabardina beige, cámara. Expone abusos policiales y ayuda a destapar chivos expiatorios. |
| **26** | **Frank Donovan** | 47 | Oficial Penitenciario | Uniforme gris, llavero pesado. Dirige convoyes de Blackwood y autoriza visitas a la cárcel. |
| **27** | **Alcalde Richard Holloway** | 56 | Alcalde de Oakridge | Traje caro, sonrisa política. Exige cifras limpias de arrestos; oculta favores con Cole. |
| **28** | **Fiscal Vanessa Ortiz** | 34 | Fiscalía del Condado | Traje sastre azul, portafolios. Aliada clave en Años 4–5 para armar órdenes contra la corrupción. |
| **29** | **Julian Thorne** | 43 | Abogado del Sindicato | Traje gris impecable, maletín. Saca libres a traficantes si fallas Derechos Miranda o papeleo. |
| **30** | **Juez Walter Vance-Pryce** | 64 | Juzgado Central | Toga negra, rostro severo. Aprueba allanamientos y valida casos complejos por evidencia real. |
| **31** | **Héctor "Tinta" Navarro** | 39 | Reo Informante (Blackwood) | Tatuajes geométricos en manos. Ex-falsificador; da pistas en visitas a prisión a cambio de protección. |
| **32** | **Kevin Park** | 19 | Mensajero / Chivo Expiatorio | Casco de bici, mochila rota. Joven inocente incriminado con droga plantada por Cole. |

### Bloque D — Pandilla 1: *Los Pistones de Hierro* (33–40)

| # | Nombre / Apodo | Edad | Rol en Banda | Descripción e Historia Semilla |
| :---: | :--- | :---: | :--- | :--- |
| **33** | **Viktor "El Chasis" Kovacs** | 44 | Jefe Final (Año 1–2) | Corpulento, chaqueta cuero, cicatriz ceja. Controla muelles, contrabando y primer secuestro. |
| **34** | **Eddie "Turbo" Vargas** | 26 | Lugarteniente / Piloto | Chaqueta racing oscura, gorra. Conduce camionetas negras sin placas; su captura da pistas a Viktor. |
| **35** | **Bruno "Gato" Silva** | 32 | Ladrón de Autopartes | Ropa oscura, palanca metálica. Opera de noche en estacionamientos de Suburbios y Centro. |
| **36** | **Carla "Llave" Méndez** | 29 | Desarmadero Clandestino | Overol azul, guantes. Despieza autos robados en bodega del muelle; ex-compañera de escuela de Sam. |
| **37** | **Boris "Yunque" Petrov** | 40 | Matón / Cobrador | Barba espesa, nudillos marcados. Ejecuta extorsiones a comerciantes y custodió al secuestrado. |
| **38** | **Leo "Chispa" Gómez** | 21 | Vigía / Mensajero | Bicicleta o moto ligera, capucha. Avisa por walkie-talkie cuando entran patrullas a la Zona Industrial. |
| **39** | **Nino Ferraro** | 37 | Enlace Portuario | Impermeable amarillo/oscuro, botas de agua. Mete cajas sin etiqueta en barcos de carga nocturnos. |
| **40** | **Tasha "Doble" Quinn** | 28 | Falsificadora de Placas | Gafas redondas, chaqueta cuero. Imprime matrículas falsas hasta que cae en allanamiento. |

### Bloque E — Pandilla 2: *El Sindicato Pálido* (41–47)

| # | Nombre / Apodo | Edad | Rol en Banda | Descripción e Historia Semilla |
| :---: | :--- | :---: | :--- | :--- |
| **41** | **Mateo "El Químico" Salgado** | 38 | Jefe Final (Año 2–3) | Saco oscuro, gafas finas. Cerebro del fentanilo; usa abogados y fugas en convoy. |
| **42** | **Toby "Aguja" Reyes** | 27 | Lugarteniente Zonas Calientes | Sudadera holgada, nervioso. Coordina esquinas de droga y venta en Conciertos; huye por callejones. |
| **43** | **Dra. Iris Solís** | 34 | Química de Laboratorio | Bata sucia, mascarilla al cuello. Opera laboratorio oculto en sótano comercial. |
| **44** | **Omar "Mula" Delgado** | 24 | Distribuidor (Hermano de Rosa) | Chaqueta vieja, mirada perdida. Atrapado por deudas; dilema moral entre arrestarlo o usarlo de testigo. |
| **45** | **Sonia "Blanca" Krane** | 31 | Reclutadora de Chivos | Abrigo elegante, tablet. Busca jóvenes desesperados para cargar mochilas trampa y distraer a la OPD. |
| **46** | **Félix "Bala" Cordero** | 33 | Guardaespaldas de Salgado | Traje negro, auricular. Armado con pistola; intenta interceptar convoy si arrestan a Mateo. |
| **47** | **Javi "Cero" Morales *(no pariente)*** | 20 | Vendedor de Esquina | Gorro tejido, mochila cruzada. Personaje recurrente en liberación diaria de zonas calientes. |

### Bloque F — Pandilla 3: *La Banda del Terciopelo* (48–53)

| # | Nombre / Apodo | Edad | Rol en Banda | Descripción e Historia Semilla |
| :---: | :--- | :---: | :--- | :--- |
| **48** | **Nadia "La Coleccionista" Sterling** | 36 | Jefa Final (Año 3–4) | Traje sastre oscuro, cronómetro. Planea atracos a Banco, Joyería y Museo con rehenes. |
| **49** | **Marcus "Reloj" Kerr** | 33 | Lugarteniente / Alarmas | Gafas tácticas, mochila técnica. Se infiltra en la Comic-Con y desactiva sensores en joyerías. |
| **50** | **Viktor-2 / "Sombra" Kael** | 35 | Líder Táctico de Asalto | Pasamontañas gris, carabina. Ex-militar que controla a los rehenes dentro del Museo y Banco. |
| **51** | **Chloe "Imán" Vance-Noel** | 28 | Conductora de Huida | Chaqueta corta negra, guantes manejo. Maneja autos señuelo para obligar a táctica en paralelo. |
| **52** | **Arthur "Lupa" Moreau** | 52 | Tasador de Arte y Joyas | Monóculo, barba recortada. Lava piezas robadas del Museo y la Joyería fuera de Oakridge. |
| **53** | **Liam "Eco" Mercer** | 29 | Hackeo y Radio | Auriculares grandes, laptop portátil. Intercepta frecuencias normales (salvo canales encriptados de Elena). |

### Bloque G — Pandilla 4: *Los Cuervos del Bosque* y Cómplices *Placa Sucia* (54–60)

| # | Nombre / Apodo | Edad | Rol en Banda / Facción | Descripción e Historia Semilla |
| :---: | :--- | :---: | :--- | :--- |
| **54** | **Dante "Cuervo" Briggs** | 41 | Jefe Final (Año 4–5) | Parka verde, tatuaje alas en cuello. Reo fugado de convoy; lidera droga móvil y secuestros. |
| **55** | **Rory "Sombra" Hale** | 37 | Lugarteniente / Francotirador | Poncho camuflado, rifle largo. Dirige emboscadas a convoyes en carretera del bosque. |
| **56** | **Milo "Zorro" Boone** | 30 | Secuestrador / Rastreador | Botas de lodo, machete/pistola. Mueve rehenes entre cabañas abandonadas del Oeste. |
| **57** | **Greta "Humo" Vance *(alias falso)*** | 34 | Distribuidora Rural | Camioneta pickup vieja, perros. Vende fentanilo móvil entre suburbios y bosque. |
| **58** | **Sargento Brett Mercer** | 45 | Policía Corrupto (Placa Sucia) | Mano derecha de Cole en turno noche; desaparece evidencias del depósito de comisaría. |
| **59** | **Agente Tina Navarro *(hermana de Héctor)*** | 28 | Policía Chantajeada | Joven agente que filtra rutas bajo amenaza contra su hermano en Blackwood; rescatable si la ayudas. |
| **60** | **Elías "Padrino" Vance *(sin relación)* / Contacto Externo** | 55 | Enlace del Ayuntamiento | Empresario de constructoras que lava dinero de Cole y Holloway; puente narrativo hacia la **Versión 2 (Detective)**. |

---

## 5. Checklist Sugerida para tu Otro Worktree

1. **Expandir las Hojas de Vida:** Tomar los bloques D, E, F y G y escribir su línea temporal completa (cómo se conectan año con año).
2. **Escribir Guiones de Eventos:** Crear diálogos entre el Protagonista, Vance, Elena y los NPCs del Bar/Vecindario según afinidad.
3. **Mapear Secretos Cruzados:** Definir qué pista de un preso en Blackwood (ej. *Héctor Navarro*) delata a un corrupto (ej. *Brett Mercer* o *Harlan Cole*).
