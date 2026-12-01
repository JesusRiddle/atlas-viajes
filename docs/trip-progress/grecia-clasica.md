# Registro de avance por viaje · Atlas

Copiar esta plantilla a `docs/trip-progress/grecia-clasica.md` al comenzar una **implementación nueva**. Es un registro de ejecución, no una fuente de datos turísticos: el itinerario y precios viven en `data/trips/grecia-clasica.json`. Mantenerla en la **misma rama/PR** del viaje; no sobrescribirla con la de otro destino.

**Viaje:** Grecia clásica — La tierra de los dioses  
**JSON:** `data/trips/grecia-clasica.json`  
**Rama / PR:** feat/grecia-clasica-desarrollo  
**Modalidad:** [ ] Planeación general  [x] Itinerario detallado  
**Última actualización:** 2026-12-01  
**Etapa actual:** 03–04 · Revisión de ruta y mapa; auditoría A abierta  
**Siguiente acción autónoma:** Validar conexiones críticas y calendario de vuelos; avanzar investigación de experiencias mientras se resuelve auditoría A.
**Decisión que sí requiere al usuario (si existe):** Ninguna para investigar temporadas. Año y fechas aún abiertos.

## Checklist numerado de ejecución · orden de dependencias

El **orden de producción** se organiza de lo más independiente a lo más dependiente. **NO** es el orden de las nueve secciones en la pantalla, que permanece definido por el estándar maestro. Marcar «verificado» solo tras cotejar fuente, consistencia y dependencias; cifras de temporadas o tarifas futuras pueden ser estimaciones documentadas, no disponibilidades confirmadas.

- [x] **00 · Preparación.** Leer `AGENTS.md`, estándar, guía, contrato y plantilla; crear rama, JSON **visible de inmediato en Inicio**, y bitácora; sin etiquetas de estado ni modificación de viajes heredados.
- [x] **01 · Alcance y geografía.** Recuperar restricciones ya acordadas: países, ciudades candidatas, prioridades, tipo de viaje, `travelerCount`, duración aproximada, presupuesto objetivo y ventanas sugeridas. **No fijar todavía alojamientos ni horarios inventados.**
- [x] **02 · Temporadas (sección visible 3).** Investigar cada uno de los doce meses para **todos los destinos/regiones candidatos**, clima/luz, fenómenos, cierres y ocupación. Recomendar ventanas y advertir variaciones regionales; esta fase **no depende de hoteles ni tarifas**. Si el usuario ya eligió fechas, evaluarlas sin cambiarlas arbitrariamente.
- [ ] **03 · Calendario, ruta y esqueleto diario.** Elegir/validar ventana con `work`, festivos, llegada/salida, orden de ciudades, `bases`, noches, traslados plausibles, excursiones prioritarias y `days[]` por fecha. Investigar conexiones cruciales y reservas que **podrían invalidar** la ruta antes de cerrarla; horarios y precios definitivos quedan para etapas posteriores. **Auditoría A: temporadas → fechas → ruta → noches y días compatibles.**
- [ ] **04 · Mapa (sección visible 2).** Poblar `mapPoints`, coordenadas reales y orden tras conocer la ruta; verificar correspondencia con ciudades, alojamientos/excursiones y continuidad espacial.
- [ ] **05 · Experiencias (sección visible 4).** Curar atractivos, excursiones opcionales y gastronomía de todas las ciudades del recorrido. Verificar pertinencia, tiempos aproximados, cierres conocidos y ausencia de repeticiones; no prometer una actividad todavía no reservada.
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
**Pendientes externos no bloqueantes:** Año, fechas, circuito organizado, acceso a Mistrá, tarifas y horarios por verificar.  
**Próxima ejecución autónoma:** Retomar desde auditoría A y revisión del mapa; investigar experiencias en paralelo.

## Contrato de trabajo con el usuario

Cuando el usuario diga **«refléjalo en el Atlas»** después de definir la ruta, ejecutar consecutivamente las etapas 00–13 en la misma tarea **hasta donde permitan herramientas, límites y datos**; no pedir permiso entre secciones ni exigir respuestas «adelante». Agrupar escrituras y consultas, comprobar cada bloque y corregir fallas antes de seguir. Si no se logra terminar en esa ejecución, dejar esta bitácora actualizada con etapa exacta, pruebas y siguiente paso para que **un nuevo turno** continúe sin redescubrir el estado. No afirmar que se seguirá trabajando en segundo plano.

Mostrar al usuario un reporte compacto por hitos: **completadas / en curso / pendientes / bloqueadas, siguiente etapa y decisión requerida**; evitar narrar cada archivo. Las decisiones de ruta, gastos relevantes, compras, cambios destructivos y el merge siguen requiriendo aprobación explícita.

## Alcance acordado · 2026-12-01

Viaje individual cultural, sin automóvil de alquiler como preferencia. Duración tentativa 16–18 días; mayo es candidato, no fecha confirmada. Atenas, cabo Sunión, Delfos, Meteora, Termópilas (parada complementaria), Corinto, Nauplia, Micenas, Epidauro, Olimpia, Esparta y Mistrá. Comparar circuito organizado de 4–6 días con excursiones desde Atenas/Nauplia; evitar regreso redundante a Nauplia y verificar acceso a Mistrá para una persona. Sin reservas ni presupuesto confirmado. Grecia insular queda fuera del alcance. No fijar año, noches o secuencia hasta etapas 02–03. Preferencia de equipaje de mano y reducir cambios de alojamiento cuando resulte viable.

## Temporadas · evaluación preliminar 2026-12-01

Doce tarjetas registradas con formato máximo / mínimo, normales HNMS 1955–2010 reproducidas en https://mygreece.online/weather. Referencia provisional: Atenas (Elliniko). Atenas es referencia provisional; Delfos y Meteora pueden tener noches más frías por altitud, mientras que el interior del Peloponeso puede ser más cálido en verano que la costa. Mayo preferido; abril, septiembre y octubre alternativas. Pendiente contraste de estaciones regionales, horas de luz y comprobación de servicios por fecha; no se certifica aún etapa 02. Validación estructural de 12 claves y formato realizada antes del commit; CI y navegador pendientes.

## Hito de alta básica · 2026-12-01

Alcance de publicación inicial solicitado: ficha visible, nombre, bandera, destinos candidatos, introducciones preliminares y doce tarjetas de temporada. El orden de routeCities es enumeración provisional, no secuencia logística certificada. Fechas, año, noches, mapa, fotografías, reservas, transportes, presupuesto y jornadas se dejan sin definir hasta el refinamiento independiente. No se declara cerrada ninguna etapa posterior a 01. La evaluación regional de etapa 02 y QA final del itinerario siguen pendientes. No hacer merge sin aprobación del propietario.

## Reanudación individual · 2026-12-01

PR #30 integrado (merge 8f449ad833d329a3b4f3e49144cba1825d5a6370). Se preservan 00–01 y las doce tarjetas preliminares. Alcance ampliado a 16–18 días, comparación mayo 2027/2028 sin cruzar otros viajes, Kalambaka y Kastraki explícitos. Siguiente: verificar normales regionales comparables para Ática, Fócide, Tesalia y Peloponeso, luz y calendario; después contrastar circuito frente a transporte independiente, especialmente Olimpia–Mistrá–Nauplia. Auditorías A–D pendientes; no hay reservas ni CI certificado para este desarrollo.

## Investigación inicial de calendario y circuitos · 2026-12-01

Pascua ortodoxa: 2 mayo 2027 y 16 abril 2028 (https://www.timeanddate.com/holidays/greece/easter-sunday). Priorizar segunda mitad de mayo 2027 o mediados de mayo 2028; sin selección definitiva hasta comparación de costos y conexiones. Fuente climática primaria identificada: https://www.emy.gr/en/climatic-data?tab=normal-values; pendiente extraer series regionales de período comparable y revisar luz. No alterar aún las tarjetas de Atenas.

Circuitos candidatos (consultados 2026-12-01; no cotizados para fecha objetivo):
- https://argonautravel.com/packages/5day-classical-meteora-nafplio/ — cinco días, suplemento individual publicado, verificar vigencia y cobertura.
- https://monobrowholidaysgreece.com/services/day-tours/in-coach-5-days-classical-nauplion-olympia-delphi-meteora — colectivo cinco días; contrastar inclusiones, tiempo en Nauplia y Meteora.
- https://athenstouring.com/multi-days-greece-tours/five-days-argolida-sparti-mystras-ancient-olympia-delphi-and-meteora-tour — cinco días incluyendo Esparta/Mistrá; comprobar precio individual y modalidad.
- https://www.athenstours.gr/shore-excursion/private-greece-tours/ — privado seis días con Mistrá; comparar costo y ritmo.

Reanudación: etapa 02 sigue abierta. Completar lectura íntegra de guías (la recuperación agrupada de archivos fue truncada en salida), extraer normales regionales y cerrar 02 antes de fijar fechas en 03. No declarar auditorías ni pruebas aprobadas.

## Contraste logístico y verificación de fuentes · 2026-12-01

Commit b301eeb actualizó las doce tarjetas con referencia provisional Atenas. No se certifica todavía: las tablas originales StatsClimat responden 502 al abrirlas nuevamente. Referencias identificadas: https://statsclimat.com/climate/greece/athens-264371, https://statsclimat.com/climate/greece/livadei-258463, https://statsclimat.com/climate/greece/tr-kala-252664, https://statsclimat.com/climate/greece/rgos-264670, https://statsclimat.com/climate/greece/p-rgos-255229, https://statsclimat.com/climate/greece/sparta-253394. Alternativa accesible: https://climaclue.com/climate/greece/trikala/ (CHELSA/CRU, 1981–2010, 12 meses de máximas y mínimas), https://climaclue.com/climate/greece/athens/, https://climaclue.com/climate/greece/sparta/. Siguiente: extraer todas las series de una misma metodología y sustituir las cifras no reproducibles; no mezclar períodos. Revisar luz y festivos.

Circuito colectivo GO Tours, referencia programa 2026, https://gotours.com.gr/en/travel/9C/5_days_classical_with_overnights_in_: lunes, cinco días, cuatro noches, media pensión. Día 1 canal de Corinto/Epidauro/Nauplia tarde libre; día 2 mañana libre/Micenas/Olimpia; día 3 Olimpia/Delfos; día 4 Delfos/Kalambaka; día 5 Meteora/Termópilas/Atenas. 3 estrellas 736 EUR + 132 EUR suplemento individual; 4 estrellas 850 + 200 EUR; impuesto hotelero aparte. No incluye Esparta/Mistrá ni garantiza Palamidi, Corinto arqueológico o tres monasterios. No confirmado 2027. Alternativa privada integral https://athenstouring.com/multi-days-greece-tours/five-days-argolida-sparti-mystras-ancient-olympia-delphi-and-meteora-tour, precio pendiente; cinco días probablemente demasiado comprimidos.

Ruta híbrida candidata: Atenas–Corinto–Nauplia (Micenas/Epidauro)–Esparta/Mistrá–Olimpia–Delfos–Kalambaka/Meteora–Termópilas–Atenas. Traslados Landlife Travel https://landlifetravel.com/tours/filters/destination:monemvasia-laconia/ publicados desde 220 EUR/vehículo Nauplia–Mistrá y 265 EUR/vehículo Mistrá–Olimpia, total desde 485 EUR; no cotizados para fecha objetivo. Alternativa KTEL por Trípoli: https://ktel-lakonias.gr/category/news/ (horarios históricos Esparta–Atenas vía Trípoli), https://ktelbusesgreece.com/hubs/tripoli/ (conexiones a Nauplia y Pyrgos); confirmar transbordos y frecuencias por día. Evitar excursión ida/vuelta desde Nauplia si se continúa a Olimpia. Considerar circuito colectivo más dos noches independientes en Meteora o alternativa híbrida continua; no fijar hasta comprobar tramos Delfos–Kalambaka y Olimpia–Delfos.

Vuelos: https://www.lufthansa.com/lhg/gr/en/o-d/cy-cy/mexico-city-athens muestra referencia desde 19,829 MXN mayo 2027; no itinerario cotizado. https://www.turkishairlines.com/en/flights-from-mexico-city-to-athens muestra referencias enero 2027 desde 17,064 MXN; no extrapolar como tarifa mayo. Meteora: https://www.visitgreece.gr/en/routes/meteora-pilgrimage-between-heaven-and-earth y https://meteora.com/meteora-monasteries-opening-hours/; cierres de referencia Gran Meteoro martes, Varlaam viernes, San Esteban lunes; reconfirmar año objetivo. 

Estado: 02 abierta, 03 investigación paralela sin cerrar, 00–01 preservadas, A–D pendientes. No reservas, no merge. Próxima ejecución: cerrar series climatológicas reproducibles, luego comparar ventanas concretas de 17–18 días, seleccionar itinerario y verificar conexiones. No se han ejecutado pruebas de cierre.

## Preferencia climática actualizada y calendario candidato · 2026-12-01

Usuario solicita datos recientes ante cambio climático. Preferir una década completa reciente (2016–2025) de reanálisis homogéneo; distinguir de normal WMO 1991–2020 y de pronóstico. Fuente alternativa: https://open-meteo.com/en/docs/historical-weather-api (ERA5-Land, máximas/mínimas diarias, modelo fijo, zona Europe/Athens); calcular medias por mes y punto con datos completos. Copernicus https://climate.copernicus.eu/european-summer-2025-hot-west-and-south-dry-southeast documenta incendios tempranos en Grecia en 2025; https://climate.copernicus.eu/ten-charts-discover-european-state-climate-2025-report documenta aumento de estrés térmico europeo.

Serie reproducida completa de Delfos, NASA POWER/MERRA-2, 2016–2025, celda 0.5 grados a 469 m, estimaciones de modelo: https://www.xionia.com/prognwsi_kairou/poleis/delphi-greece_en.html. Meses enero a diciembre, máximas: 10.1,11.9,14.3,18.7,23.5,29.9,33.1,32.1,27.8,22.2,16.7,12.0; mínimas: 3.4,4.4,5.6,8.8,12.8,18.7,21.7,21.3,17.5,13.0,9.5,5.6. Precipitación mensual mm: 80,51,67,51,29,38,17,27,51,55,85,71. Máximo diario 42.1 °C el 14 julio 2023. Las tablas de Atenas, Kalambaka, Corinto, Nauplia, Olimpia y Esparta del mismo sitio no cargaron; no inferir cifras. Pendiente extracción homogénea directa de API, no mezclar esta serie con otras de períodos distintos para una media regional.

Esqueleto candidato no certificado: sábado 15 mayo a lunes 31 mayo 2027 (17 días; 15 noches en Grecia si llegada 16 y salida 31, 11 días laborales sin festivos de México aplicables); alternativa sábado 13 a lunes 29 mayo 2028, mismo patrón. Preferir 2027 por cercanía de tarifas publicables, no por diferencia climática pronosticada. Para evitar regreso lunes y añadir margen, evaluar viernes 14 a domingo 30 mayo 2027 (17 días, 11 laborables) y viernes 12 a domingo 28 mayo 2028. Ruta híbrida tentativa de 15 noches: Atenas 4, Nauplia 3, Esparta 1, Olimpia 1, Delfos 1, Kalambaka 3, Atenas 2. Total 15; dos estancias en Atenas, seis ciudades de alojamiento. Corinto durante traslado; Sunión desde Atenas; Micenas/Epidauro desde Nauplia; Mistrá antes de traslado a Olimpia; Termópilas al regresar a Atenas. Noches y secuencia sujetas a comprobar conexiones y aperturas; no actualizar fechas del JSON antes de auditoría A. Siguiente: verificar tramos Olimpia–Delfos, Delfos–Kalambaka y parada Termópilas, comparar ventanas y costos; 02 sigue abierta por cobertura climática incompleta, 03 en investigación paralela.

## Validación de conexiones centrales · 2026-12-01

- Olimpia–Pyrgos–Patras–Delfos: referencia agregada 6 h, 31–43 EUR (https://www.rome2rio.com/s/Olympia-Station/Delphi). Fuente primaria KTEL Fokidas https://www.ktel-fokidas.gr/ (menú horarios de invierno Delfos–Patras): Patras–Delfos lunes, miércoles y viernes 12:40; viernes también 18:10. No asumir diario ni vigencia mayo 2027. Para la ventana 14–30 mayo 2027, con llegada 15 y distribución 4+3+1+1+1+3+2, el tramo Olimpia–Delfos caería el lunes 24 mayo, compatible en principio con ese patrón, sujeto a llegada a Patras y horario estival.
- Delfos–Kalambaka vía Lamía: KTEL Trikala tarifa publicada 30.30 EUR (https://ktel-trikala.gr/en/informations/ticket-prices/), estaciones https://ktel-trikala.gr/en/bus-stations/, horarios https://ktel-trikala.gr/en/summer-itineraries/from-to-delphi-therina/. Duración de referencia 5–6 h con conexiones; no contar con antiguo express suspendido. Alternativa taxi–tren–bus 54–69 EUR según agregador, no seleccionada.
- Warmpenguin grupo reducido 7 días incluye Esparta, Mistrá, Olimpia, Delfos, Meteora y Messene: https://www.warmpenguin.gr/multi-day-best-small-group-tour-classical-greece/ (resultado indexado; apertura directa timeout). Precio, salidas, suplemento individual y posibilidad de terminar en Meteora pendientes; no declarar disponibilidad. Alternativa privada https://www.athenstours.gr/shore-excursion/private-greece-tours/ añade Monemvasia y Mani; requiere personalización. Circuito GO Tours se mantiene como referencia económica, no cubre Mistrá.
- Tipo de cambio de referencia BCE 2026-12-01: 21.358 MXN/EUR (https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-mxn.en.html); usar 21.36 redondeado para comparación, reconfirmar al cerrar presupuesto.

Siguiente: extraer series climáticas 2016–2025 restantes; comparar circuito completo con itinerario híbrido 14–30 mayo 2027. Comprobar horario del monasterio y viaje de vuelta; mantener dos noches finales Atenas. No cerrar 02/03 ni auditoría A hasta completar evidencias. No se realizaron cambios a otros viajes.

## Calendario de trabajo y revisión operativa · 2026-12-01

Se adopta provisionalmente 14–30 mayo 2027, 17 días, 15 noches, 11 laborables mexicanos si regreso el 30. No hay vuelos cotizados para esta ventana. Distribución detallada: 15–19 Atenas (4 noches), 19–22 Nauplia (3), 22–23 Esparta (1), 23–24 Olimpia (1), 24–25 Delfos (1), 25–28 Kalambaka (3), 28–30 Atenas (2). Día 14 vuelo; 15 llegada/Plaka; 16 Acrópolis y museo; 17 Ágora y Monastiraki; 18 Museo Arqueológico Nacional/Syntagma y Sunión (verificar compatibilidad, mover Syntagma al 15 si necesario); 19 Corinto arqueológico y canal durante traslado; 20 Micenas; 21 Epidauro y Palamidi (taxi a entrada); 22 Esparta y Mistrá, traslado temprano privado si autobús no opera; 23 Olimpia con traslado temprano privado y visita al sitio/museo por la tarde; 24 traslado vía Patras a Delfos, museo o sitio solo si tiempo; 25 Delfos y traslado a Kalambaka sujeto a combinación real (si no viable, contratar traslado o añadir noche); 26 Gran Meteoro y Varlaam; 27 San Esteban y Kastraki, miradores; 28 Termópilas con traslado contratado a Atenas o excursión alternativa; 29 margen/museos pendientes/Licabeto opcional; 30 regreso a México.

Verificación: Hellenic Heritage confirma cierres festivos de Mistrá, Olimpia y Delfos (https://www.hh.gr/en/destinations/mystras/, https://www.hh.gr/en/destinations/ancient-olympia/, https://www.hh.gr/en/destinations/delphi/); fechas propuestas no coinciden con los cierres enumerados. Meteora miércoles 26 y jueves 27 evitan cierre de martes de Gran Meteoro y viernes de Varlaam (https://meteora.com/meteora-monasteries-opening-hours/); confirmar calendario 2027. Atenas luz 15 mayo aproximadamente 06:16–20:28, final del mes 06:04–20:41 (https://www.suntimeline.com/sunrise-sunset/athens/may). KTEL Argolidas https://www.ktelargolida.gr/en/tripoli/ y referencia https://ktelbusesgreece.com/arkadia/nafplio-to-tripoli-bus/; sábado 22 no se debe presumir conexión, conservar traslado privado como escenario base. El circuito colectivo de cinco días no cubre Mistrá; el de siete días no tiene tarifa verificable, queda alternativa, no condición de viabilidad.

Clima: Xionia https://xionia.com/prognwsi_kairou/poleis/kalambaka_en.html advierte que su celda MERRA-2 tiene altitud media 1092 m frente a 225 m de Kalambaka; no usarla como dato local. Atenas https://xionia.com/prognwsi_kairou/poleis/athens_en.html carga tabla por JavaScript, sin cifras recuperables. Intento de API ERA5-Land en entorno de ejecución falló por DNS. No certificar 02 ni A; seguir con fuente reciente de resolución más fina o series de estaciones comparables. Próximo paso: validar clima y contrastar vuelos y tramo Delfos–Kalambaka por fecha, corregir esqueleto si es necesario. No hay reservas ni CI certificado.

## Auditoría de etapas 00–04 · 2026-12-01

Revisión del JSON y recuperación de commits 752816c (calendario), c24f630 (mapa), a20bc93 (horarios museos y Termópilas opcional), a9f7074 (clima ponderado). Se conserva el 14–30 mayo 2027 como propuesta no reservada; 17 días consecutivos, 15 noches, 11 laborables si regreso el 30. Recuento por jornada coincide con bases: Atenas 6, Nauplia 3, Esparta 1, Olimpia 1, Delfos 1, Kalambaka 3. 14 puntos geográficos con orden consecutivo y coordenadas numéricas. No se certifica renderizado. Termópilas complementaria, opcional según transporte. Museo Arqueológico Nacional abre martes 13:00 según https://archaeologicalmuseums.culture.gov.gr/en/museum/5df34af3deca5e2d79e8c150/national-archaeological-museum; trasladado al lunes 17. Ágora/Monastiraki/Sunión martes 18; entrada gratuita estatal habitual por Día Internacional de Museos, confirmar 2027. Museo Delfos abre martes 10:00 según https://archaeologicalmuseums.culture.gov.gr/en/museum/5df34af3deca5e2d79e8c17a/archaeological-museum-of-delphi; visitar santuario temprano y museo después; traslado privado por la tarde si autobús incompatible. Termópilas: https://easybalkantransfers.com/transfers/athens-to-meteora-private-transfer/ anuncia parada bajo petición; confirmar sentido inverso y precio. Los vuelos con escala existen (https://www.flightconnections.com/flights-from-ath-to-mex), pero no hay cotización ni itinerario exacto para las fechas objetivo.

Clima: sustituidas cifras provisionales no reproducibles por tablas completas de Climate-Data.org 1991–2021, consulta 2026-12-01, seis ciudades de alojamiento: https://es.climate-data.org/europe/grecia/atenas/atenas-7/ ; https://es.climate-data.org/europa/grecia/nafplion/nafplion-19262/ ; https://es.climate-data.org/europa/grecia/%CF%83%CF%80%CE%B1%CF%81%CF%84%CE%B7/%CF%83%CF%80%CE%B1%CF%81%CF%84%CE%B7-19261/ ; https://es.climate-data.org/europa/grecia/%CE%B1%CF%81%CF%87%CE%B1%CE%B9%CE%B1-%CE%BF%CE%BB%CF%85%CE%BC%CF%80%CE%B9%CE%B1/%CE%B1%CF%81%CF%87%CE%B1%CE%B9%CE%B1-%CE%BF%CE%BB%CF%85%CE%BC%CF%80%CE%B9%CE%B1-55835/ ; https://es.climate-data.org/europa/grecia/delphi/delphi-217438/ ; https://es.climate-data.org/europa/grecia/kalambaka/kalambaka-15483/. Método: multiplicar cada máxima y mínima mensual por noches respectivas (6,3,1,1,1,3), sumar por separado y dividir por 15; redondear al grado al final. Pares enero–diciembre: 10/3,12/4,15/6,19/9,24/14,29/18,32/21,32/21,27/18,22/13,16/9,12/5. Delfos 2016–2025 MERRA-2 se mantiene como contraste separado, no mezclado. No son pronósticos ni máximos absolutos. La etapa 02 queda verificada editorialmente con cobertura por regiones de alojamiento y evaluación de las excursiones asociadas; preferencia de década reciente no alcanzada para todas las localidades. Si cambia el reparto de noches, recalcular.

Estado: 00–02 verificadas; 03 y 04 implementadas parcialmente y verificadas estructuralmente; auditoría A abierta por horario de vuelos, coste y disponibilidad de traslados críticos, y comparación final de circuitos. No declarar auditoría B/C/D ni QA visual. CI previo c24f630 run 46768581211 en progreso al consultar; verificar nuevo SHA. Sin modificaciones a otros viajes ni pruebas. No merge.

## Cierre específico de Temporadas · 2026-12-01

Se reabrieron y contrastaron las seis tablas originales de Climate-Data.org 1991–2021; los 144 datos (12 máximas y 12 mínimas por ciudad) coinciden con las series utilizadas en a9f7074. Promedios ponderados sin redondeo intermedio, enero–diciembre (máxima/mínima): 10.33/3.34, 11.52/3.86, 14.99/5.91, 19.04/9.05, 24.19/13.59, 29.20/18.14, 32.03/20.86, 31.80/20.98, 26.97/17.51, 21.57/13.27, 16.41/9.15, 11.72/5.11. Los doce pares visibles coinciden con el redondeo final. Fuentes reconsultadas: https://en.climate-data.org/europa/griechenland/athene/athene-7/ ; https://en.climate-data.org/europe/greece/nafplion/nafplion-19262/ ; https://en.climate-data.org/europe/greece/delphi/delphi-217438/ ; https://en.climate-data.org/europe/greece/kalambaka/kalambaka-15483/ ; Esparta y Olimpia, enlaces del hito anterior. Precipitaciones mayo: Olimpia 79 mm, Atenas 24 mm, Kalambaka 52 mm, Delfos 49 mm; no interpretar horas de sol efectivo como duración del día. Luz: https://www.timeanddate.com/sun/greece/athens (solsticios aproximadamente 9 h 32 min y 14 h 48 min); https://www.visitgreece.gr/en/routes/meteora-pilgrimage-between-heaven-and-earth (horarios estacionales); https://www.meteoromonastery.gr/en/visit/ (cierres anunciados 1–28 febrero, 5–7 agosto, 30 septiembre y 1 octubre; reconfirmar antes de viajar); https://www.reuters.com/business/environment/greece-shuts-acropolis-part-day-heat-soars-bans-outdoor-work-2025-07-08/ (cierre por calor julio 2025). Se mantienen estados de 12 meses y se afinan recomendaciones en cd152ad. Mayo segunda quincena es preferencia, no garantía. No se recuperó una década homogénea 2016–2025 para todas las ciudades; se conserva 1991–2021 con contraste reciente separado y sin extrapolación. Verificación estructural ejecutada: 12 claves, formato compacto, máxima/mínima y ponderación. No se modifican pruebas. Pendiente CI del último SHA y comprobación visual; recalcular si cambian noches. Siguiente etapa 03; auditoría A global aún abierta.
