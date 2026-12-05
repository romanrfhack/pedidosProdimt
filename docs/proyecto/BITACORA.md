# Bitácora de trabajo

## 3 de diciembre de 2026 — Inicio obligatorio antes de entregar

Cada vuelta habilita la entrega sólo al confirmar su salida. Antes de salir, la etapa muestra el conteo de clientes pendientes y el mensaje «Inicia el recorrido para registrar entregas». La API aplica la regla a la confirmación por parada, al registro por partida y a una corrección que pretenda introducir una primera cantidad entregada. Los reintentos de operaciones ya registradas conservan sus recibos. El ajuste se prepara sobre `77f38310dfc9`, sin migración de base de datos.

Pasaron 551 pruebas de dominio y aplicación, 68 de componentes, 24 de navegador con API simulada y 114 de API en SQL Server 2022 aislado. En móvil se verificó el bloqueo tras cancelar la salida, la habilitación al confirmarla y el bloqueo al cambiar a otra vuelta sin iniciar. Las tres pruebas C2 de navegador con API real pasaron y la consulta independiente a SQL Server verificó 20 kg entregados, 30 kg pendientes, 5 kg bajo custodia y 25 kg disponibles para otra vuelta.

## 2 de diciembre de 2026 — Entrega por cliente y ubicaciones

Mi reparto enfoca las paradas pendientes al iniciar el recorrido. El catálogo registra varios enlaces de Google Maps por cliente y el chofer abre el destino desde su parada. La confirmación de todas las partidas reutiliza las validaciones de existencias y cambios del pedido. Registra un motivo si hay diferencias y toma un único importe por parada para contraentrega.

El candidato agrega una migración a la ficha existente, conserva los enlaces previos y mantiene el historial de instrucciones. Las pruebas cubren el rechazo de una partida obsoleta con reversión de todo el registro, el reintento sin duplicar efectivo, la autorización por vuelta y la visibilidad del enlace con cero, uno o varios destinos. [Estado de la entrega](ESTADO.md#entrega-y-cobranza-por-parada).

## 30 de noviembre de 2026 — Conteo y carga por cliente en Mi reparto

En `/reparto`, las partidas seleccionadas de un cliente se registran en orden, mediante los comandos vigentes. Las partidas desmarcadas siguen pendientes. Se refresca la versión de la vuelta antes del siguiente conteo planeado. Una respuesta incierta detiene el grupo y conserva la referencia de la partida en curso. El operador recupera esa partida antes de continuar con las demás. El detalle desplegable conserva las cantidades por etapa y permite ajustar una partida con motivo o reconocer un cambio de pedido.

Cambio Angular sobre `bc3e6a3`, con contratos API y esquema SQL vigentes. Compilación de producción y 68 pruebas de componentes correctas. Pruebas de navegador con datos sintéticos y API simulada. Ejecución C2 con API y SQL Server reales pendiente. Candidato local, pendiente de integración e instalación.

## 22 de noviembre de 2026 — Cobranza v2 instalada

El usuario ejecutó la revisión v2 y compartió `updated/completed`, fuente de aplicación CCC, releases API/frontend `collections-ccc419330104`, historia 22 con `AddDeliveryCollections` y los cuatro hashes de DLL exactos del payload. El reporte verifica salud, esquema, frontend y respaldo COPY_ONLY, preservación de entorno, columnas/tablas previas, permisos SQL, conteos, seguridad y autenticación. `database_automatically_restored=false`, `secret_values_printed=false`, `recovery_pending=false`. La instalación se acredita por el reporte del usuario; no hubo SSH independiente ni captura de pagos o recepciones desde este entorno. La aceptación funcional sigue con el usuario. [Evidencia instalada](../validation/2026-11-22-cobranza-installed.md).

## 22 de noviembre de 2026 — Inspección de preservación con permisos directos vacíos

El usuario ejecuta el paquete CCC: preflight correcto, fallo `database_preservation_metadata_invalid` en `stop-service`, sin migración ni restauración automática de base; salud anterior restablecida y `recovery_pending=false`. La reproducción con SQL Server 2022 y el transporte real sqlcmd/ODBC acredita que un `FOR JSON` escalar vacío produce NULL y se omite `user_permissions_hash`. Las dos pruebas nativas anteriores comparaban snapshots igualmente incompletos sin invocar el guard completo; esa cobertura era insuficiente.

Se normalizan las tres colecciones de seguridad vacías a `N'[]'` antes de calcular SHA256 y se comparte el guard estricto de diez campos entre inspección, comparación y pruebas. Pasan cuatro casos SQL reales, incluidas tablas de usuarios/asignaciones vacías, y la ruta nativa acepta v2 donde CCC reproduce el error. Python suma 675 casos con cuatro omisiones históricas y cero fallos. El reempaquetador fija el ZIP y payload originales y comprueba que aplicación, SQL y recursos sigan intactos. [Entrega v2](../validation/2026-11-22-cobranza-metadata-v2.md).

## 22 de noviembre de 2026 — Recuperación después de exponer la API de cobranza

La revisión final reproduce un caso en el que la API nueva registra auditoría y actualiza el usuario antes de fallar la comprobación de salud. Comparar después esos datos con el snapshot anterior podía bloquear el reintento. El instalador nuevo guarda antes de activar una evidencia privada de preservación completa, vinculada a fuente, payload, snapshot e historia. Con evidencia válida la recuperación comprueba estructura/permisos SQL y conserva los datos legítimos; sin evidencia válida no omite comprobaciones. No repite DDL ni restaura la base. Las 32 regresiones nuevas pasan y Python total suma 664 casos, cuatro omisiones históricas. No cambia el backend, frontend ni SQL de cobranza.

## 22 de noviembre de 2026 — Integración autorizada y paquete de cobranza

El usuario autoriza main y despliegue. Se abre PR #12 y se añade instalador propio sobre `machine-workspace-0d64f5bd2aef`, 21→22, con bases y hashes fijados, respaldo COPY_ONLY/CHECKSUM verificado, marcador durable y recuperación hacia delante. Se preservan tablas previas, conteos, índices, permisos SQL, filas de seguridad existentes y hashes de usuarios/asignaciones; sólo se admiten los anexos de seguridad previstos. El reporte final consulta las 22 migraciones y hashes de DLL activas, en lugar del preflight anterior.

Pasan 27 controles nuevos Python de instalador/payload/WSL y dos casos SQL Server reales de consultas nativas con Mostrador canónico y personalizado. Python total 659, cuatro omisiones históricas y cero fallos. La conexión SSH directa al VPS devuelve Network is unreachable; la ejecución de destino se entrega por WSL y no se afirma instalada sin el reporte. [Contrato de instalación](../validation/2026-11-22-cobranza-despliegue.md).

## 22 de noviembre de 2026 — Cobranza en reparto y recepción en Mostrador

Se implementa localmente el registro de cobros al entregar pedidos `cash_on_delivery`, ticket del pedido completo del día, adeudos y saldo a favor. El usuario aclara que los abonos cubren primero el ticket del día y después adeudos anteriores. Cinco tablas conservan cargos, valoración de precios pendientes, pagos, recepciones y su aplicación al efectivo. Se integra el registro financiero con el recibo transaccional de entrega, correcciones explícitas de pedidos y resolución de precios, sin convertir entregas históricas desconocidas en deudas.

Se agregan permisos separados, recepción en Caja con chofer/receptor/hora/diferencia, adeudos por cliente y recuperación de comandos monetarios. Pasan 547 pruebas .NET y 108 SQL Server reales. La actualización 21→22 conserva el rol personalizado, rechaza identificadores ambiguos y verifica los permisos DML de inserción del login de aplicación. Angular compila; pasan 68 componentes, nueve casos nuevos de navegador, 241 generales, ocho de Máquina, ocho guardas C2 y 632 casos Python (cuatro omisiones históricas). [Evidencia y límites](../validation/2026-11-22-cobranza.md). No se publica ni despliega esta cobranza con la autorización anterior limitada al incremento de Máquina.

## 22 de noviembre de 2026 — Instalación de Responsable de Máquina confirmada

El usuario compartió el reporte del instalador para la fuente `0d64f5bd2aefbd9e5db6dd57080cc0c949ec0c53`, integrada a `main` mediante PR #11. El resultado fue `updated/completed`, con 21 migraciones y API/frontend `machine-workspace-0d64f5bd2aef`. Se reportaron `schema_verified=true`, `health_verified=true`, `frontend_verified=true` y `recovery_pending=false`. Esta evidencia confirma la instalación operativa del rol, la vista y el equipo de Máquina. La aceptación funcional de cuentas, captura y plantilla sigue pendiente con el usuario.

El trabajo nuevo de cobranza se inicia después de esta base instalada. Sus cambios requieren pruebas y una instalación propia.

## 21 de noviembre de 2026 — Integración y paquete de Responsable de Máquina

El usuario autorizó main y despliegue, incluyendo el rol. Se publicó el PR #11 y el candidato inicial pasó los trabajos remotos de backend, SQL Server con HTTP, C2 y smoke Production en la ejecución 44923736526. La revisión amplía los avisos de Operación y conserva capturas simultáneas por UUID en el navegador. La ejecución 44924364512 detectó una carrera del host de pruebas de validación de configuración de login. Se comprueba ahora ValidateOnStart con un IHost real, conservando el requisito OptionsValidationException y evitando que la disposición del WebApplicationFactory lo oculte. Localmente pasaron 21 pruebas focales .NET, 56 de componentes, 8 de navegador y 19 de instalación. El SQL 20→21 coincide con el modelo.

Se agrega instalador propio con inventario de lectura, verificación de base, respaldo SQL verificado y recuperación hacia delante. El transporte SSH al VPS está bloqueado desde este entorno por falta de ruta TCP. La salud pública devuelve ok. La instalación operativa se completará con el paquete desde WSL y su reporte verificable.

## 17 de noviembre de 2026 — Responsable de Máquina

Se integra `/admin/maquina` con el modelo de lotes y partidas, el rol de sistema y la asignación explícita de máquinas. Se agrega bitácora de liberaciones y custodia, equipo fijo y movimientos de jornada. [Contrato y validación](RESPONSABLE-DE-MAQUINA.md).

## 14 de noviembre de 2026 — Vista compacta de Mi reparto

La vista del repartidor agrupa por cliente y conserva cada pedido y partida en el detalle. Los filtros muestran clientes pendientes en la etapa y conservan la selección después de guardar. Se reutilizaron los diálogos de conteo, carga, entrega y devolución. La gestión administrativa continúa con el recorrido por pedido.

Se actualizaron las pruebas de navegador de la vista y el escenario C2 de entrega parcial para pasar por las tres etapas. Compilación de producción, tipado E2E, 49 pruebas de componentes y 240 casos de Chromium con API simulada correctos. Se verificó además la apertura directa para una partida planeada y el desglose de kg y piezas. La ejecución de C2 con API y SQL Server reales queda pendiente en WSL.

## 14 de noviembre de 2026 — Ticket diario

El libro de cobranza tiene dos formatos de ticket y tablas `Ticket1` y `Ticket2` en `Listado`. El adeudo del ticket se obtiene de las hojas diarias y el corte semanal presenta sus propios saldos. Para el ticket en PRODIMT se reutilizan las partidas e importes del pedido y se acepta un adeudo verificado sólo para la impresión actual. El logo proviene del libro. El QR queda pendiente de confirmar su destino.

Compilación de producción y TypeScript E2E correctos. Pasaron 51 pruebas de componentes y 15 casos de navegador con API simulada, incluido Mostrador. Se comprobó una página por ticket en los PDF de 58 y 80 mm. Falta validar el acceso de la cuenta operativa y la impresión física. Candidato local, sin publicación.

## 13 de noviembre de 2026 — Validación de reparto en WSL

El candidato `df79c83` pasó los 43 casos HTTP con SQL Server. Playwright con la API real pasó dos de tres casos y la limpieza quedó verificada. El recorrido de entrega parcial pulsó «Registrar conteo» después de solicitar una recarga de reparto y no encontró el diálogo. Durante la recarga, la pantalla conserva las paradas anteriores y el editor bloquea la apertura. La prueba ahora espera el HTTP 200 de la fecha solicitada y la habilitación de «Consultar reparto» antes de abrir el conteo. Se conserva la comprobación de 25 kg y queda pendiente validar el nuevo commit en WSL.

## 8 de noviembre de 2026 — Primera vuelta automática

Se conectó la preparación de la primera vuelta con las altas de pedidos, el portal, la aceptación administrativa y las importaciones. El pedido se confirma primero. Si falta una ruta o un chofer habilitado, el pedido queda disponible para Producción según su estado y la preparación se puede reintentar desde Reparto. El conteo convierte la parada planeada en una asignación transaccional. El caso de 20 kg contados y cargados por 12 deja 8 kg disponibles para una segunda vuelta explícita.

El responsable de reparto puede registrar una suplencia con motivo para la ruta y fecha. El registro de salida fija el límite para incorporar paradas nuevas. La migración 20 agrega los datos operativos y las pruebas de C2 verifican el permiso efectivo de la tabla de suplencias. Se agregó cobertura para el reintento de preparación, la propiedad de la vuelta, el conteo parcial y la fecha automática de Mostrador.

Validación local con 515 pruebas .NET, 49 de componentes Angular, compilación de producción y tipado E2E. El modelo de EF coincide con la migración y se generó el SQL idempotente 19→20. Compilaron las suites SQL Server y C2. La ejecución con SQL Server y la aceptación en navegador quedan para WSL. Chromium se detuvo al iniciar en este entorno por la restricción de sockets Unix.

La ejecución WSL de `7d09e565` aprobó los 240 casos de C1 con API simulada y 42 de 43 casos HTTP con SQL Server. C2 verificó la limpieza. En `actor_isolation`, la prueba comparaba el código sintético con el código normalizado de la vuelta distinguiendo mayúsculas y minúsculas. La comparación se corrigió en la prueba y queda pendiente repetir C2 en el nuevo candidato.

## 7 de noviembre de 2026 — C2, gate WSL completo correcto

Se abrió el intento más reciente del usuario, `20261107T014943Z`, fuente
`4867c0be…`: F13 43/43 y F14 2/3. Primer fallo en `browser.log`: GET reparto
200 esperado/403 recibido. El helper confundía el botón Salir de la sesión de
cliente con el final del login administrativo. Se espera POST200 y salida del
formulario; no se cambia autorización ni aplicación. El runner muestra causa/ruta
y elimina contraseñas sintéticas de diagnósticos, incluido Markdown.

Fuente corregida probada **`5e7d8e836f0951aefc613e0363d740b26ec59153`**,
HEAD limpio antes/después, Node24.22.2/.NET10.0.114/Docker Linux/SQL2022:
**F13 43/43 y F14 3/3**, SQL independiente correcto, cero omisiones/inestables/
retries. Dos bases UUID y contenedor propio eliminados, `cleanupVerified=true`,
`recoveryPending=false`; hashes correctos y archivos privados ausentes. Seis
guardas Python y typecheck correctos. Elevación autorizada resolvió el acceso al
socket Docker desde Codex. [Reportes y diagnóstico](../validation/2026-11-07-c2-wsl.md).
Documentación posterior separada del SHA probado; entrega local sin push ni VPS.
CI remoto, análisis global y aceptación humana pendientes. Graphify no disponible.

Los apartados siguientes conservan sus fechas y resultados anteriores.

C2, 4–5 de noviembre: entrega sólo tests/runners/CI/docs sobre R5 instalado.
43 escenarios HTTP/SQL y tres navegador real compilados/colectados; ejecución
pendiente por Docker/SQL Server ausentes. Ocho guardas .NET y cinco Python
pasan; typecheck y Angular pasan. CI remoto y aceptación humana pendientes.
[Detalle y límites](../corrections/C2.md). Producción conserva C1 R5; sin push.

## 4 de noviembre de 2026 — C2

Inicio C2: HEAD limpio R5 fdb81ea2 comprobado, rama codex/consolidacion-c2 creada. Log local C1 cotejado con el reporte posterior del usuario: instalado/19/1111, aceptación humana pendiente. graphify y graphify-out no disponibles; no se regeneró un grafo inexistente.

## 4 de noviembre de 2026 — C1 R3, nueve fallos diagnosticados y corregidos

El usuario ejecutó los 240 casos de R2 `e9ef18b73e534602df41a1df0fc221586a715e74`: 231 correctos, nueve fallidos, cero omitidos y cero inestables. El wrapper terminó antes de SCP/SSH; I23 con 18 migraciones sigue siendo la instalación confirmada. Se conserva `Texto pegado(3).txt` y el historial R1/R2.

Cuatro fallos de revisión revelaron un mock sin GET de aviso y un defecto real: ese error auxiliar ocultaba la cola después de guardar la decisión. Se aísla el error visible con reintento exclusivo de GET, se conserva un único POST y se protegen generaciones, fecha, destrucción y bloqueo de decisiones. Cinco nuevas regresiones elevan los componentes a 47/47; cuatro de cinco fallan contra la versión anterior y otra contraprueba reproduce el bloqueo retenido al cambiar fecha.

Cuatro fallos de reparto se corrigen mediante cinco selectores `combobox` de nombre exacto, incluido uno latente, sin alterar producto, ARIA, assertions o tiempos. El noveno fallo reproduce desbordamiento real de configuración I08: 797 px en WSL y 809 en reproducción local frente a máximo 769. Dos ajustes de espaciado de escritorio dejan el documento en 768 px y el borde principal en 765.03125 px; se conservan fuentes, contenido y Tokens. Acciones y siete casillas se comprueban completas dentro del viewport; métricas/capturas internas no se incorporan al repositorio.

Validación R3: 8/8 navegador focal de revisión/reparto y 8/8 de calendario/configuración, cubriendo los nueve fallos originales; cero omisiones. Tipado E2E correcto. Python: 585 casos, 581 correctos, cuatro omisiones históricas y cero fallos. Backend y SQL sin cambios. El build y la suite canónica de 240 del commit final limpio quedan pendientes de la ejecución posterior al commit.

El constructor acepta evidencia aprobada completa del mismo commit y la adjunta como `BROWSER_C1_VALIDACION.json` y `.md` al ZIP exterior, sin referencia circular ni sustitución del gate WSL/instalador. No se declara 240/240 antes de comprobarlo. Sin despliegue ni publicación GitHub. [Evidencia R3 y siguiente paso](../validation/2026-11-04-c1-browser-r3.md).

## C1 — Correcciones autorizadas y regresiones (3 de noviembre de 2026)

El usuario pidió comenzar las correcciones y documentar cada hallazgo atendido.
Se incorporó el cierre I23 posterior a la auditoría: aplicación aa802, herramientas
8621e964, 18 migraciones, `updated/completed`; F03 resuelto por reporte del usuario.

C1 implementa recuperación durable de producción y semántica aditiva de 409,
límite de login, contexto de historial/detalle editable, preservación de borradores
de horarios, límites de notas, columna de auditoría ampliada y fecha de revisión.
NoOrder legado y los controles de pruebas avanzan parcialmente sin romper contratos.
Cada cambio, prueba y límite consta en [C1](../corrections/C1.md). Las contrapruebas
reproducen los defectos de referencia; no se sustituyen por tests que copian el código.

Pase integrado: .NET 499/499, Node/Angular sin DOM 42/42, Python 529 correctas y
cuatro omisiones de 533; build Angular y typecheck completos correctos. Chromium
no inicia por EPERM; SQL Server nativo no está disponible. Migración aditiva
`20261104041928_ExpandAuditMetadata` preparada; exige gate nuevo 18→19 y paquete
C1, no el instalador I23. No se desplegó ni se tocaron datos/cuentas/claves reales.
Fuentes por bundle autosuficiente, sin publicación GitHub.


## I23 instalado — 3 de noviembre de 2026

El reporte del usuario confirma instalador nativo v3 `updated/completed`, migraciones17→18, tres pruebas EF/HTTP correctas y SQL exacto con rollback, reaplicación, permisos y limpieza verificados. Snapshot y respaldo SQL verificado reportados; servicio reiniciado, salud y frontend correctos; `recovery_pending=false`. Conteos, precios, tokens, clave efectiva, permisos y reparto conservados conforme los controles del instalador. Sin cambio de contraseña, rotación de clave, revocación de tokens ni restauración automática SQL.

Aplicación instalada `aa802e210d15c70784f79dea2580709166b843c7`, ambos releases `ordering-schedules-i23-aa802e210d15`; corrector de herramientas8621e964 sobre el payload ya construido. Evidencia y resumen JSON en `docs/validation/2026-11-03-schedules-installed.{md,json}`. Este cierre sustituye los pendientes históricos de compilación/SQL/despliegue que siguen abajo; no se hizo verificación SSH independiente ni aceptación de navegador desde este agente.

No repetir instaladores. Siguiente: Ctrl+F5 con capturas resueltas, revisar `/admin/horarios` y `/admin/pendientes` y comprobar continuidad de Reparto. La aceptación visual y operativa permanece pendiente; no se operaron datos reales ni se enviaron mensajes. Este cierre sólo documenta el resultado, con fuente por bundle autosuficiente y publicación GitHub todavía pendiente por separado.

## I23 — Corrector SQL nativo v3 sobre el payload ya construido

El usuario confirmó transferencia correcta e inspección planned/completed, salud y base17 exacta. La aplicación se detuvo antes de snapshot/stage/stop en isolated-exact-sql-validation con validation_expected_rollback_not_observed. Antes pasaron las tres pruebas EF/HTTP portátiles y su limpieza. changes_made, database_migrations_run, migrations_may_have_changed y service_restarted=false. No se confirma I23 desplegado.

El registro anterior no conserva el número SQL original: no permite atribuir la causa exacta a SQL207, permisos o transporte. La revisión detectó que el normalizador compilaba cinco instrucciones DDL/historial juntas, incluida la comprobación de una columna recién añadida. Se ejecutan ahora por separado, sin cambiar textos, orden, guarda ni transacción. El ensayo exige THROW51023 con marcador único, inspecciona stdout y stderr y rechaza otros errores; después verifica reversión real de historial/esquema/huellas. Se agregan números SQL y fase al JSON, sin mensajes privados.

El nuevo helper se carga en memoria desde una copia revisada sólo si coincide el hash del helper anterior364e0fa2 o el actualff305043. No se reescribe el ZIP. Exportación pequeña para fuente binaria aa802e2 y payload f56edb2c: no recompilar ni volver a transferir18MB. El corrector repite todos los controles previos y respaldo verificado antes de operar. Las guardas del rol personalizado, claves, tokens, producción/reparto y recuperación permanecen.

Validación local: Python533 (529 correctas/cuatro omitidas), incluidas18 regresiones focalizadas; comparación exacta de las cinco instrucciones, un único BEGIN/COMMIT, detección51023 por ambos streams, rechazo de207/éxito sin error, overlay por SHA y limpieza. No hay SQL Server, SDK o SSH disponibles aquí. El ensayo real del SQL corregido sigue siendo obligatorio en el VPS. Evidencia en docs/validation/2026-11-03-schedules-sql-correction.md; fuente por bundle autosuficiente, sin publicación GitHub.


## 2026-11-03 - Auditoría profunda y reconciliación documental

Base de fuentes aa802e210d15c70784f79dea2580709166b843c7 (I23 preparado con RF1); instalado confirmado I22+RF1 y última historia reportada17. Se incorporó el reporte RF1 updated/completed y se distinguió el bloqueo SQL aislado posterior de I23. Comprobación pública actual de índice RF1 y salud correcta. Auditoría de seis áreas,24 hallazgos:22 acciones propuestas y dos contradicciones documentales corregidas. No se modificó aplicación, SQL, permisos o datos productivos ni se publicó GitHub. Resultados exactos y límites en [validación](../audits/2026-11-03/VALIDACION.md); siguiente prioridad [plan de consolidación](PLAN-CONSOLIDACION.md).

El contenido siguiente conserva intentos y resultados históricos. Sus pendientes corresponden a cada fecha, no sustituyen el estado vigente.

## I23 revisión 3 — Fechas controladas en las pruebas de autorización

El usuario aportó Texto pegado.txt: revisión2/add27bf2 y fuente286b8ac verificados; Python528,525 correctas/tres omitidas; restore y compilación .NET10 correctos; dominio5/5; aplicación445,442 correctas/tres fallidas409. Se detuvo en pruebas-backend antes de EF, paquete nativo, SCP/SSH y cambios de producción. El registro no acredita despliegue ni ejecución SQL operativa.

Las tres pruebas fallidas (auditoría, detalle y revisión concurrente) creaban su pedido mediante /submit y dependían del reloj real. La regla nueva del servicio devuelve409 para hoy cuando el día de negocio es martes o ya pasó18:00. Se fija sólo el reloj de CustomerOrderService en esas tres fixtures a lunes2-nov09:00 CDMX; JWT, autenticación y validación de sesión conservan su reloj real. No se toca el servicio productivo ni sus restricciones.

Se añaden cinco casos HTTP para lunes09:00,17:59:59,18:00, martes09:00 y miércoles09:00, con expectativas200/409 y validación del mensaje mediante JSON. La factory compartida conserva constructor/configuración; la sustitución de servicio es local a cada fixture derivada.

Comprobado aquí: Python528,524 correctas/cuatro omitidas con umask077; diferencias productivas src/ y árbol frontend vacías respecto a286b8ac. No se dispone de SDK .NET ni ruta SSH; las tres correcciones y los cinco casos nuevos no se presentan como ejecutados. El runner mantiene todas las pruebas, guardas, umask077 y validación EF/SQL antes de desplegar. Fuente/frontend/payload con hashes; reemplazar ZIP por revisión3 y compartir salida. La web integrada validada de revisión2 se conserva sin recompilar.

## I23 revisión 2 — Pruebas portables bajo umask077 y RF1 conservado

El usuario ejecutó la entrega inicial: SHA correcto y fuente10c419c recuperada; se detuvo en pruebas-python antes de restaurar/compilar/copiar/SSH. Se reprodujeron exactamente dos fallos y un error en test_resume_native.py al usar el umask077 del runner. mkdir(mode0755) estaba sujeto a la máscara y construía fixtures0700. Se fijan explícitamente los modos de los directorios sintéticos terminados; no cambia ni se relaja el verificador de producción y el runner conserva umask077.

Se recuperó el bundle RF1 actual426c360e y se integró su frontend para conservar acceso/guía/resumen de preparación y fecha. I23v2 admite sólo backend delivery-0cfe3ef511d8 con frontend I22 o delivery-flow-426c360e1365, siempre17 identidades exactas; añade sólo horarios18. No se afirma instalación RF1 por el directorio del prompt del usuario.

Validación: la suite508 original corregida pasa con umask022 y077; tras integrar RF1, suite528 (524 correctas/cuatro omitidas) y Angular de producción correctos. Nueva prueba de las dos parejas exactas y rechazo de RF1 desconocido. SDK .NET y SSH siguen ausentes aquí: backend, EF/SQL real y despliegue continúan como condiciones a ejecutar desde WSL/VPS. Conservar salida/ para reintentos; descargar el ZIP actualizado con su nuevo SHA. No repetir I22/RF1 ni cambiar permisos de carpetas reales para resolver este error.

## 2026-11-03 — I23: integrar horarios sobre Reparto I22 instalado

Autorización del usuario: continuar implementación/despliegue. Se identifica colisión de numeración entre paquetes paralelos I22. Se integran las fuentes y el modelo EF; instalador nuevo sólo sobre release delivery-0cfe3ef511d8 e historial17 exacto, delta de horarios18, preservación completa de seguridad y reparto. Sin reescribir migraciones históricas ni publicar GitHub.

Web compilada; Python508 (504 correctas, cuatro omitidas). SDK/backend y ejecución SQL reales pendientes; Chromium bloqueado al iniciar y SSH sin ruta. Runner WSL compila/prueba/coherencia EF antes de generar/copiar paquete; pruebas SQL/HTTP aisladas antes de mutaciones operativas y respaldo verificado antes de DDL. Se conserva bundle autosuficiente y frontend compilado, con continuidad en CONTINUAR.md. No afirmar despliegue I23 hasta recibir su JSON.

## RF1 — Integración Pedidos/Reparto validada localmente

El usuario ya capturó pedidos y pide completar el acceso al flujo. La captura muestra ocho por revisar, quince NoOrder y ninguno registrado/aceptado; además no aparece reparto en la navegación de esa cuenta. Se implementó acceso visible para personal: gestión, reparto propio o guía autenticada según permisos efectivos; resumen y enlaces con fecha desde Pedidos; revisión con fecha; lista de preparación y mensajes accionables en gestión. Ninguna lectura crea rutas, vueltas, reservas o entregas, ni aprueba pedidos o concede roles.

RF1 cambia sólo frontend sobre I22 exacto `delivery-0cfe3ef511d8`. La consulta pública del índice coincidió con el payload I22; salud/BD200 y cuatro endpoints protegidos401. No mezclar con I23 Horarios/Confirmación del trabajo paralelo: una base cambiada debe bloquearse y requiere integración común. No se reejecuta la migración17. Build Angular correcto (494.67kB inicial); 90 pruebas Python de reparto correctas, incluidas20 RF1. Once nuevas pruebas E2E más once existentes se colectaron y tiparon; el intento anterior de20 casos abortó al iniciar Chromium por socket EPERM antes de ejecutar assertions. No hay validación visual ejecutada. Se protege la corrección abierta ante navegación, conservando salida de sesión explícita. Ver `docs/proyecto/INCREMENTO-22-RF1.md` y evidencia RF1.

Se prepara `PRODIMT_Reparto_Flujo_RF1.zip`, con instalador exclusivo del frontend, pines exactos, snapshot privado y activación/reversión atómica; sin SQL o reinicio de la API. Las fuentes continúan en el bundle autosuficiente existente, sin publicar GitHub. La instalación RF1 y la aceptación real siguen pendientes del reporte del usuario.

## I22 instalado — Migración 17, salud y repetición verificadas

El usuario reporta v4 updated/completed: migraciones 16→17, pruebas SQL/HTTP 3/3 y SQL exacto con fixture legacy correctos (esquema/permisos/rollback/replay/limpieza), respaldo verificado, aplicación reiniciada, health_verified=true, frontend_verified=true y recovery_pending=false. Backend y frontend activos delivery-0cfe3ef511d8; fuente compilada 0cfe3ef511d80e4af032a3e64abd97391e86df08. Datos/precios/cuentas/permisos/producción/reparto/tokens/clave conservados conforme los controles del instalador. No restauración automática de SQL ni cambio de contraseña.

El usuario repitió después lectura y --apply: ambos already_current/completed, historia exacta 17 incluyendo AddDeliveryOperations, salud/frontend/clave/tokens verificados, sin cambios, migración ni reinicio. La instalación está confirmada por esos reportes del usuario, no por SSH desde este agente. Comprobación HTTPS independiente de /health/db devolvió ok/reachable. No repetir instaladores para validar la UI.

Siguiente: Ctrl+F5; Seguridad→Usuarios→Editar chofer→Roles del usuario→Repartidor - Camioneta (sistema)→Guardar usuario. El rol personalizado anterior y sus accesos se conservan; permisos aditivos, sin asignación automática al rol nuevo. Reparto→Nueva ruta con código del cliente y chofer habitual; elegir fecha del pedido, guardar Ubicación/Maps, crear Nueva vuelta y asignar cantidades por partida. Iniciar como chofer en Mi reparto y registrar cantidades reales, notas y consultar Bitácora. Caso de referencia 50/25/20: 30 pendientes al pedido y 5 bajo custodia; no equivale a una prueba de entrega realizada. La aceptación visual/operativa sigue pendiente; no se operaron clientes, usuarios o rutas reales desde el agente. Ver docs/validation/2026-11-03-driver-van-installed.md.

La continuidad de herramientas v4 está en e1130a5ed31ec51573e20639df1e7f93137e960d; el bundle posterior añade esta evidencia, sin cambiar aplicación/payload/instalador. La publicación GitHub conserva su antecedente pendiente.

## I22 revisión 4 — Preservar el rol personalizado y evitar la colisión

Diagnóstico real recibido: existe un rol activo no sistema llamado Repartidor - Camioneta, con ID distinto al canónico, dos grants y una asignación. No existe el ID canónico ni ninguna de las tres claves/IDs nuevos de reparto. Historia16 y salud correctas. La colisión del nombre del rol queda confirmada; no es un conflicto de permisos ni falta de tablas.

La revisión 4 conserva íntegros rol, permisos y usuario existentes. El nuevo rol canónico se llama `Repartidor - Camioneta (sistema)` y recibe sólo consulta/operación propias; no asigna usuarios automáticamente. El instalador adapta únicamente el literal del nombre en el INSERT del rol, con layout/identidad exactos, y mantiene payload `fb0485190d68285cc121603a3b946a19fb9c6a8a5f6e0da77ddfdcd5d079fb2d`, aplicación `0cfe3ef511d80e4af032a3e64abd97391e86df08`, estructura SQL y binarios sin cambios.

Se comprueban colisiones del ID/nombre canónico y tres IDs/claves en lectura antes de stage/stop, bajo administrador y antes del DDL. La validación SQL aislada incorpora una fixture ficticia con el nombre legacy, dos grants y un usuario antes de fingerprints/rollback/repetición; sólo en su base ProdimtI22Validation_UUID. El helper antiguo se adapta bajo SHA y anclas exactas al hook opcional; ningún dato de prueba entra a producción. Se fortalece el fingerprint para incluir cualquier grant nuevo accidental a roles ajenos al Administrador y canónico. Se verifican nombre canónico y ausencia de asignación automática al instalar; futuras asignaciones legítimas no bloquean already_current.

Validación local: 70 pruebas Python focalizadas correctas, 17 nuevas. Artefactos/cargador/overlays y payload original verificados; SQL real con esta fixture se ejecutará en el VPS antes de cambios.

Entrega: instalador v4 pequeño, reutilizando el payload ya copiado; pruebas aisladas y respaldo siguen antes de la migración. Instalación/aceptación pendientes del reporte del VPS. Tras instalar, Administración debe asignar el nuevo rol del sistema al chofer elegido; el rol personalizado anterior conserva sus accesos. Ver docs/validation/2026-11-03-driver-van-role-preservation.md. Sin publicación GitHub; preservar en bundle.

## I22 — Migración detenida por 2601; versión anterior recuperada

El usuario ejecutó v3 de SHA `1c5dec8f3bd590f109ce76a6fb356af33b6e5eca78209fd2d2a62f7528cf5806`. La lectura terminó planned/completed con las 16 migraciones y salud correctas. En --apply PASARON las tres pruebas SQL/HTTP portátiles y la validación del SQL exacto (esquema estricto, permisos DML, rollback, repetición y limpieza). También se verificó el respaldo SQL. Esto sustituye el pendiente de ejecución SQL de las secciones históricas; no acredita instalación de I22.

La aplicación del DDL/seed en producción falló con SQL2601. El rollback registró primero parada y luego restauró enlaces, inició la aplicación anterior y verificó su salud: previous_health_verified=true, recovery_pending=false. No confundir rollback_service_stopped=true con servicio detenido al terminar. No hubo activación I22, cambio de contraseñas, clave o tokens, ni restauración automática de SQL. /health/db respondió independientemente ok/reachable durante este análisis.

2601 indica colisión en índice único. Por el SQL de esta migración los candidatos son SecurityRoles.Name (Repartidor - Camioneta) o SecurityPermissions.Key (tres delivery.*). I18 permite crear esos nombres/claves con otros IDs; los datos personalizados no estaban en el baseline limpio de validación. Aún falta confirmar el índice y registro específicos. No borrar, adoptar, renombrar ni reasignar roles/permisos para liberar nombres sin el diagnóstico.

Se prepara `PRODIMT_Diagnostico_Semillas_I22.py`, sólo SELECT agregado de las cuatro semillas conocidas, con comparación SQL bajo la collation real, pines v3 verificados y credenciales DML existentes. No solicita SQL administrativo ni ejecuta apply/rollback/stage/migración/reinicio. Obtiene coincidencias de ID y nombre/clave, estados y cantidades de asignaciones sin imprimir usuarios ni GUIDs desconocidos. Siguiente paso: recibir su JSON y preparar la corrección concreta; no reintentar --apply a ciegas. Pasaron las 53 pruebas focalizadas (47 anteriores + seis del diagnóstico), con transporte SQL simulado, salida limitada y pines/bloqueo conservados. Ver `docs/validation/2026-11-03-driver-van-seed-collision.md`. La publicación GitHub sigue pendiente; conservar fuentes en el bundle.

## I22 revisión 3 — Consulta de esquema con listas vacías explícitas

El usuario ejecutó el diagnóstico con los pines v2 verificados. Observó exactamente un objeto vacío `{}`: ninguna de las cinco secciones estaba presente, mientras el contrato previo a la migración exigía cinco listas vacías. `preflight` conservó `delivery_schema_unexpected`, sin cambios ni servicio alterado. El origen de los NULL de la consulta es inferido, no demostrado por el resumen; la omisión de secciones sí está observada.

Se corrigen las cinco subconsultas a `JSON_QUERY(COALESCE((SELECT ... FOR JSON PATH),N'[]'))`. No se acepta `{}` en Python ni se relajan los contratos. El instalador revisión 3 adapta únicamente la consulta del helper antiguo verificado y cubre lectura DML, comprobación administrativa estricta y validación SQL aislada. Reutiliza aplicación `0cfe3ef511d80e4af032a3e64abd97391e86df08` y payload `fb0485190d68285cc121603a3b946a19fb9c6a8a5f6e0da77ddfdcd5d079fb2d`, sin recompilar ni cambiar DDL, permisos, runner, cuentas o datos. Las guardas, prueba SQL previa, respaldo y recuperación permanecen.

Validación local: 48 pruebas Python focalizadas correctas, incluidas siete regresiones de formato, preflight, allowlist y validación aislada. No se afirma ejecución SQL real ni instalación.

Entrega mínima: `PRODIMT_Instalar_I22_v3.py` para lectura y después aplicación mediante el payload ya copiado. El ZIP operativo se actualiza para futuras descargas conservando el payload exacto; el bundle de fuentes guarda la continuación sin publicar GitHub. No declarar instalación hasta obtener el reporte del VPS. Ver `docs/validation/2026-11-03-driver-van-schema-preflight.md`.

## I22 — Preflight detenido; diagnóstico de esquema (3 de noviembre)

El usuario ejecutó el ZIP revisión 2 de SHA256 `5fbf124e49a5b7ea422cc333a0a044b554726f75dec18a7ea8929b51c289ba92`. El instalador devolvió `failed`, `phase=read-only-preflight`, `issue=delivery_schema_unexpected`, con cambios, migración y reinicio en false. El `&&` impidió ejecutar `--apply`. No declarar instalación ni inferir una caída por `health_verified=false`: ese chequeo ocurre después del contrato de esquema que falló.

Se recuperaron desde los paquetes guardados la fuente exacta `0cfe3ef511d80e4af032a3e64abd97391e86df08` y el payload `fb0485190d68285cc121603a3b946a19fb9c6a8a5f6e0da77ddfdcd5d079fb2d`. No se detectó una causa determinista en la comparación de las cinco listas vacías. El resultado recibido no distingue objetos existentes, metadatos incompletos y formato inesperado.

Se prepara `PRODIMT_Diagnostico_Reparto_I22.py`: verifica los pines de los archivos ya copiados al VPS y ejecuta sólo el preflight existente, preservando el resultado de la comparación. Reporta tipos y conteos acotados, sin credenciales, pedidos, definiciones SQL ni valores desconocidos. No llama apply, rollback, migración, consultas administrativas o reinicio. Mantener el ZIP/payload y las guardas originales; el siguiente paso es obtener el JSON del diagnóstico antes de diseñar la corrección. Pasaron las 40 pruebas focalizadas (33 existentes + siete del diagnóstico), con composición real y transporte de lectura simulado, pines alterados, bloqueo y canarios. Ver `docs/validation/2026-11-03-driver-van-schema-preflight.md`. La publicación GitHub conserva su antecedente pendiente; guardar la continuación en el bundle de fuentes.

## I22 revisión 2 — Despliegue autorizado y validación previa automática

El usuario autoriza desplegar para validar. La instalación exige dos validaciones antes de snapshot, staging, marcador o parada: tres pruebas SQL/HTTP de reparto en una base UUID y la migración exacta 16→17 con permisos, esquema, rollback y repetición en otra base UUID. Usa runtime .NET10 sin SDK. Credenciales sólo por entorno privado, limpieza independiente incluso tras timeout y ninguna entrada selecciona una base operativa. Constructor e instalador exigen las cuatro DLL principales idénticas entre backend y validador. No cambia el código funcional de reparto ni la migración publicada.

Pasaron 436 pruebas .NET y 33 Python focalizadas (19+14). Runner publicado y probado fuera del repositorio con runtime sin SDK: self-test HTTP200 sin SQL y tres rechazos seguros sin filtrar secretos. El baseline EF conserva 16 transacciones y sólo dos GO adicionales revisados. El SQL real se ejecutará obligatoriamente antes de modificar el despliegue; Playwright y aceptación de interfaz siguen pendientes, posteriores por petición del usuario.

HTTPS actual /health/db respondió ok/reachable. SSH no pudo conectar: el cliente rechaza su configuración de sistema por propietario/permisos inválidos. No se cambió ni evitó esa configuración; el usuario ejecutará el comando desde WSL. No afirmar instalación hasta recibir updated/completed, isolated_validation_verified=true, validation_databases_cleaned=true, 17 migraciones y salud/frontend correctos. Ver docs/validation/2026-11-02-driver-van-deployment.md. La publicación GitHub sigue independiente y pendiente; se reemplazan los archivos entregados conservando su identidad.


## I22 — Mi reparto implementado; validación SQL/navegador pendiente

Autorizado el 2 de noviembre tras aprobar el diseño del repartidor en camioneta. Implementación sobre I21 recuperado496eb70 con I16/I18/I19 y arreglos posteriores I18 integrados. Rutas/vueltas/asignaciones por partida, reservas, conteo, carga, entregas parciales, custodia, devoluciones, transferencias, correcciones e instrucciones/Maps; rol/permisos propios y gestión. El pedido original se conserva. Ejemplo ficticio50/25/20:30 pendientes al cliente,25 sin asignar y5 en custodia. El pedido compuesto no se completa por surtir sólo una partida.

Validación local:436 .NET correctas(5+431),34 casos nuevos del ledger más autorización HTTP del rol,19 pruebas del paquete correctas, build Angular correcto y EF sin diferencias. Proyecto SQL compila; tres pruebas SQL/HTTP y once Playwright están preparadas pero no ejecutadas: no hay SQLServer/Docker y Chromium local no inicia. Python completo conserva únicamente los tres fallos I19 por UID1000 reproducidos en la base. Ver `docs/validation/2026-11-02-driver-van-deliveries.md` y contrato I22.

Entrega como COMPILACIÓN DE VALIDACIÓN, con código autosuficiente y paquete fijado. Antes de aplicar: SQL Server aislado, SQL empaquetado vía sqlcmd y navegador/recuperación. Sin VPS, datos reales ni publicación GitHub; se conserva el antecedente de publicación pendiente de I19 y no se elude. I19 sigue siendo el backend instalado confirmado; I21 e I22 no se declaran desplegados por compilar. Próximo: completar esas validaciones y después configurar cuentas/rutas piloto.


## 2026-11-02 — I21: Pedidos responsivos, filtros y colores

El usuario solicita adaptar Pedidos como Clientes. Se comprueba que I19 instalado integra I16/I18 y se recupera su fuente exacta del paquete de cambios: hashes verificados, bundle con prerrequisitos públicos I16/I18 y checkpoint `77457633f5a510aca48855b5a9078adf0a66d271`. La continuidad confirma instalación de aplicación `d3a11420b2025fa0a19f84e1796d5a8b252259a3`, migraciones 13→16 y salud correcta; actualiza el último estado confirmado sin inspección SSH independiente. No se trabaja desde una base I17/I18 que perdería Producción.

Se separan plantilla/CSS de Pedidos y añaden sólo controles locales de presentación. Rejilla automática, colores con etiqueta, búsqueda sin acentos, filtros/conteos, fecha/Hoy CDMX y detalle/corrección a toda la fila. Conservados código de carga/refresco/detalle/historial/correcciones/permisos, misma instancia/borrador al redimensionar y bloqueo de filtros durante corrección. I21 sólo reemplaza frontend I19; sin backend, API, SQL o migraciones nuevas.

Build correcto,15 pruebas específicas del paquete correctas y primera verificación de navegador 13/14; el caso restante apuntaba a «Cancelar» en lugar del botón existente «Cancelar corrección», selector corregido. Suite completa: 204/205 correctas. El fallo de altura en Configuración se reproduce sin cambios en I19 (782px frente a 769px), por lo que no se modifica ese módulo en I21. Chromium de escritorio no pudo iniciar por IPC no disponible; se usa Chromium headless aislado153 sin cambiar dependencias del proyecto. Python ampliado: 409 casos, 405 correctas, 1 omitida, 3 fixtures de I19 fallan por UID 0 exigido en un host UID 1000; no se relajan guardas. Graphify ausente. Sin VPS/SQL real; paquete y cierre pendientes. Se respeta el rechazo previo a publicar I19 en GitHub; no se cambia de transporte para eludirlo.

Cierre funcional: 14/14 E2E nuevas correctas tras ajustar el ancho de los campos de corrección, 15.8s. Se conserva el único fallo previo de altura en Configuración reproducido en la base limpia I19, sin alterar su test o módulo. No se cuenta como completa una ejecución de 39 casos interrumpida sin resultado global. Instalador específico 15/15 correcto. Paquete/fuentes en preparación.

Entrega I21 generada y verificada: `PRODIMT_Pedidos_I21.zip`, 246583 bytes, SHA256 `0ad53450486e8db91b3687453e9a23cb7df8ec0a1d509b88576ff6c2ddf8f625`. Aplicación/payload `867df56de3bb2ec3c0b7a28fe24a275d48c6a894`; payload SHA256 `2513b853ed9a9fe96db26fa579ad2623a676126092041a488f437dc389ad4c77`. Veintisiete archivos frontend/licencias de la clausura activa, CRC/hashes/manifiesto/imports y cargador exportado correctos; sin residuos, fuente, backend o SQL dentro del payload. Compilado desde árbol limpio y fijado a ese commit. Preservados I14/mensaje, I16/productos adicionales, I18/seguridad e I19/producción.

Requiere frontend y backend `production-d3a11420b202`; activa sólo frontend `orders-catalog-867df56de3bb`. Fuentes revisables en `PRODIMT_Pedidos_I21_Cambios.zip`, bundle/parche incremental; publicación GitHub pendiente por el rechazo previo de I19, sin PR/CI remoto nuevo. Instalación/aceptación I21 pendientes: preflight, aplicar, verificar salud/frontend true y Ctrl+F5 → Pedidos. No se operó VPS/SQL real.

## 2026-11-02 — I19 producción y asignación a pedidos

El usuario autoriza el rediseño de Operación y amplía el alcance para definir «No requiere máquina», asignar máquinas desde producción, registrar kilos físicos y asignarlos a pedidos concretos. Se integran las fuentes paralelas I16/I18 conservando I17, sus migraciones y la seguridad por petición. Nueva migración aditiva de flags/lotes/asignaciones y permisos separados para asignar máquina, producir y distribuir. Se validan reintentos, concurrencia de saldo, correcciones compatibles, reversión, avisos y diseño responsive. El cierre de regresiones/SQL del instalador y empaquetado se registrará en evidencia I19. Sin operaciones en el VPS ni datos reales.

Cierre local: Release401/401, Python394/394, tres rutas ODBC228llamadas; regresiones SQL/navegador cerradas con sus focalizadas finales. Paquete verificado de fuente `d3a11420b2025fa0a19f84e1796d5a8b252259a3`; hashes y límites en evidencia I19. Revisión automática rechazó publicar la rama, por considerar necesaria autorización explícita para exportar código a GitHub. No se cambió transporte ni se creó PR; commit local y entrega incremental conservados. Instalación remota y aceptación pendientes.
## Estado vigente — Seguridad I18 instalada dentro de I19

El reporte de ejecución I19 compartido por el usuario el 2 de noviembre terminó `updated/completed`: migraciones13→16, backend/frontend `production-d3a11420b202`, fuente `d3a11420b2025fa0a19f84e1796d5a8b252259a3`, `health_verified=true`, `frontend_verified=true`, `recovery_pending=false` y verificaciones de esquema/datos/precios/permisos/tokens/clave correctas. Es confirmación por el reporte del usuario; no una inspección SSH independiente desde este trabajo.

El ZIP I19 entregado con SHA256 `c9a862885c79910ce13d62c160eb9bc8a9db862c9c395b4a2a8b70016c744faa` integra explícitamente I16, I17, I18 y producción. Su manifiesto contiene los IDs exactos de configuración de productos, seguridad y producción; el SQL I18 coincide con SHA256 `95398db9ae5b24c97e9ca0c59bf85b71a2c8c4a9ebcec9aa3b07e5a81561a5ed`. Frontend comprobado con `/admin/seguridad`, CRUD de usuarios/roles/permisos, multirrol y concesiones directas.

El intento posterior con `PRODIMT_Instalar_I18_v2.py` falló en `directories-and-releases`, `previous_release_not_supported`, sin cambios/migración/reinicio. Ese guard es correcto: el payload I18 antiguo no debe reemplazar el release integrado I19. El `&&` impidió ejecutar la aplicación. No ampliar allowlist, retroceder enlaces, reinstalar I18 ni repetir incrementos anteriores.

Seguridad ya está incluida por I19; resta aceptación funcional en sesión administrativa. Próximo: Ctrl+F5 y `/admin/seguridad`; comprobar Usuarios/Roles/Permisos y permisos efectivos. Si se requiere una verificación adicional del release, ejecutar únicamente el preflight I19 sin `--apply`, esperando `already_current/completed` y16 migraciones exactas. No hace falta para repetir evidencia ya reportada. Se conserva el estado de usuarios/roles/permisos existente.

Las instrucciones I18v2 de las secciones históricas siguientes corresponden a la base anterior y quedan sustituidas por este estado. En esta sesión no se operó VPS/SQL ni se modificó código, instalador o paquete.


## I18 — Revisión 2 corregida y validada en SQL; lectura remota pendiente

El preflight revisión1 se detuvo sin cambios con `token_management_schema_unexpected`. Se reprodujo ese falso negativo en SQL Server con usuario DML sin VIEW DEFINITION. Revisión2 valida estructura/bindings y defaults visibles; los ocultos quedan `token_schema_defaults_pending_admin=true` hasta la verificación administrativa exacta anterior a cualquier cambio. No se amplían permisos ni se modifican binarios, migraciones, configuración, claves o tokens para corregirlo.

Fuente de revisión2 `87f8a2764c816219050f50002f3bed2763b5efb0`; [CI 41492453572](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41492453572) acredita 356 Domain/Application,72 SQL/criptografía y 374 Python, más smoke Production y 34 llamadas ODBC con reproducción/solución del caso de metadatos, rechazo de drift y validación exacta del administrador. Los cuatro trabajos CI terminaron correctamente, incluidos 163 E2E; la aplicación no cambió.24 pruebas específicas y 25 en conjunto con el inventario confirman aislamiento/ausencia de efectos secundarios.

Entregado `PRODIMT_Instalar_I18_v2.py`, 37653 bytes, SHA256 `2bc080cb67f51ff0b1b0884e7cf3dbbb86131fe0cb5e2c4a7a9fae07cb92fdcd`. Reutiliza `/root/prodimt-identity-payload.zip` ya copiado, pin `617e227bfc1a66becd75db395c5d9a5cf4a0d94e814f00e4a4f7c2bad0c5f326`, fuente de binarios `c49df453de9d07f5be301fb109dbb813309326d9`. No regenerar ZIP/payload ni usar revisión1 para aplicar. Siguiente: verificar/copiar sólo v2 y ejecutar primero lectura; la nueva salida mostrará contadores seguros. I18 continúa sin instalar; no hubo SSH/SQL operativo desde este entorno.

## 2026-11-02 — I18: validación completa y entrega instalable

Fuente `c49df453de9d07f5be301fb109dbb813309326d9` y PR#10 en borrador sobre I17. [CI 41477009188](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41477009188) completo: cuatro trabajos correctos, **356 Domain/Application, 72 SQL/criptografía, 163 E2E y 366 Python**, más smoke Production inicial y persistido. SQL ODBC validó la migración13→14, rollback integral del DDL/seed y repetición sin reotorgar roles. El SQL exacto del ZIP coincide con el probado por ODBC: SHA256 `95398db9ae5b24c97e9ca0c59bf85b71a2c8c4a9ebcec9aa3b07e5a81561a5ed`. Se conserva la confirmación de instalación I17 integrada desde su rama documental, sin cambios funcionales adicionales.

Entrega `PRODIMT_Usuarios_Roles_Permisos_I18.zip`, 7414079 bytes, SHA256 `06e40518871904a2f9e3c834f03ad441940326974baeb828269c2bc2552b44e4`; payload `617e227bfc1a66becd75db395c5d9a5cf4a0d94e814f00e4a4f7c2bad0c5f326`. Construida desde worktree limpio fijado a la fuente de aplicación; assets frontend de build limpio, licencias incluidas y sin residuos. CRC, manifiesto/hashes, pines y creación del cargador exportado correctos. Guardado persistente de ZIP confirmado. Sin VPS/SQL operativo, instalación I18 o aceptación de negocio. Siguiente: preflight/aplicación y verificación del módulo.

Cada entrada distingue hechos verificados, decisiones, pendientes y siguiente paso. Los resultados sólo se marcan como exitosos después de ejecutar la comprobación correspondiente.

## 2026-11-02 — I17: instalación confirmada por el usuario

Recibido SHA256 del ZIP correcto y salida de lectura/aplicación de `20261102-pending-customers-install1`. Preflight `planned/completed`, sin cambios, base/salud verificadas; aplicación `updated/completed`, salud/frontend verificados. Fuente `cdbfec3071bc2046f0398fbdad6b62bdca6de748`, release `pending-customers-cdbfec3071bc`; snapshot `/var/backups/prodimt-pedidos/pending-customers-20261102T154208Z-06bc1e751d24`. Sin migraciones/consultas SQL directas, cambio de backend, reinicio, cambio de contraseña o secretos impresos según el reporte. `frontend_verified=false` en lectura era esperado antes de activar; true al aplicar.

Actualizados continuidad, estado, contrato y evidencia I17; instalación confirmada por el reporte, revisión visual/funcional pendiente. No se operó VPS/SQL desde este entorno, se modificaron aplicación/paquete ni se ejecutaron nuevas pruebas de binarios. Cambio documental: no requiere repetir los checks del código ya validado. Siguiente: Ctrl+F5 → Pendientes, variar ancho, revisar tarjetas/acciones y abrir/cancelar captura sin registrar pedidos de prueba reales. No repetir instaladores/importaciones por este resultado.

## 2026-11-02 — I17: tarjetas responsivas en Clientes pendientes

Usuario autoriza rediseñar Pendientes para aprovechar PC y adaptar columnas/tamaño. Se trabaja desde I15 instalado y se reserva I17 para no colisionar con la propuesta I16 en otra rama. Comparado checkpoint I16 `74b7926ff2aba09e60fca54b800409b83d05241e`: sólo documentación, sin frontend/backend nuevo que incorporar. No se modifica esa rama.

Separada plantilla/estilos de Pendientes; ancho completo, navegación compacta en PC, rejilla mínima 280px, metadatos/nota con ajuste de línea, botones al pie y contador. La tarjeta seleccionada abarca todas las columnas sin cambiar la instancia de captura. Se conservan fecha explícita/automática, corte, descansos, permisos, pedidos existentes, interpretación, guardado y reintentos. Sin cambios de lógica, API, dependencias o datos reales.

Build Angular correcto con avisos de tamaño CSS preexistentes (sin elevar presupuestos); 350 Python correctos. Las 19 E2E de captura/descanso/diseño pasan en total tras ajustar un selector anterior de horario al formulario: siete medidas 320–2560px con columnas 1/1/2/3/4/6/8, sin desbordamiento, botones de 44px, acciones alineadas; mismo borrador/foco al redimensionar y cancelación sin POST de pedido. Capturas PC/móvil revisadas. `graphify update .` no disponible en este entorno (comando ausente).

Publicado código de aplicación `cdbfec3071bc2046f0398fbdad6b62bdca6de748`, [PR #8](https://github.com/romanrfhack/pedidosProdimt/pull/8). [CI 41472464468](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41472464468) completo: 335 Domain/Application, 66 SQL/criptografía, 151 E2E y 350 Python más smoke Production; cuatro trabajos correctos. La lógica de la clase de Pendientes permanece idéntica byte por byte; sólo cambia la referencia a plantilla/estilos.

Construido desde fuente limpia y alineada con remoto; empaquetada sólo la clausura activa de assets (once archivos/licencias, sin residuos de builds previos). Verificados CRC exterior/interior, SHA256SUMS, pines, manifiesto, imports, cargador exportado e I14/I15 preservados; creada entrega descargable y guardada `PRODIMT_Clientes_Pendientes_I17.zip`, 200296 bytes, SHA256 `6d3ff6d47282852dde32c340d283b53e860e0566efa5530d04e2abf357684f5a`, payload `8b88052dcff7a0c5668e09f8a8d2106741c1bf56fa03b4dc3ec8f70fc03a1cc7`. Nuevo release `pending-customers-cdbfec3071bc`. No se accedió al VPS/SQL ni se operaron datos reales; instalación/aceptación pendientes. Siguiente: preflight sobre I15, aplicar, verificar frontend/salud y revisar Pendientes con Ctrl+F5 y cambio de ancho.

## 2026-11-02 — I16: cierre validado y paquete disponible

Se completan selector mínimo en ambas capturas manuales, guardado con seguimiento atómico/durable y pedido con precio pendiente, bandeja administrativa y resolución explícita/auditada de precios iniciales null. Conserva snapshots previos/cero, clave/accesos y UI I14/I15. Solicitud enlaza pedido/producto para sobrevivir a correcciones de partidas; modo manual conserva agregados y reintentos. Flag de máquina opcional conserva relaciones/importaciones anteriores y evita herencia para solicitudes nuevas. Motivo de revisión se registra también en auditoría general, incluso sin partidas que completar. Producción diaria/reventa/roles completos siguen diferidos.

Fuente `b68982a14d1b2be4789de0e410993b1d9985f98d`, [PR #9](https://github.com/romanrfhack/pedidosProdimt/pull/9). [CI 41480769432](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41480769432) con cuatro trabajos correctos: 350 Domain/Application, 72 SQL/criptografía, 156 E2E y 349 Python, además de smoke Production inicial/persistido. ODBC real verifica el SQL exacto del incremento, rollback DDL/historial ante fallo de permisos, grants mínimos, defaults, conservación de tokens/cero/herencia y repetición con pendientes existentes. Se corrige visibilidad de metadatos separando lectura estructural del usuario limitado y comprobación estricta del administrador SQL; no se elevan privilegios. Fixtures históricos se fijan a sus versiones originales, manteniendo los instaladores anteriores intactos. Build .NET, modelo, Angular, anchos/capturas ficticias y artefacto final correctos.

Entrega guardada: `PRODIMT_Productos_Adicionales_I16.zip`, 7,407,834 bytes, SHA256 `342e617624a9a1bfb8f130a7c96fe3efad5edc62bec7b9dad9e22aa858184812`; payload `78b56fa533ddbe1603e14171f7f783da438c3c399ea8c038556c39a64a6b5a16`. Setenta y siete archivos, licencias backend/frontend, CRC/hashes/imports y loader del instalador final verificados. Fuente de binarios y pines coincide con el cierre; cambios documentales posteriores no cambian ese pin. Sin despliegue o acceso VPS/SQL real, mensajes o datos reales publicados. Pendiente instalación/aceptación del usuario: preflight, aplicar sobre frontend I15/backend I12 con respaldo 13→14, comprobar indicadores, Ctrl+F5 y probar captura/bandeja. Main no cambia; no se repiten importaciones o incrementos previos.

## 2026-11-02 — I16: captura y seguimiento transaccional en validación

Implementados selector compartido de catálogo en captura manual cliente/administración, pedido con precio null sin heredar máquina, pendiente por relación con referencias durables a pedidos, bandeja y resolución comercial explícita/auditada. Mantiene I14/I15, contratos previos y precios fijados (incluido cero). Modelo y migración aditiva 13→14 generados con EF. Trece regresiones nuevas de Application pasan, además de 335 previas; Angular dentro del límite inicial y build Release correcto. Nuevos HTTP SQL/E2E en curso. Ajustados fixtures históricos al esquema que prueban, conservando guardas de mantenimiento anteriores. Instalador nativo con respaldo, clave estable y permisos mínimos en preparación; no hay paquete final ni despliegue I16.

## 2026-11-02 — I15: instalación confirmada por el usuario

Recibidos SHA256 del ZIP correcto y JSON de lectura/aplicación de `20261102-customer-catalog-install1`. Preflight `planned/completed`, sin cambios, base y salud verificadas; aplicación `updated/completed`, frontend y salud verificados. Fuente `afb8f3ad9c33a8960d3874c14d462bb8dd0c646d`, release `customer-catalog-afb8f3ad9c33`; snapshot `/var/backups/prodimt-pedidos/customer-catalog-20261102T150222Z-c8d59ed390ba`. Reporta sin migraciones/SQL directo, cambio de backend/contraseña, reinicio o secretos impresos.

Actualizados continuidad, estado, contrato y evidencia; instalación confirmada por el reporte, aceptación visual pendiente. Sin SSH/SQL real desde este entorno, cambios de aplicación/paquete o nuevas pruebas de binarios; sólo documentación. Siguiente: Ctrl+F5 y revisar columnas, tarjetas/textos, búsqueda/filtros y modales al cambiar ancho de ventana. No repetir instalación/importaciones por este resultado.

## 2026-11-02 — I15: catálogo de clientes responsivo

El usuario solicita aprovechar ancho de PC y adaptar columnas/tamaño de tarjetas. Se implementa rejilla CSS automática, ancho completo con márgenes, controles compactos en PC y apilados en móvil, datos completos y acciones al pie. Se añaden contador/limpieza de filtros locales; se conservan estados/orden I06 y modales, así como perfil enfocado, Productos I13 y mensaje I14. Sólo frontend, sin contratos/datos nuevos.

Build correcto y quince pruebas del instalador/paquete I15 correctas; pruebas locales de anchos, estados/modales y capturas ficticias. Revisión visual detecta y corrige alineación y superposición por especificidad de CSS encapsulado; las pruebas incluyen geometría de la cabecera y espacio útil. Cierre E2E/CI y ZIP final pendientes en este checkpoint. Actualizador de frontend sobre I14 confirmado, con pines, preflight, snapshot, activación/verificación, rollback e idempotencia. No se operó el VPS/SQL o se instaló I15. Evidencia: `../validation/2026-11-02-customer-catalog-layout.md`.

Cierre I15: fuente de aplicación/paquete `afb8f3ad9c33a8960d3874c14d462bb8dd0c646d`, [PR #7](https://github.com/romanrfhack/pedidosProdimt/pull/7). [CI 41466208422](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41466208422) completo, cuatro trabajos correctos: 335 Domain/Application, 66 SQL/criptografía, 143 E2E y 335 Python más smoke Production. Build y 335 Python locales correctos; nueve casos I15 locales y capturas PC/móvil revisados. Los siete anchos dan 1/1/2/3/4/6/8 columnas; sin desbordamiento/superposición, filtros conservados al cambiar tamaño, modales y configuración vigentes.

Entrega `PRODIMT_Catalogo_Clientes_I15.zip`, 199173 bytes, SHA256 `9cf6850090db8bd21f79675b9cdd5cb5e6a7fde6ac9beb0cbde3bfafeae08905`, payload `b6c7201039790358682e24ddb91c84b9bda0e998e6e3c721fcbe5b0e6e42f103`. Once archivos frontend/licencias activos; CRC/hashes/manifiesto/imports y carga del instalador exportado comprobados. ZIP guardado. Nuevo frontend `customer-catalog-afb8f3ad9c33`, sólo sobre I14 confirmado y backend I12 conservado. No se operó VPS/SQL, se instaló I15 o se alteraron datos reales. Pendiente aplicación y aceptación del usuario; el mensaje I14 y Productos I13 se conservan.

## 2026-11-02 — I14: instalación confirmada por el usuario

El usuario comparte SHA256 del ZIP correcto, carga de instalador/payload y JSON de lectura/aplicación. Revisión `20261101-reminder-message-install1`: preflight `planned/completed`, sin cambios, base y salud verificadas; aplicación `updated/completed`, frontend y salud verificados. Fuente `768230826a3eff9d02cea0620acd814cb0047359`, frontend `reminder-message-768230826a3e`; snapshot `/var/backups/prodimt-pedidos/reminder-message-20261102T142214Z-0a20c3900c52`. Reporta sin migraciones/consultas SQL directas, cambio de backend, reinicio, cambio de contraseña o secretos impresos.

Se actualizan CONTINUAR, ESTADO, contrato y evidencia I14; la instalación deja de estar pendiente. No se accedió por SSH al VPS, se ejecutaron comprobaciones contra la base real, se modificó aplicación/paquete o se enviaron mensajes desde este entorno. Cambio documental; no requiere repetir pruebas de binarios ya validados. Próximo: Ctrl+F5, revisar mensaje simplificado con un acceso vigente y confirmar aceptación funcional; no repetir instalaciones/importaciones ni generar otro token por este resultado.

## 2026-11-01 — I14: plantilla simplificada del mensaje de acceso

El usuario autoriza la propuesta: retirar entrega prevista/leyenda de corte y conservar envío normal con «Haz tu pedido aquí:», URL completa y vencimiento CDMX. Cambio en la plantilla común de AccessTokenManager para vista previa/copia/copia manual/WhatsApp. No se modifica token, descripción persistida, reglas de entrega o backend. Se conserva I13 como base y se prepara actualización sólo frontend con preflight, snapshot, activación/verificación, rollback e idempotencia.

`npm ci` sin cambios de lockfiles, `npm run build` correcto y 15 pruebas Python del paquete I14 correctas. E2E actualizados para enlazar el mensaje con el mismo acceso y comprobar copia/WhatsApp, sin crear otro token; corrida pendiente en este checkpoint. Chromium del lockfile no pudo descargarse localmente (archivo inválido); no se sustituyen dependencias. graphify no instalado y sin grafo previo. CI, publicación y ZIP final pendientes. No se accedió al VPS/SQL real ni se enviaron mensajes. Evidencia en `../validation/2026-11-01-reminder-message.md`.

Cierre: código y fuente del paquete `768230826a3eff9d02cea0620acd814cb0047359`, [PR #6](https://github.com/romanrfhack/pedidosProdimt/pull/6), rama `codex/i14-reminder-message-template`. [CI 41383717018](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41383717018) completo con cuatro trabajos correctos: 335 Domain/Application, 66 SQL/criptografía, 134 E2E y 320 Python más smoke Production. Las 320 Python también pasan localmente. La prueba de plantilla comprueba igualdad de vista previa/copia/WhatsApp/fallback, mismo enlace/vencimiento y cero creación/edición de tokens.

ZIP final `PRODIMT_Plantilla_Mensaje_I14.zip` verificado y guardado, 198059 bytes, SHA256 `c8b51437fa71e0fe61164cafabee7902e46a8aa69d4b630c5a55e67db957e39b`. Payload `34c1b9d6cc6c6df93e3af8759fbbb30480a76960dc132f292dae9789296537db`, once archivos frontend/licencias; CRC/hashes/manifiesto, imports y carga del instalador exportado correctos. Sólo compilación/validación local y CI con datos ficticios. No se operó el VPS o la BD real ni se enviaron mensajes. Pendiente aplicación del paquete sobre I13 y aceptación por el usuario; no repetir instaladores o importaciones anteriores.

## 2026-10-24 — Análisis y arranque de I01

### Entrada y decisiones

- Revisados dos libros de octubre, mensajes de WhatsApp y repositorios. El análisis produjo un plan integral por etapas.
- Usuario autorizó continuar, indicó que no hay datos operativos que conservar y eligió una ruta para el piloto.
- Nueva evidencia: fotografía de ruta (23 candidatos) y ticket histórico de otro cliente.
- Confirmadas reglas de llave y documento; desconocidos se conservan como tales.
- Se eligió `pedidosProdimt`, base `492bbe9e1069d32ae22565889f149aaf529393fd`, rama `codex/pilot-foundation-2026-10-24`.

### Trabajo

- Creado registro de continuidad en `CONTINUAR.md` y `docs/proyecto/`.
- Preparación privada del piloto separada del código público.
- Implementación I01 y pruebas en curso; el cierre de esta entrada registrará resultados concretos.


### Cierre de implementación I01

- Implementados catálogos, perfiles, snapshots, validaciones y vista administrativa de demanda/preparación descritos en `INCREMENTO-01.md`.
- Conservados desconocidos y separados datos internos de la vista del cliente.
- Corregido intercambio de posiciones del perfil mediante reemplazo transaccional, con prueba de rollback.
- Corregidas longitudes de snapshots para coincidir con el catálogo y evitar truncamiento en SQL Server.
- Revisiones duplicadas/obsoletas devuelven 409 y no vuelven a aplicar cambios.
- Añadido workflow `.github/workflows/ci.yml`, sin despliegue ni secretos.
- Telemetría de Angular deshabilitada; se ejecutó una alternativa segura después del bloqueo inicial del control automático.
- Elevadas tres dependencias NuGet afectadas a parches; evidencia en `../validation/2026-10-24-preflight.md`.

### Validaciones ejecutadas

- Base limpia en worktree separado: 68 pruebas .NET correctas.
- Incremento: 113 pruebas .NET correctas; build Release con cero errores y advertencias.
- Angular: build correcto. E2E: 23/23 con API mock y Chromium preinstalado; prueba visual específica posterior correcta.
- Inspección móvil e impresión con datos ficticios; `git diff --check` correcto.
- Revisión independiente de privacidad, contratos, transacciones y agrupaciones sin bloqueos nuevos.
- `dotnet ef migrations has-pending-model-changes`: sin cambios pendientes. SQL idempotente generado y revisado sin backfill de unidades.
- `graphify update .` no pudo ejecutarse porque la herramienta no está instalada; no existe grafo versionado que actualizar.
- No se ejecutó SQL Server ni se aplicó una migración a una instancia real. Ese paso queda explícito para I02.

### Persistencia y continuidad

- Código y documentación en la rama `codex/pilot-foundation-2026-10-24`; revisar la solicitud de cambios y su último commit antes de continuar.
- El XLSX privado de revisión y el ZIP con fuentes depuradas se guardaron y sus contenidos se verificaron. No forman parte del repositorio público.
- Próximo paso de negocio: validar el paquete privado; siguiente entrega técnica: I02 según `ESTADO.md`.

### Publicación comprobada

Implementación guardada en GitHub como `fde65007cb03614db0b1dcca11395a7451a374a5`, mediante [PR #1 en borrador](https://github.com/romanrfhack/pedidosProdimt/pull/1). Rama remota recuperada y comparada con el trabajo local; sin diferencias después de sincronizar. Los workflows remotos arrancaron; consultar su resultado en la PR. Este registro documental posterior no modifica el código probado.

### Cierre de hallazgos de CI y comprobación HTTP

- El primer CI remoto confirmó backend correcto y detectó una desincronización visual: al editar una cantidad, la aprobación interna quedaba false pero el checkbox podía seguir marcado. Se sustituyó ese control por `FormControl`, manteniendo la invalidación de negocio. El test comprueba tanto la pantalla como el siguiente PUT con aprobación false y perfil pendiente. Diez repeticiones del caso afectado correctas.
- Actualizados Angular/framework/compiler a 21.2.25 y CLI/build a 21.2.28, manteniendo TypeScript 5.9. Se añadió override acotado de undici 7.30.1 en herramientas de build. Auditoría npm completa: de 33 hallazgos a cero; producción: de seis a cero; E2E: cero. No se forzaron peers ni se cambió a Angular 22.
- Build frontend final: correcto, 423.30 kB. Suite completa posterior a los parches y corrección: 23/23 E2E correctos.
- Ejemplos de productos y scripts de comprobación incluyen unidades explícitas. Los smokes autenticados de captura e importación pasan contra una API real de desarrollo InMemory; comprueban kg/docena, snapshots, privacidad y plan protegido. Esa API temporal se detuvo al terminar.
- No hubo cambios nuevos de backend después de las 113 pruebas correctas. CI vuelve a comprobar ambos componentes sobre la versión publicada.
- El estado remoto final se conserva en los checks de la PR; no confundir las corridas anteriores fallidas con el resultado del último commit.

## 2026-10-24 — I02 autorizado tras revisión del XLSX

### Datos y alcance

- Usuario devolvió la hoja revisada, confirmó los valores detectados y autorizó el siguiente incremento.
- Revisión de sólo lectura: 23 clientes, 52 fórmulas simples con cachés correctos, ruta y acceso explícitos; dos instrucciones internas y cinco políticas de contraentrega. Productos y otros campos incompletos siguen separados de lo listo para cargar.
- Las fechas de revisión arrastradas no se utilizaron como fecha de servicio. Nada del archivo privado se publicó en git ni se envió al workflow.

### Implementación

- Fecha de servicio administrativa y consulta/revisión por fecha.
- Importación diaria CSV con preview, origen, referencias externas, clave de lote y resultados persistentes.
- Correcciones con motivo, versión y clave de operación; reemplazo completo y evidencia antes/después.
- Transacciones y restricciones SQL para evitar duplicados y cambios parciales; demo InMemory no simula esta garantía.
- Corregidos casos encontrados: rehidratación/reemplazo EF de líneas, colisión de claves compuestas, unidades históricas en la interfaz, falta de revisión por fecha, notas NoOrder perdidas, CSV malformado y marca UTF-8 de Excel.
- Añadido proyecto SQL Server separado, job CI con base desechable y script de ejecución local.

### Validación y continuidad

- 157/157 pruebas .NET y 37/37 E2E correctos; build Angular y revisión móvil correctos.
- Proyecto SQL de ocho pruebas compilado; falta acreditar ejecución remota en este checkpoint.
- Revisión independiente sin bloqueadores estáticos pendientes y comprobación de privacidad del diff.
- Paquete privado I02 con Excel recibido intacto, normalización, CSV parcial, evidencia de fórmulas y hashes persistido aparte.
- I02 no equivale a despliegue, carga de la ruta o salida de etapa 1. Siguiente: prueba SQL remota, instalación del piloto y preparación de I03.

### Cierre de SQL Server y publicación I02

- I02 publicado como `b73eb435eb7fc2d0bbb2a4c3240b59638a34972a`. Backend157 e interfaz37 correctos en GitHub; primera corrida SQL encontró dos fallos de concurrencia por envoltura de excepciones.
- Corrección publicada como `192c8d7871e2b2021b4d485dd71b5ebd7abbda4d`: reconocimiento de causas SQL envueltas y expansión de auditoría mediante `20261024181934_ExpandOrderAuditSnapshots`.
- [SQL Server real: 9/9 correctos](https://github.com/romanrfhack/pedidosProdimt/actions/runs/40120275407/job/120950109344). Confirmados deadlocks reales con 409, rollback total ante SQL 547, reintento persistente, auditoría extensa íntegra y migraciones consistentes. Contenedor desechable eliminado.
- CSV privado validado por HTTP: 23/23 filas, cero errores, 23 advertencias por teléfono vacío; no se aplicó. Paquete privado actualizado con esa evidencia y hashes.
- Documentación de estado/continuidad actualizada; rama remota recuperada y comparada con el trabajo local. No hay fusión, despliegue ni carga operativa. Próximo hito: instalación de prueba y ensayo I03 después de completar los datos mínimos faltantes.

## 2026-10-24 — I03-A, paquete de instalación autorizado

- Usuario indica «OK, adelante». Se continúa la preparación del siguiente incremento; se distinguen paquete técnico, instalación y ensayo operativo.
- Preparada instalación Linux/WSL con Docker Compose, frontend/API del mismo origen, SQL Express aislado y acceso inicial por loopback/túnel SSH. No se accedió al servidor ni se eligió un destino remoto por suposición.
- Production rechaza clave JWT demo, semillas de desarrollo y persistencia InMemory. Bootstrap explícito crea esquema, canales y administrador; arranque HTTP no ejecuta DDL.
- Credenciales únicas en el destino, configuración privada no ejecutada como shell, conexión SQL habitual sin permisos de esquema, respaldo verificado y rollback de imagen separado del esquema.
- Revisión independiente corrigió generación parcial de secretos, exclusiones en carpetas personalizadas, remapeo de usuario SQL al restaurar y unidad del producto ficticio del smoke.
- Hoja privada de pendientes con dos pestañas y 120 fórmulas; conserva los datos reconocidos y no aprueba perfiles ni inventa unidades/posiciones. Original intacto, auditoría XML contra fuente y revisión visual correctas.
- Validación local: 182 pruebas .NET, 37 E2E, build API y smoke HTTP Production. Cuatro pruebas adicionales SQL compiladas; ejecución real del stack pendiente del workflow en este checkpoint.
- La última corrida documental I02 había encontrado tres fallos E2E de habilitación de formulario. Se agregó sincronización explícita del estado inicial sin relajar aserciones, más trazas sólo ante fallo; no se afirma una causa no reproducida.
- Diff revisado contra nombres e instrucciones privados, sin coincidencias. Datos reales y kit privado permanecen fuera del repositorio público y CI.
- `graphify` sigue no disponible y no existe grafo versionado que actualizar. Los detalles y el resultado remoto se registran en `../validation/2026-10-24-i03.md`.

### Cierre técnico I03-A

- Publicado `26eb6d8d47786bb18f2fe8117596e74f4f277430`; rama remota recuperada y comparada sin diferencias.
- [CI 40123481595](https://github.com/romanrfhack/pedidosProdimt/actions/runs/40123481595): cuatro jobs correctos, 182 pruebas backend, 13 SQL reales y 37 navegador. Modelo/migraciones consistentes.
- Smoke Docker Production completo correcto: inicialización, login, mismo origen, ausencia de demo, SQL con permisos limitados, secretos preservados, backup verificado y datos después de recrear la aplicación. Recursos desechables eliminados.
- Preparado kit privado con fuente exacta, CSV revisado, hoja de pendientes e instrucciones; los datos privados se colocan fuera del contexto Docker. No incluye secretos operativos.
- I03-B queda para ejecutar el paquete en el destino; I03-C para una semana real de comparación tras completar los datos mínimos. PR continúa en borrador, sin fusión ni despliegue.

## 2026-10-24 — I04 autorizado: correcciones visibles y configuración por cliente

- Usuario solicita que una modificación de la misma entrega se registre como corrección con nota, conserve historial y avise a la máquina aunque ya hubiera terminado de preparar. Confirma interés en captura asistida desde WhatsApp y control de duplicados entre puntos de entrada.
- Se reutiliza la corrección I02. I04 guarda avisos persistentes junto con pedido/auditoría y añade reconocimiento idempotente; el total solicitado y lo físicamente producido permanecen separados.
- Configuración enfocada por cliente sobre el catálogo existente, orden visual y posiciones explícitas. Snapshot coherente de perfil/productos, versión esperada y unidad observada evitan sobrescrituras/aprobaciones con datos obsoletos.
- Revisión corrigió carreras entre modificación de producto y aprobación de un perfil nuevo; las transacciones cubren validación y escritura. El tablero lee plan y avisos con control de versión para evitar mostrar total anterior junto con aviso nuevo.
- Recibido XLSX revisado: 67 entradas modificadas (30 unidades, 36 posiciones y un cero de máquina), sin cambios en filas ni fórmulas. Persisten faltantes; no se aprueban perfiles o fusionan productos automáticamente.
- El término «Adicional» de la evidencia original se reconoce como rótulo impreciso, con significado pendiente. No se transforma la hipótesis de ampliaciones telefónicas en datos operativos históricos.
- Destino y subdominio elegidos. Preparados inventario readonly, instalación aislada y Nginx/HTTPS por etapas. No se ejecutó despliegue porque no hay ruta SSH desde el entorno; el usuario ejecutará el primer paso desde WSL.
- Validación local y controles remotos se registran en `../validation/2026-10-24-i04.md`. El código público sigue separado de clientes, archivos e instrucciones privados.

- Cierre local I04: 203 pruebas .NET, 53 E2E y 15 pruebas Python correctas; 20 SQL compiladas, pendientes de ejecución remota. `graphify update .` intentado, herramienta no instalada (127).

### Cierre técnico I04

- Publicado `b630072ce67a691c3757d0590cc7f7d45f423d52`; rama remota recuperada y comparada sin diferencias.
- [CI 40130113089](https://github.com/romanrfhack/pedidosProdimt/actions/runs/40130113089): cuatro jobs correctos, 203 pruebas .NET, 20 SQL Server reales, 53 E2E y 15 Python. Modelo/migración consistentes.
- Smoke Docker Production correcto incluso con configuración extraída con permisos 600; bootstrap, permisos SQL limitados, respaldo y persistencia después de recrear aplicación verificados. Recursos de prueba eliminados.
- Revisión independiente y diff sin datos privados. Preparado paquete I04 con fuente exacta, revisión privada y workbook original intacto; sin secretos operativos.
- PR sigue en borrador y main sin cambios. Próximo paso: JSON del inventario de sólo lectura en el VPS; instalación, HTTPS, carga real y ensayo aún pendientes.

## 2026-10-24 — Inventario del VPS recibido

- El usuario ejecutó el preflight de sólo lectura y compartió su JSON. Confirma Ubuntu x86-64, Docker operativo, resolución IPv4 elegida y espacio disponible; el puerto previsto del nuevo stack está libre.
- `compose_version: null` indica que la consulta de versión falló, no prueba por sí sola que Compose esté ausente. Falta inspeccionar salida de error y paquetes instalados/candidatos.
- La RAM disponible está por debajo del umbral previsto para la compilación inicial y no hay swap. Se revisará carga actual y opción de compilar fuera del VPS; no se cambian límites ni se detienen otras aplicaciones por suposición.
- Existe un virtual host para el dominio con nombre distinto del gestionado por I04, y un certificado previo. Faltan upstream, vigencia y método de renovación; la existencia del archivo no acredita servicio válido. No ejecutar el publicador genérico ni crear otro virtual host antes de revisar esta evidencia.
- Preparado siguiente diagnóstico dirigido de sólo lectura. No se instaló ni cambió nada remotamente; código funcional I04 conserva la validación registrada.

## 2026-10-24 — Despliegue nativo existente identificado

- El diagnóstico dirigido del usuario confirma servicio PRODIMT activo, frontend/backend con releases, proxy a su API y certificado vigente con renovación webroot. Compose v1 existe, pero faltan los plugins v2/Buildx y WSL no tiene Docker.
- Se recuperó el antecedente de la instalación: SQL Server nativo y base propios ya usados por PRODIMT. Se requiere lectura actual de configuración y migraciones; no se publica ni se solicita ninguna contraseña.
- Se prepara I03-B como actualización nativa de esa instalación: compilar API/Angular fuera del VPS, inspeccionar configuración efectiva/estado SQL, respaldar/verificar, migrar y cambiar releases conservando infraestructura. No crear otro SQL ni otro virtual host por defecto.
- Binarios preparados desde el commit funcional probado b630072; no se modificó código de la aplicación ni se inició la actualización remota. La inspección nueva es de sólo lectura y sus resultados son condición de la fase de escritura.

## 2026-10-24 — Inspección nativa compatible; actualización preparada

- El usuario ejecutó el inspector del kit nativo y compartió su JSON. Configuración Production y credenciales de aplicación compatibles; runtime 10.0.13, base con cinco migraciones, cero pedidos y cero duplicados de secuencia. Backend/frontend activos corresponden a releases anteriores a I04.
- La identidad de aplicación está correctamente limitada: sin DDL, BACKUP ni permisos de verificación. La actualización debe usar una identidad administrativa existente, introducida mediante terminal oculta y nunca pegada o almacenada en el chat. El antecedente de junio usó sa con prompt privado; no hay un archivo administrativo conocido que reutilizar automáticamente.
- Preparado actualizador para el payload nativo exacto: validar configuración de reinicio, respaldar/verificar, aplicar cuatro migraciones y reemplazar enlaces con ventana breve. Mantener la cuenta cotidiana sin DDL; permisos de datos adicionales se limitan a los objetos nuevos si hacen falta.
- Se añade prueba SQL real del salto5→9 y respaldo, preservación de cliente/administrador/hash/estados/SID y DML sin DDL; compilación SQL sin advertencias, ejecución remota pendiente del workflow. 71 pruebas Python correctas (41 del actualizador), con escenarios de ciclo/fallos, señales, preservación y health; dos revisiones cerradas sin bloqueadores. Resultados remotos y límites en `../validation/2026-10-24-native-update.md`.
- Ninguna escritura ni reinicio en el VPS desde esta sesión. La aplicación y el paquete nativo conservan el código funcional probado b630072.

## 2026-10-25 — Bloqueo de formato EnvironmentFile antes de actualizar

- Recibido JSON del primer `--apply`: `environment_file_format_unsupported` en `read-only-preflight`, sin cambios ni posible DDL. La normalización estructural sólo figuraba como plan. No hubo respaldo/migración ni activación I04 en ese intento.
- Sustituido el lector reducido por estados compatibles con systemd 255; comillas de varias líneas, escapes/continuaciones, transiciones de comillas, espacios/CR/LF, asignaciones repetidas e ignoradas. No se ejecuta shell ni se modifica el archivo privado. La construcción concreta del archivo del VPS que activó el fallo sigue sin observarse.
- Añadida identificación `updater_revision: 20261025-env2` y diagnóstico de contadores/estados/motivos fijos sin claves ni valores. Se conserva la igualdad de configuración crítica activa/reinicio/candidata y el bloqueo anterior a preparación/parada.
- `python3 -m unittest discover -s tests/pilot -q`: 76/76 correctas, incluidas 46 del actualizador, sin omisiones locales; `git diff --check` correcto. 22 fixtures ficticios contrastados con `load_env_file` de systemd 255 real y dos pruebas de integración de configuración coincidente/conflictiva. Revisión independiente sin bloqueadores y comparación adicional de 12,000 casos ficticios sin diferencias. `graphify update .` intentado, comando no disponible (127).
- Se reemplaza el mismo archivo descargable del actualizador; ZIP, código funcional y SQL permanecen intactos. Próximo paso: el usuario sustituye sólo el script y repite con el mismo paquete. Hasta recibir `status: updated` y revisar su verificación, no se considera completado el despliegue. Evidencia en `../validation/2026-10-25-native-env.md`.
- CI a8df45e: tres jobs correctos (76 Python con oráculo real, smoke Production, 21 SQL, 203 .NET). E2E 52/53: la fecha fija 25 de octubre coincidió con hoy y el botón cambió correctamente a «No pedir hoy», mientras el test esperaba «No pide en esta fecha». Se fija el reloj de ese test al 24 de octubre y se conservan selección/aserciones; aplicación y script sin cambios. `git diff --check` correcto; la comprobación E2E remota queda en el nuevo workflow, sin instalar dependencias innecesarias en el entorno recuperado.

## 2026-10-25 — Prompt administrativo validado con terminal real

- Recibido segundo JSON del usuario: `env2` supera lectura de configuración/preflight y llega a autenticación SQL. Falla con `apply_requires_interactive_tty`, `changes_made: false` y `migrations_may_have_changed: false`; no llegó a pedir ni comprobar credenciales SQL, preparar releases o detener la aplicación.
- Causa reproducida con PTY real/Python 3.12: abrir `/dev/tty` con `r+` usa un buffer que exige seekability y lanza `io.UnsupportedOperation`. La captura genérica lo clasificaba como ausencia de terminal. Los mocks anteriores no detectaban el defecto. Forzar más la asignación SSH no cambia esa causa.
- Corrección mínima: salida de prompts en modo `w`, con UTF-8; getpass abre su entrada raw, desactiva eco y restaura terminal. Se mantienen isatty y advertencia como error para impedir fallback inseguro. Revisión `20261025-tty3`; sin cambios de aplicación, SQL, payload o credenciales.
- Cinco regresiones sin mocks de open/getpass: éxito y rechazo sin eco, EOF con restauración, falta de terminal sin leer stdin y reproducción de r+. `python3 -m unittest discover -s tests/pilot -q`: 81/81 correctas; `git diff --check` correcto. Revisión independiente sin bloqueadores. `graphify update .`: no disponible (127).
- El CI final anterior [40199617322](https://github.com/romanrfhack/pedidosProdimt/actions/runs/40199617322) completó cuatro jobs correctos (76 Python, 53 E2E, 21 SQL, 203 .NET y smoke Production), incluida la fixture de fecha corregida. El cambio de terminal se verifica en el nuevo workflow. Se reemplaza el mismo actualizador descargable; próximo paso: repetir con terminal SSH y el ZIP remoto existente. No se considera desplegado I04 hasta revisar el resultado remoto.

## 2026-10-25 — Respaldo verificado, fallo de migración y recuperación de aplicación

- El usuario ejecutó `tty3`: prompts ocultos y preflight administrativo correctos; snapshot, normalización estructural y staging completados, aplicación detenida y respaldo COPY_ONLY/CHECKSUM verificado. Falla `sql_operation_failed` en `database-migrations`, con posible DDL y cambios efectuados. La reversión confirmó ambos enlaces, arranque y salud de la versión anterior; no hay errores de recuperación y no se restauró SQL.
- Los releases candidatos permanecen preparados y el historial actual se desconoce. Se detiene el flujo de reintento automático: diagnóstico fijo de sólo lectura antes de definir una recuperación. El mensaje SQL original se descartó; no se puede recuperar de un log que el script no guardó.
- Revisión encontró diferencia entre SqlClient de las pruebas y ODBC sqlcmd del actualizador: falta `-I` y el prologue no fija las opciones requeridas para índices filtrados. Causa probable, no todavía error original comprobado del VPS. Se prepara protocolo explícito con las siete opciones y sólo códigos numéricos de futuros errores, sin mensajes/credenciales.
- Nuevo diagnóstico autónomo valida el ZIP exacto y consulta con la cuenta cotidiana, sin prompt, escritura, parada, migración ni restauración. Distingue prefijos de cinco a nueve migraciones, desconocidos y metadatos no visibles; salida de enums/números/IDs conocidos. Doce pruebas específicas correctas y revisión independiente sin bloqueadores; suite Python 94/94 correcta. `git diff --check` correcto; graphify no disponible (127).
- Nueva prueba SQL real por el mismo transporte sqlcmd/stdin/GO: reproduce configuración anterior/índice filtrado, aplica salto cinco→nueve y repetición, conserva datos ficticios y confirma opciones en la misma conexión. Se incorpora al job SQL existente; ejecución remota pendiente del nuevo workflow. El actualizador distribuido sigue siendo `tty3`; no se publica una nueva aplicación hasta revisar el diagnóstico del servidor. Evidencia en `../validation/2026-10-25-native-sql.md`.

## 2026-10-25 — Diagnóstico recibido y reanudación acotada

- Diagnóstico del usuario sin cambios: versión anterior activa, salud/base 200, staging coincidente con probes del ZIP y respaldo previo regular de 4,872,704 bytes/mode 600. Cinco migraciones exactas, ninguna desconocida y cero pedidos. ODBC sqlcmd 17.10 con QUOTED_IDENTIFIER=0/ARITHABORT=0, compatibilidad 160; condición problemática reproducida con el mismo tipo de cliente. La cuenta cotidiana no tiene VIEW DEFINITION; no usar sus null para descartar DDL parcial.
- [CI 40203099261](https://github.com/romanrfhack/pedidosProdimt/actions/runs/40203099261) cerró los cuatro jobs: 94 Python, 203 .NET, 21 SQL, 53 E2E y smoke Production correctos. El contrato por CLI real reprodujo error 1934 y aplicó cinco→nueve dos veces conservando datos ficticios.
- Preparado `--resume-from` sólo para el snapshot concreto revisado. Valida archivos privados sin symlinks/hardlinks, procedencia del fallo/recuperación, env/enlaces/unidad estática y bytes/permisos/conjunto completo de staging; ignora únicamente PID/timestamps operativos al comparar ExecStart anterior.
- Con credenciales administrativas ocultas valida cinco migraciones y esquema previo visible (13 tablas, 23 columnas nuevas ausentes, índices/FK nuevos ausentes, índice anterior y auditoría originales). Verifica de nuevo el respaldo previo y conserva su archivo. Genera snapshot y respaldo frescos, sin recrear staging, revalida tras la parada y antes de DDL/activación y mantiene la recuperación anterior bajo el mismo lock.
- La prueba CLI real amplía el ensayo: script tty3 completo falla y revierte a cinco; se rechazan columna parcial, índice previo ausente, auditoría modificada, falta de visibilidad y esquema de nueve migraciones. Comprobaciones locales, revisión y resultados del nuevo workflow acompañan la distribución. No hubo nueva escritura remota desde este entorno; se necesita el JSON final del usuario. Evidencia en `../validation/2026-10-25-native-resume.md`.
- Validación local de reanudación: 108/108 Python, incluidas catorce nuevas con filesystem real y ciclo de ejecución; sin omisiones. Diff correcto y revisión independiente de esquema/protocolo/flujo. graphify intentado, comando no disponible (127); la prueba SQL ampliada espera el nuevo workflow para su ejecución real.
- CI 40205493674: SQL real (21 pruebas más contrato ampliado por CLI), .NET y navegador correctos; reproduce fallo tty3 completo y rollback íntegro a cinco, y rechaza DDL parcial/falta de visibilidad antes de migrar correctamente. Dos fixtures de Python asumían ejecución root del runner: se añade simulación acotada sólo a esos preflight tests. 108 locales correctas y catorce de reanudación también correctas simulando geteuid global no privilegiado. Código productivo y bytes del script sin cambios; el siguiente workflow verifica el ajuste de fixtures.

## 2026-10-25 — I04 desplegado en el VPS y verificado

- El usuario comprobó el SHA256 `cd3489971c335b86e16cc2c29415dc4ff83e27b69171bf4d53a3d96217b7cd48`, copió el actualizador y ejecutó `20261025-resume5 --resume-from ... --apply` con el ZIP original. JSON final `status: updated`, `phase: completed`, `changes_made: true`; migraciones 5→9, esquema, permisos DML y salud correctos. No se realizó SSH directo desde este entorno; se registra la evidencia compartida por el usuario.
- Procedencia/staging/esquema administrativo y salud anterior verificados; configuración privada conservada. Se reverificó el respaldo previo y se creó otro independiente en `/var/opt/mssql/backup/prodimt-i04-20261025T160429Z-1f5a37e4cab5/ProdimtPedidos-copy-only.bak`; snapshot nuevo correspondiente en `/var/backups/prodimt-pedidos/`. No se restauró automáticamente SQL.
- Ambos releases I04 `20261024-i04-b630072` activos. La verificación comprueba proceso nuevo, base accesible, endpoints protegidos y bytes de frontend por HTTPS. La consulta inicial de salud no requirió proxy HTTPS; ese flag no invalida las comprobaciones HTTPS posteriores.
- Consultado CI final [40205783899](https://github.com/romanrfhack/pedidosProdimt/actions/runs/40205783899): cuatro jobs correctos, 108 Python, 21 SQL, 203 .NET y 53 E2E, contrato sqlcmd y smoke Production/persistencia/respaldo. No se repiten tests por un cambio exclusivamente documental.
- Actualizados continuidad, estado, guía nativa y evidencia; PR permanece en borrador y main sin fusión. Próximo paso: acceso de administrador desde el navegador, conciliación de catálogos existentes y vista previa privada del Excel revisado. La actualización no aplicó esa carga ni completó el ensayo de una semana.

## 2026-10-25 — Recuperación puntual de acceso web solicitada

- El usuario compartió login web inválido y consulta de AdminUsers: `admin` existe y está activo. Autoriza crear cuenta o restablecer contraseña y probar login. Se elige restablecer sólo la contraseña de la cuenta existente; no se reproduce su captura ni sus hashes en git.
- Nuevo `reset-native-admin.py` para el servicio/release I04 y destino SQL revisados. Credenciales SQL existentes y nueva contraseña web repetida mediante PTY sin eco; no recibe contraseñas en flags, shell ni archivos. Hash Identity V3 interoperable con el servicio PasswordHashService desplegado. El estado anterior, incluido su hash, se conserva sólo en respaldo privado root/600.
- UPDATE de una fila por Id, nombre, estado activo y hash anterior exacto, con auditoría System dentro de la misma transacción. Rechaza cambios concurrentes; no activa/crea cuentas ni modifica SQL logins, permisos, configuración o releases. No reinicia servicio ni realiza bootstrap/migraciones.
- Prueba login por HTTPS y lectura protegida con JWT en stdin, sin imprimir respuesta/token. Si falla después del reset, su estado conserva que hubo escritura y la referencia de operación; no revierte credenciales automáticamente ni finge éxito de login.
- 120/120 pruebas Python locales correctas, doce nuevas de recuperación (formato/sal aleatoria, PTY real, transporte privado, cuenta/destino, respaldo, orden de pasos y fallo HTTP). Nueva prueba .NET de interoperabilidad con contraseñas ficticias Unicode; contrato sqlcmd real amplía caso de reset, rechazo de hash obsoleto y rollback ante fallo de auditoría. Se afina el adaptador de CI para ejecutar el transporte propio del resetter (incluido ancho de salida JSON), en lugar del transporte de migración que no devuelve JSON por stdin; el script entregable conserva sus bytes. Resultados remotos se registrarán en la evidencia antes de entregar. graphify no disponible (127). Todavía no se ejecuta recuperación en el VPS.
- [CI final 40213743976](https://github.com/romanrfhack/pedidosProdimt/actions/runs/40213743976), `fe0f19d`: cuatro jobs correctos, 120 Python, 205 .NET (dos nuevas de interoperabilidad), 21 SQL, 53 E2E y smoke Production/persistencia/respaldo. Reset, rechazo de hash obsoleto y rollback de contraseña ante fallo de auditoría probados con la CLI real. El adaptador inicial falló al leer JSON con el ancho predeterminado del cliente de migración; se corrigió sólo la prueba para usar el transporte propio. Entregable de 15,670 bytes/SHA256 `5072118445363332090066bae939ec3977539a95a997008a02f1dc52e7111a15`, guardado y verificado. Pendiente ejecución por el usuario; no se afirman credenciales web recuperadas todavía.

## 2026-10-25 — Reset detenido sin cambios y ruta duplicada en navegador

- JSON recibido: confirmaciones distintas, fase `new-web-password`, sin escritura ni reset. Contraseña anterior vigente. Nueva captura 404 de `/api/api/auth/admin/login`; se reconoce diagnóstico inicial prematuro y se pausa el reset.
- HTTPS público comprobado desde este entorno: ruta correcta responde 401 con identidad ficticia inexistente; doble prefijo devuelve 404. HTML actual referencia `main-ZDENE75O.js`, cuyo contenido publicado tiene apiBaseUrl vacío y un solo prefijo, como Production I04. Hashes/bytes en la evidencia. No se usan contraseñas reales ni SSH.
- La diferencia apunta a caché del navegador, pendiente de confirmación tras recarga sin caché/incógnito y revisión de Network. Indicar esos pasos y probar contraseña anterior antes de reset. No se modifican código, configuración, servicio o SQL del VPS. Diff documental comprobado; se conserva CI técnico anterior correcto sin repetir suites.

## 2026-10-26 — Nueva cuenta con contraseña generada y prueba de acceso

- El usuario confirma ruta correcta y muestra 401; pide cuenta nueva, contraseña generada y pruebas. Una vez que confirme acceso se desarrollará cambio de contraseña propia. Se respeta ese orden, sin iniciar todavía la modificación de la aplicación.
- Recuperada la rama remota tras mantenimiento del workspace; HEAD bb56a34, PR en borrador y main sin fusión. SSH directo vuelve a fallar por falta de ruta de red; la ejecución real se prepara para WSL, sin solicitar secretos en el chat.
- Nuevo `create-native-admin.py` para `roman.prodimt`, con módulo anterior validado por hash exacto. Genera 32 caracteres aleatorios en el VPS y guarda referencia privada root/600 antes de DML. Alta/auditoría System atómicas; reintento sólo si Id/hash/aviso de creación coinciden con la operación guardada. No adopta usuarios anteriores ni los reactiva/edita.
- Comprueba fila creada, login y lectura administrativa HTTPS, con contraseña/JWT por stdin. Sólo entrega contraseña en TTY tras el éxito; el JSON de diagnóstico excluye secretos. Un fallo conserva referencia privada y posible escritura. No hay reinicio, cambio de permisos SQL, bootstrap ni migraciones.
- 129/129 pruebas Python locales correctas, nueve nuevas de generación/registro privado/reintento/alcance/fallos. Contrato SQL real ampliado: alta, repetición sin duplicados/rotación, rechazo de cuenta ajena/inactiva y rollback ante fallo de auditoría. Ejecución CI pendiente antes de entregar. Diff correcto; graphify no disponible (127). No se ha creado aún la cuenta en el VPS.
- Primera corrida 40403021165: Python/Production y .NET correctos; la CLI SQL detecta que SQL Server omite la propiedad JSON users cuando no hay filas, en vez de devolver siempre []. Se normaliza sólo esa ausencia después de validar la consulta fija/base/historial, manteniendo el rechazo de null/tipos inválidos; se verifica también el caso inicial de cuenta inexistente en SQL real. El módulo anterior fijado por hash sigue intacto; la nueva herramienta se vuelve a validar antes de distribuir.
- [CI 40403547948](https://github.com/romanrfhack/pedidosProdimt/actions/runs/40403547948), d75c4de: SQL, .NET y Production correctos (129 Python, 21 SQL, 205 .NET más contrato CLI/Production/persistencia/respaldo). Navegador aún en ejecución; no cambió frontend/aplicación. La CLI confirma cuenta inexistente, alta/reintento sin duplicados ni rotación, preservación, rechazo de adopción/reactivación y rollback por auditoría. Guardado entregable exacto de 12,792 bytes/SHA256 `e0de73de480193318f802ad2561ead35ecc581deaec72b875c968ee6abd04908`; la dependencia previa conserva hash 50721184. Falta ejecución en VPS y confirmación de acceso; no se crea una cuenta por pasar CI.

## 2026-10-26 — Cuenta creada y cambio de contraseña propia I05

- JSON del usuario confirma nueva cuenta creada, fila/auditoría verificadas y login/GET administrativo HTTP 200. Acceso disponible; sus datos de contraseña no se copian a archivos públicos, código, logs o fixtures.
- Se inicia I05 ya autorizado: POST protegido para la cuenta del JWT, contraseña actual/nueva/confirmación, 16–128 caracteres, hash distinto y auditoría sin secretos. UPDATE condicional del hash observado y auditoría en una transacción evitan carreras/escritura parcial; no cambia esquema.
- Sesiones administrativas ligadas al hash mediante HMAC firmado: un cambio de contraseña o desactivación invalida sesiones previas. La pantalla cierra sesión y pide login nuevo. Tokens administrativos antiguos sin sello requieren renovar sesión al instalar; clientes conservan su flujo.
- Build Angular local correcto y 212 .NET locales correctas (5 dominio, 207 aplicación); SQL real y 55 E2E pendientes de CI. Descarga local de Chromium falla por archivo truncado del proveedor; se usa navegador del workflow. Paquete nativo sin migraciones en preparación. No se ha actualizado todavía el VPS con I05.
- CI funcional 40409593142 de 304a0cd cierra los cuatro jobs correctamente: 212 .NET, 24 SQL Server reales, 55 E2E y 129 Python/Production. Verifica cambio persistente entre hosts, rechazo de contraseña/sesiones previas, otras cuentas/cliente preservados, concurrencia con un ganador/auditoría y rollback ante fallo de auditoría; modelo sin migraciones nuevas.
- Preparado empaquetado de binarios externos e instalador nativo acotado al I04 activo: ZIP/manifiesto fijados, configuración efectiva/permiso SQL/historial nueve de sólo lectura, snapshot privado, staging verificable y rollback de aplicación. Conserva archivos de configuración con root:www-data/640; no cambia Nginx, datos ni contraseñas al instalar. 135 Python locales correctas, seis nuevas de integridad/empaquetado/activación/reversión; graphify no disponible. Sigue pendiente ejecución de I05 en el VPS.

- Cierre del paquete I05: código `886bee7b2202b399ee063fe65d524b7f444e205c`, CI 40411669397 con cuatro jobs correctos, 212 .NET, 24 SQL, 55 E2E y 135 Python/Production. Nombres del instalador/payload específicos de PRODIMT para no sobrescribir archivos genéricos de otros proyectos en `/root/`.
- Artefacto `PRODIMT_Cambio_Contrasena_I05.zip` guardado/verificado: 5,591,118 bytes, SHA256 `03a993f8d07691ed1813cd8f5c76625b8328d9c5b55891c9f3cd7a2739c59525`. Verificados checksums externos, manifiesto completo de 54 archivos y plan sin cambios del instalador final; payload `675c953c22db5cdd039dae5381779fd3520029fd6fbcf0e27195b34003adcb1e`. Configuración Production Angular con un solo prefijo API; binarios publicados fuera del VPS.
- Actualizadas continuidad/estado/evidencia y PR para reflejar cuenta ya creada, I05 listo y pendiente de instalación/cambio manual desde navegador. El usuario recibe ZIP y comandos WSL; no se afirma despliegue I05 ni nueva contraseña. Rama remota preservada, PR en borrador y main sin fusión. No se repiten suites por el cierre exclusivamente documental.

## 2026-10-26 — I05 instalado y saludable en el VPS

- El usuario ejecutó desde WSL la instalación con ZIP exterior e interiores verificados. JSON de `20261026-password-install1`: `status: updated`, `phase: completed`, `changes_made: true` y `health_verified: true`. Código `886bee7b2202b399ee063fe65d524b7f444e205c`, backend/frontend activos en `password-886bee7b2202`.
- Nueve migraciones existentes, I04 presente y permisos de lectura/actualización de AdminUsers e inserción de auditoría verificados. No ejecutó migraciones ni cambió contraseñas. Snapshot privado `/var/backups/prodimt-pedidos/password-update-20261026T231120Z-318fd2a6fc3f`.
- Se indica recarga sin caché, login actual, «Cambiar contraseña» y nuevo login después de guardar; no solicitar ni registrar contraseñas. Ese flujo real sigue pendiente de confirmación del usuario. No repetir instaladores, bootstrap ni alta para probarlo.
- Actualizados continuidad, estado, contrato I05 y evidencia, sin cambios de código ni nuevas pruebas. Registro basado en el JSON compartido, sin SSH directo desde este entorno. PR permanece en borrador y main sin fusión.

## 2026-10-27 — Login humano confirmado y primera revisión funcional

- El usuario confirma inicio de sesión y pregunta cuál incremento revisar primero. No se interpreta esa confirmación como cambio de contraseña ya ejecutado.
- Consultados PR/rama actuales y contratos I01/I04, estado, rutas y plantilla Angular del catálogo. Se propone empezar con fundamentos I01 y configuración enfocada I04: Catálogos → Clientes → Configurar.
- La revisión comprueba productos frecuentes, unidades de venta, cantidad sugerida, orden visual, posición en mensaje por cliente, máquinas, llave, entrega/cobro y aprobación. Guardar/recargar conserva el perfil; no crea pedidos ni suma cantidades sugeridas a demanda. No confundir posición en mensaje, orden visual y orden de visita; no asumir WhatsApp automático ni carga del Excel.
- Se registra únicamente confirmación de acceso y guía de revisión. Faltan verificación del cliente real en pantalla y conciliación privada; no se modifica código ni VPS, ni se repiten suites por documentación. PR en borrador, sin fusión.

## 2026-10-27 — Archivos privados para el alta inicial de clientes

- El usuario reporta que no ve clientes y solicita Excel con los primeros ya definidos. Recuperado el paquete privado I04 y su copia devuelta del XLSX, sin editar el original. Se contrastan sus 23 clientes normalizados con el CSV preparado y el encabezado actual del repositorio.
- Generados de forma privada `PRODIMT_Clientes_Iniciales.xlsx` y `.csv`: 23 filas, 13 columnas y códigos estables, sin duplicados ni datos inventados. Se conservan seis marcas de llave, cinco cobros contraentrega y dos instrucciones; teléfonos y orden de visita continúan vacíos. No se publican registros ni instrucciones en git.
- XLSX con hoja Clientes compatible con exportación CSV y guía de importación; filtros, paneles inmovilizados, listas y formato condicional de pendientes. Verificación de fuente, igualdad de las 23×13 celdas entre XLSX/CSV y byte-identidad del CSV con el preparado I04. Resúmenes recalculados y comprobados con ediciones temporales/restauradas; cero errores de fórmula y revisión visual de ambas hojas.
- No se modifican API/VPS/SQL ni se repiten suites de código por generar archivos. Importación real pendiente del usuario: Tipo Clientes, Validar, revisar propuesta y Aplicar. Con catálogo vacío se esperan 23 altas/0 errores; 23 teléfonos vacíos pueden generar advertencias. Productos, máquinas y perfiles quedan para su carga separada y no se aprueban automáticamente.

## 2026-10-28 — Clientes cargados y rediseño I06 autorizado

- El usuario confirma carga inicial y aporta capturas del catálogo con clientes. Solicita formulario de alta en modal, búsqueda principal y tarjetas por pedido/no pedido/pendiente, con descansos al final. Se inicia I06 sin modificar los datos reales ni reutilizar sus capturas como fixtures públicos.
- Modal diferido y rutas de catálogo con carga separada; estados derivados en servidor con fecha operativa, etiqueta de revisión y manejo explícito de conexión perdida. Descanso semanal por cliente mediante columna aditiva con valor inicial sin programación; CSV previo preservado. Pedido vigente prevalece; descanso no crea NoOrder ni producción.
- Build Angular Production correcto sin exceder el presupuesto inicial; cinco nuevas pruebas de navegador locales correctas. Suite completa, SQL Server y paquete nativo pendientes al registrar esta entrada. El navegador de pruebas local usa headless shell oficial de la versión del lockfile mediante configuración externa, sin alterar dependencias ni el workflow para esa adaptación.
- Suite .NET local: 225 correctas (5 dominio, 220 aplicación), con autorización, fecha operativa distinta de UTC, estados, precedencia, descansos y compatibilidad de edición. Primera suite completa de navegador: un test antiguo elegía el primer cliente y ahora abría un pendiente distinto por el nuevo orden; se fija su selección por identidad sin modificar la ordenación requerida. Python existente 135/135 correcto; graphify no disponible (127).

- Commit funcional I06 e9d6799080b8dd7bf2d016b85775f58c56a4de3e persistido en remoto. CI 40709421002: cuatro jobs correctos, 225 .NET, 25 SQL Server, 60 E2E y smoke Production. La selección por identidad resuelve el test de perfil.
- Preparados instalador y empaquetador I06 separados de I05: respaldo COPY_ONLY/CHECKSUM/VERIFYONLY antes del SQL incremental, historial 9/10 comprobado, rechazo de esquema parcial, conteos conservados, configuración privada preservada y recuperación de aplicación sin restauración SQL automática. Protocolo -I, opciones ANSI explícitas, secretos sólo en entorno limpio/stdin. Python 148/148 correcto. Se incorpora ensayo del SQL incremental mediante ODBC real en CI; validación de ese contrato pendiente.

- Cierre técnico I06: código/instalador 965dc65d82d2322b8c897a164c592bad6ed975a9; CI 40710267512 con cuatro jobs correctos. SQL 25/25, navegador 60/60, .NET 225/225, Python 148/148 y smoke Production. Contrato ODBC real nuevo: migración aditiva 9→10 repetible, defecto parcial rechazado, defaults preservados, transacción fallida revertida y constraint no confiable rechazado.
- Publicados binarios framework-dependent linux-x64 para runtimes 10.0.0 compatibles con 10.0.13 existente. Paquete PRODIMT_Catalogos_I06.zip (5,645,785 bytes), SHA256 8d733fe140f369dc810f9d634d4a1ee2f8e3b31b5451dd645eda193ec9dd6fcc; payload f301b87547980e4ea37286abc2318c8a601f80acc630641bdaa665803a471f8f. Extraídos/verificados CRC, checksums, manifiesto y 60 archivos con instalador fijado; guardado privado descargable. No hubo SSH ni cambios en VPS; faltan ejecución y aceptación del usuario.

## 2026-10-28 — I06 desplegado en VPS por el usuario

- El usuario verificó ZIP y checksums, copió instalador/payload y ejecutó PRODIMT_Instalar_I06.py --apply desde SSH con terminal interactiva. Compartió JSON de revisión 20261028-catalog-install1: status updated, phase completed, health_verified true, migraciones 9→10 y migrated_schema_verified/existing_data_counts_preserved true.
- Backend/frontend activos en releases/catalog-965dc65d82d2, código 965dc65d82d2322b8c897a164c592bad6ed975a9. Snapshot /var/backups/prodimt-pedidos/catalog-update-20261028T180203Z-23dae09a3d30; respaldo SQL verificado /var/opt/mssql/backup/prodimt-i06-20261028T180203Z-23dae09a3d30/ProdimtPedidos-copy-only.bak. No se restauró SQL automáticamente ni se cambió contraseña.
- Se registra el resultado aportado por el usuario; no hubo acceso SSH directo desde esta sesión. No se modifica código/binarios ni se repiten suites por actualizar documentación. Siguiente paso: Ctrl+F5 y aceptación desde navegador de búsqueda principal, modal, tarjetas por estado, orden y programación semanal explícita; aún sin confirmación visual del usuario. Conservar clientes cargados y respaldos, no repetir instalación ni bootstrap. PR continúa en borrador, sin fusión.

## 2026-10-28 — Configuración de productos por cliente preparada para importar

- El usuario pide recuperar los productos y su orden ya definidos para evitar alta manual. Recuperadas las copias privadas de la hoja I03 devuelta, el paquete I02 para verificar las 36 relaciones y el CSV de los 23 clientes ya importados. Originales sin cambios; no se solicitan ni usan credenciales del VPS.
- Tres CSV UTF-8 con BOM y encabezados actuales: 36 productos provisionales identificados por relación y con cliente en el nombre, tres máquinas positivas y 36 frecuentes para 23 perfiles. Se conservan 36 posiciones, 30 unidades kg y 19 preferencias positivas; seis unidades y 17 asignaciones siguen pendientes, incluido el cero no interpretado como máquina. Orden visual inicial basado en las posiciones explícitas; cantidades sugeridas vacías y sin aprobación automática. No se fusionan variantes por nombre.
- Validación y aplicación local contra el payload I06 fijado 965dc65d82d2322b8c897a164c592bad6ed975a9 y runtime 10.0.13 verificados: cero errores en productos/máquinas/frecuentes, 23 perfiles/36 relaciones recuperados por HTTP con unidades, orden, posición y máquina exactos; cero pedidos creados y cero perfiles aprobados. Revalidación de frecuentes muestra los 23 avisos de reemplazo esperados. Almacenamiento temporal InMemory; no es aplicación en SQL/VPS. Verificado también el transporte real de BOM.
- Excel de revisión generado con Artifact Tool: 36 filas, conteos 6/17, fórmulas sin errores, cambios temporales de dos requisitos comprobados y restaurados, exportación cotejada con fuente y revisión visual. ZIP final de seis archivos con CRC/checksums verificados, 13,013 bytes, SHA256 bbfe17adeabe1ba5c28adb6c966bfdbd9cf6fb2d5733dc14dd9d390b55b0f3de, guardado privado descargable. Nada identificable ni instrucciones de acceso se publican en git.
- Sin cambio de código, migraciones, despliegue ni credenciales. No se repiten suites generales por preparar datos. Pendiente Validar/Aplicar por el usuario, revisando actualizaciones de máquinas y reemplazo completo de los frecuentes de clientes incluidos, y completar los faltantes antes de capturar/aprobar los productos afectados.

## 2026-10-28 — Catálogos cargados; siguiente paso recomendado: captura operativa

- El usuario confirma que cargó los catálogos sin error y pregunta si avanzar a captura o a otro incremento. Se registra como carga real informada por el usuario; no adjunta conteos/JSON ni confirma haber completado las seis unidades o 17 asignaciones que faltaban en el paquete. No se repite importación ni se altera el VPS.
- Revisado el código desplegado: captura administrativa existente en /admin/clientes-pendientes, fecha de servicio explícita, productos frecuentes y notas internas; comprobación de pedidos ya existentes antes de guardar, corrección con motivo desde /admin/pedidos y avisos en /admin/operacion. Productos con unidad desconocida no admiten cantidades; la máquina desconocida queda separada como no asignada.
- Recomendación: comenzar con 3–5 pedidos reales de clientes con datos suficientes, verificar fecha/guardado/estado/revisión/demanda y ampliar progresivamente al piloto. Fecha de entrega mañana no equivale a estado de hoy en las tarjetas I06. Pedidos sujetos a revisión requieren autorización antes de demanda; NoOrder sólo confirmado. No se ingresan pedidos ficticios ni se modifican cantidades reales para demostrar correcciones.
- Posible desarrollo posterior I07: acceso de captura desde tarjetas, fecha visible y mensaje original como referencia, reutilizando catálogo/perfiles, comprobación de pedido existente y correcciones. Es una propuesta para evaluar tras usar el flujo, no autorización de implementación ni parser/WhatsApp real. Sin cambios de código, pruebas generales o nuevos artefactos por registrar progreso y recomendación.

## 2026-10-28 — I07 captura rápida autorizada

Implementación de campo abreviado, desglose servidor al salir, entrega compacta y captura manual. Alias por cliente/producto, sin inferir HN, migración aditiva 10→11 y preservación de contratos CSV/PUT. Guardado con recibo durable, versión/huella de perfil y control de entrega independiente. Pruebas locales/SQL/instalador y paquete en preparación; VPS sin modificar.

I07: 265 pruebas .NET locales iniciales correctas; 67/68 E2E iniciales y caso restante corregido/comprobado de forma dirigida. CI de checkpoint ejecutó smoke Production y backend correctamente; una prueba SQL requería deserializar enums como texto y se corrigió. Se agregan límites de notas acordes con columnas y prueba concurrente de dos capturas. Nuevas herramientas nativas y 14 pruebas específicas de paquete, 162 Python totales previstas; CLI ODBC 10→11 añadido a CI. `graphify update .` no disponible (127). Sin acceso/modificación al VPS.

### Cierre I07 — paquete listo, VPS pendiente

Código y herramientas `46fed604732eddca0c7ac199b58bb0b429545b89`: [CI 40765239145](https://github.com/romanrfhack/pedidosProdimt/actions/runs/40765239145) con cuatro jobs correctos. 267 .NET, 29 SQL Server reales, 68 E2E, 162 Python y smoke Production completo. La segunda corrección de prueba SQL decodifica JSON antes de comprobar el texto original (el serializador escapa +); la funcionalidad de guardado ya era correcta. Revisión visual corrigió ancho del formulario y strong inline; móvil 390 px sin desbordamiento.

Publicación linux-x64 framework-dependent con SourceRevisionId verificado y Angular Production 469.14 kB. Paquete PRODIMT_Captura_Rapida_I07.zip: 5,696,903 bytes, SHA256 131b0161735197c15a3c7b5fd715648ea2b9258deec066bae0af041cca89acae, 62 archivos comprobados, CRC/hashes/pines correctos y plan sin cambios. Entregado de forma privada; sin datos del Excel ni credenciales. Ver docs/validation/2026-10-28-quick-capture.md.

I06 sigue siendo el último despliegue confirmado; no se ejecutó SSH, no se repitió carga de catálogos y no se modificaron main/Nginx/cuentas. Pendiente instalación del usuario, asociación explícita de HN cuando corresponda, confirmación de perfiles, pedido/fecha/unidades y corrección con aviso. Cierre documental posterior conserva código y binarios.

## 2026-10-28 — Instalación I07 detenida antes de autenticación SQL


El primer intento de instalación I07 reportado por el usuario el 28 de octubre se detuvo en sql-admin-authentication con sql_credentials_invalid. El preflight confirmó diez migraciones y todos los permisos DML previstos; changes_made, database_migrations_run y migrations_may_have_changed fueron false. La validación local de entrada ocurre antes de consultar SQL como administrador: exige usuario 1–128 caracteres, contraseña 1–512 y ausencia de NUL/CR/LF. El reporte no identifica cuál campo falló ni demuestra rechazo de autenticación por SQL Server. Reintentar el mismo instalador con el login SQL existente y su contraseña introducidos en los prompts ocultos; mantener I06 como último despliegue confirmado. No hubo cambios al código/paquete ni intento remoto desde esta sesión.

## 2026-10-30 — Diagnóstico de autenticación SQL I07

Reporte del usuario: segundo intento sin cambios, diez migraciones, sql_operation_failed en fase administrativa y sin números Msg. Los permisos de aplicación sí se consultaron; no atribuir todavía a contraseña incorrecta ni reiniciar/reinstalar. Se verificó el código y el ZIP publicado recuperado de forma privada (SHA exterior original correcto). Instalador entregado SHA256 42b1e7d869a41d3d42851925585035089e5d58450993ebb16b89bb9d44c5fb1b.

Nueva herramienta diagnose-capture-auth.py, publicada como PRODIMT_Diagnostico_SQL_I07.py. Verifica ese pin antes de cargar código y sólo invoca preflight/authenticate_admin originales; proceso con lista de lecturas permite únicamente systemctl show, GET de salud y seis SELECT específicos con el protocolo ODBC original. Identifica errores sin encabezado Msg, conserva sólo categorías/SQLSTATE permitidos/números y permisos booleanos; no imprime login, contraseña, cadenas de conexión ni stdout/stderr crudos, y limpia referencias a credenciales. No llama apply, stage, backup, switch, rollback ni cambia servicios.

173/173 Python locales correctas; 11 nuevas cubren categorías, no filtración de secretos, pin previo a ejecución, rechazo de comandos mutadores, fallos/timeout y verificación de esquema usando el método original. Fixture SQL/ODBC real añadido para un login ficticio inexistente en contenedor desechable, sin intentar contraseñas erróneas en una cuenta existente. CI pendiente en este corte. graphify update . no disponible (127). Binarios y paquete I07 se conservan sin cambios; no se ejecutó el diagnóstico en el VPS desde esta sesión. Pendiente salida del usuario para determinar causa y decidir reintento del instalador.

### Cierre del diagnóstico I07

Código `cd3ba9a034a5331a1437b95118b22ced382d8ccd`, [CI 41105959819](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41105959819): cuatro jobs correctos. 173 Python, 267 .NET, 29 SQL Server, 68 E2E y smoke Production. La prueba de ODBC real clasifica un login ficticio inexistente como sql_login_rejected sin revelar usuario/contraseña ni mensajes originales. Original de instalador, paquete I07 y código de aplicación sin cambios (diff vacío en src/apps/constructor e instalador).

PRODIMT_Diagnostico_SQL_I07.py, 10,977 bytes, SHA256 476c229e0df43ec31f6872cd524fdff8e811f88ff3bd3ab7fbe0828436aab16f. Fuente/copia entregable comparadas y CLI --help comprobada; archivo preparado de forma privada. Uso sólo por SSH -t con credenciales administrativas SQL ocultas, sin --apply. Pendiente resultado del usuario para determinar la causa remota. I06 sigue vigente; no se ejecutó SSH ni se modificó la base/servicio desde este entorno. Cierre documental conserva el diagnóstico probado.

## 2026-10-30 — Corrección propia en diagnóstico I07

El usuario obtuvo diagnostic_local_failure en application-read-only-preflight sin prompts SQL. Reproducción con instalador entregado de hash verificado: AttributeError, atributo DEVNULL ausente, antes de llamar al transporte nativo. La revisión 1 reemplazó subprocess por SimpleNamespace sin ese valor, usado por command() en systemctl/curl. Las pruebas anteriores simulaban preflight completo y no detectaron esta incompatibilidad. No atribuir a credenciales ni estado del VPS.

Corrección mínima: conservar DEVNULL y cambiar revisión a 20261030-sql-auth-diagnosis2. Nuevo caso ejecuta preflight y authenticate_admin originales, incluyendo process(), command(), http(), inspector/configuración, permisos y esquema. Sólo archivos del host/transporte son ficticios; cubre éxito y rechazo ODBC sin filtrar secretos. La regresión reproduce el fallo en v1 y pasa en v2. 174 Python locales correctas. CI pendiente en este corte.

Exportación misma identidad de PRODIMT_Diagnostico_SQL_I07.py: 11,005 bytes, SHA256 8e7f3b99e874adb6b97ee1958311c01f4b25ddd89ba49481280528c2043a03fc. Se prepara comando SSH de reparación de sólo ese script, con hash v1/v2, verificación del resultado y ejecución posterior sin --apply. Parseo de shell comprobado; v1→v2, reintento sobre v2 y bytes desconocidos sin modificación, comprobados localmente. Instalador y paquete intactos. graphify update . no disponible. Aún falta el diagnóstico SQL real y sigue I06 activo según el último reporte.

### Cierre de revisión 2 del diagnóstico

Código `2ecd87f649bfd0ec9e68c246ce51418b422fae0c`, [CI 41160327219](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41160327219): cuatro jobs correctos; 174 Python, 267 .NET, 29 SQL Server, 68 E2E y smoke Production. Prueba de login rechazado ODBC real correcta. Versión 2 de la herramienta guardada sobre su misma identidad privada; sin cambios de aplicación, instalador o payload. Comando de reparación que sólo acepta hashes v1/v2 validado y documentado. Sigue pendiente ejecutar con el usuario y obtener información del error SQL original; no se accedió ni modificó el VPS desde este entorno. Cierre documental conserva los mismos bytes de diagnóstico.

## 2026-10-30 — Diagnóstico I07 correcto en VPS

El usuario repara el archivo con verificación SHA v1/v2 y ejecuta revisión 2. Resultado de sólo lectura: inspected/completed, preflight y comprobaciones administrativas completas, cinco SELECT correctos, historial 10 y DML de aplicación correctos. Hash del instalador verificado, sqlcmd en /opt/mssql-tools/bin/sqlcmd. sysadmin/dbcreator/db_owner/backup/view_definition=1. verify_permission=null aceptado por la rama sysadmin; no requiere cambios de permisos. Sin cambios ni migración. La causa histórica de sql_operation_failed no queda demostrada; las credenciales actuales funcionaron en este corte.

Se indica reintentar --apply en el instalador/payload originales ya copiados, con las mismas credenciales SQL. Base 10 validada, no hace falta resume ni descargar/compilar otra versión. Instalador y binarios intactos; no se ejecutó SSH desde este entorno. Pendiente resultado updated/completed, migraciones 11 y health_verified true antes de declarar desplegado I07 o pedir prueba funcional del rediseño. Sólo documentación: no repetir suites ni regenerar artefactos.

## 2026-10-30 — I07 instalado por el usuario

Instalador original 20261028-capture-install1 ejecutado en VPS: updated/completed, cambios y migración realizados. Historial 10→11; esquema migrado, conteos existentes y salud verificados. Código 46fed604732eddca0c7ac199b58bb0b429545b89, backend/frontend capture-46fed604732e. El campo database_checks conserva el preflight de diez migraciones; migrations_after 11 corresponde al esquema final. Sin cambio de contraseñas ni restauración automática de SQL.

Snapshot privado: /var/backups/prodimt-pedidos/quick-capture-update-20261031T024549Z-90dbaa60d04e
Respaldo SQL verificado: /var/opt/mssql/backup/prodimt-i07-20261031T024549Z-90dbaa60d04e/ProdimtPedidos-copy-only.bak

Se actualizaron estado vigente, continuidad, I07, plan y evidencias. El diagnóstico de preinstalación I06 queda archivado; sus guardas no corresponden a los nuevos releases I07. No repetir instalación/importación/bootstrap. Pendiente Ctrl+F5 y revisión real del campo, hora informativa, desglose/manual, aprobación de perfiles y alias HN explícito, antes de guardar pedidos reales. No se declara realizado el ensayo de ruta, ni completados faltantes de unidades/máquinas. Sin cambios de código/artefactos ni SSH directo desde este entorno; no hace falta repetir suites por este registro documental.


## 2026-10-30 — I07: interpretación correcta, guardado sin confirmar

El usuario reporta fallo al guardar desde Pendientes y aporta captura, petición y respuesta de preview. El desglose, perfil aprobado y unidades confirmadas se observan correctos. No se ha aportado el estado HTTP ni la respuesta de capture; la causa y el resultado persistido del intento no están demostrados. Se revisa el flujo de transacción/recibo, auditoría y manejo Angular de respuestas inciertas sin hallar una causa verificable con esta evidencia. No se altera código ni se accede al VPS.

Se registra la incidencia en docs/validation/2026-10-30-i07-capture-incident.md, ESTADO y CONTINUAR. Se prioriza conservar pestaña/referencia e inspeccionar únicamente Status Code y Response de capture, sin compartir autenticación. No recargar, crear otro intento ni reinstalar. Los datos reales y credenciales compartidos no se copian al repositorio. Sin cambios funcionales ni repetición de suites. I07 instalado conserva once migraciones y aceptación pendiente.


## 2026-10-30 — I07: HTTP 500 confirmado y diagnóstico de guardado

La imagen nueva de Network confirma capture 500 con preview/perfil/plantilla/consulta 200. El cuerpo aportado conserva fecha, versión y huella de preview. No se usan ni guardan las credenciales compartidas; tampoco se copia información real al repositorio. La causa y la confirmación de la transacción siguen pendientes.

Se prepara scripts/pilot/diagnose-capture-save.py y su entrega PRODIMT_Diagnostico_Captura_I07.py, revisión 20261030-capture-save-diagnosis1, SHA e0f83643a4f2a8beff76f85009fbe57fa83dfcfcda4e145f1871fd2b3a2de0d0. Lee sólo ActiveState y journal del servicio; agrupa mensajes/stack antes de emitir metadatos permitidos, sin texto libre. No SQL/config, API, credenciales adicionales, reproducción ni mutaciones. Distingue fallos ajenos; no diagnostica ausencia de canal administrativo sin evidencia. Conserva intento/pestaña existentes y no reusa el diagnóstico SQL previo de I06.

Doce pruebas nuevas y 186 Python locales correctas; CLI real local sin systemd devuelve read_command_failed sin divulgar streams. Sin cambios de aplicación, migraciones, cuentas o datos operativos. graphify update . no disponible (127). Se actualizan continuidad, estado y evidencia. Pendiente JSON remoto para identificar la excepción antes de una corrección; no se opera SSH desde este entorno.


## 2026-10-30 — I07: canal administrativo faltante confirmado y reparación puntual

El usuario devuelve diagnóstico inspected/completed: servicio activo, releases I07, tres excepciones admin_sales_channel_missing dentro de AdminOrderCaptureService/EfSalesChannelRepository, sin errores SQL ni tablas denegadas. Se confirma la ausencia del canal requerido por administración. La excepción precede al alta del pedido dentro de la transacción; no se reproducen pedidos reales ni se usan credenciales compartidas.

Se prepara reparación idempotente scripts/pilot/repair-native-admin-channel.py y entrega PRODIMT_Reparar_Canal_Admin_I07.py. Usa inspector del payload I07 original con hash fijo, proceso/configuración/target esperados, consulta con cuenta de aplicación y permisos SELECT/INSERT. Inserta sólo AdminManualCapture si falta y su AuditLog (System entero 2); la transacción comprueba conteos de pedidos, recibos y catálogos. Respeta canal existente y falla ante configuración incompatible. Sin bootstrap, migración, cuentas, reinicio o reproducción de captura. Resultado ambiguo de transporte queda marcado; reejecutar reparación no duplica el canal.

197 Python locales correctas (11 nuevas), carga y parser comprobados con el payload original entregado. Se agregan dos regresiones SQL Server con datos ficticios: 500 por ausencia sin pedido/recibo, reparación con permisos DML limitados y mismo intento que guarda/repite una sola entrega; fallo de auditoría revierte canal y permite reintento. El esquema real confirmó ActorType entero para AuditLogs; se corrigió en la herramienta antes de su entrega. Código final 63b955ad333c1d4e3cc2f3f4eb73187a1629cef7, CI 41167167347 con cuatro jobs correctos: 197 Python, 31 SQL Server (dos regresiones nuevas), 267 .NET, 68 E2E y smoke Production. Sin pruebas SQL locales ni SSH al VPS. graphify update . no disponible (127). Pendiente JSON de aplicación de reparación y prueba del botón Reintentar guardado.


## 2026-10-31 — I07: reparación del canal aplicada por el usuario

El usuario verifica SHA 39147bfb8d029c5865c102fec05e6d4da837400be78abeec12d2afd816c3fa6e y ejecuta PRODIMT_Reparar_Canal_Admin_I07.py --apply por SSH/entrada estándar. JSON de revisión 20261030-admin-channel-repair1: repaired/completed, canal creado/verificado, auditoría insertada y conteos existentes conservados. Sin migraciones, reinicio, reproducción de pedidos ni impresión de secretos.

Se actualizan continuidad, estado, I07 y evidencia. application_save_verified=false es esperado porque el programa no envía pedidos; channel_missing=true pertenece al preflight anterior a insertar. No repetir reparación. Falta Reintentar guardado en la misma pestaña/referencia y confirmar una sola entrega con sus cantidades. No se declara guardado real ni aceptación de negocio a partir de este JSON. Sólo documentación, sin repetir suites ni regenerar artefactos, y sin SSH directo desde este entorno.


## 2026-10-31 — I08: configuración amplia y días de trabajo

El usuario aporta imágenes privadas del espacio desperdiciado en configuración y pide usar ancho con márgenes, vista habitual de laptop sin scroll y adaptación a tablet/móvil. Solicita siete casillas con marcada=trabaja/sin marcar=descansa. Se conservan las imágenes/datos fuera del repositorio.

Se extrae el HTML del componente de catálogos y reorganiza sólo la ruta enfocada: cabecera compacta, productos en filas, unidades/contexto, orden/posiciones/abreviaturas, aprobación explícita, calendario y máquinas laterales, tokens desplegables. Ancho y cabecera se amplían sólo mientras esta ruta está activa. En móvil se apilan controles con desplazamiento vertical; listas largas mantienen scroll propio. No se oculta información mediante overflow global.

Nuevo componente semanal reutilizado también en el modal de cliente, con inversión de restDays I06. Guardar días consulta el cliente vigente para conservar entrega/contacto y detecta un calendario cambiado; no toca borrador ni versión leída del perfil. El contrato PUT heredado no recibe concurrencia atómica nueva. Descansar no crea demanda, NoOrder, cancelaciones o desactivaciones.

Build Angular correcto con advertencia de estilo 7.83 kB, bajo límite 8 kB sin relajar presupuestos. 79 E2E locales correctos, once nuevos, incluidos calendario/persistencia/conflicto y tres productos en 1366x768 sin scroll de página; revisados también 390/768/1920 px con datos ficticios. 206 Python correctos, nueve del paquete/instalador frontend. Browser local Chrome headless 148 mediante copia temporal. graphify no disponible (127).

La revisión del flujo completo detecta que el endpoint heredado de pendientes devuelve todos los clientes sin respuesta, incluidos descansos. Se conserva ese contrato y la capa de datos del frontend cruza los calendarios persistidos con la fecha de servicio explícita. Descansos se ocultan y pueden mostrarse al final para capturar excepciones; no se usa el estado de hoy para otra fecha. Se preserva la captura abierta bloqueando ese filtro. Se corrige además el reintento de carga tras error y se ignoran respuestas de otra consulta/fecha. Tres E2E nuevos verifican lunes/domingo con navegador UTC+14, captura excepcional sin pedidos/NoOrder y recuperación de fallo.

Se prepara instalador nativo I08 sólo frontend, con payload verificado por hash, comprobación HTTPS y autorización, snapshot privado y restauración del enlace ante fallo/interrupción. Código be3995fdce6948ff00f44edd6025a1da1899887c, [CI de cierre](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41217210669) con cuatro jobs correctos: 79 E2E, 206 Python, 267 .NET, 31 SQL Server y smoke Production. Build Angular, 79 E2E locales y 206 Python correctos. Paquete PRODIMT_Configuracion_Cliente_I08.zip verificado y guardado: 170004 bytes, SHA256 5d950c83bcb59ff8b14dda9fb556dfdfe3205b79bd6d9f27dc68e966da2702ab; payload SHA256 3c35c329cf3434839336ffbb43ce2ee2e163cfc28b17d3e12792d4d4c4f328e3. Diez archivos frontend, incluidos avisos de terceros. Conserva backend capture-46fed604732e y cambia sólo frontend a client-config-be3995fdce69. Sin SQL, credenciales adicionales o reinicio. I08 no aplicado aún en el VPS; guardado real del pedido I07 pendiente de confirmar. Conservar cualquier captura incierta antes de recargar. No se operó SSH desde este entorno.

## 2026-10-31 — I09: acceso por enlace y próximo pedido

Usuario autoriza implementar el diseño acordado: teléfono obligatorio, WhatsApp individual, descripción editable, portal rápida/manual y fecha automática con corte 18:00 CDMX. Se parte de I08 y se integra la corrección de descansos be3995f/8977c5f sin tocar la copia de trabajo de la otra sesión.

Implementado en código 6cfdc7ff366a2caa7dac399b9842b3630a30328a y PR #2 en borrador. Fecha, SubmittedAt y evaluación usan recepción única del servidor. Nuevos endpoints aditivos, recibos transaccionales, aislamiento y revalidación de token por solicitud; preserva hash de intentos I07. Sin migraciones. Revisión independiente resolvió respuestas fuera de cliente, mensaje con fecha vieja, revocación al compartir y proxy local para rate limiting.

Verificación local: dotnet test (300 Application + 5 Domain), npm run build, Playwright (94), unittest discover tests/pilot (217), publish linux-x64. CI 41218846462 con cuatro trabajos correctos, incluidos 33 SQL Server reales y smoke Production. Dos casos SQL nuevos comprueban reintento entre hosts y concurrencia. graphify update . no disponible (127), sin grafo previo en esta copia.

Paquete PRODIMT_Acceso_Clientes_I09.zip de 5,860,114 bytes, SHA256 a6c4bd85be72f5a904064e200e60feb6e177ff6947b7f1a9ef4405026136ba25; SHA256SUMS y load_payload verificados. Instalador preserva configuración y permite I07/I08 conocidos, sin SQL DDL, con rollback de aplicación. No se desplegó, importó, registró pedido real o envió WhatsApp. Evidencia detallada en docs/validation/2026-10-31-customer-access.md.

## 2026-10-31 — I09: bloqueo de comprobación previa

Usuario ejecuta ZIP original a6c4bd85... y reporta failed/read-only-preflight/database_permissions_schema_or_channels_unexpected. Cambios de aplicación, migraciones/escrituras SQL y restart false. No se presume instalado I09 ni se envía otro intento apply. Revisión independiente confirma aliases/esquema/JSON coherentes, sin causa concreta demostrada. La comparación ocurre antes de registrar metadata, por lo que el reporte no distingue permisos/canales/historial.

Se prepara diagnóstico independiente con pines del instalador/payload original y allowlist de comandos/SQL de lectura; sólo ejecuta preflight y muestra diferencias sanitizadas. Template install2 registra esas diferencias sin cambiar guarda. Regresión ODBC prueba SELECT exacto con canales ausentes/presentes y DENY UPDATE sobre Customers en SQL efímero. Sin acceso al VPS ni cambios remotos. Pendiente salida del diagnóstico para decidir corrección mínima.

Diagnóstico final: 9,528 bytes, SHA256 0b1c9cf84cdf58dd36e34ac5650ec8a784eef2433e0097923a6387da3872fd0e; 225 Python correctas. Código 64e3680 y CI 41220905526 verifican la consulta exacta mediante ODBC real con canales ausentes/presentes y UPDATE denegado; sin cambios de aplicación. Entregado diagnóstico independiente usando los archivos originales existentes del VPS. Pendiente JSON del diagnóstico con database_mismatches para determinar causa.

## 2026-11-01 — I09: canal Customer válido ausente

Usuario devuelve diagnóstico read-only inspected/completed con base correcta, once migraciones/I07, admin_channel1 y trece permisos1; única diferencia customer_channel0. No acredita todavía ausencia del tipo (puede existir incompatible). Se prepara reparación específica que cuenta tipo y valida índice/forma exacta antes de insertar Customer/IsInternal0/Cliente y auditoríaSystem=2 en transacción. Permisos adicionales comprobados con identidad limitada; sin cuentas, bootstrap, migraciones, reinicio, cambios de pedidos o interpretación de datos operativos.

Pruebas previstas: SQL real de inserción limitada/idempotencia/portal después de reparar, rollback si falla auditoría y rechazo de fila interna/nombrevacío sin sobrescribir. Se conserva ZIP I09 original y se reejecutará su instalador sólo después de verificar el canal. Evidencia del VPS es reportada por el usuario; no se accedió por SSH desde este entorno.

Cierre reparación: código 7d446992e57dc7985065a04e3da387cccd95b538, CI 41318844811 con 37 SQL Server correctas (cuatro nuevas) y 238 Python locales. Los casos nuevos comprueban SQL exacto bajo identidad limitada, rollback/auditoría, idempotencia y captura/reintento de cliente tras reparar. Revisión independiente sin bloqueantes. Script exportado PRODIMT_Reparar_Canal_Cliente_I09.py de 15,310 bytes, SHA256 a8142f74b6d4946063266cf1912bee59a84431ad5a6ac3c440cc4cfc86b154df. Se conserva el ZIP I09 original; reparación e instalación remotas pendientes de ejecución/reportes del usuario. graphify update . no disponible (127); no existe grafo previo en esta copia.

## 2026-11-01 — I09: reparación aplicada e instalación confirmada

El usuario verificó SHA256 de PRODIMT_Reparar_Canal_Cliente_I09.py y ejecutó reparación --apply seguida del instalador original I09. Reportó repaired/completed, channel_created/channel_verified/audit_inserted/existing_data_counts_preserved true; sin migraciones ni reinicio por la reparación. El instalador reportó updated/completed y service_restarted/health_verified/frontend_verified true; once migraciones, Customer/AdminManualCapture y permisos esperados válidos, sin escrituras SQL, migraciones ni cambios de contraseña durante la instalación.

Código activo 6cfdc7ff366a2caa7dac399b9842b3630a30328a, releases backend/frontend customer-access-6cfdc7ff366a. Snapshot privado reportado /var/backups/prodimt-pedidos/customer-access-20261101T150922Z-7dc011800110. Evidencia del despliegue proporcionada por el usuario; no se realizó acceso SSH desde este entorno. No se repite reparación o instalador.

Aceptación de negocio pendiente: recarga/reautenticación, teléfono y vigencia al crear enlace, acceso automático, fecha visible y captura rápida/manual; guardar sólo un pedido real autorizado y verificar su registro único en administración. application_save_verified=false de la reparación no es fallo: el script no crea pedidos. No se ha confirmado guardado real ni envío de WhatsApp. Actualización exclusivamente documental; sin cambios de aplicación ni repetición de las suites ya correctas.

## 2026-11-01 — I10: Tokens en modal responsivo

Usuario aporta capturas del formulario I09 comprimido en 290 px y autoriza moverlo a modal amplio PC/tableta/móvil. Se extrae sólo la presentación a un diálogo nativo fuera del grid; operaciones y estado permanecen en el padre. Cierre/Escape/backdrop/foco y scroll interno, columnas responsivas e historial amplio. Se conserva borrador/enlace al cerrar y se mantiene limpieza al cambiar cliente. Revocación informa dentro del diálogo y bloquea cierre durante operación. No cambian contratos, SQL o reglas I09.

Se preparan builder/installer I10 frontend-only sobre I09 exacto, snapshot y rollback sin reinicio/backend. Build Angular correcto con advertencia previa de estilo de configuración (dentro del máximo 8 kB, sin modificar presupuesto); 250 Python correctas, 12 nuevas. Revisión independiente estática sin bloqueantes de UI/paquete. graphify update . no disponible (127), sin grafo previo. Navegador/CI/ZIP final pendientes al registrar; sin acceso SSH o despliegue I10.

Cierre I10: código 89b51ddc3308b42e5ab9b4e0532826b568beb684, CI 41323199461 con cuatro trabajos correctos: 103 E2E, 305 .NET, 37 SQL y smoke Production; Python local 250. Primer CI 101/103 E2E detectó tarjeta de acceso alta en 1366×768: se compactó en botón de 44 px. El segundo fallo era un fixture GET que omitía el token POST recién creado; se corrigió el fixture manteniendo la guarda real. Capturas de viewport inicial/historial/enlace revisadas a 320/768/1366; matriz automatizada incluye 390/1920. Paquete final PRODIMT_Tokens_Modal_I10.zip,180442bytes,SHA2561ff5df6abbf1ce0066662c1dccb88e1ff503f4291f8fc9754d52c5434f0657fc, payload 94fac288150d38189e11b3785ec8306ac6a6b48ec4e49f34fc78cc3741ebb287. Diez archivos frontend con avisos de terceros; sin activos antiguos del build, mapas o backend. SHA256SUMS y load_payload exportado correctos. Entregado paquete; aplicación remota y aceptación de negocio pendientes.


## 2026-11-01 — I11: productos compartidos y precio por cliente

El usuario aporta imagen privada de productos repetidos por cliente y confirma identidad compartida con tarifa variable por cliente. Se recupera el repositorio y se identifica I09 en rama/PR separados; se trabaja sobre c0566c1f48d3ac87c6f66956beff978cb8217a63 en rama I11 para conservar ese avance. La imagen y datos reales permanecen fuera del repositorio.

Se implementan cabecera de precio y revisiones anexadas con vigencia/registro/actor/motivo, recibo durable de consolidación y precio aplicado en OrderLine. Consolidación con vista previa, huella, colisiones bloqueantes, archivo de duplicados/alias y preservación de perfiles; no se modifican pedidos anteriores. Portal/captura/importación y correcciones consultan tarifa por fecha de servicio; una corrección conserva la tarifa anterior. Precio desconocido no es cero.

Editor e historial en la fila del perfil, importes en detalle administrativo y revisión de duplicados en Productos. Build Angular/backend correctos y primer bloque de 15 pruebas de integración correcto; se amplían casos, validación responsive y SQL real. Schema/migration coherentes mediante has-pending-model-changes. Paquete nativo/despliegue pendientes. No se ejecutan cambios en el VPS ni asignaciones de precio o consolidaciones reales. Se incorpora la evidencia ya aportada de instalación I08; la rama base aporta ahora evidencia posterior de I09 instalado y modal de tokens I10 preparado; se integra ese avance y se renumera este alcance como I11.


### Cierre I11 — productos y precios, 1 de noviembre

Durante la validación se detecta avance concurrente de la rama I09: reporte de instalación I09 y modal de tokens I10. Se integra `9998e30` como segundo padre, se resuelven imports/documentos sin descartar ninguno de los dos flujos y se renumera productos/precios a I11. La base confirmada es backend/frontend I09; el ZIP I11 acepta también modal I10 si fue aplicado después. La primera ejecución CI de productos/precios pasó .NET/Angular/Production y encontró incompatibilidades en fixtures históricos de once migraciones y deserialización enum de una prueba; se corrigen los fixtures sin relajar las guardas de herramientas anteriores.

Código final `148a52dd7428cd1f948441f6709407a22be5944b`, CI 41329868536 con cuatro trabajos correctos: 323 .NET, 46 SQL Server, 114 E2E, 269 Python y smoke Production. SQL valida concurrencia entre hosts, transacciones, historial inmutable bajo identidad limitada y consultas/permisos exactos del instalador. Build linux-x64 y Angular correctos; advertencia CSS preexistente 7.55 kB dentro del límite de error 8 kB, sin ampliar presupuesto. graphify no disponible (127), sin grafo previo.

Paquete final `PRODIMT_Productos_Precios_I11.zip`, 5,742,775 bytes, SHA256 0f97c7bb460b92c1070d9e0f333e49bbe1e60b1f4bcbf867754e0801affb463c, payload 8a43682026c7da6d3dc4a3cf0ef0e47475bf1bfe7d7883748005053e32f6d436. Se verifica ZIP externo/interno, todos los hashes, carga del instalador ya fijado y soporte/inspector idénticos al código revisado. Entrega guardada. Nuevo release prices-148a52dd7428, migración aditiva once→doce con respaldo verificado previo y permisos del historial. No se accedió al VPS, fusionaron PRs, cargaron precios o consolidaron registros reales. Pendientes instalación/aceptación y revisión de equivalencias/precios reales. Datos privados e imagen del usuario fuera de git.


Antes de entregar se reproduce un límite real con motivo de 500 caracteres acentuados: JSON escapado de auditoría mide 3,316 para columna de 2,000. Se conserva el motivo íntegro en revisión/recibo inmutables, y la auditoría breve referencia esos registros en vez de duplicarlo. Regresión local demuestra fallo previo y éxito posterior (18 casos comerciales); se añade caso SQL de nota completa en precio y consolidación. Fuente y ZIP finales actualizados; versión anterior de la entrega conservada por su historial, no desplegada. El código final contempla 323 .NET y 46 SQL, además de 114 E2E/269 Python y Production; las verificaciones del ZIP se repiten sólo por el cambio de binarios/pines.


## 2026-11-01 — I11: corrección de preflight sin cambios de aplicación

Usuario ejecuta paquete original verificado: failed/read-only-preflight/local_operation_failed; todos los indicadores de cambios, migraciones y reinicio false. La revisión local reproduce omisión de QUERIES en el inspector, que deniega PERMISSION_QUERY antes de invocar sqlcmd. El adaptador general ocultaba el código fijo InspectionError como fallo local. Se reconoce el defecto del instalador y se corrige sin atribuirlo a contraseña, permisos SQL o entorno remoto.

Fuente 152cfc95ab2d68cf8f32c9867b4305bb1a329628, revisión 20261101-commercial-catalog-install2. Permite sólo PERMISSION_QUERY/NEW_SCHEMA/PRICE_PERMISSIONS, conserva guardas y deniega consultas ajenas; traduce sólo excepciones de código fijo e informa etapa sin imprimir salidas crudas. Cuatro pruebas reales de composición nuevas: dos fallan antes de la corrección en sql_query_not_authorized; 273 Python locales después. Se simulan únicamente SO/transporte/propiedad de fixtures, conservando proceso, configuración, política SQL, envoltura y parser reales.

Se exporta instalador v2 independiente de 32,663 bytes, SHA256 b1185a8ebb01fc139410c55f4d2d8e8a23bd709d24991d76c5fb9a7cffd659e0. ZIP actualizado de 5,743,517 bytes, SHA256 671c743b7da1b98a05dd032aa16e3e75aabd4f0de43a8b0e9c86c02c6f834c1d; carga/CRC/hashes correctos y payload idéntico a la entrega ya copiada, 8a43682026c7da6d3dc4a3cf0ef0e47475bf1bfe7d7883748005053e32f6d436. El backend/frontend y migración siguen siendo fuente148a52d; sólo se cambia instalador/LEEME/hashes del ZIP. CI inicial 41339805853: .NET/SQL/Production correctos, un fallo de sincronización de una prueba de navegador. Entregas verificadas y guardadas. No se operó VPS, reintentaron migraciones o alteraron permisos por este incidente. graphify sigue no disponible (127), sin grafo previo.


La CI del actualizador pasa .NET/SQL/Production y detecta una carrera del helper de navegador al llenar el precio antes de la primera escritura ngModel del modal: esperaba 25.125 y envió 2025.125. Se espera el precio inicial 20 del fixture y se comprueba valueAsNumber después de llenar; no se modifica código de aplicación, precio esperado, binarios o payload. Tres repeticiones locales correctas. Código de sincronización de prueba 559c4dc2018285b0dcebf2ffd4f452e338d9442d; CI final 41340426602 con cuatro trabajos correctos: 273 Python, 323 .NET, 46 SQL Server, 114 E2E y smoke Production. Entregas guardadas correctamente: instalador v2 nuevo y versión actualizada del mismo ZIP; se conserva la identidad del ZIP y el payload original.


Cierre de corrección: ambos archivos guardados y verificados, ZIP actualizado bajo la misma identidad y descarga independiente del instalador v2. CRC/hashes/carga correctos; payload original idéntico y aplicación148a52d intacta. Instalador152cfc9 y sincronización de prueba559c4dc; CI final41340426602 completo y correcto. No se realizaron cambios en el VPS; el usuario repetirá primero lectura con v2 y después --apply si planned/completed. Se conservan los respaldos/guardas previstos para la instalación real.


## 2026-11-01 — I11 instalado con actualizador revisión 2

Usuario reporta SHA de instalador v2 correcto, lectura planned/completed con database_mismatches vacío y aplicación updated/completed. Migraciones11→12, migrated_schema_verified, existing_data_counts_preserved y price_history_append_only_verified true. Se verifica respaldo SQL, salud y frontend; reinicio de PRODIMT confirmado, configuración conservada y contraseñas sin cambio. Historial protegido: UPDATE/DELETE de revisiones/recibos y DELETE de cabeceras denegados. Esquema3tablas/27columnas/3índicesúnicos/3columnasíndicevigencia/2checks/5FKs comprobado.

Aplicación148a52dd7428cd1f948441f6709407a22be5944b, backend/frontend prices-148a52dd7428; instalador20261101-commercial-catalog-install2. Snapshot /var/backups/prodimt-pedidos/commercial-catalog-update-20261101T194810Z-6963d06f26a1; respaldo SQL /var/opt/mssql/backup/prodimt-i11-20261101T194810Z-6963d06f26a1/ProdimtPedidos-copy-only.bak. Evidencia aportada por usuario; no se operó el VPS desde este entorno. No hubo restauración automática. Los flags products_consolidated/prices_preloaded false son previstos: consolidación y tarifas requieren confirmación de negocio en pantalla. Instalación confirmada; aceptación funcional, unificaciones y precios reales pendientes. No repetir cargas o instaladores. El PR #3 continúa en borrador, sin fusión a main.

## 2026-11-01 — Revisión de gestión de tokens activos y reenvío

Usuario solicita ocultar historial, copiar token y editar/reenviar desde el modal. Revisión de servicio, entidad, validación de sesiones y Angular: sólo hash persistido; recuperación y edición no existen. Se documenta propuesta con accesos habilitados/no vencidos, edición de metadata conservando el enlace y copia cifrada para recuperación administrativa futura. Tokens anteriores permanecen válidos; no hay rotación o revocación automática. Sustituir exige nuevo ID/revocación transaccional para invalidar sesiones anteriores, o incorporar original validado si se dispone de él. Revisión independiente de seguridad/compatibilidad completada, sin implementación ni cambios de producción. No se ejecutan suites por este registro documental.

## 2026-11-01 — I12 autorizado: renovar accesos y gestionar sólo activos

El usuario aclara que no necesita conservar tokens anteriores y autoriza revocarlos todos, creando nuevos a demanda. Se inicia I12 sobre I11 instalado y rama aislada codex/i12-access-token-management. Copia/reenvío por acción administrativa, metadata editable manteniendo enlace y listado utilizable. Hash más secreto cifrado con clave dedicada; migración atómica con auditoría para legado y despliegue con respaldo verificado. Desarrollo repartido entre aplicación/API, infraestructura/migración, interfaz/E2E, instalador y revisión independiente. Sin acceso SSH, revocación, migración o envío de mensajes desde este entorno.

Cierre local I12: 330 Application +5 Domain correctas; 288 Python y14 crypto correctas. Angular production correcto, siete E2E nuevos correctos; full local120/121 por hot reload de desarrollo y caso restante correcto aislado tras congelar fuentes. Revisión independiente sin bloqueantes. EF modelo/migración coherentes; seis SQL nuevas esperan CI con motor real. La guarda de default bit ahora reconoce cero literal/CAST/CONVERT exactos generados por EF; el test SQL ejecuta la consulta real. graphify update . ausente (127), sin grafo previo. Ningún token real se revocó o reveló desde este entorno.

## 2026-11-01 — I12 validado y paquete entregado

Código `65560ca3cf98f3a1cc44e7f3ef50d4276e1f3df8`, [PR #4](https://github.com/romanrfhack/pedidosProdimt/pull/4), rama codex/i12-access-token-management sobre I11. [CI final 41350276236](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41350276236) con cuatro trabajos correctos: 335 Application/Domain, 66 del proyecto SQL Server/criptografía, 121 E2E y 288 Python más smoke Production. Capturas PC/tableta/móvil e integridad del ZIP revisadas. Paquete PRODIMT_Gestion_Tokens_I12.zip, 7,304,892 bytes, SHA256 `ee52910b3d1d0be45241a4d7accb47c86f31ce6b45bbafc3b7c7369a97b676df`. Instalación y revocación remotas aún pendientes; I11 sigue siendo el último despliegue confirmado. Al aplicar I12 se revocan los accesos anteriores autorizados y se crean nuevos a demanda. No repetir I09/I10/I11 ni reparaciones/importaciones para esta actualización.

CI1 expuso dos aserciones que comparaban IDs Guid como texto frente a CONVERT de SQL Server en mayúsculas; se comparan ahora por identidad Guid. La prueba existente de contraseña espera registro NgModel y verifica conservar el campo antes del POST, sin cambios a producción. CI2 expuso llaves JSON interpretadas por ExecuteSqlRaw del helper de prueba; se usa ADO.NET literal, igual que el instalador. CI3 completo correcto sin modificar SQL productivo/API por esas correcciones.

Publicación limpia framework-dependent con .NET10 (sin runtime/host incorporado; Linux usa el runtime existente); InformationalVersion coincidente con 65560ca. SQL incremental y buildAngular production verificados. ZIP fuente 65560ca, 7,304,892 bytes, payload SHA256 6ba05d78c0a4dfe33cebb18413c879ce0822bf4a683f9a9b3b6222a68a148f26; 68 archivos. Revisión independiente del ZIP exportado, manifest, pines, SHA256SUMS y load_payload/make_installer correctos. Entrega guardada; ningún acceso real se revocó/reveló ni se modificó el VPS desde este entorno. El usuario aplicará el paquete con SQL admin existente y confirmará el JSON y el flujo en navegador.

## 2026-11-01 — I12: preflight bloqueado por identidad de api.env

El usuario verificó el ZIP I12 y ejecutó la revisión `20261101-access-token-management-install1`. El instalador terminó `failed/read-only-preflight`, paso `running-service`, con `environment_file_identity_unexpected`. Todos los indicadores de cambios, migraciones, clave y reinicio permanecen en false. No se aplicó I12 ni la revocación autorizada; I11 sigue siendo el último despliegue confirmado. `health_verified=false` sólo indica que no se alcanzó esa comprobación.

La guarda de `/etc/prodimt-pedidos/api.env` exige archivo regular, root, un enlace, modo exacto `0600` y ruta canónica. La cadena anterior admitía `0640` para root:www-data; es una incompatibilidad posible, no una causa remota demostrada. Revisión independiente del instalador exportado confirma el orden: falla antes de leer configuración, consultar SQL o generar la clave. Siguiente paso: consultar únicamente lstat/modo y booleans de identidad/ruta, sin contenido. No cambiar permisos, relajar la guarda o repetir --apply hasta identificar la condición real. Paquete original conservado; sin SSH desde este entorno.

## 2026-11-01 — I12: diagnóstico confirma permiso heredado 0640

Salida suministrada por el usuario: regular_file, root_owned, www_data_group, single_link y canonical_path todos true; mode=0640. Se aísla el rechazo exacto de la guarda I12: modo0600 requerido frente al0640 admitido previamente. No hay evidencia de alteración de configuración ni fallo de SQL; el intento no llegó a leer api.env, crear clave, migrar o revocar.

Se indica chmod0600 sobre el archivo conocido y reejecutar el instalador/payload originales con --apply y TTY para la credencial SQL existente. Systemd carga EnvironmentFile para el servicio nativo antes del proceso www-data. Sin cambios de contenido, propietario, contraseñas, unidad o payload; ningún reinicio adicional fuera del flujo respaldado del instalador. No se relaja la guarda privada de I12. No se accedió al VPS ni se confirma aplicación de esta instrucción; I11 sigue desplegado según la última evidencia. Registro documental, diff comprobado; no cambios de código ni nuevas suites necesarias.

## 2026-11-01 — I12: SQL207 después de respaldo y clave

Usuario aplicó modo0600 y ejecutó --apply: preflight completo sin discrepancias; respaldo SQL y snapshot de clave verificados, clave creada sin rotación. Fallo SQL207 en database-backup-key-and-migration. Rollback de aplicación con previous_health_verified y encryption_key_retained_after_rollback true; SQL no restaurado y sin cambio de contraseña. Snapshot reportado access-token-management-update-20261102T023700Z-c1d1890da942; respaldo SQL conservado bajo prodimt-i12 con el mismo sufijo. Flags de intento de migración no confirman commit o revocación; próximo preflight sólo lectura determinará esquema12/13 compatible y bloqueará drift parcial.

SQL exportado exacto SHA256 7788b05db38a2cd78b2fbda67bcfd4924e9af99aab3f5b6b9ee7915cce340efe: un batch con tres ALTER ADD y UPDATE de columnas recién agregadas, causante de compilación207 sobre I11. EF MigrateAsync separa comandos y las pruebas previas no ejercían ese batch de sqlcmd. Se prepara instalador revisión2 con GO antes del cuarto IF; transacción y COMMIT único se conservan, sin regenerar clave ni recompilar aplicación o payload. Regresión real del script original/corregido añadida a CI para documentar el defecto y la atomicidad. Sin SSH desde este entorno.

Corrección local: instalador revisión `20261101-access-token-management-install2`, 17 pruebas específicas y 290 Python completas correctas. Exportación independiente `PRODIMT_Instalar_I12_v2.py`, 38,208 bytes, SHA256 `a289e0615dfa7480db31cca55d721a187889390648df5e80ed4991e00b627a12`; pines del payload original `6ba05d78c0a4dfe33cebb18413c879ce0822bf4a683f9a9b3b6222a68a148f26` y aplicación `65560ca3cf98f3a1cc44e7f3ef50d4276e1f3df8` conservados. Se cargan load_payload/make_installer exportados contra los 68 archivos originales; sólo se añaden cuatro bytes GO/separación al SQL en memoria, sin alterar el ZIP. SQL corregido SHA256 `0fc3fc28b218b9716a93e5211960b85ee04836864270eb7abcba6ebb73193bce`. Regresión ODBC real/CI y aplicación remota pendientes. graphify update . no disponible (127), sin grafo previo.

## 2026-11-01 — Cierre de corrección SQL207: instalador v2

Corrección validada: instalador revisión `20261101-access-token-management-install2`, fuente `b8588ab0afb6be059bb8f29091d1586c35185069`. [CI 41379682207](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41379682207) completo con cuatro trabajos correctos: 335 Application/Domain, 66 SQL/criptografía, 121 E2E y 290 Python más smoke Production. Regresión ODBC real ejecuta el SQL exacto del ZIP: reproduce207 sin cambiar I11, verifica rollback de DDL/revocación/historial ante auditoría fallida y éxito12→13 con repetición que conserva accesos protegidos nuevos. No modifica aplicación ni payload.

Entrega independiente verificada y guardada: PRODIMT_Instalar_I12_v2.py, 38,208 bytes, SHA256 `a289e0615dfa7480db31cca55d721a187889390648df5e80ed4991e00b627a12`. Reutiliza el payload original ya subido, SHA256 `6ba05d78c0a4dfe33cebb18413c879ce0822bf4a683f9a9b3b6222a68a148f26`, y binarios fuente65560ca. Ejecutar v2 primero sólo lectura y continuar --apply únicamente si termina correctamente; ambos recorridos conservan y verifican la clave existente. El preflight determina el esquema remoto12/13 y rechaza estados parciales. No repetir v1, regenerar clave, aplicar DDL manual o restaurar SQL por este incidente. No se operó el VPS desde este entorno; instalación I12, revocación efectiva y aceptación siguen pendientes del reporte del usuario.


## 2026-11-01 — I13, catálogo visual por tipo

- Usuario reporta duplicados consolidados y autoriza rediseñar Productos con tarjetas responsivas agrupadas.
- Revisado GET /api/admin/products y DTO: nombre, descripción, estado, unidad y equivalencia; no hay categoría persistida. Agrupación visual explícita sin SQL ni modificación de datos.
- Presentación ancha sólo en Productos, grupos con texto/color, búsqueda sin acentos, filtros tipo/estado, orden numérico y archivo consultable.
- Alta/edición trasladadas a modal bajo demanda, con unidad null y borrador/error/foco conservados; guardado pendiente bloquea cierre/envío repetido.
- Se integra base I12 7ad9bb0 con corrección v2 ya validada en otro chat. I12 sigue pendiente de confirmación remota; I13 no lo instala ni intenta repararlo.
- Se prepara instalador frontend exclusivo sobre I12 saludable, con pines, snapshot, activación atómica, verificación HTTP y recuperación del enlace previo.
- Validaciones y entrega en curso; no se operó el VPS ni consultó la base real.


### Cierre I13

- Fuente de aplicación a6b7cec; paquete2345c7f con ajuste de prueba para CI sin root, sin cambiar aplicación ni permisos requeridos del VPS.
- [CI 41381704462](https://github.com/romanrfhack/pedidosProdimt/actions/runs/41381704462) completo: cuatro trabajos correctos, 335 Application/Domain, 66 SQL/criptografía, 133 E2E, 305 Python y smoke Production. Doce casos nuevos de interfaz y quince del paquete. Build Angular correcto; avisos CSS documentados sin elevar límites.
- Paquete PRODIMT_Catalogo_Productos_I13.zip, 271205 bytes, SHA256 26c27c5e1972af27321ac47efab18692e2fc39ab6a8af5e1d9c13eec30b1cd2d. CRC/checksums, manifest, pines y carga del instalador generado verificados; archivo guardado.
- PR #5 en borrador sobre I12; main492bbe9 y baseI12 7ad9bb0 sin alterar. graphify no disponible. Sin acceso SSH ni consulta a BD real.
- Pendiente: completar I12 con instalador v2 y confirmar remoto, después preflight/aplicación I13 y aceptación visual real. El paquete no adelanta ni reemplaza I12.


## 2026-11-01 — Instalación I13 confirmada por el usuario

- Paquete/hash y archivos internos verificados por WSL; usuario copia el instalador y payload al VPS y comparte las dos salidas.
- Preflight planned/completed sin cambios, salud y release base verificados. Aplicación updated/completed con frontend_verified y health_verified true.
- Activo reportado product-catalog-2345c7f4c27f, fuente2345c7f4c27f89b841344c6a8dfb2b3bfb196285; snapshot /var/backups/prodimt-pedidos/product-catalog-20261102T031948Z-1db3b0cdd020.
- Sin SQL (consultas o migraciones), cambio de backend, reinicio o contraseñas por I13. El preflight verifica el release I12 requerido; no se infieren conteos SQL ni resultados funcionales de tokens que no figuran en esta salida.
- Se actualiza continuidad/estado/evidencia por el reporte, sin operar SSH o reinstalar. No hay código nuevo ni pruebas adicionales necesarias para este registro documental.
- Pendiente: Ctrl+F5 y aceptación visual real de grupos, búsqueda, modal y adaptación a distintos anchos.

## 2026-11-02 — I18 autorizado: usuarios, roles y permisos

- Usuario solicita diseñar e implementar CRUD usuarios/roles/permisos, multirrol y permisos individuales adicionales; referencia Pineda revisada sólo para patrones reutilizables.
- Base recuperada: I17 `cdbfec3071bc2046f0398fbdad6b62bdca6de748`; preserva I12–I15/I17. No integra I16 paralelo.
- Regla aditiva explícita: unión de roles activos y concesiones directas activas; sin Deny. Se prepara resolución vigente por petición, gestión `security.manage`, Administrador protegido, concurrencia, anti-bloqueo y auditoría.
- Documentado contrato I18 y preparación nativa13→14 con respaldo verificado; sin generación/rotación de claves ni revocación de tokens I12.
- Implementación y validación en curso. No se operó VPS/SQL remoto ni se acredita despliegue/aceptación.

### Validación local I18 y protección frente a downgrade

-351 Application+5 Domain correctas, backend/publicación/Angular correctos, EF sin cambios de modelo pendientes.12 pruebas E2E nuevas de seguridad+38 regresiones correctas.16 pruebas específicas de paquete/rollback correctas; suite Python completa devolvió0 pero su resumen local se truncó, conteo completo pendiente de CI.
- Instalador/constructor nuevos fijan fuente/payload/archivos, aceptan sólo backendI12+frontendI15/I17 y requieren respaldo verificado antes de13→14. SQL EF se separa en DDL/seed porGO sin cambiar statements ni cerrar transacción.
- Revisión identifica downgrade inseguro: I12 da administración total a usuarios internos activos. Rollback inmediato exige detener API antes de consultar y verificar revisión inicial/grafo puro; cambios o incertidumbre bloquean I12 y requieren recuperación manual. Regresiones del orden y de stopfallido correctas.
- Preparado transporte ODBC real del SQL exacto del constructor con base aleatoria/credenciales sintéticas de CI: rollback por fallo de seed, preservación de cuentas/contraseñas y repetición sin restaurar roles retirados. Ejecución real pendiente de CI. Sin VPS/SQL operativo, publicación o aceptación de negocio.

## 2026-11-02 — Propuesta I16, pedir otro producto del catálogo

- Usuario solicita en captura manual cliente/administración un modal mínimo de producto del catálogo y cantidad, con pendiente de revisión/configuración para Administración General; no duplicar producto global.
- Revisada captura privada adjunta y contratos/código vigentes de captura, snapshots de precios, configuración de relación y autorización. Ambas capturas rechazan productos fuera del perfil; precio se fija al confirmar y un cambio posterior de tarifa no resuelve por sí solo una partida sin precio.
- Preparada propuesta docs/proyecto/INCREMENTO-16.md: borrador y modal, catálogo público mínimo, guardado de pedido/pendiente en transacción y reintentos durables, bandeja separada, configuración enfocada y resolución auditada inicial del precio.
- Registradas reglas de producción diferidas: Burreras/harina reventa sin máquina; producción interna con asignación diaria humana y preferencia permanente separada. No heredar máquina del cliente a reventa ni inferir abastecimiento por ausencia de máquina.
- Pendiente funcional a consultar: si una partida nueva continúa el flujo operativo con precio pendiente o espera revisión administrativa; no asumir autorización de producción/entrega sin esa definición.
- Rama de diseño codex/i16-add-customer-products sobre checkpoint I15 afb8f3a. No aplicación modificada, tests nuevos, migraciones, paquete, SQL o SSH. I15 sigue en validación y no se afirma despliegue.


## 2026-11-02 — I16 autorizado: pedido continúa con precio pendiente

- Usuario confirma el flujo recomendado y autoriza implementar. Integrado cierre I15 71461b7 y su instalación reportada, conservando el mensaje I14 y rejillas.
- Servidor: selector seguro, validación manual ampliada a catálogo activo sin saltar relaciones inactivas, guardado de solicitud/referencias junto al recibo/pedido, bandeja y resolución de snapshots null con vista previa, vigencia, versión y auditoría. Perfil/posiciones no cambian al capturar.
- UI: selector modal compartido y borrador en ambas capturas, conservación de productos añadidos al refrescar, bloqueo de cambio a modo rápido para no perder líneas, bandeja y revisión enfocada con reintento durable de confirmación.
- Máquina: nuevos productos sin herencia, relación con flag explícito persistido; versiones antiguas/importaciones omiten el campo sin sobrescribirlo. Preferencia y producción diaria no se equiparan; no se implementa planificación.
- Dos tablas y columna nuevas, migración20261102152307 13→14 sin aplicar en VPS. Build Angular y 335 pruebas previas correctos. Regresiones nuevas/SQL real/paquete nativo pendientes de cierre; no se declara entrega o despliegue.

## 2026-11-04 — C1: preparación nativa y pruebas pendientes autorizadas

- El usuario pide continuar con pruebas e instalación de C1. Último despliegue confirmado: I23 `aa802e2`, ambos releases `ordering-schedules-i23-aa802e210d15`, 18 migraciones. C1 permanece sin desplegar; sin cambios en datos o configuración productivos ni publicación GitHub.
- Nueva ejecución de 499 pruebas Domain/Application y 42 componentes correctos; build Angular y typecheck correctos. Playwright colecta 240 casos, pero Chromium local aborta antes de assertions por `socket() failed: Operation not permitted`.
- Primer pase SQL Server real: 101 casos, 94 correctos y siete fallos históricos de fixtures. Los cuatro casos nuevos de auditoría pasaron. Se corrigen versiones guardadas, SQL parametrizado y modelo legado en las fixtures; la repetición completa dio **101/101 correctos, cero fallos y omisiones**, en SQL Server 2022 Developer `16.0.4205.1`. Se conserva el pase inicial junto a logs/TRX finales, sin cambios nuevos en aplicación ni expectativas relajadas. Modelo EF sin diferencias pendientes.
- Python final: 581 casos, **577 correctos, cuatro omisiones históricas y cero fallos**. Se añaden 47 controles C1: 21 de instalador, 13 de constructor y 13 del helper SQL; evidencia `python-all-final.log`.
- Gate SQL exacto 18→19 correcto en SQL Server real: metadata estricta, preservación de 33 tablas, Unicode con permisos de aplicación, rollback forzado, replay y limpieza comprobados; rechazo de downgrade con pérdida `51024` y downgrade seguro verificados. Evidencia `c1-exact-sql.json`; el instalador lo repetirá en el VPS antes de cambios operativos. No acredita despliegue.
- Validador portátil correcto: **7/7 casos EF/HTTP con SQL Server real**, limpieza comprobada de las dos bases UUID; evidencia `c1-portable-sql.json`. Candidato preparado para ejecutar el gate obligatorio de 240 casos de navegador en WSL. C1 continúa sin desplegar y sin aceptación humana.
- Preparado candidato integrado con instalador C1 propio sobre I23 exacto. WSL exige navegador completo del commit, sin omisiones; VPS exige siete casos EF/HTTP y SQL exacto 18→19 con rollback/replay, permisos, preservación y limpieza antes de detener la aplicación. Respaldo verificado antes de DDL; checkpoint sincronizado y recuperación hacia delante con el mismo paquete.
- Evidencia y resultados posteriores: [validación nativa C1](../validation/2026-11-04-c1-native.md). Sólo un reporte `updated/completed`, 19 migraciones, salud/backend/frontend correctos y sin recuperación pendiente acreditará instalación; aceptación humana sigue separada.

## 4 de noviembre de 2026 — C1, navegador WSL y expectativa heredada

Dependencias Chromium instaladas por el usuario. Candidato e769: 79 correctas, una fallida, 160 no ejecutadas; sin scp/SSH/despliegue. customer-next-order buscaba «cambiarlo» y el aviso vigente desde I23 usa «cambiarla». Se corrige sólo el selector y se conserva visibilidad, cantidades, cero envíos y responsive. Runner ejecutará todos los casos y emitirá diagnóstico separado sin autorizar instalación. [Detalle](../validation/2026-11-04-c1-browser-wsl.md). Aceptación de las 240 pruebas y despliegue pendientes; binarios/SQL permanecen idénticos.

## 4 de noviembre de 2026 — C1 R4, margen vertical detectado por el gate

- ZIP R3 verificado por SHA y bundle `7a67d7a`; wrapper canónico ejecutado una
  sola vez después de descargar Node 24.22.1 con hash fijado. Dependencias,
  build Angular, 47 componentes y typecheck correctos.
- Playwright: 240 colectados, **239 correctos, uno fallido, cero omitidos y cero
  inestables**. Reporte SHA-256
  `778dce71613e9b4309539ffcadc250d938317d4af6d3402aa5e817b181d4dd1c`.
  El wrapper se detuvo antes de SCP/SSH; sin SQL, respaldo, migración, reinicio
  o cambio productivo.
- Único fallo: configuración 1366×768 con documento de 770 px frente al máximo
  769. R4 reduce sólo el padding vertical de escritorio de 10 a 8 px, sin
  cambiar el límite, ocultar overflow o retirar controles.
- Repetición focal: 4/4 viewports correctos; 1366×768 queda en 768 px y todas
  las acciones/casillas permanecen completas. Log privado fuera del checkout,
  SHA-256 `1c4ac41b70c4b5a4520eab92f1c64fcc7733d231ad24ac8bd47dfd7ccb4d98e3`.
- Pendiente fijar el nuevo commit, reconstruir el frontend/paquete y ejecutar
  el gate completo del nuevo SHA. C1 continúa sin desplegar; I23/18 migraciones
  sigue siendo la última instalación confirmada.

## 4 de noviembre de 2026 — C1 R5, bloqueo de permisos R4

R4 4080152 pasó240/240 en dos ejecuciones, pero el preflight real del VPS falló
sin cambios por audit_permissions_unexpected. El diagnóstico del usuario confirmó
I23 exacto,18 migraciones, releases ordering-schedules-i23-aa802e210d15 y
AuditLogs1111, frente al1100 exigido por una fixture con DENY artificial.
El reporte del segundo gate es46de425f49dc2eaf1b09a6a136dbce9ba7ff2f2e90b73bc3be4b597d178a7241.
Transferencia posterior completada; no se aplicó C1, respaldo, DDL ni SQL temporal VPS.

R5 se trabaja en clon aislado del bundle local verificado; preserva las copias R4,
trabajo previo e I23 instalado. Corrige herramientas de entrega, tests y documentos:
perfil1111 entero exacto, referencia privada durable vinculada a fuente/payload,
comprobaciones de preservación en stage/DDL/salud/recuperación y bloqueo del rollback
si los permisos cambian o no pueden comprobarse. No se ejecutan permisos SQL
operativos ni se cambia backend/frontend/validador .NET/migraciones. F24 continúa
separado; conservar1111 no convierte AuditLogs en append-only.

Regresión sobre R4 reproduce el fallo. C1 Python:74/74; suite completa607 casos,
604 correctos, tres omisiones históricas root y cero fallos. SQL exacto simulado
comprueba la observación previa y las cinco transiciones; SQL Server real no está
disponible localmente y deberá repetirse en el VPS. Entrada R4:557/557 archivos
verificados y471 blobs de fuentes relevantes iguales para reutilizar los binarios
sin afirmar recompilación. El wrapper puede continuar desde transferencia sólo
con gate/reporte/hashes del mismo paquete, manteniendo preflight y gates remotos.

SSH directo del agente falla por socket Operation not permitted. El navegador R5
requiere el SHA nuevo limpio; sus resultados y los artefactos posteriores se
registrarán fuera del checkout para evitar referencias circulares. C1 sigue sin
instalación confirmada y no hay publicación GitHub. [Detalle](../validation/2026-11-04-c1-r5-permissions.md).
