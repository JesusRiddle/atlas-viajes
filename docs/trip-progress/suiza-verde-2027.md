# Registro de avance · Suiza Verde 2027 — Alpes de postal

**Viaje:** Suiza Verde 2027 — Alpes de postal  
**JSON:** `data/trips/suiza-verde-2027.json`  
**Rama:** `feature/suiza-verde-2027`  
**Actualizado:** 2026-11-16  
**Etapa:** 13 · Auditoría estructural global realizada; PR #18 en borrador. CI del commit vigente y revisión visual del usuario pendientes antes del merge.

## Decisiones registradas
- **12–27 junio 2027**, 16 días calendario, 14 noches de hotel provisionales: Zúrich 2, Lucerna 2, Grindelwald 6, Zermatt 3 y Ginebra 1.
- Una persona desde CDMX, trenes como medio principal; foco en MUST naturales y paisajes alpinos.
- Glacier Express y Bernina Express excluidos de este recorrido: ideas para viaje ferroviario independiente.
- Se conservan Heididorf, Lindt, Titlis, Lauterbrunnen/Mürren/Wengen, First/Bachalpsee, Jungfraujoch, lago Brienz/Giessbach, Oeschinensee, Gornergrat/Riffelsee y Sunnegga flexible.
- Vuelos Lufthansa/SWISS multidestino 12–27 junio Economy Light **$23,300.14 MXN**: cotización del usuario, **no comprado**; ida MEX–ZRH por FRA y regreso GVA–MEX por FRA.
- Septiembre: solo alternativa futura para comparar el mismo itinerario y presupuesto completo.

## Etapas y control
- [x] 00 · Viaje existente y rama propia creada
- [x] 01 · Alcance / MUST seleccionados
- [x] 02 · Temporadas: 12 meses evaluados, estados/intervalos consistentes y fuentes oficiales documentadas (verificación estructural realizada)
- [x] 03 · Ruta y 16 jornadas tentativas actualizadas; auditoría A abierta
- [x] 04 · Mapa: 24 puntos georreferenciados (5 zonas de alojamiento, 18 excursiones); Ginebra representa la ciudad, no el hotel ni el aeropuerto
- [x] 05 · Experiencias: 12 fichas de MUST por región, tren Luzern–Interlaken, alternativas y gastronomía regional documentada
- [x] 06 · Reservaciones importantes: tres grupos, 12 fichas con estado, fechas, alternativas y enlaces oficiales.
- [x] 07 · Transporte mayor: 14 fichas y 16 referencias en jornadas; validación estructural equivalente realizada, prueba real de render y Node pendientes
- [x] 08 · Alojamiento: cinco hoteles principales con fechas, direcciones, enlaces oficiales y Maps; tarifas exactas 2027 aún pendientes
- [x] 09 · Día por día: 16 jornadas con mañana/tarde/noche, hoteles candidatos, movilidad, tips y planes B; horarios de tren y gastos diarios pendientes
- [x] 10 · Panorama: narrativa, indicadores, clima, cinco alojamientos y subtotal aéreo reconciliados; prueba real Desktop/Mobile pendiente
- [x] 11 · Presupuesto integral provisional: 35 partidas incluidas y 1 opcional sin precio, vuelo cotizado, rango, TC y no duplicación; faltan precios finales.
- [x] 12 · Fotografías y portada: 13 jornadas con galerías, portada estival horizontal y carrusel de 6 fotografías; verificación visual de carga pendiente
- [ ] 13 · Auditoría global: comprobaciones estáticas y PR #18 borrador realizados; aprobación final pendiente de CI y revisión visual

## Verificación de Temporadas · 2026-11-16
- 12/12 meses evaluados con estado y rango de temperaturas en formato `mínima a máxima °C`.
- Junio y septiembre recomendables; julio/agosto aceptables con demanda alta; meses invernales desaconsejados para esta ruta.
- Comprobado en fuentes oficiales: telecabina Oeschinensee 24 abr–19 sep 2027, tren Brienzer Rothorn hasta cumbre desde 5 jun 2027; no confundir apertura de transportes con seguridad de senderos.
- Fuentes: MeteoSwiss, Switzerland Tourism, Oeschinensee, Brienz Rothorn Bahn y SwitzerlandMobility.
- Verificado formato y secuencia en JSON; **no realizada inspección de DOM Desktop/Mobile ni CI del repositorio**. La validación visual se mantiene para auditoría global.

## Verificación de Mapa · 2026-11-16
- 24 pines: 5 alojamientos y 18 excursiones, con 23 nombres únicos, coordenadas numéricas y orden de recorrido.
- Todos los puntos de alojamiento se vinculan a `bases`; el punto del aeropuerto usa `stayName: "Ginebra o entorno del aeropuerto"` para las noches, sin inventar un hotel exacto.
- Puntos opcionales de senderismo/visibilidad identificados: Bachalpsee, Riffelsee y Sunnegga. Gimmelwald aparece en el itinerario pero sin pin individual hasta verificar su ubicación precisa; visita secundaria del día de Mürren.
- No se incorporan trenes Bernina ni Glacier ni atractivos descartados. Coordenadas combinan geografía documentada del proyecto y referencias externas geográficas.
- Comprobación JSON realizada; inspección visual Desktop/Mobile y CI completos pendientes, sin autorización de merge.

## Verificación de Experiencias · 2026-11-16
- 12 fichas con localidad/región y relato de actividades; cobertura de Zúrich, Maienfeld, Lucerna, Titlis, Jungfrau, Brienz, Oeschinensee y Zermatt.
- Actividades sujetas a clima, senderos y operación diferenciadas de visitas seguras; no se introdujeron Glacier/Bernina ni nuevas pernoctas.
- Gastronomía contrastada con portales turísticos de Zúrich, Lucerna, Grisones y Valais; las especialidades son sugerencias, no comidas reservadas. Las especialidades se proponen sin restricciones dietéticas personales.
- 12/12 registros completos y sin URLs incrustadas; enlaces de investigación conservados en `sources`.
- Pendiente prueba de renderizado Desktop/Mobile y CI, además de la auditoría B de consistencia tras alojamientos y transportes.

## Auditoría cruzada de Temporadas, Mapa y Experiencias · 2026-11-16
**Hallazgos corregidos:** (1) Se eliminó de la tarjeta de junio la referencia al Brienzer Rothorn, que no está en el programa. (2) El mapa dejó de tratar el punto físico del aeropuerto de Ginebra como lugar para dormir: representa Ginebra como ciudad, a falta de hotel definido. (3) Se incorporó el Luzern–Interlaken Express a las experiencias porque es un tramo escénico ya incluido en la ruta. (4) Se añadió acceso real a Heididorf: subida de 40 min/2,4 km y Heidi Bus normalmente solo fines de semana y festivos; logística del martes 15 pendiente de validar. (5) Se aclararon duración y posibles cierres de Bachalpsee y que el paso por Wengen después de Jungfraujoch no es seguro.
**Comprobaciones:** 12 tarjetas mensuales con estado y temperatura; 23 coordenadas numéricas, sin nombres repetidos y cinco puntos vinculados a 14 noches; 12 experiencias con textos y sin URLs; días y calendario coherentes. Fuente oficial de acceso Heidi y fichas turísticas consultadas.
**Pendientes externos:** calendario definitivo 2027, estado de senderos en junio, conexiones puerta a puerta y hotel concreto en Ginebra. No ejecutadas pruebas Node ni renderizado Desktop/Mobile en esta auditoría; quedan para B/D. No constituye visto bueno para merge.

## Verificación de Reservaciones importantes · 2026-11-16
- Se reemplazó la lista antigua de ocho notas por el contrato editorial: `reservations` en tres grupos y `planningDetails` como objeto con título y nota pública.
- 12 fichas: 3 de prioridad muy alta, 5 alta y 4 flexibles. Todas declaran expresamente ausencia de compra o reserva e incluyen enlaces oficiales.
- Jungfraujoch: confirmada obligación de reserva de asiento de 1 mayo a 31 octubre 2027 además de billete; pasar torniquetes al menos 10 minutos antes. Titlis: Rotair, Cliff Walk y cueva glaciar incluidos en billete peatonal; Ice Flyer separado. Oeschinensee: cambios sujetos a condiciones, cancelación ordinaria no disponible.
- Vuelos Lufthansa/SWISS $23,300.14 MXN permanecen cotización de noviembre 2026, no comprados. Las tarifas de montaña 2027 siguen pendientes; no se reutilizaron como cotización los precios actuales.
- Pendientes: comprobar apertura de calendarios 2027, condiciones particulares, selección hotelera y trenes/pases. No se ha ejecutado CI ni inspección visual Desktop/Mobile en esta etapa.

## Verificación de Movilidad y conexiones · 2026-11-16
- 14 fichas de transporte: vuelos multidestino con conexión real en Frankfurt y precio global $23,300.14 MXN; 13 agrupaciones de traslados de aeropuerto, interurbanos, regionales y montaña, con tarifas en CHF pendientes por falta de cotizaciones para junio de 2027.
- Vuelos con segmentos MEX–FRA–ZRH y GVA–FRA–MEX; horas intermedias FRA no inventadas; 16 referencias a IDs de transporte vinculadas a días. Jungfraujoch desglosado en Eiger Express + Jungfraubahn, ida/vuelta.
- Luzern–Interlaken Express: billete ordinario válido, reserva de asiento opcional. Jungfraujoch: reserva obligatoria de asiento, independiente del billete de montaña.
- Pases por comparar con desglose financiero posterior: Swiss Half Fare Card, Swiss Travel Pass 15 días y billetes normales/Supersaver/Saver Day Pass; ningún descuento representa viajes gratis universales.
- **Importante:** SBB/operadores no tienen tarifas completas verificadas para cada trayecto/fecha. Los 13 traslados CHF mantienen `price.amount: null`, sin inventar presupuesto. Ferry Brienz y teleféricos dependen de horarios y posibles rutas alternativas.
- Verificación estática de IDs únicos, opciones/selectedFare, segmentos contiguos, tarifas no vacías y referencias; **no se ejecutó el `AtlasTransportModel.validateTrip` real ni el render `AtlasMajorTransport.render` ni Node/browser**. Los hallazgos deberán cerrar en auditoría B/D antes de afirmar sección auditada y merge.
- Se mantuvieron exclusivamente cambios en el JSON Suiza Verde y la bitácora.

## Verificación de Dónde dormirás · 2026-11-16
- Cinco hoteles candidatos (sin reservas): Hotel Marta Zürich (13–15), Hotel Waldstätterhof Luzern (15–17), Hotel Tschuggen Grindelwald (17–23), Hotel Alphubel Zermatt (23–26), ibis Genève Aéroport (26–27).
- Suman 14 noches, cinco alojamientos. Cada uno presenta dirección real, Google Maps y web oficial; alternativas conservadas en `hotelsComparison`, sin fichas duplicadas antiguas.
- Se verificó riesgo de baño compartido: categoría Single balcony Eiger view del Tschuggen es baño privado, mientras otra single tiene baño compartido; Hotel Alpha Luzern (alternativa) también ofrece ambos tipos, verificar la categoría exacta. En Zermatt, el check-in del Alphubel se hace en Hotel Simi.
- ibis Genève Aéroport: Accor indica caminata de 10 minutos y shuttle de 05:00 a 11:00, compatible en principio con vuelo GVA 09:10, sujeto a verificación al reservar.
- **No hay cotización reproducible de junio 2027 para una persona, 14 noches, impuestos y cancelación.** No se inventaron totales ni se registraron gastos ficticios. Antes de marcar auditoría financiera B como cerrada, obtener tarifas o supuestos explícitos en Presupuesto.
- Validación estructural de fechas, ID, links y suma de noches; pruebas reales Node/CI y visual Desktop/Mobile pendientes.

## Corrección de cabecera y Panorama · 2026-11-16
- Corregido contrato `practicalIndicators`: ahora tres registros con `id`, `title`, `text`, `badge` y `tone`, en orden style/language/entry; antes `type`/`description` generaban `undefined` en pantalla.
- Cabecera: `work` = 10 días de lunes a viernes dentro de 12–27 junio 2027, estimación de jornadas laborales sin considerar calendario personal de vacaciones; alojamientos: `14 noches, 5 alojamientos`.
- Clima y luz normalizados a tres párrafos con temperaturas orientativas de valle, ropa y horas de luz; ajustes de documentación y electricidad tipo J 230 V/50 Hz con fuentes oficiales.
- Validación de contrato del JSON completa; **no se ha ejecutado aún prueba real Desktop/Mobile ni CI**, y sigue pendiente la auditoría del Panorama al terminar etapas 09–11.

## Corrección preventiva de Panorama y Clima y luz · 2026-11-16
- Causa: contrato editorial ya exigía `practicalIndicators[id,title,text,badge,tone]`; la primera captura usó `type/description`, y se declaró terminada sin renderizar ni ejecutar regresión.
- Clima corregido con referencias regionales **mínimas nocturnas vs máximas diurnas**: Zúrich/Lucerna 11 a 13 °C noche y 20 a 24 °C día; Grindelwald/Zermatt 6 a 10 °C noche y 16 a 20 °C día. Cumbres pueden tener heladas. Condiciones son referencias históricas orientativas, no pronóstico 2027.
- Luz 13–26 junio Zúrich: salida de sol aproximadamente 05:28–05:30 y puesta 21:22–21:26 (CEST, UTC+2), casi 16 horas. Ropa por capas, impermeable y calzado apto para senderos, sin exceder equipaje de mano.
- Nueva prueba `tests/loader-regression.test.cjs`: Suiza Verde se agrega a pruebas de indicadores/temporadas, valida campos completos, ausencia de `type/description`, luz, clima en tres párrafos y cabecera. También se actualizó una expectativa obsoleta de `status: draft`, que ya no es el estado público del viaje.
- Checklist reforzado para exigir pruebas desde la primera redacción de cabecera, indicadores y clima, y no solo en auditoría C/D.
- Validación de estructura mediante lectura del JSON y pruebas escritas; **la ejecución completa de Node y navegador sigue sujeta a CI / checkout local**. No afirmar finalizada la auditoría visual sin evidencia de ejecución.

## Verificación de Día por día · 2026-11-16
- 16 jornadas del 12 al 27 junio 2027: mañana, tarde, noche y lugares principales en encabezados. Días 2–15 asignados a uno de cinco hoteles candidatos, 14 noches sumadas, sin inventar reservas. Día 1 en vuelo y día 16 llegada a México.
- 16 referencias de fichas de movilidad conservadas, con enlaces oficiales en días clave y consejos siguiendo `• *Título:* ...` para pasos y tips.
- Prioridades y alternativas documentadas: 15 junio Heididorf con equipaje/Heidi Bus de martes; 18 junio Trümmelbach/Mürren con recorte de Gimmelwald; 19 junio First/Bachalpsee condicionado; 20 junio barco Giessbach dependiente de BLS 2027; 21 junio Jungfraujoch con reserva de asiento y Wengen únicamente con itinerario ferroviario compatible; 22 junio Oeschinensee sujeto a estado de senderos; 24/25 junio flexibilidad Gornergrat/Sunnegga; 26 junio traslado temprano a GVA para vuelo 27.
- No se crearon fotografías ni textos de galería sin imagen comprobada: `places: []` y `placeDescriptions: {}`. La selección fotográfica corresponde a etapa 12.
- `spend` permanece `null` cada día hasta estimar actividades, pases, alimentación y transporte sin doble conteo. No se ha cerrado presupuesto integral.
- Validación estática de secuencia, 14 referencias de hotel, 16 referencias de transporte y textos por periodo; **sin ejecución de test Node ni revisión real DOM Desktop/Mobile**.

## Auditoría adicional del Día por día · 2026-11-16
- **Defecto de interfaz corregido:** `components/day-transport.js` ocultaba itinerarios de tren y excursiones sin horas publicadas: filtraba los `journeys` únicamente si tenían `departure` del día. Ahora muestra todos los tramos sin horario cuando la ficha corresponde a esa jornada; para vuelos muestra también el día de llegada (+1) sin incluir el regreso.
- **15 junio · Heididorf:** revisar consigna con trazado real del tren. Dejar maleta en Zürich HB exige volver a recogerla antes de ir a Lucerna; no recomendar Maienfeld/Sargans como consigna confirmada sin verificar. Mantener decisión logística pendiente antes de reservas.
- **18 junio · Mürren:** corregido mecanismo a teleférico Lauterbrunnen–Grütschalp y tren Grütschalp–Mürren; alternativa por Stechelberg condicionada.
- **20 junio · Brienz:** aclarado barco Giessbach See, funicular y regreso, con horarios 2027 aún pendientes; la posibilidad de volver por Brienz es una alternativa y no un trayecto reservado.
- **21 junio · Jungfraujoch:** añadida opción B real de regreso por Kleine Scheidegg, Wengen, Lauterbrunnen y Zweilütschinen, además de opción A por Eigergletscher. La alternativa requiere billete de ruta adecuado, no usar automáticamente tarifa de vuelta directa. Reserva obligatoria mayo–octubre 2027, según operador oficial.
- **24 junio · Gornergrat:** Riffelsee a diez minutos caminando desde Rotenboden; recorrido opcional de aprox. 3.1 km/una hora hasta Riffelberg, solo si abierto y sin nieve residual, según operador.
- **27 junio · Ginebra:** indicado objetivo orientativo de aeropuerto a las 06:10 para vuelo cotizado de las 09:10; shuttle y documentación pendientes de confirmar.
- Añadida regresión de 16 fechas, 14 noches, IDs y render de transporte sin horarios, opción B Wengen y vuelo día +1 en `tests/loader-regression.test.cjs`.
- **Pendientes:** validación de horarios concretos 2027 y equipaje en Maienfeld; tarifas, imágenes y gastos diarios; Node/browser CI antes de merge.

## Verificación de Panorama · 2026-11-16
- `intro` reescrito como narrativa turística de **96 palabras**, sin precios, vuelos, compras ni estado administrativo. `introShort`: **35 palabras**, ambos en orden real: Zúrich/Maienfeld, Lucerna/Titlis, Grindelwald y Oberland, Zermatt y salida por Ginebra. `introHighlights`: 19 términos comprobados como fragmentos literales del texto.
- Corregido `profile.paceWhy`: cinco alojamientos (no cuatro), 14 noches y seis seguidas en Grindelwald. Se conservan planes variables por visibilidad; ninguna excursión opcional se muestra como garantizada.
- Los tres `practicalIndicators` se ajustan a `[style,language,entry]`, con badges y textos completos. Entrada para pasaporte mexicano: exención de visa corta estancia Schengen, pasaporte con tres meses posteriores al regreso y expedido en los diez años anteriores, frontera Schengen en Frankfurt/EES, ETIAS todavía inactivo según fuentes oficiales a 16 noviembre 2026; verificar cambios próximos a junio 2027. Electricidad: enchufe J, 230 V/50 Hz, adaptador México A/B a J con tierra cuando aplique.
- `climate` conserva tres párrafos con diferencias de altitud, lluvia/nieve residual, ropa para equipaje de mano y horarios locales de amanecer/puesta de sol en junio (CEST). La tarjeta se presenta independiente de los indicadores.
- Panorama económico: **solo el vuelo ida+regreso $23,300.14 MXN cotizado**, sin hoteles, trenes ni actividades calculados. Se añadió etiqueta reactiva de «Vuelo cotizado · subtotal parcial» en `components/trip.js` cuando únicamente hay una cotización aérea, para evitar confundirla con inversión total; volverá a «Tu inversión aproximada» al integrar presupuesto terrestre.
- Agregada prueba de regresión para tamaño de narrativa, highlights, los cinco alojamientos, requisitos prácticos, clima y subtotales. Validación estática del JSON/refs completada. **No se ha ejecutado todavía Node/CI ni inspección DOM en Desktop/Mobile**; auditoría C/D y aprobación de merge siguen abiertas.
- Fuentes revisadas: Secretaría de Estado de Migración suiza, Unión Europea (ETIAS, EES y documentos), Switzerland Tourism y meteorología previamente documentada.

## Verificación de Presupuesto integral · 2026-11-16
- Una persona, 16 días, 14 noches, cinco alojamientos. Solo el vuelo Lufthansa/SWISS $23,300.14 MXN es cotización real no comprada.
- Tipo de cambio de referencia: CHF 1 = MXN 22.12 del 16 noviembre 2026, no tasa de compra.
- Hospedaje provisional CHF 2,520: Zúrich CHF 370, Lucerna CHF 500, Grindelwald CHF 930, Zermatt CHF 555 y Ginebra CHF 165; sin reservas ni precios comprobados en junio 2027.
- Transporte público CHF 650: hipótesis Half Fare CHF 150 y hasta CHF 500 de billetes. Swiss Travel Pass 15 días CHF 499 más suplementos es alternativa, no se suma. Requiere cotización tramo por tramo.
- Remontes y entradas CHF 410 desglosados en nueve actividades fechadas (Lindt 17, Heidi 15, Titlis 58, Trümmelbach 18, First 42, Giessbach 18, Jungfraujoch 133, Oeschinensee 27 y Gornergrat 82); provisiones no cotizadas, potencialmente insuficientes sin descuentos. Sunnegga opcional excluido.
- Alimentación CHF 855 repartidos en 16 días; seguro CHF 120, tasas hoteleras CHF 70, incidentales CHF 110, contingencia CHF 460.
- Subtotal terrestre CHF 5,195 = MXN 114,913.40. Total central con único vuelo = MXN 138,213.54. Rango global estimado MXN 118,000–157,000, no garantía.
- Cada transporte terrestre se asocia a una partida de referencia mediante budgetIncludedIn; el vuelo no se duplica en expenses. Pase/trenes de CHF 650 son globales y no se cargan íntegros a un día; actividades, alimentación y alojamiento sí se distribuyen por jornada, sin doble suma.
- Prueba de regresión financiera añadida a tests/loader-regression.test.cjs; ejecución Node/Chromium pendiente, sin aprobación para merge.

## Fotografías y portada · 2026-11-16
- Portada principal actualizada a panorama horizontal del lago Oeschinensee, de Deralpinbergsteiger (Wikimedia Commons, CC BY-SA 4.0); identificador `swissgreen-oeschinensee-cover`. Carrusel activo de seis fotografías: Oeschinensee, Lauterbrunnen, otra toma del lago, Brienz, Riffelsee y Heididorf. La imagen anterior de Grindelwald se conserva acreditada pero deja de ser portada.
- Ocho fotografías nuevas registradas en `data/places.json` y una foto horizontal adicional de portada: Grindelwald/Eiger, Heididorf, Titlis Cliff Walk, Bachalpsee, Giessbach, Brienz, Jungfraujoch, Riffelsee y portada. Cada registro nuevo conserva fuente Commons, autor, licencia y enlace de licencia; las galerías también reutilizan fotos ya acreditadas de otros destinos, incluida la fuente Lindt de Suiza Nevada que muestra un interior y no nieve.
- Se agregaron galerías a 13 de 16 días. No se añadieron fotos de relleno a días de vuelo ni al traslado a Ginebra. Las fotografías son representaciones del lugar, no garantía de clima o condiciones del día de visita.
- Diecinueve claves fotográficas únicas con descripciones editoriales de 15–30 palabras; Wengen aparece como foto y visita opcional el día 10; no se incluyen fotos estacionales con `winter`, `invierno` o `nevado`.
- Añadida regresión a `tests/loader-regression.test.cjs` y cambiada expectativa obsoleta de portada nula. La selección en Wikimedia Commons y las atribuciones se revisaron a nivel documental, **pero NO se pudieron abrir todas las imágenes en navegador ni verificar respuesta HTTP de cada URL o aspecto cromático final**; hacerlo en auditoría D.
- Se modificaron exclusivamente el JSON de Suiza Verde, el catálogo compartido de fotos (`data/places.json`), su test y la bitácora; los JSON de otros viajes no se alteraron. Ningún merge autorizado.

## Auditoría global de pies a cabeza · 2026-11-16
- **Rama** feature/suiza-verde-2027, PR en borrador https://github.com/JesusRiddle/atlas-viajes/pull/18. PR #11 anterior fue fusionado con una versión muy anterior; sus checks exitosos no validan la rama actual.
- **Alcance**: fechas consecutivas 12–27 junio 2027 (16 días), 14 pernoctas/5 hoteles y 14 transportes (1 vuelo global y 13 fichas terrestres); referencias day.transportRefs y day.hotel correctas.
- **Nueve secciones**: Panorama con tres indicadores y clima independiente; mapa 24 pines; 12 meses de Temporadas; 12 Experiencias; tres grupos de Reservaciones; Movilidad y Alojamientos referenciados; 16 jornadas con mañana/tarde/noche, notas y transporte; 35 partidas de presupuesto sin duplicar vuelos ni fondos.
- **Fotos**: 7 imágenes nuevas específicas de Trümmelbach, Gimmelwald, Luzern–Interlaken Express, estación Titlis Rotair, cueva Titlis, Sunnegga y Leisee; 29 apariciones en 13 días, cuatro marcadas opcionales, 27 claves únicas usadas al incluir portada y carrusel. Días 1 y 16 sin foto por ser vuelo, y día 15 sin atracción turística. Portada Oeschinensee contrastada en Wikimedia Commons como paisaje panorámico 2022, autor Deralpinbergsteiger CC BY-SA 4.0.
- **Carrusel**: sustituida duplicación temática Oeschinensee+otra vista del lago por foto de Grindelwald/Eiger, conservando seis lugares visualmente distintos.
- **Tests antiguos reparados**: expectativas de presupuesto vacío y texto de subtotal exclusivamente aéreo ya no correspondían al presupuesto integral; se actualizó prueba de Panorama y cobertura explícita de siete excursiones, optionalPlaces y 35 expenses.
- **Cambio corregido contra fuente**: 16 noviembre 2026 Wise muestra CHF/MXN 22.08 aproximado, no 22.12. Provisión terrestre CHF 5,195 = MXN 114,705.60; vuelo MXN 23,300.14; **total central MXN 138,005.74**, banda MXN 118,000–157,000. No son reservas confirmadas ni costos de hoteles de junio 2027.
- **Validaciones estáticas efectivamente realizadas**: JSON, integridad de referencia de galería y licencia, pies de foto de 15–30 palabras, días y pernoctas, correspondencia de transportes con fondos económicos, 12 meses con rangos, títulos de indicadores, introHighlights presentes, IDs únicos de transportes/gastos, sintaxis de archivos JS/CJS consultados. Sin problemas en estas verificaciones.
- **Pendiente de aprobación**: resultado del workflow actual Atlas checks con Node y Chromium para Desktop/Mobile; visita visual manual del usuario y evidencia de carga/color/recorte de todas las fotos. Si falla CI, corregir antes de solicitar merge.
- **Pendiente de contratación, no necesariamente bloqueo de contenido editorial**: tarifas exactas hoteles, horarios de trenes/teleféricos, comparativa cuantificada de pases y solución real de equipaje para Heididorf el martes; mantenerse condicionadas en el itinerario y no presentarlas como reservas.

## Ajustes de la auditoría final · 2026-11-16
- Fotos faltantes de siete actividades y opcionales incorporadas a galería: Trümmelbach, Gimmelwald, Luzern–Interlaken Express, Titlis Rotair, cueva glaciar, Sunnegga y Leisee. Galerías: 29 fotografías mostradas en 13 jornadas; seis fotografías marcadas como visita opcional (Bachalpsee, Gimmelwald, Wengen, Riffelsee, Sunnegga, Leisee); sin imágenes artificiales de vuelos.
- Mapa completado con Gimmelwald en coordenadas verificadas aproximadas y Wengen marcado opcional. Resultado: 24 pines en orden de recorrido (5 estancias, 19 atractivos o poblaciones).
- Sunnegga corregido como actividad opcional de costo aún no cotizado, independiente de Gornergrat: expenses ahora contiene 35 partidas no opcionales y una opcional de importe null; total central no varía.
- Carrusel de portada sin duplicar dos vistas de Oeschinensee; segunda toma sustituida por Grindelwald/Eiger.
- Tests obsoletos reparados: evolución de presupuesto de vacío a integral, vuelo multidestino, ocho tarjetas de días laborales en Inicio y siete viajes con datos en la comparativa. Los checks de Panorama incluyen Suiza Verde.
- Corregida la tasa de conversión histórica Wise del 16/11/2026 a 22.08 MXN por CHF; 5,195 CHF de partidas no opcionales + 23,300.14 MXN de vuelo = 138,005.74 MXN estimados. Rango de planeación 118,000–157,000 MXN.
- PR #18 permanece en borrador y no debe fusionarse sin CI verde del commit final y revisión visual del propietario. Las fuentes Commons tienen autor/licencia, pero la comprobación de carga HTTP/color/recorte de cada foto requiere inspección de navegador y/o revisión manual.

## Ajustes visuales compartidos · 2026-11-16
- Tarjetas del mapa: todos los nombres principales en negritas, paréntesis/subtítulos y metadatos en peso normal. Aplicable a Suiza Verde, Suiza Nevada y el resto de Atlas desde `travel-ui.js` y `style.css`.
- Dónde dormir: título invariable **«Tus alojamientos.»**, incluso con planes alternativos; formato continuo «Ciudad · Hotel» en cabeceras de `components/sections.js`.
- Guía editorial actualizada con ambas reglas permanentes. Pruebas Browser Desktop/Mobile añadidas para títulos, tipografías y ausencia de desbordamientos; expectativa de Orlando corregida.
- CI del commit de código `3140d13ae3de6d32ea0ea63dbfd59cb9cb275060`: Node, JSON y Chromium Desktop/Mobile **success** (workflow 44027197588). Este registro documental posterior crea otro commit que conserva el código aprobado.
- PR #18 permanece abierto sin merge, a la espera de confirmación del usuario.

## Pendientes prioritarios
1. Cotizar las cinco estancias de junio 2027 y comparar tres opciones de pase/tickets con todas las rutas y suplementos.
2. Confirmar calendario de apertura de Heididorf (15 junio), teleféricos, senderos, Jungfraujoch y barco Brienz.
3. Validar noche de Ginebra y aeropuerto de salida; presupuesto integral sin duplicidades.
4. Ejecutar auditoría global de fotografías, prueba de carga y color en Desktop/Mobile, Node/CI, contratos de transporte y sumas antes de solicitar PR/merge.

**Candidatos por ciudad:** Zúrich Marta/Bristol/Fred; Lucerna Alpha/Waldstätterhof/Central; Grindelwald Tschuggen/Bernerhof/Alpenblick; Zermatt Alphubel/Sarazena/Metropol; Ginebra ibis Genève Aéroport/Nash/ibis budget. Ninguno reservado ni cotizado en todas las fechas. Grindelwald es la prioridad económica por sus seis noches.

**Control de calidad parcial:** JSON con 16 fechas consecutivas y 14 noches, sin importes inventados. No se ejecutó CI ni revisión visual en este cambio; no habilita merge.


## Refinamiento de ruta y gastronomía · 2026-12-02 · PR #35
- Berna el 16 junio desde Lucerna; Titlis queda como alternativa excluida del escenario principal. Ginebra el 26 junio antes del hotel de aeropuerto; omitir paseo si llegada tardía o equipaje sin custodia. Fechas, 14 noches, cinco hoteles y vuelos sin cambios; conservar respaldo de Gornergrat el 25 y seis noches en Grindelwald.
- Guía y checklist: nombre original + explicación breve de cada recomendación gastronómica. Aplicada a Suiza verde; migración de otros viajes modernos pendiente de lote autorizado.
- Provisiones: transporte regular CHF 710, actividades principales CHF 352, total calculado 138049.90 MXN, rango 118000–157000 MXN. Aumento de 2 CHF (44.16 MXN) netos como estimación; tarifas y comparativa de pases aún por cotizar. No se ha comprado ni reservado nada.
- Fotos de Berna y Ginebra añadidas con licencias CC BY-SA; ambas miniaturas abiertas y verificadas fuera del navegador Atlas. Validación del motor real de transporte y presupuesto sin errores ni partidas pendientes no opcionales. Pendientes CI del PR y revisión DOM/visual Desktop/Mobile, cotizaciones de transporte y consigna. No merge.

## Auditoría de refinamiento · fase 1 · 2026-12-02
- Revisadas las 16 jornadas del JSON vigente y la distribución de 14 noches (2 Zúrich, 2 Lucerna, 6 Grindelwald, 3 Zermatt, 1 Ginebra). Conservar fechas, vuelos y alojamientos.
- Berna desde Lucerna es viable con tren directo de referencia de aproximadamente una hora; Titlis sustituye la jornada completa y no se acumula. Lucerna requiere proteger el paseo del 17 antes del tren panorámico.
- Heididorf: SBB documenta consignas en Sargans; utilizar como opción principal de custodia antes de continuar a Maienfeld y recuperar equipaje vía Sargans hacia Lucerna. Disponibilidad puntual, conexiones, dimensiones y tarifa pendientes; no afirmar reserva. Fuente: https://www.sbb.ch/en/travel-information/stations/find-station/station.9411.sargans.html y https://www.sbb.ch/en/travel-information/stations/services-station/store-luggage/lockers.html.
- Männlichen: calendario estival 2027 publicado por operador (https://www.maennlichen.ch/en/summer/information/timetable.html); evaluar como sustitución de una excursión, no añadir otra jornada ni presupuestar doble. Senderos sujetos a apertura.
- Grindelwald: priorizar Jungfraujoch y First según visibilidad; Brienz como intercambio condicionado a barcos y reservas. Oeschinensee prioritario frente a Blausee; no comprometer último descenso/autobús. Zermatt conserva día de respaldo de Gornergrat. Ginebra conserva noche aeroportuaria y paseo condicionado a llegada y equipaje.
- Fase 1: auditoría de planificación realizada; fase 2: actualizar movilidad de Heididorf y evaluar integración de Männlichen, tiempos de Lucerna y calendario meteorológico flexible. Reconciliar mapa, reservas, gastos y fotos después. Horarios y precios 2027 no confirmados; CI y revisión visual todavía pendientes. No merge.

## Refinamiento · fase 2 · 2026-12-02
- Aplicada ruta vía Sargans para equipaje de Heididorf y visita urbana de Lucerna antes del tren panorámico (d9f9613).
- Männlichen como sustitución opcional de First o Brienz/Giessbach, no suma de excursiones: pin, foto estival CC BY-SA 4.0 de W. Bulach (8 junio 2005), galerías 8/9, movilidad textual, reserva flexible y gasto opcional de importe desconocido (19d5325, 7c332c9). Horario del operador 2027: ascensos 08:30–16:30, último descenso 17:00; festival 20 junio anunciado por Suiza Turismo.
- Verificación estática: 16 días, 14 noches, 5 hoteles, 27 puntos ordenados; referencias de galerías, opcionales y transporte existentes; presupuesto principal CHF 5197 sin sumar Männlichen. Foto abierta y revisada fuera del Atlas.
- Fase 2 completada en contenido de planificación; pendiente CI y validación real de renderizado, así como cotización de alternativas en fase 4. Fase 3: auditar gastronomía frente a guía/checklist y completar recomendaciones. No merge; PR #35 único.

## Refinamiento · fase 3 · gastronomía · 2026-12-02
- Confirmadas reglas existentes de guía y checklist: nombre original y descripción breve en español por sección/jornada, ingredientes/preparación, distinción regional y sin garantía de tolerancia.
- Revisadas las 15 fichas de experiencias y 16 jornadas; añadidas recomendaciones contextualizadas en Zúrich, Maienfeld, Berna, Lucerna, Grindelwald, Zermatt y Ginebra. Fondue y raclette conservadas como sugerencias; recomendaciones sobre porciones individuales. Fuentes oficiales de Suiza Turismo, Berna, Valais y Ginebra agregadas (0524a74).
- Control estático de menciones de 15 especialidades con explicación; fechas, alojamientos, mapa, transporte y partidas económicas intactos. Provisión de alimentación CHF 855; revisar suficiencia en fase 4. Sin cambios en otros itinerarios. Fase 3 cerrada editorialmente; CI pendiente de verificación global.

## Refinamiento · fase 4 · pases turísticos · 2026-12-02
- Actualizada comparativa en railSummary: Half Fare y Swiss Travel Pass 15 días con tarifas 2027 confirmadas, combinación Jungfrau Travel Pass 4/6 días y Berner Oberland Pass 8 días con referencia 2026, y billetes sin pase. Matriz por fechas 13–27 junio, umbrales económicos, tarjetas urbanas y fuentes oficiales (d5ff3d9).
- SBB ofrece Saver Day Pass hasta seis meses antes: consultar 13–27 diciembre 2026 según fecha de viaje. No asumir precios mínimos ni cupos. No se dispone de cotización completa de tarifas de cada trayecto y suplementos de verano 2027; no se ha seleccionado ni comprado pase.
- Presupuesto principal intacto: CHF 5197 + vuelo MXN 23300.14 = MXN 138049.90 al tipo de cambio de planeación 22.08; pases comparativos no se suman. Pendientes: cotizar trayectos y suplementos, comprobar cobertura de tarjetas de hotel y terminar reconciliación integral/CI/visual. PR #35 único; no merge.

## Refinamiento · cierre de fase 4 · 2026-12-02
- Reconciliadas las nueve secciones; movilidad del día 7 incluye autobús Trümmelbach, teleférico Grütschalp y tren a Mürren, no solo tren de valle. Actualizadas reservaciones, notas monetarias, fuente de imagen y explicación económica (be6e2d2).
- Control estático: {"consecutiveDays":true,"days":16,"hotelNights":14,"hotelContinuity":true,"mapUnique":true,"mapOrder":true,"missingPhotos":[],"missingRefs":[],"missingBudgetRefs":[],"invalidOptions":[],"indicators":["style","language","entry"],"total":138049.9}. Presupuesto íntegro provisional y alternativas excluidas; no hay pase comprado ni ganador económico demostrado. Fechas y cinco alojamientos intactos.
- Fase 4 cerrada como planificación provisional. Cotización individual 2027, disponibilidad de hoteles y pases regionales son pendientes externos. Fase 5: CI del último commit, pruebas de navegador y revisión de imágenes; no aprobar merge sin resultados. PR #35 único.

## Auditoría logística adicional · 2026-12-02
- Revisadas las 16 jornadas y cinco alojamientos. Optimizado el día 7 mediante circuito Trümmelbach → Stechelberg → Mürren → Grütschalp, con regreso por Lauterbrunnen; alternativa por Grütschalp en ambos sentidos. Día 9: circuito por barco Giessbach → Brienz y tren de regreso, alternativa barco directo a Interlaken y acceso terrestre condicionado. Fuentes oficiales de Schilthornbahn, Giessbach, Oeschinensee y Accor consultadas; horarios específicos de junio 2027 sujetos a confirmación.
- Corregido control fronterizo Schengen en Frankfurt (no Zúrich), acceso a Oeschinensee y reserva separada de franja si aplica; aclarada interrupción de lanzadera de ibis Ginebra entre 11:00 y 17:30. Berner Oberland Pass dejó de ofrecer descuento en telecabina Oeschinensee desde 2026; verificar 2027. Sin cambios de fechas, hoteles ni gastos; presupuesto provisional conservado.
- Commit 9435998. Control estático: 16 jornadas, 14 noches, 12 meses, segmentos consecutivos y opciones/tarifas válidas, presupuesto central MXN 138049.90. No es certificación de disponibilidad. CI anterior 46983416170 superó pruebas editoriales y funcionales, pero la modificación exige repetir CI. No merge hasta aprobación del último commit.
