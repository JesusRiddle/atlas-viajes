# Registro de avance por viaje · Atlas

Copiar esta plantilla a `docs/trip-progress/grecia-insular.md` al comenzar una **implementación nueva**. Es un registro de ejecución, no una fuente de datos turísticos: el itinerario y precios viven en `data/trips/grecia-insular.json`. Mantenerla en la **misma rama/PR** del viaje; no sobrescribirla con la de otro destino.

**Viaje:** Grecia insular — Joyas del mar Egeo  
**JSON:** `data/trips/grecia-insular.json`  
**Rama / PR:** feat/grecia-insular-desarrollo / [#32](https://github.com/JesusRiddle/atlas-viajes/pull/32)  
**Modalidad:** [ ] Planeación general  [x] Itinerario detallado  
**Última actualización:** 2026-12-02  
**Etapa actual:** 05 · Experiencias implementadas; QA técnico pendiente  
**Siguiente acción autónoma:** Etapa 06 · Reservaciones importantes; verificar CI, mapa y experiencias Desktop/Mobile.
**Decisión que sí requiere al usuario (si existe):** Ninguna. Calendario candidato, sin compras ni reservas.

## Checklist numerado de ejecución · orden de dependencias

El **orden de producción** se organiza de lo más independiente a lo más dependiente. **NO** es el orden de las nueve secciones en la pantalla, que permanece definido por el estándar maestro. Marcar «verificado» solo tras cotejar fuente, consistencia y dependencias; cifras de temporadas o tarifas futuras pueden ser estimaciones documentadas, no disponibilidades confirmadas.

- [x] **00 · Preparación.** Leer `AGENTS.md`, estándar, guía, contrato y plantilla; crear rama, JSON **visible de inmediato en Inicio**, y bitácora; sin etiquetas de estado ni modificación de viajes heredados.
- [x] **01 · Alcance y geografía.** Recuperar restricciones ya acordadas: países, ciudades candidatas, prioridades, tipo de viaje, `travelerCount`, duración aproximada, presupuesto objetivo y ventanas sugeridas. **No fijar todavía alojamientos ni horarios inventados.**
- [x] **02 · Temporadas (sección visible 3).** Investigar cada uno de los doce meses para **todos los destinos/regiones candidatos**, clima/luz, fenómenos, cierres y ocupación. Recomendar ventanas y advertir variaciones regionales; esta fase **no depende de hoteles ni tarifas**. Si el usuario ya eligió fechas, evaluarlas sin cambiarlas arbitrariamente.
- [x] **03 · Calendario, ruta y esqueleto diario.** Elegir/validar ventana con `work`, festivos, llegada/salida, orden de ciudades, `bases`, noches, traslados plausibles, excursiones prioritarias y `days[]` por fecha. Investigar conexiones cruciales y reservas que **podrían invalidar** la ruta antes de cerrarla; horarios y precios definitivos quedan para etapas posteriores. **Auditoría A: temporadas → fechas → ruta → noches y días compatibles.**
- [x] **04 · Mapa (sección visible 2).** Poblar `mapPoints`, coordenadas reales y orden tras conocer la ruta; verificar correspondencia con ciudades, alojamientos/excursiones y continuidad espacial.
- [x] **05 · Experiencias (sección visible 4).** Curar atractivos, excursiones opcionales y gastronomía de todas las ciudades del recorrido. Verificar pertinencia, tiempos aproximados, cierres conocidos y ausencia de repeticiones; no prometer una actividad todavía no reservada.
- [ ] **06 · Reservaciones importantes (sección visible 5).** Priorizar experiencias que requieren fecha/cupo, entradas, operadores oficiales, criterios de cancelación y alternativas; anotar dependencias con actividades. Si una disponibilidad vuelve inviable la ruta, volver a 03 antes de seguir.
- [ ] **07 · Movilidad y conexiones (sección visible 6).** Modelar vuelos, trenes, autobuses, aeropuertos y trasbordos; opciones reales y respaldos, ida y vuelta, condiciones, equipaje y tarifas históricas/propuestas/cotizadas claramente distinguidas. No inventar servicio futuro; vincular `transportRefs`.
- [ ] **08 · Dónde dormirás (sección visible 7).** Proponer alojamiento por zona y fecha, validar check-in/out, `travelerCount`, noches, Maps y URLs oficiales; costos de habitación/grupo, no multiplicar. **Auditoría B: mapa, experiencias, reservas, transportes y alojamientos contra la ruta.**
- [ ] **09 · Día por día (sección visible 8).** Completar mañana/tarde/noche, traslados puerta a puerta, tips, gastos por asignar, pausas, márgenes, opciones por clima y correspondencia de alojamientos y entradas. Verificar que el calendario operativo sostenga las experiencias.
- [ ] **10 · Panorama (sección visible 1).** Redactar `intro`, `introShort`, `introHighlights`, `practicalIndicators`, `climate`, perfil y documentación **a partir del recorrido ya consolidado**; preparar narrativa de portada. La tarjeta de presupuesto del Panorama se **reconcilia obligatoriamente** en 11, no se rellena con costos inventados.
- [ ] **11 · Presupuesto (sección visible 9).** **Después de vuelos, movilidad, entradas, comidas, hoteles y días**: llenar `expenses`, escenarios, categoría, estado, `exchangeRates` con fecha y `days[].spend` cuando aplique; evitar sumas duplicadas y mostrar equivalentes por persona solo con `travelerCount`. Actualizar el presupuesto del Panorama e Inicio. **Auditoría C: 09–11, costos, fechas y portadas reconciliados.**
- [ ] **12 · Fotografías y portada.** Vincular URLs externas en `data/places.json` sin descargarlas, revisar correspondencia por lugar y opcionales, imagen de portada, `introShort`, tarjetas del Inicio y carga de imágenes cuando exista acceso; **no exigir fotos en días solo de vuelo**.
- [ ] **13 · Auditoría integral y entrega.** **Auditoría D:** nueve secciones en **orden visual**, datos, enlaces oficiales, mapa, fotografías, presupuesto, escenarios, rutas, noches, viaje aislado, comparación y portada; Node/JSON/JS y navegador Desktop/Mobile cuando disponible; reparar fallas, documentar pendientes y abrir PR. **Jamás hacer merge, compras o borrados sin aprobación.**

## Orden visual inmutable (independiente del orden de llenado)

1. Panorama (`plan`) → se construye en **10**.
2. Mapa (`mapa`) → **04**.
3. Temporadas (`temporadas`) → **02**.
4. Experiencias (`experiencias`) → **05**.
5. Reservaciones importantes (`reservas`) → **06**.
6. Movilidad y conexiones (`traslados`) → **07**.
7. Dónde dormirás (`alojamientos`) → **08**.
8. Día por día (`dias`) → **09**.
9. Presupuesto (`costes`) → **11**.

## Puertas de control

| Control | Tras etapas | Evidencia imprescindible | Resultado |
| --- | --- | --- | --- |
| A · Clima y arquitectura del viaje | 01–03 | Destinos, 12 temporadas, fechas, noches, excursiones y trayectos viables | Pendiente |
| B · Servicios y recorrido | 04–08 | Mapa, experiencias, reservas, movilidad y hoteles compatibles | Pendiente |
| C · Itinerario y dinero | 09–11 | Jornada por jornada, narrativa, vuelos, entradas, comidas, hoteles, transportes y rango coherentes | Pendiente |
| D · Visual y regresiones | 12–13 | Nueve secciones en orden visual, fotos, Inicio, sumas, links y CI Desktop/Mobile | Pendiente |

**Dependencias y retrocesos:** las etapas se pueden investigar en paralelo cuando son independientes, pero una etapa no se marca como **verificada** hasta que sus requisitos existan. Si un dato tardío cambia la ruta, volver a 03 y revalidar las etapas afectadas. Las tarifas históricas identificadas con fuente/fecha y los supuestos explícitos bastan para **planeación general**, nunca para afirmar reservas disponibles; bloquear solo decisiones realmente irresolubles.

**Cinco controles de eficiencia del orden:** (1) clima sin requerir ruta cerrada; (2) ruta y noches condicionan mapa; (3) experiencias y reservas condicionan movilidad/horarios; (4) día por día y narrativa dependen de servicios; (5) presupuesto depende de **todos** los costos y la fotografía solo de lugares definidos. La verificación final revisa que el orden de pantalla permanezca igual.

## Evidencias y pendientes

| Etapa | Estado (pendiente/en curso/verificado/bloqueado) | Evidencia / commit / fuente | Pendiente o causa de bloqueo |
| --- | --- | --- | --- |
| 00–03 (Auditoría A) | En curso | Alta y alcance acordado | Temporadas y calendario pendientes |
| 04–08 (Auditoría B) | Pendiente | — | — |
| 09–11 (Auditoría C) | Pendiente | — | — |
| 12–13 (Auditoría D) | Pendiente | — | — |

**Última auditoría:** Alta inicial; pruebas de CI y navegador pendientes.  
**Pendientes externos no bloqueantes:** Año, fechas, conexiones insulares, excursiones, tarifas y horarios por verificar.  
**Próxima ejecución autónoma:** Retomar este viaje individualmente desde etapa 02.

## Contrato de trabajo con el usuario

Cuando el usuario diga **«refléjalo en el Atlas»** después de definir la ruta, ejecutar consecutivamente las etapas 00–13 en la misma tarea **hasta donde permitan herramientas, límites y datos**; no pedir permiso entre secciones ni exigir respuestas «adelante». Agrupar escrituras y consultas, comprobar cada bloque y corregir fallas antes de seguir. Si no se logra terminar en esa ejecución, dejar esta bitácora actualizada con etapa exacta, pruebas y siguiente paso para que **un nuevo turno** continúe sin redescubrir el estado. No afirmar que se seguirá trabajando en segundo plano.

Mostrar al usuario un reporte compacto por hitos: **completadas / en curso / pendientes / bloqueadas, siguiente etapa y decisión requerida**; evitar narrar cada archivo. Las decisiones de ruta, gastos relevantes, compras, cambios destructivos y el merge siguen requiriendo aprobación explícita.

## Alcance acordado · 2026-12-01

Viaje individual cultural y paisajístico, sin automóvil de alquiler como preferencia; playas y baño no prioritarios. Duración tentativa 19–21 días; septiembre candidato, no fecha confirmada. Atenas, Naxos, Delos, Míkonos, Paros (excursión opcional si se necesita recortar), Santorini, Creta (Heraclión, Cnosos, Rétino y La Canea), Rodas y Lindos. Milos excluida expresamente. Evaluar Naxos como alojamiento para excursiones a Delos/Míkonos y Paros; verificar disponibilidad y horarios. Evaluar conexión Creta–Rodas sin asumir vuelo directo, comparar ferry y vuelo con escala; regreso a Atenas con margen antes del vuelo internacional. Priorizar equipaje de mano, minimizar cambios de alojamiento y evitar jornadas excesivas. Sin reservas ni presupuesto confirmado. No fijar año, noches ni secuencia hasta etapas 02–03. Grecia clásica se refinará de forma independiente. Alta inicial conjunta solicitada por el usuario; no desarrollar otras etapas en este cambio.

## Temporadas · evaluación preliminar 2026-12-01

Doce tarjetas registradas con formato máximo / mínimo, normales HNMS 1955–2010 reproducidas en https://mygreece.online/weather. Referencia provisional: Naxos (Cícladas). Naxos es referencia provisional; Atenas es más calurosa en verano y Creta y Rodas suelen ser más cálidas en otoño (septiembre: Heraclión 27 °C / 20 °C y Rodas 28 °C / 21 °C, misma recopilación). Septiembre preferido; junio y finales de mayo alternativas. El meltemi puede afectar ferris y excursiones incluso fuera de su máximo estival. Pendiente contraste de estaciones regionales, horas de luz y comprobación de servicios por fecha; no se certifica aún etapa 02. Validación estructural de 12 claves y formato realizada antes del commit; CI y navegador pendientes.

## Hito de alta básica · 2026-12-01

Alcance de publicación inicial solicitado: ficha visible, nombre, bandera, destinos candidatos, introducciones preliminares y doce tarjetas de temporada. El orden de routeCities es enumeración provisional, no secuencia logística certificada. Fechas, año, noches, mapa, fotografías, reservas, transportes, presupuesto y jornadas se dejan sin definir hasta el refinamiento independiente. No se declara cerrada ninguna etapa posterior a 01. La evaluación regional de etapa 02 y QA final del itinerario siguen pendientes. No hacer merge sin aprobación del propietario.

## Reanudación independiente · 2026-12-02

PR #30 confirmado integrado. Rama exclusiva creada desde main. Se conserva el alta existente; no se altera Grecia clásica. Etapa 02 sigue en curso: contrastar normales mensuales de Atenas, Naxos, Heraclión y Rodas, luz, precipitación y operación marítima. Antes de cerrar 03 comparar ambas direcciones del circuito, excursión combinada Delos/Míkonos, Paros opcional y contingencia Creta–Rodas vía Atenas. Sin reservas. Año 2027/2028 por comparar. No se certifican auditorías ni pruebas todavía.

## Etapa 02 · contraste regional, 2026-12-02

Fuente de temperaturas: https://mygreece.online/weather (HNMS 1955–2010, valores redondeados, consulta 2026-12-02); fuente primaria https://www.emy.gr/en/climatic-data. Orden de columnas: Atenas, Naxos, Heraclión, Rodas; pares máxima/mínima °C.

| Mes | Atenas | Naxos | Heraclión | Rodas |
|---|---|---|---|---|
|Ene|14/7|14/10|15/9|15/9|
|Feb|14/7|15/9|16/9|15/9|
|Mar|16/9|16/10|17/10|17/11|
|Abr|20/12|19/13|20/12|20/13|
|May|24/16|22/16|24/15|24/16|
|Jun|29/20|26/20|27/19|28/20|
|Jul|32/23|27/22|29/22|30/23|
|Ago|32/23|27/22|29/22|31/23|
|Sep|28/20|25/20|27/20|28/21|
|Oct|23/16|22/17|24/17|25/17|
|Nov|19/12|19/14|20/14|20/14|
|Dic|15/9|16/11|17/11|17/11|

Operación: https://cyclades.culture.gov.gr/en/hours-prices/ distingue horarios estacionales de los sitios; https://alexander-boat.gr/en/timetable-naxos-delos-mykonos.html publica excursión combinada 09:00–18:50 como referencia sin fecha objetivo confirmada. https://www.gtp.gr/ferries/naxosport/heraklioport muestra operación 2027 desde abril. https://www.directflights.com/HER-RHO y https://zbordirect.com/en/tools/schedule/HER/RHO muestran vuelos directos de aproximadamente una hora; https://greekferrytravel.com/heraklio-to-rhodes-ferry muestra travesías de 11–12 h como alternativa, horarios futuros parciales. Meltemi: https://www.lanselle-sailing.com/when-to-sail-cyclades/ y https://mygreece.online/weather; mayor riesgo julio–agosto. Mayo tardío y junio temprano podrían superar septiembre para arqueología sin playa. Precipitación: patrón mediterráneo, invierno húmedo y verano seco; pendiente cotejo cuantitativo regional, especialmente Rodas; no cerrar etapa 02 aún. Siguiente: verificar precipitación y servicios por ventana, comparar fechas 2027/2028, completar lectura de guías y ejecutar pruebas de cierre de temporadas. No se fijan aún noches ni reservas.

## Contraste adicional de temporada · 2026-12-02

Cotejados los 48 pares regionales de temperatura contra https://mygreece.online/weather: coinciden. Precipitación mensual de referencia (mm, serie histórica de varias décadas, período exacto no indicado; no mezclar con normales térmicas): Naxos / Heraclión / Rodas: mayo 9/14/19; junio 2/4/2; septiembre 7/18/6; octubre 35/65/66; noviembre 53/59/94; diciembre 70/78/157; enero 69/90/150; febrero 54/68/106. Fuentes https://www.currentresults.com/Weather/Greece/precipitation-may.php y páginas equivalentes por mes. Atenas, observatorio NOA: https://www.iersd.noa.gr/ENG/iersd_climat-table.htm. SeaJets publica corredor diario Heraclión–Cícladas desde 03-04-2027: https://www.ferries.gr/en/ferry-companies/seajets/route/heraklion-cyclades/. Comparar mayo tardío/junio temprano con septiembre: más luz y menos calor, sin ventaja necesaria del baño en septiembre. Octubre penalizado por precipitación creciente y reducción de frecuencias. CI consultado para 3017b6b: no devuelve ejecuciones pull_request; no certificado. Pendiente completar marzo, abril, julio, agosto y cierre documental/pruebas. No fijar fechas todavía. PR #32.

## Contraste complementario y arquitectura preliminar · 2026-12-02

Precipitación histórica en mm Naxos/Heraclión/Rodas: marzo 47/58/76, abril 18/29/28, julio 1/1/0, agosto 2/1/0. Fuentes consultadas 2026-12-02: https://www.currentresults.com/Weather/Greece/precipitation-march.php (y páginas april, july, august). Queda cubierta la serie insular anual; falta extraer serie de Atenas y revisar normales adicionales de La Canea antes de cierre. Cero redondeado no implica imposibilidad de lluvia. No usar datos anómalos de Rétino en esa fuente sin contraste.

Arquitectura candidata A: Atenas 2N → Naxos 4N (Delos/Míkonos combinado, Paros opcional solo si no compromete margen meteorológico) → Santorini 3N → Heraclión 2N → La Canea 3N (Rétino de paso o excursión) → Rodas 3N → Atenas 1–2N. Problema: vuelo directo HER–RHO obliga retorno desde La Canea. Alternativa B: Atenas → Rodas → Heraclión → La Canea → Heraclión/puerto → Santorini → Naxos → Atenas; también obliga retorno a Heraclión, pero ferry matinal desde Heraclión puede exigir noche extra. Alternativa C preferente para investigación: Atenas → Naxos → Santorini → La Canea (solo si conexión directa verificable, si no autobús desde Heraclión) → Heraclión → Rodas → Atenas. Permite terminar Creta junto al aeropuerto de salida y visitar Rétino entre alojamientos, pero traslado inicial Santorini–La Canea puede ser largo. No consolidar aún. Fuentes: https://www.gtp.gr/ferries/naxosport/santoriniport (desde 75 min); https://www.gtp.gr/ferries/heraklioport/santoriniport (desde 95 min); https://zbordirect.com/en/tools/schedule/HER/RHO (vuelos directos 55–65 min, calendario parcial 2027); https://alexander-boat.gr/en/timetable-naxos-delos-mykonos.html (excursión de día completo). Sin cotizaciones ni compras. Próxima acción: completar Atenas y La Canea, verificar ferris Santorini–Creta en sentido sur, autobuses KTEL y ventanas de calendario, evaluar 2027/2028. Mantener etapa 02 abierta hasta revisión documental y pruebas.

## Contraste de Atenas y La Canea y decisión de sentido · 2026-12-02

Precipitación enero–diciembre (mm): Atenas 55.1, 50.3, 52, 30.8, 24.7, 12.3, 7.1, 5.1, 16.5, 28.6, 47.8, 62.1 (ERA5 1991–2020, https://liveearthviewer.com/weather/temperature-records/athens); La Canea 129.5, 104, 76, 31.5, 13.5, 3.4, 1, 1.4, 15.4, 67.7, 77, 101.9 (HNMS estación Chania 1958–2010, https://chaniacretetravelguide.com/). Series complementarias, períodos distintos, no mezclarlas en cálculo ponderado de temperaturas. Consultadas 2026-12-02.

Ferry Santorini–Heraclión publicado 15 mayo 2027 15:45–17:25; sentido inverso dispone de servicios matinales (https://www.gtp.gr/ferries/santoriniport/heraklioport y https://www.gtp.gr/ferries/crete/santoriniport). KTEL exprés Heraclión–La Canea 2 h, anuncio oficial https://www.ktelherlas.gr/en/news/new-express-routes-on-the-heraklion-chania-line-are-here; no presumir conexión protegida tras ferry. Santorini–Rétino: discrepancia entre https://greekferrytravel.com/santorini-to-rethymnon-ferry (8 días en septiembre 2027) y https://www.gtp.gr/ferries/santoriniport/rethymnonport (sin horarios publicados a 01-12-2026); no usar como dependencia hasta confirmación operadora. RHO–HER directo publicado primavera/verano 2027 en https://zbordirect.com/en/tools/schedule/RHO/HER; septiembre y fechas exactas pendientes de confirmar. Alternativa adicional: Atenas → Rodas → Heraclión (2N) → La Canea (3N, Rétino como excursión) → Heraclión (1N logística) → Santorini → Naxos → Atenas; penaliza cambio adicional de hotel pero evita traslado nocturno tras ferry y permite aprovechar salida matinal. Comparar contra sentido sur con traslado privado o autobús confirmado. No fijar fechas hasta verificar vuelos y ferris específicos. Investigación climática regional cubierta; pendientes lectura documental integral, cierre editorial/pruebas y ponderación posterior a etapa 03. No certificar todavía 02.

## Hito agrupado 02–03 · 2026-12-02

Calendario candidato 3–23 septiembre 2027 (21 días, 19 noches, 14 laborables estimados contando salida y descontando festivo mexicano 16 septiembre; sujeto a calendario laboral). Alternativa mayo tardío/junio temprano 2028 por clima y luz; no hay tarifas comparables ni horarios completos 2028. Ruta candidata: Atenas 2N (4–6 sep), Naxos 5N (6–11), Santorini 3N (11–14), La Canea 3N (14–17), Heraclión 2N (17–19), Rodas 3N (19–22), Atenas 1N (22–23). Total 19. Delos/Míkonos combinado, Paros opcional únicamente si no consume contingencia, Rétino en traslado si se verifica custodia de equipaje, alternativa excursión desde La Canea. Santorini–Heraclión y autobús a La Canea es jornada exclusiva de traslado, confirmar última salida y prever noche alternativa en Heraclión o traslado privado cotizado. Referencias consultadas: https://www.ferries.gr/en/ferry-companies/seajets/route/heraklion-cyclades/ ; https://www.gtp.gr/ferries/naxosport/santoriniport (11 sep impar, servicio publicado 14:00–15:05); https://www.ktelherlas.gr/en/slug/frequent-asked-questions (referencia salida 20:30, no garantía 2027); https://alexander-boat.gr/en/timetable-naxos-delos-mykonos.html ; https://www.flightconnections.com/es/vuelos-desde-mex-a-ath (alternativas escala europea). HER–RHO del 19 sep aún no verificado; respaldo vía ATH en billete único, comparar costo y tiempo. Si no hay vuelo viable reconsiderar orden o Rodas. Atenas final 1N evita conexión internacional el mismo día, preferible 2N si vuelo temprano o riesgo elevado. No hay reservas ni cotizaciones objetivo. Esqueleto de 21 jornadas con detalle pendiente etapa 09. No declarar A ni 03 cerradas. Pendiente lectura íntegra (se recuperaron documentos y encabezados, no certificada lectura de todos los cuerpos), ponderación térmica con estaciones comparables, comprobación de vuelos por fechas, validación de esquema y CI. Siguiente bloque: resolver estos puntos y mapa/experiencias cuando A sea conforme.

## Cierre editorial de Temporadas · 2026-12-02

Cotejo directo de tabla HNMS reproducida en https://mygreece.online/weather (filas enero–diciembre, normales 1955–2010) y estacionalidad https://discovercyclades.gr/en/best-time-to-visit. Ponderación por 19 noches: (3 Atenas + 8 Naxos como proxy Cícladas + 5 Heraclión como proxy Creta + 3 Rodas)/19, separada para máximas y mínimas; redondeo al entero final. Pares enero–diciembre: 14/9, 15/9, 16/10, 20/13, 23/16, 27/20, 29/22, 29/22, 26/20, 23/17, 19/14, 16/11. Proxies regionales explícitos; recalcular si cambia calendario. Validación ejecutada en memoria: parseo JSON, doce claves, estados válidos, formato máximo/mínimo y suma de noches correctos. Etapa 02 editorial verificada; suite Atlas V2 y CI aún pendientes, no confundir con certificación técnica ni auditoría A. Próxima acción: 03, validar conexiones y fechas; ejecutar QA de cierre de temporadas cuando runner disponible.

## Auditoría retrospectiva 00–02 · 2026-12-02

Alcance real comparado contra main: exclusivamente JSON y bitácora de grecia-insular; PR #32 declara Atlas scope: grecia-insular, registro existente en modules.js. No se modifican otros viajes, pruebas ni componentes. Cotejo directo de las 48 parejas regionales con https://mygreece.online/weather (tabla y período), ponderación por noches vigente. Mejoras: julio y agosto ambos desaconsejados por calor/meltemi/afluencia; precios relativos y cierres estatales explícitos, coma decimal española, narrativa de Paros sin instrucción logística. Fuentes adicionales consultadas: https://cyclades.culture.gov.gr/en/hours-prices/ (cierres 1 enero, 25 marzo, Pascua ortodoxa, 1 mayo, 25–26 diciembre), https://www.lonelyplanet.com/articles/tips-greece-island-hopping (demanda/precios), https://www.timeanddate.com/astronomy/greece (luz regional aproximada). Validación ejecutada en memoria: 12 claves, formato térmico, resaltados literales, 21 fechas consecutivas, 19 noches distribuidas por jornadas, 14 laborables descontando 16 septiembre, alcance y viajero individual: conformes. Commit de datos d45c9bc81f913e10fb693e7e5f14bd11807f2171. CI del SHA previo sin runs recuperados; no se certifica suite V2 ni revisión visual. Lectura íntegra de guías largas aún no acreditada. Auditoría editorial retrospectiva distinta de auditoría A, que requiere cerrar 03. No avanzar a 04 en este hito.

## Implementación etapa 03 y auditoría A de diseño · 2026-12-02

Calendario aprobado para implementación por el usuario: 3–23 septiembre 2027, 21 días, 19 noches, 14 laborables estimados (sujeto a calendario laboral y llegada efectiva). Atenas 4–6 sep 2N; Naxos 6–11 5N; Santorini 11–14 3N; La Canea 14–16 2N; Heraclión 16–18 2N; Rodas 18–21 3N; Atenas 21–23 2N. Se traslada una noche de La Canea a Atenas como protección del vuelo internacional. 21 jornadas, sin horarios ni costos inventados. Paros opcional, sin hotel en Míkonos/Rétino, Milos excluida. Delos/Míkonos candidato miércoles 8; el viernes 10 no garantiza repetición (https://alexander-boat.gr/en/timetable-naxos-delos-mykonos.html). Rétino de paso sujeto a custodia de equipaje. Santorini–Heraclión–La Canea jornada logística, respaldo autobús posterior/traslado privado cotizado/pernocta excepcional. HER–RHO 18 sep directo no confirmado para fecha; respaldo vía ATH en billete único, jornada completa libre. Referencias operativas previas en bitácora, no reservas. Ventanas comparadas: 28 mayo–17 junio 2027 (15 laborables), 3–23 septiembre 2027 (14), 26 mayo–15 junio 2028 (15), 8–28 septiembre 2028 (14); sin cotizaciones comparables, se conserva septiembre 2027 por calendario laboral y referencias operativas más maduras. Ponderación corregida (4 Atenas + 8 Naxos + 4 Heraclión + 3 Rodas)/19, pares mensuales 14/9, 15/9, 16/10, 20/13, 23/16, 27/20, 29/22, 29/22, 27/20, 23/17, 19/14, 16/11. Se recalculan directamente desde la tabla regional redondeada, prevalecen estos resultados sobre cálculos narrativos anteriores. Validación local en memoria: 21 fechas y secuencia exacta de noches, 19 noches, días laborables, 12 meses/formato, exclusión y viajero individual conformes. Commit JSON a6c58111d3ae43b271b97039a9f2f5afbaefca43. Auditoría A favorable a nivel de diseño; pendiente CI Atlas V2, revisión documental integral no acreditada, y confirmación futura de horarios objetivo, conexiones y tarifas. No avanzar a mapa en este hito. Sin merge.

## Etapa 04 · Mapa · 2026-12-02

11 puntos ordenados: 6 destinos de alojamiento (Atenas agrupa 4 noches en dos estancias), 4 excursiones/paradas principales (Delos, Míkonos, Rétino, Lindos), 1 opcional (Paros). Coordenadas de localidad, no hoteles contratados: Naxos en Chora https://www.allovergreece.com/Village/Descr/16/342/en ; Delos sitio arqueológico https://mapcarta.com/36335862 ; Míkonos https://www.geonames.org/search.html?country=GR&startRow=100 ; Paros en Parikia https://www.geonames.org/advanced-search.html?country=GR&q=Cyclades&startRow=300 ; Santorini en Fira https://www.geonames.org/252920 ; La Canea, Rétino, Rodas https://www.geonames.org/search.html?country=GR&q=Kreeka ; Heraclión https://www.geonames.org/search.html?q=Crete%2F ; Lindos https://www.geonames.org/search.html?country=GR&q=Greece&startRow=700 ; Atenas coordenada de referencia existente en Grecia clásica, no se modifica ese viaje. Consultas 2026-12-02. Nombres locales griegos en localName, sin calificadores en name; kind conciso para popup, optional booleano solo Paros. No duplicar Atenas: travel-ui.js suma noches por nombre. Validación en memoria aprobada: unicidad, orden, rango regional, correspondencia exacta de routeCities excluyendo opcional, cobertura de jornadas, seis alojamientos geográficos y 19 noches, nombres locales, exclusiones. El mapa representa destinos, no líneas de navegación ni conexiones directas. No se alteran renderer, pruebas ni otros viajes. Commit datos 53a6af9c845b1840d9c2bb0b8eec6d819d8dc298. Pendiente ejecución real V2 y verificación visual Desktop/Mobile; no afirmar certificación técnica. Auditoría B pendiente etapas 05–08; auditoría A técnica pendiente. No merge.

## Etapa 05 · Experiencias y curación histórico-cultural · 2026-12-02

11 experiencias en orden del mapa, incluida Paros condicionada a contingencia marítima. Gastronomía documentada por destino o región; Delos sin gastronomía propia y Lindos sin repetir la de Rodas. Fuentes consultadas 2026-12-02: https://www.theacropolismuseum.gr/en/exhibit-halls/parthenon-gallery ; https://www.thisisathens.org/cafes-bakeries/loukoumades-greek-doughnuts-guide ; https://www.discovergreece.com/travel-ideas/cover-story/foodie-guide-athens ; https://www.discovergreece.com/experiences/best-food-drink-experiences-naxos ; https://www.visitgreece.gr/es/mainland/cyclades ; https://whc.unesco.org/en/list/530 ; https://cyclades.culture.gov.gr/en/location/the-archaeological-site-and-museum-of-delos/ ; https://www.hh.gr/en/destinations/delos/ ; https://www.visitgreece.gr/es/experiences/culture/local-traditions/cycladic-cuisine ; https://www.visitgreece.gr/en/experiences/culture/local-traditions/picturesque-villages-of-paros ; https://www.visitgreece.gr/en/experiences/culture/archaeological-sites-monuments/museums-on-santorini ; https://www.discovergreece.com/experiences/tour-akrotiri-santorini ; https://www.visitgreece.gr/en/experiences/gastronomy/greek-wines/chania-the-ultimate-food-lovers-paradise ; https://www.discovergreece.com/experiences/tour-archaeological-museum-chania ; https://www.discovergreece.com/experiences/walking-tour-rethymno-old-town ; https://heraklionmuseum.gr/en/highlights/ ; https://www.visitgreece.gr/en/experiences/architecture/traditional-settlements/gastronomy-in-heraklion ; https://whc.unesco.org/en/list/493/ ; https://www.visitgreece.gr/en/experiences/gastronomy/beverages/rhodes-traditional-cuisine ; https://www.visitgreece.gr/en/experiences/culture/archaeological-sites-monuments/lindos . Horarios estacionales de Cícladas: https://cyclades.culture.gov.gr/en/hours-prices/ . No se garantiza operación 2027 ni exposición de piezas. Cnosos y museo requieren jornada completa; La Canea museo opcional por traslado a Halepa, Rétino interior condicionado a custodia, Lindos pendiente/escalones, no caminata integral Fira–Oia. Se añaden apuntes de hallazgos imprescindibles en days.note preservando contingencias y calendario; desarrollar horarios, tiempos puerta a puerta y costos en 06–09. No añadir playas, islas, alojamientos ni jornadas. Validaciones en memoria: cobertura exacta de 11 puntos, longitud, opcionalidad, ausencia de enlaces en experiencia, fechas/noches intactas. Commit datos 9ffa1f044c0381da74fc90c9be03cd3f14573016. QA V2 y visual pendientes; no se certifica B antes de 08. Siguiente 06: priorizar entradas y excursiones, confirmar días de apertura y alternativas. Sin merge.
