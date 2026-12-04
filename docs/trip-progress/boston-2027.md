# Registro de avance por viaje · Atlas

Copiar esta plantilla a `docs/trip-progress/boston-2027.md` al comenzar una **implementación nueva**. Es un registro de ejecución, no una fuente de datos turísticos: el itinerario y precios viven en `data/trips/boston-2027.json`. Mantenerla en la **misma rama/PR** del viaje; no sobrescribirla con la de otro destino.

**Viaje:** Boston y Nueva Inglaterra  
**JSON:** `data/trips/boston-2027.json`  
**Rama / PR:** feat/boston-2027 · [PR #36](https://github.com/JesusRiddle/atlas-viajes/pull/36)  
**Modalidad:** [x] Planeación general  [ ] Itinerario detallado  
**Última actualización:** 2026-12-03  
**Etapa actual:** 12 · Galerías principales completas; opcionales y auditoría pendientes
**Siguiente acción autónoma:** Añadir fotografías de opcionales y revalidar enlaces de todos los lotes; comprobar CI y DOM.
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
- [x] **09 · Día por día (sección visible 8).** Completar mañana/tarde/noche, traslados puerta a puerta, tips, gastos por asignar, pausas, márgenes, opciones por clima y correspondencia de alojamientos y entradas. Verificar que el calendario operativo sostenga las experiencias.
- [x] **10 · Panorama (sección visible 1).** Redactar `intro`, `introShort`, `introHighlights`, `practicalIndicators`, `climate`, perfil y documentación **a partir del recorrido ya consolidado**; preparar narrativa de portada. La tarjeta de presupuesto del Panorama se **reconcilia obligatoriamente** en 11, no se rellena con costos inventados.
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
| A · Clima y arquitectura del viaje | 01–03 | Destinos, 12 temporadas, fechas, noches, excursiones y trayectos viables | Aprobada en planeación general |
| B · Servicios y recorrido | 04–08 | Mapa, experiencias, reservas, movilidad y hoteles compatibles | Aprobada en planeación general |
| C · Itinerario y dinero | 09–11 | Jornada por jornada, narrativa, vuelos, entradas, comidas, hoteles, transportes y rango coherentes | Pendiente |
| D · Visual y regresiones | 12–13 | Nueve secciones en orden visual, fotos, Inicio, sumas, links y CI Desktop/Mobile | Pendiente |

**Dependencias y retrocesos:** las etapas se pueden investigar en paralelo cuando son independientes, pero una etapa no se marca como **verificada** hasta que sus requisitos existan. Si un dato tardío cambia la ruta, volver a 03 y revalidar las etapas afectadas. Las tarifas históricas identificadas con fuente/fecha y los supuestos explícitos bastan para **planeación general**, nunca para afirmar reservas disponibles; bloquear solo decisiones realmente irresolubles.

**Cinco controles de eficiencia del orden:** (1) clima sin requerir ruta cerrada; (2) ruta y noches condicionan mapa; (3) experiencias y reservas condicionan movilidad/horarios; (4) día por día y narrativa dependen de servicios; (5) presupuesto depende de **todos** los costos y la fotografía solo de lugares definidos. La verificación final revisa que el orden de pantalla permanezca igual.

## Evidencias y pendientes

| Etapa | Estado (pendiente/en curso/verificado/bloqueado) | Evidencia / commit / fuente | Pendiente o causa de bloqueo |
| --- | --- | --- | --- |
| 00–03 (Auditoría A) | Verificada | 12 pares NOAA, calendario, noches, cierres y conexiones; CI 47147760752 aprobado | Horarios y tarifas futuras por reconfirmar |
| 04–08 (Auditoría B) | Verificada | CI 47147760752 aprobado; modelo, alojamiento, mapa, reservas y navegador | Cotizaciones futuras |
| 09–11 (Auditoría C) | Pendiente | — | — |
| 12–13 (Auditoría D) | Pendiente | — | — |

**Última auditoría:** JSON generado con JSON.stringify; CI y navegador no ejecutados.  
**Pendientes externos no bloqueantes:** Tarifas y horarios de 2027 pendientes; verificar servicios costeros y excursiones.  
**Próxima ejecución autónoma:** Certificar CI final de auditoría C

## Contrato de trabajo con el usuario

Cuando el usuario diga **«refléjalo en el Atlas»** después de definir la ruta, ejecutar consecutivamente las etapas 00–13 en la misma tarea **hasta donde permitan herramientas, límites y datos**; no pedir permiso entre secciones ni exigir respuestas «adelante». Agrupar escrituras y consultas, comprobar cada bloque y corregir fallas antes de seguir. Si no se logra terminar en esa ejecución, dejar esta bitácora actualizada con etapa exacta, pruebas y siguiente paso para que **un nuevo turno** continúe sin redescubrir el estado. No afirmar que se seguirá trabajando en segundo plano.

Mostrar al usuario un reporte compacto por hitos: **completadas / en curso / pendientes / bloqueadas, siguiente etapa y decisión requerida**; evitar narrar cada archivo. Las decisiones de ruta, gastos relevantes, compras, cambios destructivos y el merge siguen requiriendo aprobación explícita.

## Alcance acordado
- Un viajero, 9 días / 8 noches orientativos, un alojamiento, sin automóvil.
- Boston, Cambridge, Salem y Rockport; Newport y Concord como alternativas sujetas a logística.
- Ventana provisional 9–17 noviembre 2027; comparar otras temporadas antes de fijarla. Priorizar buen clima y evitar pico de precios de octubre. Presupuesto objetivo orientativo $45,000–55,000 MXN, sin cotizaciones.
- Prioridades: Freedom Trail, Beacon Hill, Harvard/MIT, museos, costa, gastronomía; evaluar Fenway, Mapparium, acuario y actividades marítimas según temporada.
- Inicialización equivalente al script new-trip.cjs mediante API de GitHub; ejecución local del script y pruebas pendientes.

## Hito 03–04 · 2026-12-02
Calendario provisional 9–17 noviembre; Rockport sábado 13, Cambridge viernes 12, Salem martes 16; MFA y Gardner lunes 15 para evitar cierre habitual del martes. Veterans Day jueves 11; confirmar horarios. Coordenadas de localidades según https://www.listbase.org/en/geography/us-massachusetts-cities/. Mapa agregado; pruebas de navegador pendientes. Comparación hotelera histórica: https://engine.com/data/hotel-prices/boston-ma. Las excursiones no implican cambio de alojamiento. No se ha confirmado disponibilidad futura. Auditoría A no cerrada hasta verificar conexiones y pruebas.

## Hito 05–06 · 2026-12-02
Seis bloques editoriales y ocho fichas de reservaciones en tres prioridades. Gastronomía con explicación en español y atribución regional. CityPASS actualmente permite elegir cuatro atracciones; comparar condiciones y ahorro real en etapa 11. Gardner abre habitualmente lunes y cierra martes; Witch House opera normalmente hasta noviembre. Fuentes oficiales: Meet Boston, Destination Salem, Gardner, CityPASS y City Cruises. Ballenas excluidas del programa fijo por temporada; crucero histórico condicional, acuario como alternativa. MIT, Seven Gables, trenes y vuelos requieren comprobación adicional. Newport y Concord no se incorporan por ahora para conservar duración y ritmo. CI/navegador pendientes.

## Hito 07 y correcciones 00–06 · 2026-12-02
Salem pasa al domingo 14, Rockport sábado 13; USS Constitution se integra al Freedom Trail; Tea Party y acuario martes 16. Modelo de 5 tarjetas y 9 alternativas guardado, todas con tarifa pendiente y horarios nulos. Validación estructural JS de IDs, opciones, tarifas y referencias diarias aprobada. Referencias USD 2026 consultadas 2 diciembre: Rockport sencillo 12.25, Salem sencillo 8, total cuatro sencillos 40.50; pase ferroviario de fin de semana 10; ahorro 30.50 (75.3%). LinkPass 22.50 frente a metro sencillo 2.40: umbral diez viajes. Fuentes: https://massbytrain.com/faqs/ ; https://capeanncurrent.com/getting-around/ ; https://mbta.getanchor.io/fares/subway-fares.html . SL1 gratuito solo desde Logan; Aeroméxico directo publicado sin cotizar fechas. CityPASS cuatro atracciones elegibles, nueve días. No incorporar importes extranjeros a la UI sin snapshot cambiario documentado. Auditoría A parcialmente comprobada, falta validar fuentes climáticas y calendario de atracciones, AtlasTransportModel.validateTrip, render y CI. No marcar 07 verificada hasta dichas pruebas. Siguiente: completar validación y alojamiento.

## Auditoría técnica 07 · 2026-12-03
Commit d00857a4bf44c01bb6fce1084cd041dfc1661f4e: eliminado `day` único de tarjeta ferroviaria multidía; cuatro trayectos `oneway` con fechas explícitas en service, dos referencias diarias válidas y una sola tarjeta presupuestaria. Verificadas fuentes Keolis North Station/Rockport/Salem (pase no disponible en máquinas), Massport y Aeroméxico (ruta directa vigente, siete frecuencias semanales de referencia, equipaje según tarifa). Ejecutados componentes originales transport-model, selections, budget y major-transport en contexto JS aislado: validateTrip devuelve [] tanto para JSON real como para copia con tarifas simuladas MXN; render produce HTML válido para ambos (sin undefined, NaN, Invalid Date), muestra Por cotizar y rótulos de sábado 13 y domingo 14. Tarifas simuladas no persistidas. No se ha ejecutado navegador ni suite completa; pendiente CI del PR. Sin cambios compartidos. No avanzar a etapa 08 por alcance solicitado. Fechas, horarios y precios 2027 no cotizados.

## Auditoría integral 00–07 · 2026-12-03
PR #36; ejecución 47145893604 falló por seis notas diarias sin formato editorial. Sintaxis, JSON y alcance aprobaron; funcional y navegador omitidos por fallo editorial. Commit b1a4098f5ef6901b7524542527a2c7fbd3aae7b4 corrige todas las notas con `• *Título:* Texto`, sin alterar pruebas. Validación real AtlasTransportModel devuelve []; render 22056 caracteres sin undefined/NaN/Invalid Date. Doce pares climáticos contrastados con NOAA USW00014739 1991–2020, cero discrepancias. Biblioteca cierra habitualmente Veterans Day (https://www.bpl.org/holiday-closures/): intercambiados días urbanos 11 y 16, reservas sincronizadas. Luz local 06:27–06:37 / 16:28–16:21; exteriores antes de 16:00. Lunes 15 tercer lunes de noviembre, descanso obligatorio mexicano conforme a art. 74 LFT; work=7 conserva conteo de lunes a viernes, seis días potenciales de vacaciones según empleador. Freedom Trail inverso desde USS Constitution gratuita; Cambridge por Red Line; Rockport/Salem a pie y pase único, cambio por clima solo sujeto a reservas y trenes. Acuario o crucero, no ambos por defecto. Harvard museos gratuitos alternativos, no acumulativos. CityPASS elección cuatro de siete, no contar Gardner/MIT/Tea Party. Sin cambios en otros viajes ni pruebas. No se ha cerrado etapa 07: CI posterior y verificación de precios/horarios futuros pendientes; no avanzar a 08 aún.

## Etapa 08 · 2026-12-03
Comparados Club Quarters Faneuil Hall (161 Devonshire), Godfrey (505 Washington, cargo urbano obligatorio vigente) y citizenM North Station (70 Causeway, compacto, posible ruido TD Garden). Seleccionado Club Quarters como candidato, no reservado; habitación/baño privados a confirmar para tarifa elegida. Provisión central MXN 25,600 = 8 × 3,200, banda 22,400–30,400, impuestos/cargos estimados; no hay cotización de fechas exactas. Una partida lodging, ocho referencias hotel y ocho noches comprobadas; salida sin pernocta. Actualizados traslados aeropuerto y acceso a estaciones; pago por viaje urbano seleccionado provisionalmente, LinkPass alternativo; pase ferroviario único. AtlasTransportModel.validateTrip devuelve [] tras modificación. Commit f2b51653e17b7bbab6418548171b0c0cdf215535. Auditoría B pendiente de CI y navegador.

## Revisión de etapa 08 y auditoría B · 2026-12-03
CI 47147312870 completado con éxito, incluido navegador Desktop/Mobile. Revisión del alojamiento: impuesto de ocupación 14.95% (5.7% estatal, 6.5% municipal, 2.75% convenciones); comprobar contribución turística aplicable y cargos particulares en tarifa final. Fuente Boston FY26 y Mass.gov TDMD. Baño privado y consigna documentados en ficha Expedia. Alternativas separadas en hotelsComparison, sin sumar noches ni presupuesto; mantiene única reserva candidata y provisión MXN 25,600. Regreso preferido Blue Line desde State + shuttle gratuito, SL1 respaldo; pago individual urbano provisional con 6–9 abordajes estimados, LinkPass si el conteo lo justifica. Commit 617f2c6ea99ec0ef02f033f4ca0ea1d415d6307a: AtlasTransportModel.validateTrip devuelve [], 8 noches y 8 referencias de hotel correctas. No se modifica código compartido; CI posterior a los ajustes pendiente. No avanzar a etapa 09 sin autorización. Tarifas exactas y condiciones de 2027 aún por cotizar.

## Cierre de auditorías A y B · 2026-12-03
CI 47147760752, SHA 0424685f972455e260cd27cacf56deeb95616eae, completado con éxito. Etapas 00–08 verificadas en modalidad planeación general; no implica disponibilidad ni precios confirmados de 2027. Siguiente etapa 09; no se ha hecho merge.

## Etapa 09 · 2026-12-03
Nueve jornadas con mañana, tarde, noche, movilidad y tips en formato editorial, headerPlaces y referencias de transporte/hotel conservadas. Freedom Trail inverso, puerto agrupado, Cambridge por Red Line, Rockport/Salem con pase único, museos lunes, mirador martes antes del ocaso. Tiempos de referencia ferroviarios y franjas propuestas, no horarios reservados. Validador AtlasTransportModel sin errores. Commit 13205fb1d3f45d01667f46ce7832dbfa77b5f94b. Pendientes: verificación de horarios oficiales, auditoría de ritmo y desplazamientos, IDs de fotografías y placeDescriptions en etapa correspondiente, gastos por asignar etapa 11, CI. No cerrar 09 hasta revisión.

## Auditoría de etapa 09 · 2026-12-03
CI inicial 47152400146 aprobado. Commit c268f5631c6a900f5b1285828a4859d0866fe89c ajusta jornadas de vuelos según hora real pendiente; campus MIT antes del museo y de la oscuridad; MFA objetivo 10:00–13:00, Gardner 14:00–16:00, con una hora de almuerzo y caminata; Fenway exterior únicamente con luz sobrante. Reservas sincronizadas, horas propuestas no reservadas. AtlasTransportModel.validateTrip devuelve []; nueve jornadas completas y formato de notas/movilidad comprobado. Pendiente CI final; gastos e imágenes en etapas 11–12. No se hizo merge.

## Auditoría integral 00–09 · 2026-12-03
CI 47165546574 del SHA 5f69357bb70e5b852caa2a9ba7d7c519d0c01241 aprobado. Revisión posterior aplicada en commit 5e02bdf01ef6466699e5d97087df60617d121e4a: ferry F4 Long Wharf–Navy Yard (10 min de navegación de referencia, tarifa por verificar, Orange Line respaldo), audioguía gratuita NPS y USS Constitution gratuita con pasaporte físico; Freedom Trail completo ~4 km sin desvíos, reducir interiores y reservar Boston Common también el martes. Acuario prioritario y Tea Party objetivo 13:30–14:30 (tour ~1 h); Harvard Art Museums gratuito como sustituto; Salem Witch House entradas del día y Seven Gables 13:00–14:00 con audioguía española; contingencia por clima en Rockport, recalcular pase si se cancela una excursión; Fenway no prioritario, View Boston con alternativa interior. Seis abordajes de metro previstos más contingencias, ferry y aeropuerto separados; CityPASS recalcular si se sustituye una atracción de pago. Fuentes oficiales agregadas al JSON y enlaces de jornada, sin tarifas futuras inventadas. Comprobados nueve días consecutivos, ocho noches y referencias de hotel, una sola partida lodging, formato de todas las notas y movilidad, AtlasTransportModel.validateTrip sin errores y render sin valores inválidos. No se han incorporado fotos ni presupuesto integral (etapas 11–12). CI del nuevo SHA pendiente; no merge ni avance a 10.

## Etapa 10 · 2026-12-03
CI 47166734614 de auditoría integral 00–09 aprobado. Panorama elaborado en tres revisiones antes de guardar: narrativa turística y secuencia; concreción de atractivos y coherencia con jornadas; ajuste editorial y verificación de requisitos prácticos. Commit b87404b338b363fcf38a53557a12016b72e648d8: intro 110 palabras, introShort 35, todos los highlights literales, exactamente tres indicadores style/language/entry en orden, clima independiente con tres párrafos y etiquetas obligatorias. Documentación mexicana por vía aérea contrastada con State Department y CBP; no requiere ESTA para el escenario con visa; enchufes A/B compatibles, voltaje 120 V/60 Hz frente a 127 V/60 Hz mexicano. NOAA Logan 1991–2020 y luz solar 9–17 noviembre 2027. Sin cambios en ruta, noches ni presupuesto de alojamiento. Presupuesto global y snapshot cambiario pendientes de etapa 11; CI y DOM de etapa 10 pendientes. No merge.

## Auditoría editorial etapa 10 · 2026-12-03
Contrastados trip-editorial-guide, trip-master-standard, checklist, renderizador components/trip.js y tests/browser/editorial.cjs. Commit 10f3c7edb5fb039563da1f71d59cb2e4684607e5: introducción 114 palabras, resumen 35, precisión histórica Witch House frente al legado literario Seven Gables, highlights literales, indicadores exactos y concisos, badge Inglés · USD, pasaporte durante toda la estancia y B1/B2 o BCC con pasaporte, ESTA no necesario con visa, escalas a verificar, INPUT y enchufes A/B, clima de tres párrafos con 11 °C / 3 °C y luz local aproximada. Pasaporte inicial con mayúscula para activar énfasis del renderizador; noviembre recommended genera Recomendable mediante componente existente. No alterar rutas, hotel, gastos, componentes ni pruebas. El presupuesto global y tipo de cambio se completan en etapa 11; tarjeta actual identifica estimación parcial. CI inicial 47169254186 aún en ejecución al consultarlo; CI del nuevo commit y comprobación DOM pendientes. No avanzar a 11 ni hacer merge.

## Etapa 11 · 2026-12-03
CI 47170807773 de etapa 10 completado con éxito. Presupuesto integrado en commit 8ebd11c250985ecf2ac8f19c62e84bb3409fcabc. FIX Banxico 2026-12-02: 19.6127 MXN/USD, fuente oficial. CityPASS 84 USD (≈ $1,647 MXN) frente a 123.95 USD (≈ $2,431 MXN) de cuatro entradas; ahorro 32.2%. Pase ferroviario fin de semana frente a cuatro sencillos, metro pago individual frente a LinkPass. Provisión vuelo redondo $12,000 MXN, no cotización; tarifa real pendiente en majorTransport y partida estimada vinculada. 25 partidas de referencia, alojamiento 25,600, alimentación 8,650, transporte incluyendo vuelo 13,398.21, entradas 4,216.74, otros 1,850. Total AtlasBudget.summary 53,714.95 MXN; rango 53,000–60,000 MXN, margen 5,500. Sin errores del modelo ni issues de contabilidad; AtlasBudget.planningEstimate devuelve mismo rango. No sumar pases y entradas individuales, ni alternativas de transporte. Pendientes: auditar precios exactos de referencia MIT, Witch House, ferry, comidas y Seven Gables; validar categorías, asignación diaria y sustitución dinámica de tarifas (en particular vuelos y transporte), enlaces y render Inicio/Panorama/Presupuesto; auditoría C y CI. No avanzar a fotografías ni merge.

## Auditoría C · conciliación dinámica · 2026-12-03
CI inicial 47175767746 aprobado. Detectado que budgetIncludedIn en cuatro tarjetas terrestres impedía actualizar el presupuesto al seleccionar alternativa. Commit 88a129a91f4d8b901b77ec19443aa1cb523c3764 elimina cuatro partidas duplicadas de referencia y usa precios ilustrativos 2026 en fares, status planning, sin fechas/horarios cotizados; vuelo sigue vinculado a provisión única. Simulación real del motor: llegada B +47.07 MXN, LinkPass A +64.73, trenes sencillos B +598.18, regreso A diferencia cero. Total antes/después idéntico 53,714.95; range 53,000–60,000; issues y validateTrip vacíos; render sin undefined/NaN/Invalid Date. CityPASS distribuido en cuatro fechas mediante dates, sin multiplicar costo. Confirmados Banxico FIX y CityPASS 84 USD cuatro de siete, Seven Gables 26 USD; fuente de comida Quincy Market agregada. Pendientes: precios de referencia MIT, Witch House, Gardner, ferry, contraste de comidas y CI posterior; certificación visual y auditoría C. No merge ni etapa 12.

## Auditoría C · contraste de tarifas y alimentación · 2026-12-03
Commit bb7da0352aa06e11929cab4d599f7219ceaf561e. Fuentes oficiales consultadas: MIT Museum adulto 20 USD (antes 25), Witch House adulto 17 USD (antes 15), Gardner 25 USD y Seven Gables Mansion Tour 26 USD confirmados. Ferry F4 referencias discrepantes 2.40 y 3.70 USD; mantener provisión 4 USD, no cotización. Alimentación 8,650 MXN contrastada con precios indicativos de Quincy Market (15–18 USD mostrador, 30–50 USD restaurante con bebida; lobster roll 26–40 USD) y menú Red's Best (38 USD lobster roll), sin afirmar precios de Rockport. Comidas económicas y servicio de mesa alternados, considerar impuestos y propinas. Total central revisado 53,656.11 MXN, rango 53,000–60,000 MXN, entradas 4,157.90 MXN; sin issues ni errores de transporte. Simulación de vuelo 15,000 MXN sustituye provisión 12,000 con delta exacto 3,000, no persistida. CI previo 47176107434 en ejecución al consultar; nuevo CI y DOM final pendientes. No avanzar a 12 ni merge.

## Auditoría C · revisión de aceptación editorial · 2026-12-03
CI 47176528886 aprobado. Commit 48403be5db5fb7b232ffba291edeb2f5f8f761db: depuración de notas de alimentación repetitivas, sensibilidad explícita a alojamiento (22,400–30,400 MXN), vuelo (10,000–15,000 MXN como supuesto) y margen alto 5,500 MXN. Rango integrado revisado 48,000–67,000 MXN; central sin cambio 53,656.11 MXN. Si Harvard gratuito y mirador cancelado, entradas acuario+MFA 69.95 USD (≈ $1,372 MXN), inferiores al CityPASS. Conciliación real motor: asignado por jornada 38,533.42 + global 15,122.69 = 53,656.11; sin issues ni errores de transporte. Se mantiene el precio aéreo real pendiente y las tarifas terrestres como referencias ilustrativas no cotizadas. No se ha verificado DOM del nuevo SHA; tampoco disponibilidad 2027. No avanzar a 12 ni merge. Revisar visibilidad de budgetNote y tratamiento de tarifas de referencia frente a la regla de price:null para servicios no publicados en la certificación final.

## Etapa 12 · lote puerto y Cambridge · 2026-12-03
Se incorporaron seis fotografías externas, abiertas directamente desde enlaces de miniaturas de las fichas Wikimedia Commons y verificadas visualmente a color: Tea Party (ajay_suresh CC BY 4.0), Aquarium y Long Wharf (Beyond My Ken CC BY-SA 4.0), Harvard Yard (Pundit CC BY-SA 3.0), Glass Flowers (Rhododendrites CC BY-SA 4.0), MIT Museum sede actual (Spaghettifier CC BY-SA 4.0). Commits fb8b352d631f423775376807feaf25ecc23654d2 y 7e47c75d64dd1ed30a4c8fe8a0be82a2417ae052. Seis descripciones de 15–30 palabras verificadas. Total 11 entradas de Boston contando portada y primer lote; días 2–4 con 4/3/3 imágenes. Sin cambios en presupuesto o logística. Pendiente revisar enlaces originales del primer lote, opcionales, Rockport, Salem, museos, Back Bay, CI y navegador. No merge.

## Etapa 12 · Rockport y Salem · 2026-12-03
Seis imágenes nuevas de Commons verificadas mediante apertura efectiva de las miniaturas, inspección visual a color y fichas de autor/licencia: Motif No. 1 (RoastedGarlic2018, BY-SA 4.0), Bearskin Neck (John Phelan, BY 3.0), Rockport Harbor (mararie, BY-SA 2.0; noviembre de 2013), Witch House y Seven Gables (w_lemay, BY-SA 2.0; julio de 2024), Salem Witch Trials Memorial (Magicpiano, BY-SA 4.0). Tres fotos por excursión, descripciones 15–30 palabras, 17 referencias únicas totales incluyendo portada; todas resuelven al catálogo por ID. Solo se cambian places y placeDescriptions del viaje y se añaden claves al catálogo, sin alterar itinerario ni presupuesto. Pendiente verificación de enlaces de lotes anteriores, días 7–8 y opcionales, CI y navegador. No merge.

## Etapa 12 · museos y Back Bay · 2026-12-03
Seis nuevas fotografías a color abiertas e inspeccionadas desde enlaces directos de Commons: MFA (Beyond My Ken BY-SA 4.0), Gardner (P. Hughes BY 4.0, 2025), Acorn Street (Shawn M. Kent BY-SA 4.0), Public Garden (Erik Cooper BY 2.0, noviembre 2016), Bates Hall (Hari Krishnan BY-SA 4.0), View Boston (S5A-0043 BY 4.0, 2024). Descripciones 15–30 palabras; 23 referencias únicas incluida portada. Sin cambios de logística o presupuesto. Pendientes opcionales, validación de URLs de lotes anteriores, CI y DOM final.

## Etapa 12 · Opcionales
Cinco fotos incorporadas con archivos abiertos e inspeccionados en esta ejecución: Paul Revere House, Bunker Hill, Harvard Art Museums, Peabody Essex Museum y Fenway Park. Licencias CC BY-SA 3.0/4.0 verificadas. 28 referencias únicas incluyendo portada, cinco optionalPlaces. Mapparium interior no incorporado por falta de licencia comprobada. Pendiente revalidación efectiva de los 23 enlaces previos y CI/DOM. Sin cambios de logística o presupuesto.
