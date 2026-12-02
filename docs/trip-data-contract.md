# Contrato de datos para viajes del Atlas

## Objetivo
Un viaje puede empezar con `id` y `name` y completarse gradualmente. El JSON contiene **datos**, nunca textos de presentación que simulen datos. La interfaz resuelve los estados vacíos. El cargador ya normaliza viajes mínimos y estructuras parciales; las nueve secciones están unificadas; los viajes antiguos mantienen algunas variantes de presentación y los datos incompletos se muestran de forma progresiva.

## Valores y significado
| Representación JSON | Significado | Presentación |
| --- | --- | --- |
| `null` | Dato escalar desconocido / no decidido | «Por definir» |
| `""` | Texto no capturado (tolerado como entrada) | «Por definir»; preferir `null` |
| `[]` | Colección aún sin elementos registrados | «Por definir» en la sección, no «ninguno» ni «0» |
| `{}` | Objeto estructurado sin propiedades informadas (por ejemplo, tipos de cambio) | «Por definir» para la información relevante |
| `"no_aplica"` | Se evaluó el campo escalar y **no corresponde a este viaje** | «No aplica» |
| `0` | Cantidad o costo **conocido y realmente cero** | Mostrar cero con su unidad; nunca usar como sustituto de pendiente |
| `false` | Respuesta negativa confirmada | Mostrar el estado negativo real, no «Por definir» |
| `"pending"` | Estado de temporada pendiente de estudiar | Tarjeta morada «Por definir» |

**Importante:** `null` y `[]` no significan que algo no exista ni que sea gratis. `"no_aplica"` se reserva a atributos escalares u opciones que el modelo permita; no debe sustituir colecciones, fechas, objetos, montos ni el identificador. Usar únicamente `no_aplica` (no `not_applicable`) como valor canónico. No mezclar estados de información con el contenido visible: «Por definir» y «No aplica» son textos de UI, no datos de negocio.

## Reglas por familia de campos
- **Identidad:** `id` (slug único, minúsculas, dígitos y guiones) y `name` (texto no vacío) obligatorios. `flag` puede ser `null`. El número y orden del viaje proceden de `modules.js`, no del JSON.
- **Fechas:** `start`, `end` y fechas individuales usan `YYYY-MM-DD` o `null`; no se crean fechas actuales ficticias. Sin ambas fechas, el rango sigue pendiente. Nunca se evalúa una fecha nula con `new Date()` para presentarla.
- **Textos editoriales de portada:** `intro` narra «La esencia de tu recorrido» (aprox. 70–130 palabras) y `introShort` sintetiza las ciudades y atractivos para la portada (aprox. 30–45 palabras). Ambos son `string | null` y se redactan al preparar cada viaje; al iniciar pueden permanecer en `null`. La portada prefiere `introShort` y usa `intro` solo como respaldo de compatibilidad.
- **Textos:** `intro`, `climate`, `solo`, `flight`, `local`, `tag` y demás descripciones libres son `string | null`. Sin texto, mostrar marcador neutro en la sección.
- **Colecciones:** `routeCities`, `bases`, `days`, `hotels`, `stays`, `mapPoints`, `majorTransport`, `expenses`, `costs`, `reservations` y similares se inicializan como `[]`. Una colección vacía significa «sin registros todavía», no «no se visitarán ciudades».
- **Dinero:** importe pendiente = `null`, importe confirmado de cero = `0`. Un costo conocido necesita moneda. `exchangeRates: {}` indica tipos de cambio pendientes; no convertir sin cotización válida. Un subtotal acumulado de entradas conocidas puede ser cero matemático, pero debe mostrarse como pendiente si no hay partidas suficientes para afirmar un total.
- **Duraciones y cantidades:** `work: null` = días laborales por definir; `work: 0` = exactamente cero días laborales. Las noches no se presuponen a partir de bases vacías.
- **Campos opcionales:** la plantilla incluye también extensiones de los viajes existentes (`tips`, `sources`, `knownCosts`, `railSummary`, `family`, `placeDescriptions`, etc.). Las banderas de presentación empiezan en `false` porque expresan una función desactivada, no un dato turístico desconocido.
- **Temporadas:** deben existir 12 claves `01`…`12`; cada mes empieza con `{ "status": "pending", "description": null }`. Estados válidos: `pending`, `recommended`, `conditional`, `avoid`. Usar exclusivamente `5 °C / −3 °C` en tarjetas evaluadas nuevas o actualizadas: máxima media diurna a la izquierda, mínima media nocturna a la derecha, ambas en °C y con signo menos Unicode `−`. Usar normales climatológicas verificables del mismo período; documentar fuente, período y referencia geográfica en `seasonality.summary`. En rutas con varios alojamientos, ponderar por noches ambas medias por separado cuando resulte representativo; explicar diferencias regionales y de alta montaña. Si faltan datos fiables, dejar `pending`. Los formatos anteriores `Máx. 5 °C · Mín. −3 °C` e intervalos ascendentes `−3 a 5 °C` se conservan únicamente por retrocompatibilidad en tarjetas no migradas; no convertir intervalos en pares ni inventar mínimas. En prosa se permiten intervalos con significado explícito. `icon` es opcional y no sustituye `status`.
- **Nombre local del mapa:** `mapPoints[].localName` es un texto opcional no vacío con la grafía local del lugar; omitir si coincide con `name` o no aporta orientación. No cambia `name`, `stayName`, coordenadas, orden ni vínculo con alojamientos. Se muestra entre paréntesis y en peso normal en las tarjetas.
- **Portadas y mapa:** `cover: null` significa imagen sin asignar, no imagen rota. `mapPoints: []` representa ubicaciones pendientes; no crear pines falsos.
- **Reserva o transporte:** colección vacía = aún no se han definido. Si no aplica una categoría a un viaje, ese estado debe documentarse explícitamente en el modelo futuro; no inferirlo de `[]`.
- **Personas presupuestadas:** `travelerCount: null | integer` indica cuántas personas contempla el presupuesto TOTAL del viaje. `null` significa pendiente y nunca equivale a 1; cuando se define, debe ser un entero positivo. No confundir con `profile.solo`, que describe la conveniencia de viajar sin acompañante. No multiplicar automáticamente partidas por el número de viajeros: transporte, habitaciones y actividades tienen bases de precio distintas. Mostrar el equivalente por persona solo si `travelerCount` es conocido, sin alterar ni sumar nuevamente el total del grupo.
- **Panorama (al cerrar etapa 10):** `practicalIndicators` es `[]` mientras se trabaja un viaje mínimo; una vez completo debe contener **exactamente** `[ {id: "style", title: "Estilo de viaje"}, {id: "language", title: "Idioma y moneda"}, {id: "entry", title: "Documentación y consejos prácticos"} ]` (cada elemento también tiene `text`, `badge`, `tone`). No incluir `weather`, `climate` ni «Documentación y electricidad» como indicador. El contenido meteorológico va **solo** en `climate: string`, con tres párrafos separados por `\n\n`: condiciones históricas, `*Qué llevar:*` y `*Horas de luz:*`. El renderizador sitúa estos tres indicadores en `.overview-intro` y la tarjeta `.overview-climate-card` en `.overview-side`, después del presupuesto, también en móvil; este contrato se prueba en CI.
- **Perfil:** los atributos de `profile` pueden estar en `null`. Nunca inferir ritmo, facilidad para viajar solo ni clima de un borrador sin investigar.

## Alcance actual y consideraciones
- Basta un JSON literal con `id` y `name` registrado en `modules.js`: `loader.js` completa los contenedores y las temporadas desde `_template.json`. No es necesario copiar todas las propiedades del template para crear el JSON.
- Todo nuevo viaje visible reutiliza el encabezado, la navegación y las nueve anclas maestras, sin etiquetas de fase en la interfaz. Algunos componentes especializados requieren datos completos y muestran estados pendientes hasta contar con ellos; los presupuestos sin suficientes importes no se presentan como totales definitivos.
- Los textos «Por definir» y «No aplica» pertenecen a la interfaz y deben derivarse de valores semánticos; no se guardan como campos ficticios.
- El orden JSON de las claves mensuales puede variar porque las claves `"10"`, `"11"` y `"12"` son índices enteros en JavaScript. La interfaz debe ordenar por los meses 01–12, no depender del orden de inserción del objeto.

## Visualización obligatoria
1. Mantener visibles todas las secciones del viaje, aunque estén pendientes.
2. Mostrar valores reales en cuanto existan, sin exigir un cambio manual de `status`.
3. No mostrar `undefined`, `NaN`, `Invalid Date`, `$0`, «0 días», «0 noches» ni «gratis» para datos aún pendientes.
4. Distinguir de forma explícita «No aplica» de «Por definir».
5. No sumar ausencias al presupuesto ni interpretar una lista vacía como presupuesto final.
6. Mantener el comportamiento de viajes completos existentes.

## Alta visible de un nuevo viaje
Crear `data/trips/<id>.json` con únicamente `id` y `name` (o copiar `_template.json` si se desea editar el esquema completo) y registrar `{ "id": "<id>", "file": "<id>.json", "available": true }` en `modules.js`. La plantilla **no** debe registrarse como viaje real.

## Pruebas y mantenimiento
La normalización valida la identidad, colecciones, fechas y temporadas. GitHub Actions ejecuta pruebas de regresión más Chromium en Desktop/Mobile. La documentación operativa está en el [README](../README.md) y la [arquitectura de pruebas vigente](testing-architecture-v2.md). Los viajes históricos son únicamente fuentes de consulta: crear un JSON nuevo con ID distinto mediante el generador, visible desde el alta, conservar los datos originales y corroborar cualquier dato reutilizado. No realizar migraciones automáticas ni inventar información pendiente.
