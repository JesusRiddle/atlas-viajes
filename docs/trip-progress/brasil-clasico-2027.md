# Registro de avance por viaje · Atlas

Copiar esta plantilla a `docs/trip-progress/brasil-clasico-2027.md` al comenzar una **implementación nueva**. Es un registro de ejecución, no una fuente de datos turísticos: el itinerario y precios viven en `data/trips/brasil-clasico-2027.json`. Mantenerla en la **misma rama/PR** del viaje; no sobrescribirla con la de otro destino.

**Viaje:** Brasil clásico  
**JSON:** `data/trips/brasil-clasico-2027.json`  
**Rama / PR:** feat/brasil-clasico-2027  
**Modalidad:** [x] Planeación general  [ ] Itinerario detallado  
**Última actualización:** 2026-12-09  
**Etapa actual:** Auditoría B · pendiente de certificación técnica  
**Siguiente acción autónoma:** Revisar CI de alojamientos y cerrar auditoría B antes de desarrollar 09.  
**Decisión que sí requiere al usuario (si existe):** Ninguna por ahora.

## Checklist numerado de ejecución · orden de dependencias

El **orden de producción** se organiza de lo más independiente a lo más dependiente. **NO** es el orden de las nueve secciones en la pantalla, que permanece definido por el estándar maestro. Marcar «verificado» solo tras cotejar fuente, consistencia y dependencias; cifras de temporadas o tarifas futuras pueden ser estimaciones documentadas, no disponibilidades confirmadas.

- [x] **00 · Preparación.** Leer `AGENTS.md`, estándar, guía, contrato y plantilla; crear rama, JSON **visible de inmediato en Inicio**, y bitácora; sin etiquetas de estado ni modificación de viajes heredados.
- [x] **01 · Alcance y geografía.** Recuperar restricciones ya acordadas: países, ciudades candidatas, prioridades, tipo de viaje, `travelerCount`, duración aproximada, presupuesto objetivo y ventanas sugeridas. **No fijar todavía alojamientos ni horarios inventados.**
- [x] **02 · Temporadas (sección visible 3).** Investigar cada uno de los doce meses para **todos los destinos/regiones candidatos**, clima/luz, fenómenos, cierres y ocupación. Recomendar ventanas y advertir variaciones regionales; esta fase **no depende de hoteles ni tarifas**. Si el usuario ya eligió fechas, evaluarlas sin cambiarlas arbitrariamente.
- [x] **03 · Calendario, ruta y esqueleto diario.** Elegir/validar ventana con `work`, festivos, llegada/salida, orden de ciudades, `bases`, noches, traslados plausibles, excursiones prioritarias y `days[]` por fecha. Investigar conexiones cruciales y reservas que **podrían invalidar** la ruta antes de cerrarla; horarios y precios definitivos quedan para etapas posteriores. **Auditoría A: temporadas → fechas → ruta → noches y días compatibles.**
- [x] **04 · Mapa (sección visible 2).** Poblar `mapPoints`, coordenadas reales y orden tras conocer la ruta; verificar correspondencia con ciudades, alojamientos/excursiones y continuidad espacial.
- [x] **05 · Experiencias (sección visible 4).** Curar atractivos, excursiones opcionales y gastronomía de todas las ciudades del recorrido. Verificar pertinencia, tiempos aproximados, cierres conocidos y ausencia de repeticiones; no prometer una actividad todavía no reservada.
- [x] **06 · Reservaciones importantes (sección visible 5).** Priorizar experiencias que requieren fecha/cupo, entradas, operadores oficiales, criterios de cancelación y alternativas; anotar dependencias con actividades. Si una disponibilidad vuelve inviable la ruta, volver a 03 antes de seguir.
- [x] **07 · Movilidad y conexiones (sección visible 6).** Modelar vuelos, trenes, autobuses, aeropuertos y trasbordos; opciones reales y respaldos, ida y vuelta, condiciones, equipaje y tarifas históricas/propuestas/cotizadas claramente distinguidas. No inventar servicio futuro; vincular `transportRefs`.
- [x] **08 · Dónde dormirás (sección visible 7).** Proponer alojamiento por zona y fecha, validar check-in/out, `travelerCount`, noches, Maps y URLs oficiales; costos de habitación/grupo, no multiplicar. **Auditoría B: mapa, experiencias, reservas, transportes y alojamientos contra la ruta.**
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
| A · Clima y arquitectura del viaje | 01–03 | Destinos, 12 temporadas, fechas, noches, excursiones y trayectos viables | Verificada para planeación general; CI del cambio de auditoría pendiente |
| B · Servicios y recorrido | 04–08 | Mapa, experiencias, reservas, movilidad y hoteles compatibles | Pendiente |
| C · Itinerario y dinero | 09–11 | Jornada por jornada, narrativa, vuelos, entradas, comidas, hoteles, transportes y rango coherentes | Pendiente |
| D · Visual y regresiones | 12–13 | Nueve secciones en orden visual, fotos, Inicio, sumas, links y CI Desktop/Mobile | Pendiente |

**Dependencias y retrocesos:** las etapas se pueden investigar en paralelo cuando son independientes, pero una etapa no se marca como **verificada** hasta que sus requisitos existan. Si un dato tardío cambia la ruta, volver a 03 y revalidar las etapas afectadas. Las tarifas históricas identificadas con fuente/fecha y los supuestos explícitos bastan para **planeación general**, nunca para afirmar reservas disponibles; bloquear solo decisiones realmente irresolubles.

**Cinco controles de eficiencia del orden:** (1) clima sin requerir ruta cerrada; (2) ruta y noches condicionan mapa; (3) experiencias y reservas condicionan movilidad/horarios; (4) día por día y narrativa dependen de servicios; (5) presupuesto depende de **todos** los costos y la fotografía solo de lugares definidos. La verificación final revisa que el orden de pantalla permanezca igual.

## Evidencias y pendientes

| Etapa | Estado (pendiente/en curso/verificado/bloqueado) | Evidencia / commit / fuente | Pendiente o causa de bloqueo |
| --- | --- | --- | --- |
| 00–03 (Auditoría A) | Verificado para planeación general | Alcance acordado; fechas provisionales 21 agosto–5 septiembre de 2027; 14 noches, 4 alojamientos, 10 días laborables. Gramado 22–26 agosto, Río 26–31 agosto, Foz 31 agosto–3 septiembre, São Paulo 3–5 septiembre. | Temporadas: Climate-Data.org 1991–2021, cuatro regiones, 12 meses, ponderación por 14 noches; commit 97b886b. Calendario de 16 jornadas, 14 noches y 10 laborables comprobados mediante API; commit 1f34bde. Auditoría A de consistencia interna realizada; fuentes climáticas cotejadas posteriormente; horarios futuros pendientes. |
| 04–08 (Auditoría B) | En curso | Mapa: 6 localidades, 4 alojamientos y 2 excursiones; orden y correspondencia con bases comprobados. Commit 386e97b. Coordenadas de GeoNames, Geodatos y referencias geográficas: https://www.geonames.org/3462284 ; https://ca.drivebestway.com/distance/gramado-rs-br-415523859/canela-rs-br/ ; https://www.geodatos.net/en/coordinates/brazil/canela ; https://www.geonames.org/search.html?country=BR&q=Brasile ; https://www.geonames.org/3463030/foz-do-iguacu.html ; https://www.geodatos.net/coordenadas/argentina/puerto-iguazu ; https://population.mongabay.com/cities/argentina/puerto-iguazu.html . Consulta 9 diciembre 2026. Se conservan topónimos acordados; no se duplican nombres locales iguales ni variantes solo de acentuación. | CI de mapa y auditoría anterior aprobado; siete tarjetas de experiencias añadidas en b8545b1. CI de experiencias aprobado (48407886820); 12 reservaciones agrupadas en tres prioridades, commit 43632c0. CI de reservaciones aprobado (48412720842); movilidad: 11 fichas y 15 opciones en 52109eb. Completar 08 y auditoría B; verificar CI de movilidad. |
| 09–11 (Auditoría C) | Pendiente | — | — |
| 12–13 (Auditoría D) | Pendiente | — | — |

**Última auditoría:** 9 diciembre 2026, etapas 00–04: CI anterior aprobado (https://github.com/JesusRiddle/atlas-viajes/actions/runs/48402128347), incluyendo editorial, funcional, alcance y Chromium desktop/móvil. Cotejo de 48 filas climáticas, 12 pares ponderados y 48 precipitaciones sin discrepancias; ocho comprobaciones adicionales de calendario y mapa aprobadas. Correcciones de contingencias y claridad en 7f2588c; CI de las correcciones aprobado: https://github.com/JesusRiddle/atlas-viajes/actions/runs/48403023506 .  Mapa: comprobación programática de correspondencia de los seis puntos con routeCities y los cuatro alojamientos; sin prueba de navegador.  Verificación remota: JSON y catálogo parseados, registro único disponible y suma de 14 noches. Sin CI ni pruebas locales ejecutadas; el registro se implementó mediante API, equivalente a new-trip.cjs, sin ejecutar el script.  
**Pendientes externos no bloqueantes:** Tarifas aéreas y hoteleras sin cotizar; comprobar conexión protegida MEX–GRU–POA, vuelos POA–Río–IGU–GRU y disponibilidad de Gramado 22–26 agosto tras el festival. Confirmar requisitos de entrada a Brasil y Argentina. Presupuesto objetivo orientativo: 59,000 MXN.  
**Fuentes de auditoría A (consulta 9 diciembre 2026):** rutas aéreas existentes https://www.flightconnections.com/flights-from-gru-to-poa ; https://www.flightconnections.com/flights-from-poa-to-gig ; https://www.flightconnections.com/flights-from-gig-to-igu ; https://www.flightconnections.com/flights-from-igu-to-gru ; https://www.flightconnections.com/flights-from-gru-to-mex . Operador terrestre https://www.citral.tur.br/site/default.asp?SecaoID=737073&SubsecaoID=0&TroncoID=638072 . Festival https://www.festivaldecinemadegramado.com/ . Aperturas y contingencias https://museudoamanha.org.br/visite/horarios-e-ingressos/ ; https://masp.com.br/pt-br/visite ; https://minimundo.com.br/ ; https://www.parquecaracol.com.br/es ; https://skyglasscanela.com.br/regulamento/ ; https://www.gov.br/pt-br/servicos/visitar-o-jardim-botanico-do-rio-de-janeiro ; https://iguazuargentina.com/planifica-tu-visita/horarios-y-consejos/ ; https://turismoitaipu.com.br/es/entradas-y-tours/itaip%C3%BA-especial/ .

**Fuentes de experiencias (consulta 9 diciembre 2026): https://www.visitbrasil.com/es/location/gramado-3/ ; https://www.visitgramado.com.br/listagem-de-atracoes ; https://www.turismo.rs.gov.br/turismo/municipio/visitar/63 ; https://www.gramadors.tur.br/guias/comidas-tipicas-da-serra-gaucha ; https://www.visitbrasil.com/es/location/rio-de-janeiro-es/ ; https://rodoviariadorio.com.br/guia-do-rio-agenda-cultural/ ; https://www.gov.br/g20/pt-br/sobre-o-g20/cidades-sede/foz-do-iguacu-pr ; https://www.personal.tur.br/3fronteiras/turismo/turismo-em-foz-do-iguacu/ ; https://www.parquedasaves.com.br/es/preguntas-frecuentes/ ; https://iguazuargentina.com/parque-nacional-iguazu-conoce-los-circuitos-disponibles-mientras-garganta-del-diablo-permanece-cerrado/ ; https://www.viajeparana.com/Foz-do-Iguacu ; https://destinovivo.com.br/destinos/sao-paulo . Duración orientativa: Canela dos jornadas, Gramado una jornada más llegada flexible; Río cuatro jornadas completas; cataratas una jornada por lado; São Paulo una jornada completa y tarde de llegada. Itaipú y mirador SESC condicionados a tiempo y disponibilidad; no se prometen entradas. Cierre argentino de Garganta del Diablo documentado en 2026 sin fecha de reapertura; revisar estado en etapa 06 y antes de viajar. Gastronomía regional y especialidades descritas; sin URLs en tarjetas.**

**Etapa 06 · Evidencias:** 12 fichas, tres prioridades, enlaces de operadores, fechas objetivo coherentes con el calendario, sin precios ni cupos inventados. Corcovado incluye acceso al monumento; Caracol y Bondinhos son parques independientes; entradas de cataratas por país independientes; MASP exige agendamiento y no permite reprogramar según política actual. Mirador SESC cerrado por reformas (https://www.sescsp.org.br/editorial/mirante-fechado-temporariamente-para-reformas-a-partir-de-maio/), actividad condicionada a reapertura. Garganta del Diablo argentina continúa con cierre preventivo según https://www.argentina.gob.ar/noticias/parque-nacional-iguazu-abierto-todo-el-ano . Consultas 9 diciembre 2026; reconfirmar condiciones y disponibilidad 2027. CI de reservaciones aprobado: https://github.com/JesusRiddle/atlas-viajes/actions/runs/48412720842 .

**Etapa 07 · Evidencias:** se ejecutó el código real de AtlasTransportModel.validateTrip sobre el JSON actualizado: cero errores; AtlasMajorTransport.render(trip) devolvió 45,437 caracteres de HTML, mostró tarifa pendiente y escala en GRU, sin undefined, NaN ni Invalid Date. No equivale a revisión DOM en Chromium; CI de movilidad aprobado: https://github.com/JesusRiddle/atlas-viajes/actions/runs/48472196663 . 11 fichas, 15 opciones, todas las tarifas y horas desconocidas en null; cuatro vuelos nacionales (GRU–POA incluido en multidestino internacional), ida y regreso de autobús Citral y cruce argentino, referencias a jornadas. Fuentes consultadas 9 diciembre 2026: enlaces en cada ficha; rutas comerciales existentes, no disponibilidad confirmada para 2027. Confirmar conexión protegida, vuelos de mañana/tarde y aterrizaje MEX el 5; definir alojamiento y puntos exactos de embarque, operador autorizado para cruce y tarifas de traslado. Los traslados por aplicación/taxi son alternativas descritas, no productos cotizados ni tipos nuevos del modelo. Presupuesto se reconciliará en 11; no duplicar tramo GRU–POA ni entradas incluidas.

**Etapa 08:** 12 candidatos, tres por ciudad; fechas y referencias de 14 noches verificadas, enlaces a sitios de operadores y búsquedas Maps con dirección. Provisión de planeación, no cotización: Gramado 5,000; Río 7,500; Foz 2,700; São Paulo 2,600 MXN; total 17,800 MXN, sin sumar alternativas. Una persona. Selección provisional de hotel principal para cada jornada; ninguna reserva. Consultados sitios de operadores y direcciones el 10 diciembre 2026; verificar tarifa efectiva, impuestos, cancelación, baño privado, ruido, recepción y custodia. Auditoría B parcial: 8 controles de consistencia aprobados; CI final y revisión de visualización de alojamientos pendientes. Commit 7deb227.

**Próxima ejecución autónoma:** verificar CI de alojamientos, cerrar auditoría B y desarrollar 09.

## Contrato de trabajo con el usuario

Cuando el usuario diga **«refléjalo en el Atlas»** después de definir la ruta, ejecutar consecutivamente las etapas 00–13 en la misma tarea **hasta donde permitan herramientas, límites y datos**; no pedir permiso entre secciones ni exigir respuestas «adelante». Agrupar escrituras y consultas, comprobar cada bloque y corregir fallas antes de seguir. Si no se logra terminar en esa ejecución, dejar esta bitácora actualizada con etapa exacta, pruebas y siguiente paso para que **un nuevo turno** continúe sin redescubrir el estado. No afirmar que se seguirá trabajando en segundo plano.

Mostrar al usuario un reporte compacto por hitos: **completadas / en curso / pendientes / bloqueadas, siguiente etapa y decisión requerida**; evitar narrar cada archivo. Las decisiones de ruta, gastos relevantes, compras, cambios destructivos y el merge siguen requiriendo aprobación explícita.
