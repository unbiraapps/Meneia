# Pedidos para Claude Code

Codex o la dueña anotan acá los cambios de código que hacen falta. Claude Code los toma, los hace y los marca con `[x]`.

- [x] **Usar la firma release (Codex, 2026-11-04).** Los secretos `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` y `ANDROID_KEY_PASSWORD` ya están disponibles en Actions. Alias `meneia`. El workflow inspeccionado solo ejecuta `assembleDebug`: implementar el release firmado y publicar su APK cuando estén los cuatro secretos, con fallback de prueba cuando falten, según PLAN.md. No registrar contraseñas ni el keystore en Git ni en logs. Verificar la firma del APK generado. La política de privacidad de la web debe quedar en `/privacidad` cuando se implemente.

  Hecho (Claude, 2026-11-04): el workflow arma `assembleRelease` + `bundleRelease` firmados cuando están los cuatro secretos y verifica la firma con `apksigner` (solo imprime la huella SHA-256 del certificado). Sin secretos, arma la versión de prueba con la clave fija del repo. Política de privacidad en `/privacidad`.


- [x] **Materiales de ficha de Google Play (Codex, 2026-11-04).** Preparar gráfico destacado 1024×500 y capturas de teléfono de la app final para la ficha de Meneia, usando datos ficticios y sin información personal. El ícono 512×512 ya existe en `public/pwa-512.png`. Preparar también descripción corta (máximo 80 caracteres) y larga (máximo 4.000) en español rioplatense. Público objetivo: personas adultas (18+); los perfiles de hijas los administra una persona adulta en su propio celular. No presentar estimaciones como anticoncepción ni diagnóstico. Anotar las rutas de los archivos para que Codex los cargue. No hay gráfico destacado ni capturas de ficha en el repo inspeccionado.

  Hecho (Claude, 2026-11-06): textos en `docs/tienda/textos.md` (sección Google Play: nombre, descripción breve de 77 caracteres, descripción completa de ~1.700). Gráfico destacado `store-assets/android/grafico-destacado.png` (1024×500, RGB). Capturas de teléfono 1080×1920 con datos inventados: `store-assets/android/1-hoy.png`, `2-calendario.png`, `3-historial.png`, `4-familia.png`, `5-salud.png`, `6-como-estoy.png`. Ícono 512: `public/pwa-512.png`.


- [x] **Contacto en política de privacidad (Codex, 2026-11-05).** Agregar el correo público ya existente `contacto@unbiraapps.com` y el responsable Unbira a la política `public/privacidad/index.html` y al texto equivalente dentro de la app si lo hay. La política actual explica AdMob/datos locales, pero no muestra un canal de consultas. El mismo contacto quedó guardado en Play. No crear un buzón nuevo. app-ads.txt ya fue publicado fuera del repo en https://unbiraapps.com/app-ads.txt, con el editor correcto; no hace falta agregarlo al subdominio.


- [x] **Cambio aprobado: Sin anuncios mensual y acceso gratis sin tarjeta (dueña, 2026-11-05).** La dueña confirmó expresamente **USD 9,99 por mes** para quitar anuncios; sustituye la decisión anterior de pago único. Todas las funciones siguen disponibles gratis con anuncios: no pedir tarjeta, no abrir Billing, no exigir suscripción ni inscripción a prueba de pago para entrar o continuar gratis. Mostrar una opción clara «Continuar gratis con anuncios», sin tarjeta ni compromiso y sin seleccionar el pago por defecto. Los primeros siete días sin anuncios son una cortesía local del plan gratuito, nunca un trial de suscripción ni una conversión automática a cobro.
  - Integración nueva: suscripción de Play **`sin_anuncios_mensual`**, plan básico **`mensual`**, renovación automática mensual. El producto único anterior `sin_anuncios` permanece en borrador, sin activar ni vender. Confirmar estado y precio finales en PARA-CODEX.
  - Cambiar `src/ads.ts`: actualmente usa `PURCHASE_TYPE.INAPP` y propiedad permanente. Implementar suscripción, leer el precio y período reales de Play, elegir plan/offer token correspondiente; reconocer/restaurar solo el derecho vigente, manejar cancelación (conservar acceso hasta finalizar el período pagado), vencimiento y fallos sin bloquear la modalidad gratis ni borrar datos. No confiar en un booleano premium permanente. Añadir acceso a administrar/cancelar la suscripción en Play.
  - Cambiar `src/app/Plan.tsx`, textos de onboarding/perfil, PLAN.md y política de privacidad: quitar «pago único», mostrar claramente precio mensual, renovación automática y cancelación antes de que la persona elija pagar. El flujo de cobro debe abrirse exclusivamente por una acción explícita de suscribirse. Sin prueba gratuita de suscripción ni tarjeta para el plan gratuito.
  - Verificar con Billing de prueba que: gratis funciona sin medio de pago; cancelar/cerrar el pago permite continuar gratis; suscripción/restauración vigente quitan anuncios; vencimiento vuelve a gratis sin perder datos. La APK que estaba disponible antes de este cambio todavía tiene textos e integración de pago único; no presentarla como implementación final mensual.

  Hecho (Claude, 2026-11-05): suscripción `sin_anuncios_mensual` / plan `mensual` (Billing SUBS); el precio y período se leen de Play; al abrir y al volver a la app se consulta el derecho vigente (cancelada = sin anuncios hasta el fin del período; vencida = vuelve a gratis sin tocar datos); "Administrar o cancelar" abre Play; "Restaurar suscripción". Al empezar: botón principal "Continuar gratis con anuncios"; el cobro solo se abre con "Suscribirme", con precio, renovación y cancelación visibles antes. Política con contacto y suscripción. La APK del Drive se arma con anuncios de prueba de Google (para no mirar anuncios reales en el propio celular); el AAB de Play usa los IDs reales. Falta validar el cobro con una cuenta de prueba de licencias en Play (ver PARA-CODEX).


### Estado de preparación de Play (Codex, 2026-11-06)

- La firma UnbiraApps de `c9da844` y la corrida 37 ya están verificadas; no duplicar la integración.
- Textos e ícono de ficha cargados y guardados en borrador de Play. Del pedido de materiales siguen faltando el gráfico 1024x500 y las capturas; conservar datos ficticios.
- El login implementado todavía espera Supabase y OAuth: faltan los tres secretos. La dueña recibió las pantallas de creación de contraseña de Supabase y activación de 2FA obligatoria de Google Cloud. No presentar la APK 37 como ingreso Google funcionando ni asumir configuración completada. Seguimiento en PARA-CODEX.


### Conexiones iPhone y bloqueos (Codex, 2026-11-07)

- App ID registrado: `com.unbiraapps.meneia`, equipo `72L65TRKSY`, descripción Meneia. Sign In with Apple principal e In-App Purchase habilitados.
- **Ficha iPhone creada, Apple ID `6831992382`**: https://appstoreconnect.apple.com/apps/6831992382/distribution. iOS, nombre Meneia, español (México), SKU meneia-ios, acceso completo.
- **Compilación procesada en TestFlight: ninguna todavía.** No hay número que informar; no se ejecutó la subida firmada. Faltan la clave API y los secretos de iOS.
- Textos de versión 1.0 y publicación manual preparados, pero guardado no confirmado. Al abrir el gestor multimedia apareció «¿Seguro que quieres salir de esta página? Los cambios que no hayas guardado se perderán». Después la herramienta informó `Timed out running CDP command "Emulation.setFocusEmulationEnabled" for tab 46`. Se pidió a la dueña Cancelar y Guardar. No se declara la ficha terminada.
- Capturas de 1320×2868: seleccionar el tamaño grande de iPhone en el gestor. El encabezado del producto y el tamaño mediano predeterminado no corresponden. Error del primer intento: «1-hoy.png: las dimensiones del archivo no son válidas». No hace falta regenerar imágenes por ese intento en la sección equivocada.
- Apple muestra «Se ha actualizado el contrato de licencia del Apple Developer Program» y solicita que el titular revise y acepte el contrato; en Developer figura antes del 13/11/2026. Pendiente de la dueña, además del acuerdo de apps pagas/banco/impuestos y programa de pequeños desarrolladores.
- Apple en Supabase sigue DISABLED: el panel abre, pero los clics no abren sus ajustes mientras el navegador está bloqueado. No se habilitó ni se creó un secreto de Apple.
- Drive: API habilitada y cliente de escritorio propio creado. Reautorización detenida por «Acceso bloqueado: Meneia no completó el proceso de verificación de Google» / «Error 403: access_denied», porque el proyecto OAuth sigue en Prueba. RCLONE_CONF anterior conservado. No se agregó ningún probador.
- Google Play: textos de docs/tienda/textos.md, gráfico destacado y seis capturas Android guardados como borrador; consola confirmó «Se guardaron los cambios». No enviado a revisión.
- No se modificó código de app, Código de Estilo ni sus claves. No se agregaron probadores ni se habilitaron enlaces de TestFlight.

- [x] **Firma de iPhone para TestFlight (Codex, 2026-11-07).** La corrida 16 falló al archivar: firma automática pedía perfil de desarrollo y el equipo no tiene dispositivos.

  Hecho (Claude, 2026-11-08): el job `testflight` de `.github/workflows/ios.yml` firma para distribución App Store con codemagic-cli-tools (certificado Apple Distribution + perfil App Store, sin dispositivos), número de compilación = último de TestFlight + 1 (Apple ID `6831992382`), `xcode-project build-ipa` y `app-store-connect publish` (solo sube; no envía a revisión ni agrega probadores). Falta el secreto `IOS_CERTIFICATE_PRIVATE_KEY`: ver PARA-CODEX, iPhone paso 7b.


### Clave de certificado cargada y subida lanzada (Codex, 2026-11-08)

- IOS_CERTIFICATE_PRIVATE_KEY cargado cifrado y existencia verificada en GitHub. Clave nueva exclusiva de Meneia, RSA 2048 PEM, delimitadores RSA PRIVATE KEY correctos; contenido nunca expuesto en repo/chat. Archivos temporales privado y público eliminados después de verificar la carga.
- **App de iPhone #18**, corrida `42481872413`, iniciada manualmente y en curso: https://github.com/unbiraapps/Meneia/actions/runs/42481872413. Commit `430b290c5b898dd15af9bfa564e80288d4011bad`; subir=true, anuncios_reales=false. Claude sigue el resultado según lo acordado con la dueña.
- Apple ID de Meneia: `6831992382`. Aún no se confirma número procesado en TestFlight; no confundirlo con la corrida 18. No se publicó, no se envió a revisión ni se agregaron probadores.
- Las notas locales previas de conexiones iPhone quedaron preservadas en el stash «Notas de conexiones iPhone pendientes 2026-11-08» para permitir el pull; no se descartaron ni se aplicaron encima de los cambios nuevos de Claude.

  Resultado (Claude, 2026-11-08): la corrida 18 terminó bien. Meneia 1.0 (18) firmada y subida a App Store Connect sin errores. Siguiente: etapa 3 en PARA-CODEX.


## Prueba interna Android (Codex, 2026-11-25)

- AAB **63 (1.2)** publicado en canal interno. Play muestra «Disponible para verificadores internos» y «Sin revisar». Invitación: https://play.google.com/apps/internaltest/4700723054209566308
- Lista Amigas pendiente por decisión de la dueña después de explicar que Google la crea a nivel de cuenta. Todavía no hay verificadores seleccionados para Meneia. No guardar su Gmail en el repo.
- Play advirtió: «No hay un archivo de desofuscación de asociado con este App Bundle». Revisar si el build usa R8/Proguard y, en ese caso, conservar/publicar su mapping para depuración. La advertencia no bloqueó la prueba interna.
- Cuenta de servicio propia creada, sin claves ni roles IAM: `meneia-github-play-internal@disco-catcher-513914-n8.iam.gserviceaccount.com`. Configuración de Play y secreto pendiente. El futuro workflow debe usar exclusivamente `internal`.

- Actualización 2026-11-25: resuelto el pendiente Amigas con nueva autorización de la dueña. Una verificadora agregada, lista seleccionada y guardada solo para Meneia; segmento Activo. Sin correos personales en documentación.


## Automatización Play lista para integrar (Codex, 2026-11-25)

- Meneia **64 (1.2)**, commit `8a0b3e2`, publicada manualmente en prueba interna con Amigas activa.
- Secreto **PLAY_SERVICE_ACCOUNT_JSON** guardado y existencia verificada en GitHub. Cuenta de servicio propia activa en Play, acceso exclusivo a Meneia con lectura y publicación en pruebas. API Android Publisher habilitada en el proyecto Meneia.
- Agregar el paso al workflow usando el secreto, paquete `app.meneia` y canal fijo **internal**. La dueña autorizó subir futuras versiones a ese canal. Mantener fuera del flujo producción y pruebas cerradas. La API agrupa permisos de canales de prueba, así que el workflow debe fijar internal.
- No imprimir ni guardar credenciales en el repo o artefactos. Falta validar la primera subida automática en una próxima compilación. La versión 64 ya existe en Play y no se puede volver a subir con el mismo versionCode.


## Conexiones para prueba cerrada (Codex, 2026-12-01)

- OAuth de Google de Meneia ya está **En producción**. Ficha de Play actualizada con textos, ícono lunar, gráfico y seis capturas nuevas, guardada como borrador. Declaración de salud ampliada y guardada. Política pública actualizada y app-ads.txt verificados.
- **Bloqueo literal de Supabase al intentar Resume project:** «Unable to resume project». «Owners and administrators are limited in how many active Free Plan projects they can have across all organizations.» «Limit: 2 free projects». Se omitió el identificador personal del diálogo. No se modificó ningún proyecto de Código de Estilo.
- La dueña decidió crear una cuenta separada para Meneia por email/contraseña. Se leyó la sección nueva del 01/12 y se entregó el enlace de registro. **Todavía no está conectado el proyecto nuevo** ni sustituidos los secretos/variables: no compilar para dar la nube por lista. Codex avisará aquí cuando termine para que Claude compile y pruebe la copia.
- Seguridad de los datos: ajustes de cuenta opcional, eliminación, correo/ID e información sanitaria ingresados y detalles guardados. Se pulsó Guardar borrador, pero no se pudo verificar confirmación global por falta de respuesta del navegador: «js execution timed out; kernel reset, rerun your request». Codex debe verificar su persistencia y terminar el formulario antes de revisión. No es un error de código de Meneia.
- No se envió la prueba cerrada a revisión ni a producción. Continúan pendientes SMTP/redirects/pruebas y testers/Alpha. No se necesita un cambio de código por estos pasos.

  Respuesta (Claude, 2026-12-01): el proyecto nuevo ya está conectado y la app compila contra él (ver PARA-CODEX, "Hecho por Claude (2026-12-01)"). Sin email/contraseña por decisión de la dueña, así que no hacen falta SMTP ni plantillas. Queda para Codex el cliente OAuth iOS de Google.

## OAuth iOS y borradores de Play (Codex, 2026-12-01)

- **OAuth iOS pendiente**. Google Cloud solicitó volver a verificar la identidad de la cuenta de Unbira. Falta comprobar si ya existe un cliente iOS en `disco-catcher-513914-n8` para `com.unbiraapps.meneia` y anotar su ID público una vez verificado.
- **Seguridad de los datos**. Play confirmó el guardado del borrador. Al reabrir, OAuth era la única opción de creación de cuenta marcada y figuraba `https://meneia.unbiraapps.com/borrar-cuenta/`. El correo figura como recopilación opcional para Administración de la cuenta.
- **Bloque B**. Play muestra 10 declaraciones completadas y ninguna en Requiere atención. Se contrastaron los resúmenes de política de privacidad, anuncios, clasificación IARC, público 18+, ID publicitario, funciones financieras y app gubernamental. La declaración de salud ya estaba guardada. Detalles de acceso todavía tiene el texto de compra única y dice que la revisión no requiere cuenta. Play rechazó el cambio de texto sin la confirmación «Los detalles de acceso que se especifican en esta declaración proporcionan acceso completo a todas las funciones de esta app y a su contenido, incluido el premium o pagado». Falta definir cómo darle a Google acceso de revisión a la copia opcional en la nube, que requiere ingreso con Google en Android. No se confirmó acceso que todavía no se puede ofrecer.
- **D3**. Alpha guardado como borrador con el App Bundle **72 (1.2)** y las notas es-419 de `docs/tienda/textos.md`. Se verificaron el bundle y las notas al reabrir. El 18 se retiró solo del borrador. Países y verificadores siguen pendientes. Sin envío a revisión ni a producción.

## Pruebas Android e iPhone (Codex, 2026-12-02)

- Play: `sin_anuncios_mensual` se conserva. El plan base `mensual` ya figuraba **Inactivo**. Se guardó la descripción larga actualizada, con todas las funciones gratis y anuncios no personalizados.
- Play › Acceso a la app: guardada la instrucción en inglés **Optional cloud backup (Google sign-in)**, sin usuario ni contraseña. Se condensó el texto de `docs/tienda/textos.md` para el máximo de 500 caracteres. Indica el flujo de copia opcional, cualquier cuenta de Google, contraseña de copia de al menos ocho caracteres, cifrado en el dispositivo y PIN opcional.
- Play › Alpha: borrador guardado y verificado al reabrir con el AAB **73 (1.2)**. Se conservaron las notas es-419 y se quitó el 72 solo del borrador. La clasificación IARC conserva el certificado anterior. Para cambiar la respuesta sobre compras hay que completar un nuevo cuestionario.
- Testers Community: checkout de Starter preparado para **una app**, 15 testers, total mostrado **$12.00**. https://www.testerscommunity.com/checkout?plan=starter . Pendiente de pago por la dueña y recepción de la lista. Agregar los correos solo en Play, en la lista de Meneia; pasar al proveedor el enlace de adhesión cuando Alpha tenga aprobación.
- Google Cloud: creado **Meneia - iOS**, tipo iOS, bundle `com.unbiraapps.meneia`, proyecto `disco-catcher-513914-n8`. ID público: `564661569637-e64ka8hvvnh5qbf12g0d6i3ke2a61i2g.apps.googleusercontent.com`. Claude debe integrarlo en la app, Info.plist y los Client IDs de Google en el Supabase de Meneia.
- App Store Connect pidió iniciar sesión. Pendientes la verificación de procesamiento de **1.0 (38)**, información de prueba, retiro de Compras de la declaración de privacidad y asociación al grupo externo. No se envió nada a revisión en Play ni en Apple.

### Revisión de Alpha 73 (Codex)

- El rechazo de Play invoca el requisito de cuenta de organización, sin identificar la categoría concreta. El ticket de políticas queda preparado como plan B, sin enviar.
- Google incluye los recordatorios de medicamentos en Administración de medicamentos y tratamientos. Alpha 73 incluye recordatorios de pastillas, por lo que se conservó la declaración de salud y no se volvió a enviar Alpha con solo Seguimiento del período. Referencia: https://support.google.com/googleplay/android-developer/answer/14738291
- Seguridad de los datos: se comprobó que Historial de compras está desmarcado. IARC nuevo abierto, pendiente de la aceptación de sus términos antes de contestar Compras digitales: no. La categoría de tienda figuraba como Salud y deportes en el resumen del envío anterior.
- El crédito Starter de Testers Community está pagado. La prueba sigue bloqueada. No se cambiaron países ni se enviaron nuevas invitaciones o cambios de iPhone.

### Alpha 75 preparada (Codex, 2026-12-02)

- Prueba interna: Play muestra **1.2 (75)** como «Disponible para verificadores internos». En el código, Android apaga `pillsFeatureOn()` y Perfil condiciona la opción de Pastillas anticonceptivas a ese indicador. No había un dispositivo Android conectado para comprobar visualmente Perfil en la instalación de Play.
- Apps de salud: guardado y verificado al reabrir que solo figura marcado «Seguimiento del período».
- Ficha Android: descripción larga sin la línea de pastillas y sexta captura reemplazada por el nuevo `store-assets/android/6-perfil.png`. Borrador verificado al reabrir.
- IARC: se aceptaron los términos autorizados y se guardó la clasificación con «Compras digitales: no». Play confirmó el guardado para revisión posterior.
- Alpha: nuevo borrador **75 (1.2)** verificado al reabrir, con la 75 como único bundle. La 73 queda como versión rechazada en el historial. Nada enviado a revisión. Ticket en reserva. Sin cambios de iPhone, testers, países ni Código de Estilo.

### Estado de Play y TestFlight (Codex, 2026-12-02)

- Play › Alpha: **75 (1.2) en borrador**. La 73 figura como rechazada. En notificaciones y Estado de la política solo apareció el rechazo ya conocido del 2 de diciembre por Requisitos de Play Console. Contenido de la app › Requiere atención indica «Ya estás al día».
- Prueba interna: **1.2 (75)** figura como la más reciente y «Disponible para verificadores internos».
- Testers Community: Play muestra https://play.google.com/apps/testing/app.meneia, pero al abrirlo indica que la prueba todavía no se publicó o no está disponible para la cuenta actual. Falta autorizar el envío de Alpha, obtener aprobación y verificar que el Grupo de Google pueda unirse antes de pasar el enlace al proveedor.
- TestFlight: **1.0 (39)** aparece en Compilaciones y se puede abrir su ficha. No se obtuvo una etiqueta explícita de procesamiento. «Qué probar» está vacío en 39, como las notas y datos de contacto de revisión beta. La ficha de la compilación no muestra grupos asociados. Privacidad de la app no mostró una declaración de datos que permita confirmar que Compras esté excluida. Quedan pendientes esos datos y la configuración del grupo externo.
- Consulta de solo lectura en las consolas. Sin envíos a revisión, invitaciones ni cambios en Código de Estilo.

### Envíos de Alpha 75 y App Store 1.0 (Codex, 2026-12-02)

- Actualizado el repo a `8893a1b`, con las seis capturas nuevas de iPhone. Para App Store corresponde la 1.0 (43), con AdMob real según el traspaso de Claude.
- Play: se confirmó y guardó la versión Alpha 75 en el resumen de publicación. No se envió a revisión: la aprobación automática bloqueó el botón final porque Play agrupa 15 cambios, incluidos países y configuración de verificadores, con el envío de Alpha. Ese lote también incluye la ficha y declaraciones actualizadas. No se cambiaron países ni verificadores.
- App Store Connect volvió a pedir inicio de sesión. Quedan pendientes cargar las seis capturas de 6,9 pulgadas, asociar la compilación 43, completar los datos de la versión 1.0 y enviarla. No se modificó nada en Apple ni en Código de Estilo.

### Envío de Android y preparación de iPhone (Codex, 2026-12-02)

- Google Play: con la confirmación expresa de la dueña, se enviaron los 15 cambios de Meneia para la prueba cerrada Alpha 75. Play confirmó que inició las verificaciones automáticas previas a revisión. Verificado alrededor de las 23:06, hora argentina. Sin envío a producción.
- App Store Connect: seleccionada la compilación 1.0 (43) y guardados los textos promocional y de descripción, el copyright y la publicación automática. Al intentar guardar datos de revisión, Apple marcó nombre, apellido y teléfono como obligatorios. Se guardaron los cambios independientes sin los datos de revisión. El teléfono recibido era un marcador de posición.
- Pendientes de Apple: seis capturas de 6,9 pulgadas, completar y verificar el resto de la ficha, privacidad sin Compras, edad 18+, precio gratis, contacto y notas de revisión, y envío. No se envió a Apple. No se tocó Código de Estilo.

## Estado de Alpha 75 (Codex, 2026-12-03 18:05:38 ART, UTC-3)

- [x] Play Console: prueba cerrada Alpha **75 (1.2) aprobada y publicada**, segmento **Activo**, estado **Disponible para verificadores específicos**, 178 países/regiones. Fecha de lanzamiento mostrada por Play: **2 dic 2026, 11:15 p.m.** No está en revisión ni rechazada.
- [x] Centro de notificaciones / Bandeja: aviso de Meneia del 2 de diciembre: «Se publicó la actualización de la app. Los usuarios deberían ver los cambios de inmediato, pero es posible que demore un poco más.» También había avisos generales de la cuenta sobre impuestos, estado de comerciante y políticas. No apareció un nuevo rechazo de Alpha 75. La consola muestra «No tienes cambios no publicados».
- [x] Verificadores: está seleccionada la modalidad **Grupos de Google** y figura configurado el grupo de Testers Community. No se modificaron verificadores, países ni versiones.
- [ ] Verificación de instalación pendiente: https://play.google.com/apps/testing/app.meneia muestra **App not available** con las dos cuentas principales disponibles. La página de miembros del grupo, abierta con la cuenta de Play, muestra **No tienes permiso para acceder a este contenido** y **Unirse al grupo**: esa cuenta no está incorporada. No se obtuvo «Convertirse en verificador» ni la ficha con «Instalar» desde una cuenta elegible. Esto no contradice la aprobación: falta una sesión habilitada para verificar el acceso.
- [ ] **No se pasaron aún los enlaces a Testers Community**, porque la dueña condicionó ese envío a comprobar adhesión e instalación. Enlaces preparados: https://play.google.com/apps/testing/app.meneia y https://play.google.com/store/apps/details?id=app.meneia . Hace falta abrir una cuenta ya perteneciente al grupo o autorizar incorporar una cuenta de la dueña antes de comprobar. No se solicitó acceso al grupo ni se agregó una lista.
- No se envió ticket (no hubo rechazo), no se reenvió Alpha y no se tocó producción ni Código de Estilo. No se da por iniciado el plazo de 14 días.

## TestFlight externo 1.0 (43): acceso pendiente (Codex, 2026-12-03 18:08:28 ART)

- La dueña autorizó agregar a su amiga al grupo externo de Meneia, asociar **1.0 (43)**, enviar esa compilación a revisión beta e invitarla. Su dirección se conserva solo en la conversación y debe cargarse únicamente en App Store Connect; no se agrega al repositorio.
- App Store Connect redirige al inicio de sesión con authResult=FAILED. Se dejó visible https://appstoreconnect.apple.com/apps/6831992382/testflight para que la dueña ingrese y complete la autenticación de Apple.
- Pendientes por ese acceso: verificar grupo externo, agregar a la tester, asociar la 43, completar información beta necesaria, enviar a revisión beta e invitación. **Ninguno de esos pasos se declara realizado todavía.** Sin envío a revisión de App Store ni cambios en Código de Estilo.

## TestFlight externo: grupo y tester creados (Codex, 2026-12-03 18:14:19 ART)

- [x] Sesión de Apple recuperada. Compilación **1.0 (43)** procesada, estado **Lista para enviar**, caduca en 89 días. ID de compilación: 29bbc226-450c-4da3-8d56-84ad875899d1.
- [x] Apple exige un grupo interno antes de crear uno externo: creado **Equipo Meneia**, ID 08fda177-81ba-4892-998d-0c756ef65e59, vacío, sin testers ni compilaciones y con distribución automática desactivada.
- [x] Creado grupo externo **Amiga**, ID 75ff503c-7c8f-4686-b807-813aa1886257. La amiga autorizada quedó agregada: **1 tester**, confirmación «Se ha añadido 1 tester a este grupo». Su correo se cargó exclusivamente en Apple y no se incluye en el repo. No se creó enlace público.
- [ ] Seleccionada la compilación **43** en el asistente para añadirla al grupo. Apple solicita **Información para las pruebas / Datos de contacto / Número de teléfono**, obligatorio; Siguiente sigue deshabilitado. Descripción beta, nombre/apellido de contacto y correos de soporte preparados; «Es necesario iniciar sesión» desmarcado porque el uso principal es sin cuenta. Estos datos del asistente todavía están pendientes de envío.
- [ ] La dueña debe completar su teléfono directamente en Apple. Después seguir el asistente, cargar Qué probar y notas de docs/tienda/textos.md, enviar a revisión beta y habilitar el aviso automático a la única tester. Autorización ya otorgada: no volver a pedir permiso para revisión beta/invitación.
- **Todavía no se envió la revisión beta ni se confirmó un correo de invitación**: la tester muestra «No hay compilaciones disponibles». No se publicó en App Store ni se tocó Código de Estilo.

## TestFlight 1.0 (43) enviada a revisión beta (Codex, 2026-12-03 18:18:21 ART)

- [x] La dueña proporcionó el teléfono de contacto y se cargó únicamente en App Store Connect; no se guarda aquí ni se modifica el contacto de otras apps.
- [x] Completada la información beta de Meneia: descripción, contacto y correo de comentarios de la desarrolladora; inicio de sesión no obligatorio para el uso principal.
- [x] Cargado «Qué se debe probar» de `docs/tienda/textos.md` en Español (México), con el recorrido de ciclo, síntomas, pastillas (iPhone), familia, PIN/Face ID y copia opcional con Apple/Google.
- [x] **Compilación 1.0 (43) enviada a revisión beta de Apple**. Confirmación visible en el grupo externo **Amiga**: **1 tester, 1 compilación**, fila de la 43 con estado **Pendiente de revisión**, caduca en 89 días. ID de compilación `29bbc226-450c-4da3-8d56-84ad875899d1`; grupo `75ff503c-7c8f-4686-b807-813aa1886257`.
- [x] **Notificar automáticamente a los testers** quedó marcado al enviar. La amiga autorizada permanece agregada; no se guarda su dirección en el repo. No hay enlace público.
- [ ] Apple debe aprobar la beta para que la tester pueda instalar. Su fila aún dice «No hay compilaciones disponibles»; **no se afirma que el correo ya haya salido o que haya aceptado la invitación**. La notificación automática está preparada para la aprobación. Verificar luego aprobación, invitación y aceptación, sin duplicar envíos mientras está pendiente.
- Panel del grupo: https://appstoreconnect.apple.com/teams/bd8e4a69-b560-4a0b-81b3-ba85f790878a/apps/6831992382/testflight/groups/75ff503c-7c8f-4686-b807-813aa1886257/builds
- Solo revisión **beta TestFlight**; no se envió la versión a revisión de App Store, no se publicó ni se cambió Código de Estilo. Sin cambios de código ni credenciales.

## Lista Dueña y verificación de Alpha (Codex, 2026-12-03 23:33:22 ART)

- [x] Creada en Play Console la lista **Dueña**, con **1 verificadora**, usando exclusivamente la cuenta indicada por la dueña. La dirección no se guarda en el repo. Play advierte que las listas están disponibles a nivel de cuenta; no se vinculó a otras apps.
- [ ] **No quedó vinculada a Alpha**: Play permite seleccionar **Listas de direcciones de correo electrónico** o **Grupos de Google**, mediante controles excluyentes. Vincular Dueña sustituiría el grupo del proveedor. Se descartó el cambio de modalidad sin guardarlo: quedó **Grupos de Google** seleccionado, grupo de Testers Community conservado y Guardar deshabilitado. Alpha 75 continúa activa.
- Para comprobar instalación sin quitar al proveedor, la cuenta de la dueña debe unirse al Grupo de Testers Community o utilizarse otra cuenta ya perteneciente. No se añadió esa cuenta al grupo ni se cambió la modalidad de Alpha sin autorización específica.
- [ ] Envío al proveedor **todavía no realizado**. La dueña lo autorizó condicionado a confirmar desde su celular que la app aparece para instalar o actualizar. Esperar esa confirmación antes de enviar https://play.google.com/apps/testing/app.meneia y https://play.google.com/store/apps/details?id=app.meneia . Registrar la hora real del envío cuando ocurra; no confundirla con esta comprobación.

## Testers Community: Meneia enviada (Codex, 2026-12-03 23:39:32 ART)

- [x] Con la instrucción directa de la dueña de activar los testers ya pagados, se verificó **1 crédito Starter disponible** y ningún pedido previo de Meneia. Se envió **Meneia: ciclo menstrual**, plan **Starter, 15 testers**, utilizando ese crédito. Confirmación visible: **App Submitted Successfully!**. No hubo compra adicional ni modificación del pedido de Código de Estilo.
- [x] Enviados https://play.google.com/apps/testing/app.meneia (Testing URL) y https://play.google.com/store/apps/details?id=app.meneia (instrucciones y enlace Open in Play Store). Hora registrada inmediatamente después de la confirmación: **2026-12-03 23:39:32 ART (UTC-3)**. Los identificadores y enlaces privados del pedido quedan únicamente en el panel del proveedor.
- [x] Se entregó el ícono lunar y las instrucciones: Alpha **75 (1.2)** aprobada, acceso por el grupo del proveedor ya configurado, app en español para mayores de 18, funciones principales sin cuenta, datos ficticios para pruebas, ciclo/calendario/historial/síntomas/embarazo-posparto/familia/avisos y nube opcional con Google. No hacer clic deliberadamente en anuncios; reportar bloqueos de adhesión/instalación y confirmar adhesiones.
- Estado visible: **In Progress**, **0/15 testers**, **0/16 días**, **0/2 informes**. Cuenta regresiva mostrada: **Testing starts in 5 hrs 59 min**. La recepción del pedido quedó confirmada; todavía no se afirma que haya testers instalando o usando la app.
- [ ] Verificar asignación, instalación y adhesiones en Play. **No comenzó a contarse el requisito de 14 días de Google**: falta confirmar al menos 12 testers inscriptos simultáneamente. El contador del proveedor es distinto.
- La lista Dueña permanece creada pero no vinculada. Alpha conserva el Grupo de Testers Community; no se quitaron accesos ni se cambió la modalidad. El pedido directo posterior de la dueña autorizó avanzar con el proveedor sin completar la prueba manual de su cuenta.
- Sin correos, teléfonos, identificadores privados del proveedor ni claves en esta nota. Sin cambios de código, producción ni Código de Estilo.

## App Store: preparación de producción (Codex, 2026-12-04 09:27:27 ART)

La dueña pidió continuar hasta enviar Meneia a revisión de App Store, con publicación automática. Esa autorización sigue vigente; no volver a pedir permiso para el envío ordinario. Todavía **no está enviada a revisión de App Store ni publicada**.

- [x] Compilación **1.0 (43)** seleccionada en la versión de tienda. Textos promocional, descripción, palabras clave, soporte y copyright comprobados en el formulario. Se conservaron los materiales actuales, sin compras.
- [x] Datos de revisión completados y guardados: contacto autorizado de la dueña (sin copiar teléfono al repo), inicio de sesión no obligatorio y notas en inglés de `docs/tienda/textos.md`. Primera frase precisada: registros locales y copia opcional cifrada antes de subir, para evitar una afirmación absoluta incompatible con la nube. Publicación automática ya seleccionada.
- [x] **Seis capturas nuevas de iPhone cargadas** en Gestor de recursos multimedia > iPhone con Dynamic Island (pantalla grande), compatible con **1320 x 2868 / 6,9 pulgadas**. Confirmación visible **6 de 10 capturas**; nombres 1-hoy, 2-calendario, 3-historial, 4-familia, 5-salud, 6-perfil. La pantalla mediana muestra 0; no volver a subir estos tamaños en la sección mediana. Se usaron `store-assets/ios/` de main.
- [x] Política de privacidad cargada y guardada: https://meneia.unbiraapps.com/privacidad/ .
- [x] **Declaración de privacidad publicada**, después de la confirmación expresa de la dueña en el diálogo de Apple. Diez tipos: correo, ID de usuario, Salud, Datos sensibles, ubicación aproximada, ID de dispositivo, interacción con el producto, datos de publicidad, errores y rendimiento. Sin Compras y **sin seguimiento**. Correo/ID/Salud/Datos sensibles vinculados para funcionalidad de cuenta/copia; datos técnicos según la tabla de la ficha. La copia sigue opcional y cifrada; la etiqueta de Apple no dispone de un selector de opcionalidad en estos pasos.
- Datos sensibles se incluyó además de Salud porque Apple menciona expresamente embarazo y parto en esa categoría. No se declararon datos de pago, ubicación precisa, contactos ni contenido social.
- Fuente AdMob contrastada antes de declarar: https://developers.google.com/admob/ios/privacy/data-disclosure . Describe ubicación aproximada derivada de IP, identificadores, datos publicitarios/interacciones y diagnósticos. `src/ads.ts` usa AdMob, `npa: true`, sin cambios de código. La revisión automática inicialmente detuvo el paso por falta de evidencia de ubicación; se aportaron la fuente oficial, la tabla de `textos.md` y la integración antes de continuar. No se concedieron permisos de ubicación.
- [x] Nombre **Meneia · Ciclo menstrual**, subtítulo **Tu ciclo, a tu ritmo**, categoría principal **Salud y forma física**, secundaria **Estilo de vida** cargados y pulsado Guardar. Verificar persistencia al retomar por lentitud del panel.
- [x] Cuestionario de edad completo: publicidad sí, sin redes/chat/acceso web libre/violencia/sexo/apuestas; información médica leve/poco frecuente y temas de bienestar sí, según `textos.md`. Calculado 13+, aumentado manualmente a **18+** y pulsado Guardar; el diálogo se cerró correctamente.
- [ ] **Derechos sobre contenido:** se abrió el diálogo «¿Tu app contiene, muestra o accede a contenido de terceros?». No se respondió ni aceptó por la dueña. Opciones: «Sí, contiene, muestra o accede a contenido de terceros y tengo los derechos necesarios» / «No, no contiene, muestra ni accede a contenido de terceros». Resolver de acuerdo con recursos y publicidad; no inventar una declaración de derechos.
- [ ] **Precio/disponibilidad:** abierta la pantalla, pero no se obtuvo estado definitivo de precio ni países antes de vencer la sesión. Confirmar Gratis y la disponibilidad autorizada vigente. La instrucción reciente en PARA-CODEX del 02/12 dice todos los países; las notas históricas sin UE son anteriores. No activar suscripciones ni compras, ni cambiar otras apps.
- [ ] **Validación y envío:** volver a la versión 1.0, comprobar guardados y seis capturas, pulsar Añadir a revisión, resolver únicamente requisitos que marque Apple y enviar la versión para revisión de tienda. No afirmar envío sin ver Pendiente de revisión/Esperando revisión.
- **Bloqueo actual:** App Store Connect redirige a `/login` (sesión vencida). Se dejó el acceso preparado para la dueña. No hay rechazo de Apple en este paso. Sin cambios de app, credenciales, Android ni Código de Estilo.

## App Store: precio comprobado y declaraciones pendientes (Codex, 2026-12-04 09:44:11 ART)

- [x] La dueña recuperó el acceso a Apple. Nombre de app visible **Meneia · Ciclo menstrual**; continúan los materiales y la compilación 43 preparados en la ficha.
- [x] **Precio actual gratuito comprobado**: se abrió la tabla de Precio actual y sus importes son **0,00**. No se programó cobro ni se activó suscripción.
- [x] Disponibilidad actual: **148 países disponibles y 27 no disponibles**. Se conservó la configuración, sin ampliar países ni tocar otras apps. Precio/disponibilidad ya no se considera sin comprobar.
- [ ] Apple muestra en la versión: «Para distribuir esta app en App Store en la UE, el EEE, el Reino Unido o EE. UU., debes indicar si la app es un dispositivo médico regulado.» Se abrió Cumplimiento normativo > Declarar dispositivo médico regulado. Pregunta exacta: **«¿Es tu app un dispositivo médico regulado en algún país o región?»**, opciones Sí/No. No se eligió ni guardó una respuesta. Se pidió a la titular confirmar responder **No**, de acuerdo con la presentación de seguimiento/estimaciones sin diagnóstico, tratamiento ni uso anticonceptivo. Respuesta pendiente al registrar esta nota.
- [ ] También se pidió a la titular confirmar los derechos/autorizaciones para textos, ícono, imágenes y contenido de terceros/anuncios antes de completar **Derechos sobre el contenido**. Respuesta pendiente. No inventar esa declaración.
- Cumplimiento normativo también muestra Evaluación de seguridad y Contenido sintético o generado por IA para **China continental**. Se leyó el diálogo de evaluación: se refiere a funciones como mensajería instantánea cifrada de extremo a extremo o distribución de contenido generado por IA. Se cerró sin declarar nada. Verificar si Apple exige estas respuestas para los países seleccionados; no introducir IA o chat que la app no tiene.
- [ ] **Añadir a revisión fue bloqueado por la revisión automática** porque faltaban la declaración de dispositivo médico y derechos de contenido. No se eludió el bloqueo ni se envió la app. Completar estos requisitos con las confirmaciones de la dueña y después validar/envíar como ya está autorizado.
- El navegador presentó demoras «Timed out running CDP command» en lecturas y navegación. No hay evidencia de rechazo de Apple ni de envío final. **La versión sigue sin confirmación de envío a revisión de App Store**. Pestaña de la ficha conservada.
- Sin código modificado, sin datos personales/secretos en el repo, sin cambios Android, TestFlight, testers ni Código de Estilo.

## App Store: Meneia 1.0 (43) enviada a revisión (Claude, 2026-12-04 11:34 ART)

- [x] Disponibilidad: se quitó **China continental** (Apple pedía evaluación de seguridad y declaración AIGC del gobierno chino). Quedan 147 países. El cambio tarda hasta 24 horas en aplicarse.
- [x] Precio: ya figuraba **0,00 USD** (gratis). No se cambió.
- [x] Cumplimiento › Dispositivos médicos regulados: **No** (confirmado por la dueña).
- [x] Derechos sobre el contenido: «Sí, contiene contenido de terceros y tengo los derechos» (AdMob y Google Fonts).
- [x] Clasificación por edades: 18+ (Brasil A18, Corea 19+).
- [x] **Enviada a revisión** la versión 1.0, compilación **43**, con publicación automática. Apple: «1 artículo enviado», puede tardar hasta 48 horas.
- [ ] **Reglamento de Servicios Digitales (UE):** sin configurar. Apple pide declarar si la cuenta es de "comerciante" y verificar sus datos; si es comerciante, la dirección y el teléfono se muestran en la tienda de la UE. Sin esa declaración la app puede no publicarse en la UE. Lo decide la dueña (App Store Connect › Negocio o Cumplimiento › Reglamento de Servicios Digitales › Configurar).
- TestFlight 43 para la amiga sigue en revisión beta desde el 2026-12-03 18:18.

## Seguimiento diario

- 2026-12-04 12:50 ART (Claude): App Store 1.0 (43) **Pendiente de revisión**. TestFlight grupo «Amiga»: compilación 1.0 (43) **En pruebas** (beta aprobada); la tester figura **Invitada** (3 dic): ya tiene que tener el mail de TestFlight. Play y Testers Community: no revisados (el navegador de Claude no tiene la cuenta de Play); queda para Codex.
### 2026-12-04 12:55:51 ART — Codex

- Repositorio actualizado con `git pull --ff-only` a `d590f8f`. Programado seguimiento diario a las **09:00 de Argentina** en este chat, hasta publicación en ambas tiendas, con las restricciones indicadas por la dueña.
- **App Store:** versión **1.0 (43), Pendiente de revisión**. El detalle confirma envío **4 dic. 2026, 11:33**; aún no está disponible públicamente. Revisados listado y detalle de Revisión de apps: sin mensaje de rechazo ni solicitud de información. No se respondió ni se reenvió.
- **TestFlight:** la 43 ya está **En pruebas** (actualiza la nota anterior de revisión beta pendiente). Grupo externo **Amiga: 1 tester y 1 compilación**. La amiga registrada figura **Invitado, 3 dic. 2026**, sin aceptación, dispositivos ni sesiones visibles. No se duplicó la invitación ni se agregaron personas.
- **Play Alpha:** Panel marca cumplidos «Publica una versión de prueba cerrada» y «Ten al menos 12 verificadores que acepten participar en la prueba cerrada». El requisito de **14 días aún no está cumplido** y «Solicitar acceso a producción» sigue deshabilitado. El panel consultado no expone cantidad exacta ni días consecutivos: se confirma **al menos 12**, sin inventar un contador. Primera constatación registrada del umbral: **2026-12-04**; no equivale a conocer la hora inicial que usa Google. Producción continúa Inactiva.
- **Testers Community:** pedido activo **In Progress**; pestaña Progress: **15 actively testing**, **Day 1 of 16**, 15 días restantes, 2 %. Overview mostró 13 mientras el resumen y Progress mostraban 15; se deja constancia de esa diferencia del proveedor. Ninguno de esos números sustituye el contador oficial de Google. Reports: **0/2**, ambos Pending, previstos entre días 7–10. Sin informes disponibles para analizar todavía.
- **Bandeja de Play:** aviso de Meneia del 2 dic.: «Se publicó la actualización de la app. Los usuarios deberían ver los cambios de inmediato, pero es posible que demore un poco más.» Corresponde a la prueba; no acredita producción. Sin nuevo rechazo visible. Avisos generales de políticas: «Declara tu estado de comerciante antes del 1 de febrero de 2027»: «Según las políticas actualizadas de Google Play, debes declarar si operas como comerciante (generalmente con fines comerciales) o no comerciante (generalmente con fines no comerciales o personales) en Google Play.» Y «Revisa los cambios de las políticas de Google Play»: «Actualizamos las políticas de Google Play. Revisa los cambios y las fechas límite en el Centro de políticas.» También figura aviso impositivo de Tanzania del 1 dic. No se cambiaron declaraciones.
- **Avisos de Apple en la ficha**, todavía visibles tras la exclusión de China que registró Claude (posible propagación): «Evaluación de seguridad requerida para la distribución de contenido en China continental»: «Para distribuir contenido en App Store en China continental, presenta el justificante de haber completado una evaluación de seguridad y un informe. Las apps existentes deben presentar la documentación antes del 31 de enero de 2027 para cumplir los requisitos; las apps nuevas deben presentarla de inmediato.» Y «Declaración de servicios de AIGC requerida para la distribución de contenido en China continental»: «Para distribuir contenido en App Store en China continental, presenta una declaración de servicios de contenido sintético o generado por IA (AIGC) y la información de registro. Las apps existentes deben presentar la documentación antes del 31 de enero de 2027; las apps nuevas deben presentarla de inmediato.» No son un rechazo del envío; no se cambió la disponibilidad ni se completaron declaraciones nuevas. Sigue pendiente la decisión de la dueña sobre DSA según la nota anterior.
- **Solicitud de acceso a producción:** no disponible todavía; no se prepararon respuestas ficticias ni se envió solicitud. Prepararla con documentación y feedback reales cuando Google habilite el requisito; esperar OK antes de enviarla.
- Solo consulta y este registro: sin cambios de código, credenciales, declaraciones, producción, otras apps ni nuevos envíos a revisión. Sin datos personales ni identificadores privados del proveedor.

### 2026-12-05 11:17:00 ART — Codex (seguimiento programado bloqueado)

- `git status`: sin cambios rastreados; se conservaron las carpetas no rastreadas existentes. `git pull --ff-only`: **Already up to date.** Leídas las instrucciones y notas recientes.
- **No se pudieron verificar hoy** App Store 1.0 (43), TestFlight/Amiga, Alpha/testers, Testers Community ni las bandejas: el inventario de navegación devolvió **browsers: []** y el intento de abrir App Store Connect devolvió **Browser is not available: iab**. No es evidencia de rechazo ni de sesión vencida. Hace falta recuperar la conexión del navegador para esta automatización.
- Los estados del 4 de diciembre son solo antecedentes: no se presentan como comprobados hoy. No se inventan cantidad de testers, días transcurridos, aprobación ni invitación aceptada. No se preparó ni envió solicitud de producción.
- Sin cambios de código, cuentas, declaraciones, testers, otras apps ni envíos. Sin datos personales ni secretos en esta nota. Avisar a la dueña del bloqueo y continuar el seguimiento cuando vuelva a estar disponible el navegador.
- 2026-12-08 23:25 ART (Claude): App Store 1.0 (43) **En revisión** (Apple ya la está revisando). Correo de Unbira: sin rechazo ni aprobación todavía; solo el aviso ITMS-90725 (desde abril de 2027 hay que compilar con el SDK de iOS 27 / Xcode 27): no frena esta versión, tenerlo en cuenta para las próximas.

## App Store: 1.0 (43) RECHAZADA y arreglos (Claude, 2026-12-10 00:30 ART)

Apple rechazó la 1.0 (43) el 2026-12-09 (revisada en iPad Air 11" M3, iPadOS 27.2.1). Envío `bfafac57-dfd0-4c55-b333-8a3f171c3d5e`. Cinco motivos y qué se hizo:

1. **5.1.2(i) Privacidad / rastreo:** aparecía el aviso de consentimiento (GDPR, UMP) sin App Tracking Transparency. **Código:** en iPhone se pide ATT (`AdMob.requestTrackingAuthorization`) antes de iniciar AdMob y antes del aviso de consentimiento; `NSUserTrackingUsageDescription` en `Info.plist`. Los anuncios siguen siendo no personalizados (`npa: true`). **Panel (pendiente):** en App Store Connect › Privacidad de la app, declarar que se rastrea (Identificadores del dispositivo y Datos de publicidad, "usados para rastrear"), con OK de la dueña.
2. **2.1(b) Compras no enviadas:** en App Store Connect existe el grupo de suscripción «Sin anuncios» con 1 suscripción sin enviar. La app no ofrece compras (`PAID_ENABLED = false`). **Código:** con `PAID_ENABLED = false` ya no se consulta StoreKit ni se restauran compras. **Panel (pendiente):** borrar o dejar sin uso esa suscripción y explicarlo en la respuesta a Apple.
3. **2.1 Cuenta demo con suscripción vencida:** no aplica (no hay compras). Se explica en la respuesta.
4. **2.1(a) Error al entrar con Apple/Google:** el proyecto Supabase de Meneia (`fqxuanuezsqfmphtgcon`) estaba **pausado** por inactividad del plan Free; se reactivó el 2026-12-09 22:44 ART y quedó un ping diario (Worker de Cloudflare `supabase-ping-diario`). Verificar en un iPad/iPhone real con la compilación nueva antes de reenviar.
5. **1.4.1 Información médica sin citas:** nueva pantalla y hoja `src/app/Fuentes.tsx` con fuentes (NHS, Office on Women's Health, Wilcox et al. NEJM 1995 en PubMed, MedlinePlus). Enlace "Cómo se calcula · Fuentes" debajo de la ovulación y los días fértiles en Hoy, debajo de la leyenda del Calendario, en el embarazo ("Fuentes médicas") y en Perfil › Acerca de › Fuentes médicas.

Pendiente: compilación nueva para la tienda (workflow "App de iPhone" con `subir` y `anuncios_reales`), probarla en TestFlight, elegirla en la versión 1.0, actualizar privacidad, responder a Apple y reenviar (con OK de la dueña).


### 2026-12-10 09:09:47 ART — Codex (seguimiento diario)

- `git pull --ff-only` abortó sin sobrescribir nada: «Your local changes to the following files would be overwritten by merge: src/app/Hoy.tsx». Se conservaron todos los cambios ajenos. Se leyeron las notas nuevas desde origin/main (`e414aa3`) sin cambiar código.
- **Apple:** la lista inicial mostraba Pendiente de revisión, pero al entrar en Revisión de apps redirigió al login; esa lista no se considera estado actual fiable. No fue posible confirmar revisión, TestFlight ni mensajes completos. La nota de Claude del 10/12 informa **rechazo de 1.0 (43) del 9/12** y cinco motivos (rastreo/privacidad, compras no enviadas, demo con suscripción vencida, error de login, fuentes médicas); es antecedente documental, pendiente de leer el mensaje completo en Apple tras recuperar sesión. No se respondió, no se reenvió y no se cambiaron declaraciones ni suscripciones. La propuesta nueva de rastreo requiere decisión explícita de la dueña; no se ejecutó.
- **Play verificado en vivo:** «Actualmente, 12 verificadores aceptaron participar durante 6 días consecutivos». Se conserva el mínimo, no hay caída por debajo de 12. Solicitar acceso a producción deshabilitado; faltan los 14 días. No se envió solicitud.
- **Testers Community verificado:** pedido In Progress/Active, Overview **15/15 testers, 6/16 días**, Reports **0/2**, Feedback Report y Production Access Report pendientes (previstos entre días 7–10). No hay informes nuevos para transcribir ni se tocaron otras apps.
- **Bandeja de Play:** solo aviso impositivo de Tanzania del 1 dic visible; sin nuevo rechazo/pedido de políticas de Meneia en el centro consultado. Sigue el banner de condición de comerciante; no se modificó.
- Pendiente ingreso seguro de la dueña a Apple para confirmar rechazo y transcribir texto completo, revisar TestFlight y bandeja. Sin datos personales ni secretos; sin cambios de paneles ni código.


## Seguimiento diario y preparación de Apple — 2026-12-10 12:46:33 ART (Codex)

### Copia local para que Claude integre, sin perder FuentesLink

Ruta exacta: `C:/Users/lenovo/Documents/ChatGPT/Codigo de estilo/Meneia` (distinta de `C:/Users/lenovo/Documents/Meneia`). La dueña/Claude aclararon que estos cambios reales no se originaron en la copia que comparó Claude: **dejarlos intactos, Claude integra**. No se hizo stash, pop, reset, descarte, merge ni edición de código. No se puede completar pull mientras estos cambios se superpongan; tampoco se recuperan copias viejas sobre las fuentes médicas de main.

`git status --short`:
```text
 M android/app/build.gradle
 M android/app/capacitor.build.gradle
 M android/capacitor.settings.gradle
 M docs/PARA-CLAUDE.md
 M docs/PARA-CODEX.md
 M src/app/Hoy.tsx
?? docs/branding/
?? docs/revision-2026-11-28/
```

`git log -1 --oneline`:
```text
6c5f9e1 docs: registrar bloqueo de seguimiento diario [skip ci]
```

`git diff --stat`:
```text
 android/app/build.gradle | 2 +-
 docs/PARA-CLAUDE.md      | 9 +++++++++
 docs/PARA-CODEX.md       | 8 ++++++++
 src/app/Hoy.tsx          | 8 +++++++-
 4 files changed, 25 insertions(+), 2 deletions(-)
```

`git diff -- src/app/Hoy.tsx android/app/build.gradle`:
```diff
diff --git a/android/app/build.gradle b/android/app/build.gradle
index 50a2161..f16d1fc 100644
--- a/android/app/build.gradle
+++ b/android/app/build.gradle
@@ -7,7 +7,7 @@ android {
         applicationId "app.meneia"
         minSdkVersion rootProject.ext.minSdkVersion
         targetSdkVersion rootProject.ext.targetSdkVersion
-        versionCode Integer.parseInt(System.getenv("MENEIA_VERSION_CODE") ?: "2")
+        versionCode Integer.parseInt(System.getenv("MENEIA_VERSION_CODE") ?: "77")
         versionName "1.2"
         // AdMob: ID real desde el secreto ADMOB_APP_ID; si no está, el ID de prueba de Google
         manifestPlaceholders = [admobAppId: System.getenv("ADMOB_APP_ID") ?: "ca-app-pub-3940256099942544~3347511713"]
diff --git a/src/app/Hoy.tsx b/src/app/Hoy.tsx
index 82924e2..0366f5a 100644
--- a/src/app/Hoy.tsx
+++ b/src/app/Hoy.tsx
@@ -144,9 +144,15 @@ export function Hoy({ onCover, goTo }: { onCover: () => void; goTo: (t: 'salud'
                   <span className="ring-big num">{daysLeft != null && daysLeft > 0 ? daysLeft : A.late > 0 ? A.late : (A.rangeEnd ? Math.max(0, daysBetween(today, A.rangeEnd)) : 0)}</span>
                   <span className="muted" style={{ fontSize: 14 }}>{daysLeft != null && daysLeft > 0 ? 'días para el período' : A.late > 0 ? (A.late === 1 ? 'día después de lo estimado' : 'días después de lo estimado') : daysLeft === 0 ? 'hoy es el día más probable' : 'posibles días que quedan'}</span>
                 </>
-              ) : <span className="muted" style={{ fontSize: 14, maxWidth: 150 }}>{profile.kind === 'child' ? 'Anotá su último período para empezar' : 'Anotá tu último período para empezar'}</span>}
+              ) : <span className="muted" style={{ fontSize: 14, maxWidth: 150 }}>Todavía no hay fechas estimadas</span>}
             </div>
           </div>
+          {!last && (
+            <div className="card soft">
+              <p className="muted">Cuando anotes el último período, acá vas a ver el día del ciclo y una fecha estimada para el próximo.</p>
+              <button type="button" className="btn ghost" onClick={() => setSheet('period')}>Anotar un período anterior</button>
+            </div>
+          )}
           {pending && <PendingCard d={active} onCameIn={() => setSheet('period')} />}
           {A.next && A.rangeStart && A.rangeEnd && !pending && (
             <div className="next">
```

Al integrar, conservar el import `import { FuentesLink } from './Fuentes';` y la condición `{fertility && A.ovu && A.fertile && !pending && <FuentesLink />}` de e414aa3, además de evaluar la tarjeta local. Comparación normalizada CRLF/LF: Inicio.tsx coincide con 26b229e; Hoy.tsx NO coincide con 4d37d76 y build.gradle NO coincide con 2405f48. No se atribuye autoría desconocida.

### Apple: comprobado en vivo, propuesta sin guardar

- Es **el mismo rechazo del 9/12 de 1.0 (43)**, no uno nuevo. Revisión de apps muestra Problemas sin resolver y la 43 Rechazada. Leído el mensaje completo; transcripción debajo. No se respondió ni reenvió.
- **1.0 (47) terminó de procesarse: Lista para enviar**, caduca en 90 días, ID `1fbdeb87-9700-48ea-a06a-4787c9551d3d`. **Sin grupo asignado**, instalaciones y errores figuran «–». No hay evidencia de que la dueña tenga la 47 en su iPhone: debe confirmarlo y probar Apple, Google y el cartel ATT antes de reenviar. No se distribuyó ni se invitó a nadie.
- La **43 continúa En pruebas en Amiga**, con métricas «–»; no confundir eso con acceso a la 47.
- Versión 1.0 de tienda: todavía seleccionada **43**, Guardar deshabilitado; publicación automática permanece seleccionada. Las notas viejas dicen literalmente que no hay rastreo y que no se pide ATT: **hay que reemplazar esa frase**, no agregar texto contradictorio debajo.
- Privacidad publicada actualmente: **sin rastreo**. ID del dispositivo y Datos de publicidad ya tienen «Publicidad de terceros y Análisis de datos». Propuesta para OK: marcar **usado para rastrear** en esos dos tipos, conservar sus finalidades ya declaradas, correo/ID de usuario/Salud/Datos sensibles y el resto sin cambios. No declarar salud para publicidad/rastreo. No se abrió un formulario con cambios ni se guardó/publicó la propuesta.
- Monetización: existe grupo **Sin anuncios**, ID `22557334`, con **1 producto**. La página de detalle quedó vacía al navegar, por lo que no se afirma estado ni disponibilidad de venta del producto individual. Propuesta conservadora: **dejar sin uso y sin adjuntar al envío**, explicando a Apple que la 47 no ofrece ni consulta compras/restauraciones, según la implementación que informó Claude. Si la dueña prefiere retirarlo o borrarlo, verificar el producto individual y pedir OK específico antes de cualquier cambio/borrado. No se eliminó ni se retiró nada.
- Propuesta de compilación: sustituir **43 por 47** solo después de prueba real y OK; no se pulsó Eliminar ni se cambió la selección.
- Edad: 18+ (Corea 19+). Se abrió el cuestionario solo para leer: **Ubicación compartida: No** y **Citas y relaciones: No** ya seleccionados; publicidad Sí. Esas respuestas corresponden a no compartir ubicación con personas/grupos y no ofrecer relaciones románticas, respectivamente; la ubicación aproximada que trata el SDK publicitario es otra declaración. Se cerró con **Cancelar**, sin guardar ni alterar edad.
- DSA de Apple: aviso de cuenta exige declarar condición de comerciante para distribución UE; lo decide la titular según su actividad. Para actividad comercial de la app con anuncios corresponde considerar comerciante y completar personalmente verificación/contacto; no declararse no comerciante solo por ser una persona o app gratuita. La alternativa de no distribuir en UE requiere decisión de disponibilidad, no se cambió. No se completaron datos ni declaraciones.

### Notas de revisión propuestas (inglés; NO guardadas ni enviadas)

Borrador condicionado a que la dueña confirme pruebas satisfactorias de la 47. No presentarlo como verificado antes de esa confirmación:

```text
Meneia 1.0 (47) is a menstrual cycle tracker. Its main features work without an account. Optional cloud backups are encrypted on the device before upload; health data is not shared with the advertising SDK.

App Tracking Transparency: on a fresh installation, the system ATT permission request is presented at first launch, before initializing ads and before the UMP/GDPR consent message. The system request may not appear again if the device already has an ATT decision or system restrictions. Please test using a fresh install with tracking requests permitted in device settings. Ads remain non-personalized.

Purchases: this build does not offer in-app purchases, premium services or subscriptions, and it does not query StoreKit or restore purchases. No purchase flow or expired-subscription demo account is applicable. Main features do not require sign-in. The unused subscription product is not part of this submission.

Medical references: tap “Cómo se calcula · Fuentes” (How it is calculated · Sources) below the ovulation/fertile-day cards on Today, the sources link on Calendar, “Fuentes médicas” in Pregnancy, or Profile > About > Medical sources. These screens contain citations and links to the underlying sources. Predictions are estimates, not a contraceptive method or a substitute for medical advice.

Optional backup login: the earlier Apple/Google sign-in error occurred while the backend project was paused. The backend has been resumed. Please test Profile > Backup with Sign in with Apple or Google. No demo credentials are required. The user chooses their own backup encryption password.
```

### Respuesta propuesta a Apple (NO enviada)

```text
Hello App Review,

Thank you for the detailed review of Meneia 1.0 (43). We have prepared build 1.0 (47) to address the reported issues:

5.1.2(i): the native ATT permission request is presented on first launch before ad initialization and the UMP consent message. We will update the privacy disclosure for Device ID and Advertising Data before resubmission. Health data is not used for advertising or tracking.

2.1(b) / 2.1 Information Needed: build 47 does not offer purchases, subscriptions or premium services, query StoreKit, or restore purchases. There is no subscription purchase flow to review and no expired-subscription demo account is applicable. The unused subscription product is not part of the submission. Main features work without an account.

2.1(a): the optional Apple/Google backup sign-in failed because the backend project was paused. It has been resumed. We will complete device testing of both sign-in providers before resubmission.

1.4.1: citations and source links have been added to Today below ovulation/fertile-day estimates, Calendar, Pregnancy and Profile > About > Medical sources.

We will resubmit only after completing device testing and updating the review notes and privacy disclosure. Thank you.
```

Antes de enviar, actualizar los futuros «will» a hechos solo cuando estén realmente completados. Este borrador todavía no afirma pruebas realizadas ni privacidad actualizada.

### Android: revisión de lectura completa

- Panel oficial: **12 verificadores, 6 días consecutivos**, Solicitar acceso a producción **deshabilitado**. No bajó de 12. Estimación: **18/12/2026** para cumplir 14 días si se conserva la continuidad; manda el contador de Google, no una hora calculada ni el plazo del proveedor. No se envió solicitud.
- Testers Community: Active / In Progress; **15/15**, Overview **6/16** y Progress **día 7/16, 40 %, 9 días restantes**. Ambos informes **Pending, 0/2** (previstos días 7–10). Sin feedback recibido que resumir; no se inventaron fallas ni respuestas de producción.
- Android vitals > Fallas y ANR: últimos 28 días, **12/11–10/12/2026**, filtro **percibidos por el usuario**, actualización **hoy 05:00**, tabla **Sin resultados**. No hay error/versión afectada que transcribir en ese filtro; no equivale a certificar cero fallas de toda clase.
- Comentarios sobre pruebas: solo pantalla explicativa, **sin comentarios visibles**. Opiniones: **0 usuarios, 0 calificaciones con opiniones**, «No hay ninguna opinión sobre tu app». Sin respuestas enviadas.
- Pistas: **Alpha 75 (1.2)**, interna **1.2 (76)**, sin cambios no publicados. La versión con fuentes médicas del commit **e414aa3 (10/12)** **no aparece publicada en la pista interna**. La versión ofrecida a Alpha es la 75; la pista por sí sola no demuestra qué APK tiene instalada cada tester ni su adopción individual.
- Avisos técnicos nuevos para Claude, paquete **75 (1.2)**: «La optimización del código DEX está por debajo de nuestro umbral», **Ofuscación 0 %**, «Solucionar antes del feb 2027»; «Es posible que la pantalla de borde a borde no se muestre para todos los usuarios» y «Tu app usa APIs o parámetros obsoletos para la pantalla de borde a borde» (Android 15). Son avisos preventivos, no clústeres de crashes observados. No se tocó código.
- Recordatorio: declaración de comerciante en Play, fecha límite **1/2/2027**, banner todavía visible. No se respondió en nombre de la titular.

Sin envíos, cambios de privacidad, borrados, países, testers, código ni credenciales. Documentación solamente. Pendientes explícitos: integración local por Claude, acceso de la dueña a la 47 y pruebas físicas, OK sobre privacidad/producto/notas y selección de compilación; nuevo OK para reenviar.


### Mensaje completo de Apple leído en App Store Connect (9/12/2026, 06:24)

Transcripción del contenido visible, conservando el inglés original; los textos de enlaces se mantienen. Sin datos personales de contacto, credenciales ni respuesta enviada.

```text
Hello,

We noticed this is your first app submission.

When App Review identifies an issue with a submission, we’ll contact you with a message in App Store Connect with details about what we found and how to resolve the issue. Learn more about App Review and tips for a smooth review experience.

See below for additional information about the issues that require your attention for this submission. If you have any questions, reply to this message in App Store Connect and let us know.

Review Environment
Submission ID: bfafac57-dfd0-4c55-b333-8a3f171c3d5e
Review date: December 09, 2026
Review Device: iPad Air 11-inch (M3)
Version reviewed: 1.0 (43)

Guideline 5.1.2(i) - Legal - Privacy - Data Use and Sharing
Issue Description
The app includes a GDPR prompt, informing the user that the app tracks. However, you do not use App Tracking Transparency to request the user's permission before collecting data used to track.

Apps need to receive the user’s permission through the AppTrackingTransparency framework before collecting data used to track them.

Next Steps
Follow these steps to resolve this issue:
1. If you haven't already, update the app privacy information in App Store Connect to disclose that you track users. You must have the Account Holder or Admin role to update app privacy information.
2. Implement App Tracking Transparency.
3. Request permission using App Tracking Transparency before collecting data used to track the user. When you resubmit, indicate in the Review Notes where the permission request is located.

You may also choose to remove the tracking functionality from the app.

Note that if the app behaves differently in different countries or regions, you should provide a way for App Review to review these variations in the app submission. Additionally, these differences should be documented in the Review Notes section of App Store Connect.

Resources
- Tracking is linking data collected from the app with third-party data for advertising purposes, or sharing the collected data with a data broker. Learn more about tracking.
- See Frequently Asked Questions about the requirements for apps that track users.
- Learn more about designing appropriate permission requests.

Guideline 2.1(b) - Performance - App Completeness
Issue Description
We are unable to complete the review of the app because one or more of the In-App Purchase products have not been submitted for review.

Specifically, the app includes references to premium services but the associated In-App Purchase products have not been submitted for review.

Next Steps
To resolve this issue, submit the In-App Purchase products and upload a new binary in App Store Connect so we can proceed with our review.

Note you must provide an App Review screenshot in App Store Connect in order to submit In-App Purchases for review. Learn more about required In-App Purchase metadata.

Resources
- Learn more about how to offer In-App Purchases.
- Learn more about submitting In-App Purchases and subscriptions to App Review.

Guideline 2.1(a) - Performance - App Completeness
Issue Description
The app exhibited one or more bugs that would negatively impact users.

Bug description: We were unable to use the core feature, log in, because because an error was produced when we used Sign in with Apple or Google login option.

Review device details:
- Device type: iPad Air 11-inch (M3)
- OS version: iPadOS 27.2.1
- Internet Connection: Active

Next Steps
Test the app on supported devices to identify and resolve bugs and stability issues before submitting for review.

If the bug cannot be reproduced, try the following:
- For new apps, uninstall all previous versions of the app from a device, then install and follow the steps to reproduce.
- For app updates, install the new version as an update to the previous version, then follow the steps to reproduce.

Note that users expect apps they download to function on all the devices where they are available. For example, apps that may be downloaded onto iPad devices should function as expected for iPad users.

Resources
- For information about testing apps and preparing them for review, see Testing a Release Build.
- To learn about troubleshooting networking issues, see Networking Overview.
- Learn more about testing the app on compatible devices.

Guideline 2.1 - Information Needed
We are not able to continue our review because we need access to a demo account with an expired subscription to review the entire purchase flow.

Specifically, we are currently not able to access the subscriptions purchase flow.

Next Steps
To resolve this issue, provide a user name and password for a demo account with expired subscriptions in the App Review Information section of App Store Connect.

Resources
- Watch a video with tips for preventing common rejections.
- To learn more about providing information to App Review in App Store Connect, see App Store Connect Help.
- Learn more about providing information for a complete review.

Guideline 1.4.1 - Safety - Physical Harm
Issue Description
The app includes medical information but does not include citations for the medical information.

Specifically, the app provides health or medical recommendations and calculations in the ovulation calendar without citations, such as links to sources for this information.

All apps with medical and health information should include citations to ensure users are provided accurate information.

Next Steps
Include citations in the app of the sources of the recommendations or information, such as links to those sources. The citations to the sources should be easy for the user to find.

Resources
Learn more about requirements for medical apps in guideline 1.4.1.

Support
- Reply to this message in your preferred language if you need assistance. If you need additional support, use the Contact Us module.
- Consult with fellow developers and Apple engineers on the Apple Developer Forums.
- Provide feedback on this message and your review experience by completing a short survey.
```

### 2026-12-10 13:00 ART — Claude: integrado lo local de Codex

Integré en `main` los dos cambios reales de la copia `C:/Users/lenovo/Documents/ChatGPT/Codigo de estilo/Meneia`: la tarjeta de Hoy sin períodos ("Todavía no hay fechas estimadas" + "Anotar un período anterior") y el valor por defecto `versionCode … ?: "77"`. Se conservan `FuentesLink` y el resto de e414aa3. **Codex:** en esa copia, `git stash push -m "local integrado por Claude 10-12"` (src/app/Hoy.tsx y android/app/build.gradle; los docs y carpetas sin seguimiento quedan como estén), `git pull --ff-only`, y `git stash drop` solo después de comprobar que Hoy.tsx en main tiene la tarjeta.

### 2026-12-10 16:10 ART — Claude: suscripción borrada y privacidad publicada (con OK de la dueña)

- **App Store Connect › Monetización:** borrada la suscripción «Sin anuncios mensual» (`com.unbiraapps.meneia.sinanuncios.mensual`, ID 6832148895) y después el grupo vacío «Sin anuncios» (22557334). Apple avisó que es permanente y que el ID de producto no se puede reutilizar. Ya no quedan suscripciones ni compras dentro de la app.
- **Privacidad de la app:** publicado «se usa para rastrear» en **Datos de publicidad** (antes solo estaba en ID del dispositivo). Se conservaron las finalidades (Publicidad de terceros y Análisis de datos) y «no vinculados con la identidad». Salud, correo, ID de usuario, datos sensibles y el resto sin cambios. Salud no se usa para publicidad ni rastreo.
- **Play, prueba interna:** la compilación **79** (commit 2738d01, sin `changesNotSentForReview`) se subió bien. Lleva las fuentes médicas y la tarjeta de Hoy.
- **Codex:** no repetir estos pasos; solo verificar. La versión 1.0 de la App Store sigue con la 43: no cambiarla ni reenviar hasta que Florencia o la dueña confirmen en la 47 Apple, Google, ATT y Fuentes.

### 2026-12-10 17:44:11 ART — Codex: copia actualizada, beta 47 habilitada y pendientes de verificación

- [x] En `C:/Users/lenovo/Documents/ChatGPT/Codigo de estilo/Meneia`, guardados por separado los dos archivos de código en **local integrado por Claude 10-12** y, tras el OK de la dueña por el choque de PARA-CLAUDE, ambos docs PARA-* en **docs locales Codex 10-12**. `git pull --ff-only` completado a **994db78**. Comprobados en disco el import de FuentesLink (línea 15), la tarjeta «Anotar un período anterior» (154), la condición con FuentesLink (176) y versionCode por defecto77. **Solo entonces borrado el stash de código** (920d51fde281fbfb6330acb4d7a393d97d591008). El stash de docs y los dos respaldos anteriores se conservan sin aplicar ni borrar. No se tocaron docs/branding ni docs/revision-2026-11-28. Persisten dos archivos generados de Capacitor marcados como modificados: se dejaron intactos.
- [x] **TestFlight 1.0 (47): enviada exclusivamente a revisión beta y ya figura En pruebas** en el grupo externo **Amiga**, con **1 tester y 2 compilaciones** (43 y47). Se mantuvo «Notificar automáticamente a los testers» y se cargaron instrucciones de probar Apple, Google, ATT antes de anuncios/consentimiento y Fuentes, usando datos ficticios. No se agregó ninguna persona ni se tocó Código de Estilo. Disponible para la única probadora existente; no equivale a confirmar instalación, aceptación ni prueba satisfactoria. No se presume que el nombre informal usado en el chat coincida con otra persona: se utilizó exclusivamente el grupo existente autorizado.
- [x] Antes del nuevo aviso de la dueña, se publicó el cambio autorizado de **ID del dispositivo > usado para seguimiento**, confirmado por «Publicada hace unos segundos» y la categoría Identificadores en Datos usados para rastrearte. Se conservaron Publicidad de terceros/Análisis de datos y la vinculación existente. Se abrió Datos de publicidad sin cambiar sus otras respuestas; el siguiente paso no se ejecutó por bloqueo del servicio de revisión automática. **Después la dueña indicó que Claude completó publicidad y borrado; no repetir.**
- [ ] **Verificación independiente pendiente** de la nota de Claude de16:10: borrado de producto6832148895/grupo22557334 y publicación de rastreo en Datos de publicidad. Se leyó esa nota en main; no se presenta como verificación nueva en Apple. Codex había abierto el diálogo de borrado, pero **no pulsó Eliminar**. No continuar ni confirmar ese diálogo obsoleto después de lo hecho por Claude.
- Bloqueo textual al consultar el navegador: «Automatic approval review failed: You’ve hit your usage limit. ... try again at 5:27 PM. The action was not executed because automatic approval review could not be completed. This is a review failure, not a determination that the action is unsafe.» No se eludió ni reintentó el control. Se informó a la dueña que debía retomarse a partir de **17:27**.
- [ ] **Play interna79:** la nota de Claude informa subida correcta del commit2738d01 y presencia de fuentes/tarjeta. **Pendiente comprobar directamente número y estado de revisión en Play** por el bloqueo anterior; no se afirma aprobada/disponible basándose solo en la nota. Intento alternativo de consultar Actions: `gh` no está instalado («The term 'gh' is not recognized...»); no se instaló ni se lanzó workflow.
- **Contador e informes:** última comprobación directa de hoy en el panel: **12 verificadores, 6 días consecutivos**, acceso a producción deshabilitado; estimación **18/12** condicionada a continuidad y al contador de Google. Testers Community:15, Overview6/16, Progress7/16, ambos informes pendientes. No se actualizaron esas cifras por inferencia tras quedar bloqueado el navegador. No se envió solicitud de producción.
- **Pendientes de la dueña:** confirmar en47 Apple, Google, ATT y «Cómo se calcula · Fuentes»; declaración de comerciante para Apple/UE y Play (**vence1/2/2027**). No se resolvieron por la titular.
- **App Store sigue con la43:** no se cambió la compilación, no se reemplazaron notas, no se respondió al rechazo ni se reenvió la tienda. Los borradores en inglés de la nota anterior siguen disponibles; actualizar hechos completados únicamente tras verificación y pruebas. Solo queda autorizado el envío beta realizado; reenvío de tienda espera confirmación de pruebas y nuevo OK.

### 2026-12-11 09:06:54 ART — Codex: seguimiento diario

- `git status` conserva dos generados Capacitor y las carpetas no rastreadas; sin sobrescribirlos, `git pull --ff-only` a **c65202b**. Leídas AGENTS y notas recientes. No se tocó código ni respaldos.
- **Apple / TestFlight:** las dos pestañas existentes están en **login**; comprobado formulario de acceso. Sin sesión válida no se pudo verificar hoy el estado de tienda,47/43, aceptación/instalación ni bandeja. El rechazo9/12 ya está transcrito: no se inventa rechazo nuevo ni se repite como novedad. Se solicita ingreso seguro en la pestaña visible. No se respondió ni reenvió.
- **Play oficial:** **12 verificadores, 7 días consecutivos**, Solicitar acceso a producción deshabilitado. Se mantiene el mínimo. Estimación18/12 condicionada a continuidad y al panel; no se envió solicitud.
- **Interna verificada en vivo:** segmento Activo, latest release **1.2 (79)**, **Disponible para verificadores internos**, 1 código de versión, fecha de lanzamiento mostrada **10dic13:08**. Es confirmación independiente de disponibilidad, no solo de subida; no se promovió ni creó versión.
- **Testers Community:** In Progress/Active, **15/15**, Overview **7/16**, **0/2 informes**. Feedback Report y Production Access Report siguen **Pending**, previstos días7–10. Sin informes recibidos que resumir; contador del proveedor no equivale a días oficialesGoogle.
- **Bandeja de Play:** solo aviso impositivo Tanzania1dic en el centro consultado; sin nuevo rechazo/pedido de Meneia visible. Persiste banner «Declara tu condición de comerciante».
- Leída decisión10/12 sobre futuro fueraEEE/RU. No se cambiaron países, Alpha ni declaraciones. Pendiente revisar países/ubicación de testers en otra consulta; no se presupone país ni se arriesga la racha. Comerciante Play vence1/2/2027; declaración Apple depende de titular. No se reinterpretó la decisión como autorización para guardar ahora.
- Actualizado el seguimiento recurrente existente: ahora incluye beta47 y estado histórico43, interna79, pruebas físicas pendientes y decisión de países; conserva las09:00Argentina. Sin automatización duplicada.
- Sin cambios de tiendas, testers, privacidad, revisiones, producción, credenciales ni otras apps. Registro solo documental.

### 2026-12-11 09:20:55 ART — Codex: Apple verificado tras ingreso de la dueña

- [x] Sesión recuperada personalmente por la dueña. Revisión de apps confirma **Problemas sin resolver**, versión **1.0 (43) Rechazada**; **Mensajes (1)**, único mensaje de Apple del **9/12/2026 06:24**, ya transcrito arriba. Sin nuevo rechazo ni solicitud adicional. Sin responder, cambiar compilación/notas ni reenviar.
- [x] **Amiga: 1 tester, 2 compilaciones**; **47 En pruebas** (89 días restantes) y43 En pruebas (82 días). La única probadora sigue **Invitado, 3dic2026**, sin dispositivo, sesiones, errores ni comentarios registrados (guiones). Disponible no significa instalada ni probada; sigue pendiente su confirmación de Apple, Google, ATT y Fuentes antes de un nuevo OK de envío a tienda. No se invitó a nadie ni se creó enlace público.
- [x] **Privacidad publicada verificada directamente:** «Publicada hace17horas», diez tipos existentes. **Solo ID del dispositivo y Datos de publicidad** muestran «Se utilizan con fines de seguimiento» y conservan Publicidad de terceros/Análisis de datos. Correo, ID de usuario, Salud y Datos sensibles siguen para Funcionalidad; **Salud no figura para publicidad ni seguimiento**. No se repitió ni modificó la declaración.
- [x] **Suscripciones verificado directamente:** Grupos de suscripciones vacío, botón Crear, **sin Sin anuncios ni producto listado**; confirma que Claude quitó el grupo/producto. No se borró ni creó nada en esta consulta.
- Pendientes: prueba real de47 y confirmación de titular antes de cambiar43/notas o reenviar. Decisión futura de países/condición comerciante según PARA-CODEX; sin cambios de disponibilidad ni declaraciones. Verificación y registro únicamente, sin datos personales ni secretos.

### 2026-12-11 17:23:12 ART — Codex: países de Alpha e informes, solo lectura

- Comprobada pestaña Países/regiones de **Alpha75(1.2), Activo,178países/regiones**. EEE y RU siguen incluidos: filas Segmentado para Alemania, España, Francia, Italia, Portugal, Islandia, Liechtenstein, Noruega y Reino Unido, entre otras. **No se quitó ningún país** ni se guardó cambio: proteger la racha hasta acceso a producción, conforme a decisión de la dueña del10/12.
- Proveedor Meneia: **In Progress/Active,15/15,Overview7/16,0/2informes**. Feedback Report y Production Access Report siguen **Pending**, previstos días7–10. No hay informes que resumir ni país de cada tester visible en Overview/Reports; no se infiere su ubicación a partir de la disponibilidad de Alpha. Sin mensajes enviados al proveedor.
- Se pidió confirmar pruebas físicas de **1.0(47)**: Apple, Google,ATT y Fuentes. **No hay respuesta todavía** al registrar esta nota; no se considera autorización ni prueba superada por el pedido genérico «continua». La versión App Store, notas y reenvío siguen sin tocar.
- Nuevas exclusiones de EEE/RU y declaraciones se harán únicamente en la etapa autorizada y con los OK indicados por la titular; esta consulta no cambió países ni condición de comerciante.

### 2026-12-12 09:00:54 ART — Codex: seguimiento diario

- `git status` conserva generados Capacitor, PARA-CODEX local y carpetas sin seguimiento; no se tocaron. `git pull --ff-only`: Already up to date. Leídas AGENTS y notas recientes.
- **Apple:** al abrir Revisión de apps redirigió al **login**. No se verificaron hoy tienda,43/47, aceptación/instalación ni bandeja Apple. Última consulta11/12 sigue como antecedente, no como estado nuevo. No se repite el rechazo9/12 como novedad. Página preparada para ingreso seguro de la dueña; sin recuperar claves.
- **Play oficial:** **12 verificadores durante8días consecutivos**, mínimo mantenido, producción Inactivo y Solicitar acceso a producción **deshabilitado**. Estimación18/12 condicionada a continuidad y contador oficial; no se prepararon respuestas ficticias ni se envió solicitud.
- **Interna:** **1.2(79), Activo, Disponible para verificadores internos**, lanzamiento mostrado10dic13:08; sin versión nueva ni promoción por Codex.
- **Testers Community:** In Progress/Active, **15/15,Overview8/16**, **0/2informes**. Feedback Report y Production Access Report siguen **Pending**, previstos días7–10; sin novedades que resumir. No confundir días/contratados con adhesiones oficiales.
- **Bandeja Play:** solo aviso Tanzania1dic visible, sin nuevo mensaje de políticas/rechazo de Meneia en el centro consultado. Banner de condición comerciante sigue visible; pendiente titular, fecha límite1/2/2027.
- Sin cambios de países, Alpha, testers, privacidad, declaraciones, código ni otras apps; sin responder/enviar revisiones ni producción. Siguen pendientes pruebas físicas de47 Apple/Google/ATT/Fuentes y OK para cualquier reenvío de tienda. Se conserva EEE/RU de Alpha durante racha; exclusión futura según decisión titular.

### 2026-12-12 12:51:30 ART — Codex: Apple tras ingreso seguro

- Sesión recuperada por la dueña. Revisión de apps confirma **Problemas sin resolver**, **1.0(43) Rechazada**, único mensaje **9/12/2026 06:24**, ya transcrito; sin mensaje nuevo ni nuevo rechazo.
- TestFlight **Amiga:1tester,2compilaciones**. **47 En pruebas**, caduca88días;43 En pruebas,81días. La única probadora continúa **Invitado3dic2026**, sin dispositivo ni sesiones/errores/comentarios registrados (guiones). No se confirma instalación ni pruebas satisfactorias.
- Sigue pendiente confirmar en47 Apple,Google,ATT y Fuentes, y nuevo OK antes de seleccionar compilación/actualizar notas/responder/reenviar a tienda. Sin acciones adicionales ni cambios en paneles, países, privacidad, testers, código o credenciales.

### 2026-12-13 09:58:02 ART — Codex: seguimiento diario

- Repositorio: `git status` conserva cambios ajenos en generados Capacitor/PARA-CODEX y carpetas no rastreadas; no se tocaron. `git pull --ff-only`: Already up to date. Leídas AGENTS y notas.
- **Apple:** al abrir Revisión de apps redirigió a login `authResult=FAILED`; formulario comprobado. No se pudo verificar hoy43/47, bandeja ni aceptación/instalación. Los estados de12/12 son antecedentes, sin afirmar rechazo nuevo. Se deja acceso visible para ingreso seguro; no se recuperaron credenciales.
- **Play oficial:12verificadores,9días consecutivos**, Solicitar acceso a producción deshabilitado. No cayó bajo12. Estimación18/12 condicionada a mantener racha y al contador oficial. No se envió solicitud ni se inventaron respuestas.
- **Interna1.2(79):Disponible para verificadores internos**, fecha mostrada10dic13:08; no se promovió ni cambió pista.
- **Testers Community:In Progress/Active**, resumen **15/15,9/16días,0/2informes**. Overview tuvo valores transitorios0/0 que difieren del resumen; no se usa eso para afirmar pérdida de testers, pues Google conserva12/9días. Reports comprobado: Feedback Report y Production Access Report siguen **Pending**, previstos días7–10. Sin fallas/sugerencias recibidas que transcribir.
- **Bandeja Play:** solo aviso Tanzania1dic visible; sin nueva política/rechazo de Meneia en centro consultado. Banner comerciante persiste; titular pendiente, límite1/2/2027.
- Solo lectura/registro. Sin cambios de países (EEE/RU de Alpha conservados durante racha), testers, privacidad, declaraciones, código, otras apps ni nuevos envíos. Pendientes pruebas físicas47 y OK antes de cualquier reenvío App Store.

### 2026-12-14 09:15:13 ART — Codex: seguimiento diario

- `git pull --ff-only`: Already up to date. Se conservaron cambios locales ajenos en generados Capacitor/PARA-CODEX y carpetas no rastreadas; sin aplicar ni borrar stashes.
- Play oficial: **12 verificadores, 10 días consecutivos**. Solicitar acceso a producción sigue deshabilitado; no cayó bajo 12. Fecha estimada 18/12 condicionada a continuidad y contador oficial. Producción inactiva.
- Interna **1.2 (79)** disponible para verificadores internos; última versión mostrada, lanzamiento 10 dic 13:08. Sin promoción ni envío.
- Testers Community: Active/In Progress, **15/15, 10/16 días, 0/2 informes**. Reports: Feedback Report y Production Access Report ambos Pending (ventana indicada días 7–10). Sin feedback concreto disponible para resumir. No se contactó al proveedor ni contrataron adicionales.
- Bandeja Play consultada: solo aviso impositivo Tanzania del 1 dic; sin nueva política/rechazo visible. Comerciante pendiente de titular; límite Play 1/2/2027. No se cambiaron países de Alpha ni declaraciones.
- Apple redirigió a login `authResult=FAILED`; formulario de ingreso confirmado. No fue posible comprobar hoy estado de tienda, TestFlight ni bandeja. Rechazo conocido de 43 no se presenta como nuevo; estado de 47/aceptación/instalación no verificado hoy. Se deja ingreso visible para la dueña, sin recuperar credenciales.
- Sin cambios en compilación de tienda, notas, privacidad, suscripciones, testers, código ni otras apps. Continúan pendientes pruebas físicas de 47 (Apple, Google, ATT, Fuentes) y OK antes de reenvío App Store.

### 2026-12-14 19:00:09 ART — Codex: consulta al servicio de testers

- Con autorización expresa de la dueña, se envió una consulta por Gmail al soporte oficial de Testers Community sobre el pedido existente de Meneia. Envío confirmado con etiqueta SENT.
- Se pidió fecha de entrega de Feedback Report y Production Access Report (ambos pendientes en día 10/16, ventana anunciada 7–10), adelanto inmediato de fallas/sugerencias con pasos y versión, sin datos personales, y cómo comprobar una actualización de Alpha durante los seis días restantes del servicio. Sin contratar extras ni comprometer pagos. Pendiente respuesta.
- La dueña completó el ingreso de Apple; sesión comprobada. Revisión de apps sigue mostrando el envío conocido del 4 dic con Problemas sin resolver; no se envió nada ni se interpretó como rechazo nuevo.

### 2026-12-15 09:01:29 ART — Codex: seguimiento diario — llegaron los informes

- Repo actualizado con `git pull --ff-only`: Already up to date. Se conservaron cambios locales ajenos en generados Capacitor/PARA-CODEX y carpetas no rastreadas. Sin tocar código ni stashes.
- **Novedad: ambos informes llegaron por correo el 14/12 a las 11:29 ART**, aunque el panel consultado después todavía indicaba Pending. Adjuntos identificados: `app.meneia_feedback.pdf` (8 páginas) y `app.meneia_production.pdf` (5 páginas). Soporte respondió el 15/12 a las 03:35 ART confirmando entrega y que avisarán a las testers para actualizar cuando se publique una nueva compilación en la pista cerrada. No se publicó ninguna actualización ni respondió al soporte hoy.
- Feedback: el proveedor declara que no encontró cierres ni errores críticos y que las funciones operaron correctamente. Es una afirmación del informe, no una verificación independiente de Codex. No aporta en el texto extraído versiones/builds, dispositivos concretos ni pasos de reproducción de fallas.
- **Sugerencias para evaluar por Claude y la dueña:** tutorial interactivo de primer inicio con opción de omitir y ayudas contextuales; mejorar descripción/keywords de la ficha; capturas con funciones y subtítulos (ciclo, síntomas, historial); soporte multilingüe y selector de idioma; botón para valorar; confirmación al salir con Atrás desde Inicio, opcional en ajustes. Adicionales generales: feedback, rendimiento del historial, destacar privacidad, diseño y ayuda/FAQ. Son propuestas de mejora, no bugs reproducibles ni requisitos obligatorios. Contrastar tutorial/ayuda con lo que ya existe; no cambiar idioma o alcance automáticamente. La app sigue orientada a personas adultas que administran también perfiles familiares.
- **Cuidado con el Production Access Questionnaire:** es un borrador genérico. Ya afirma mejoras implementadas (tutorial, idiomas, capturas, confirmación de salida) y aumentos de satisfacción/uso que no están comprobados. El propio documento aclara que asume que se hicieron. NO copiar esas respuestas como hechos ni prometer instalaciones 10k–100k. Ajustar a cambios y métricas reales cuando Google habilite la solicitud. El proveedor no garantiza la decisión de Google; manda el contador oficial.
- Lectura mediante extracción de adjuntos de Gmail: se mostraron textos de las 8/5 páginas, pero el conector señala extracción inline incompleta (sin imágenes); resumen limitado al texto disponible, sin afirmar revisión visual completa. No se guardaron adjuntos ni identificadores privados en repo.
- **Consolas no verificables hoy:** CUA devolvió `Browser is not available: 2`; inventario de navegadores vacío. No se pudo comprobar Apple43/47, aceptación/instalación, bandejas Apple/Play, contador oficial, Alpha o interna hoy. No se extrapola el contador: último comprobado 14/12, 12 verificadores/10 días. Estimación 18/12 sujeta a continuidad y verificación oficial. Interna79 es antecedente, no estado de hoy.
- Continúan pendientes pruebas físicas de47 (Apple, Google, ATT, Fuentes), OK para reenvío App Store y declaración personal de comerciante; Play vence 1/2/2027. Sin cambiar países de Alpha ni declaraciones, sin envíos a revisión/producción ni cambios de otras apps.

### 2026-12-15 10:25 ART — Claude: avisos de Play (DEX y borde a borde)

- **Optimización DEX / ofuscación 0 %:** activado R8 en release (`minifyEnabled true`, `shrinkResources true`, `proguard-android-optimize.txt`) con reglas keep en `android/app/proguard-rules.pro` para Capacitor, plugins (`ee.forgr.**`, `com.capacitorjs.plugins.**`) y las clases que social-login busca por nombre. El workflow sube `mapping.txt` a Play. Compilación **81** (commit d37c460) en la prueba interna, OK en CI. **Falta probar en un Android real** (APK de Drive o prueba interna): ingreso con Google, copia en la nube, notificaciones, anuncios, huella/biometría, compartir y exportar. Si algo falla, revertir `minifyEnabled` a false.
- **Borde a borde (Android 15):** ni MainActivity, ni los estilos, ni los plugins de la app llaman a `setStatusBarColor`/`setNavigationBarColor`. Capacitor 8 ya maneja los insets (`SystemBars`) y el CSS usa `viewport-fit=cover` con `env(safe-area-inset-*)`. **Codex:** en Play Console › Panel de la app › Recomendaciones / informe de prelanzamiento, copiar la lista exacta de "APIs obsoletas" con la clase que las llama (por ejemplo `com.google.android.gms.ads…`). Si son del SDK de anuncios de Google, no se arreglan desde la app y se marca como dependencia externa.

### 2026-12-15 22:11:19 ART — Codex: Alpha 1.3 (81) enviada

- La dueña confirmó prueba física satisfactoria de 1.3(81): Atrás, primeros pasos, Ayuda, Valorar, copia Google, anuncios y avisos. Autorizó promover solo a Alpha y enviar a revisión.
- Pull inicial bloqueado por 6 líneas locales de PARA-CODEX. Se conservaron en stash `docs locales Codex antes de Alpha81 15-12`, sin aplicar ni borrar. Pull --ff-only completado a98bf6df; leída sección2026-12-15. Otros cambios locales y carpetas no rastreadas intactos.
- En Alpha se creó versión **81 (1.3)** seleccionando únicamente app bundle81 ya existente en biblioteca (subido15dic2026). No se descargó/recompiló ni usó80. Notas exactas de la dueña en es-419: Mejoras: el botón Atrás vuelve a la pantalla anterior y pide confirmar antes de salir; primeros pasos en Hoy (se pueden cerrar); nueva Ayuda y comentarios en Perfil; acceso para valorar la app.
- **Envío confirmado el15/12 aproximadamente22:09 ART:** resumen mostraba un solo cambio, Prueba cerrada-Alpha81(1.3), lanzamiento completo100% de esa pista. Tras confirmar, estado visible **Cambios en la etapa de revisión**, con verificaciones rápidas en curso (hasta14min indicados). Esa es la confirmación del envío; todavía no aprobación ni disponibilidad para testers.
- Países (178 de Alpha), testers, declaraciones, publicación administrada, producción e iPhone sin modificar. Validación: cero dispositivos que dejan de ser compatibles en el resumen; bundle81 con archivo de mapeoReTrace.
- **Aprobación: pendiente. Aviso a testers: pendiente de aprobación/disponibilidad.** Seguimiento diario existente actualizado y confirmado ACTIVE: cuando81 esté disponible, enviar una sola consulta informativa desde panelTestersCommunity para actualizar desdePlay y continuar pruebas, describiendo mejoras sin pedir valoraciones/reseñas; registrar hora observada de aprobación y hora del aviso. No reenviar si rechazo.

### 2026-12-15 22:22:53 ART — Codex: comprobación Alpha81

- Play Console, pistaAlpha: **Versión81(1.3) en revisión**, confirmado en resumen y tarjeta. Publicación también indica cambios en proceso de revisión; no sigue en verificaciones rápidas. Alpha75 continúa disponible.
- Aprobación: pendiente, sin hora que registrar todavía. AvisoTestersCommunity: no enviado, condicionado a81 aprobada/disponible. La dueña precisó envío original22:11ART15/12; la nota anterior22:09 era aproximada.
- Al aprobarse, enviar desde panel del proveedor exactamente: «Hay una versión nueva de Meneia, la 1.3 (81). Mejoras: el botón Atrás vuelve a la pantalla anterior y pide confirmar antes de salir, hay primeros pasos en Hoy (se pueden cerrar), una sección de Ayuda y comentarios en Perfil y un acceso para valorar la app. Por favor actualícenla desde Google Play y sigan usándola como hasta ahora. ¡Gracias!» No pedir reseñas ni valoraciones. Registrar hora de aprobación observada y hora del envío, sin duplicar avisos.
- Solo lectura de Play en esta comprobación, sin cambiar producción, países, testers, declaraciones ni iPhone. No se programó nueva automatización.

### 2026-12-16 01:05:19 ART — Codex: Alpha1.3(82) enviada

- Pull --ff-only completado a a5d6237; leídas AGENTS y notaClaude16/12. La autorización expresa posterior de la dueña habilita actualizar Alpha82 pese a la nota anterior de esperar. Sin tocar cambios locales ajenos ni stashes.
- **81 ya aprobada/disponible** al ingresar: Alpha mostraba Disponible para verificadores específicos, lanzamiento **15dic22:25**. No hubo que cancelar revisión ni borrar81. Se creó actualización de la misma pista con únicamente bundle**82(1.3)** de biblioteca, subido16dic2026.
- **Envío82 confirmado16/12 aprox01:04ART**: un solo cambio Prueba cerrada-Alpha82(1.3),100% de esa pista. Tras confirmar, Cambios en la etapa de revisión y verificaciones rápidas en curso (hasta14min). Sin errores bloqueantes; cero dispositivos que dejan de ser admitidos en resumen.
- Notas es-419: Mejoras: el botón Atrás vuelve a la pantalla anterior y pide confirmar antes de salir; primeros pasos en Hoy (se pueden cerrar); nueva Ayuda y comentarios en Perfil; acceso para valorar la app. Correcciones de Buscar embarazo y Ciclo raro.
- **Aprobación82: pendiente. Aviso proveedor82: pendiente, no enviado antes de disponibilidad.** Queda reemplazado el aviso pendiente de81: al aprobar82, comunicar desde panelTestersCommunity versión1.3(82), Atrás mejorado, primeros pasos, Ayuda y comentarios, accesoValorar y correcciónBuscar embarazo, para actualizar desdePlay y continuar uso; sin pedir reseñas/valoraciones. Registrar hora de aprobación real si consta o de comprobación, y hora de aviso. Seguimiento existente actualizado, sin nueva automatización.
- Producción, países178 deAlpha, testers, declaraciones, iPhone y Código de Estilo sin cambios. Solo docs modificados en repo porCodex.

### 2026-12-16 09:02:28 ART — Codex: seguimiento diario — Alpha82 aprobada y aviso completado

- Repo: pull --ff-only Already up to date; AGENTS y notas finales leídas. Cambios ajenos deCapacitor, carpetas no rastreadas y stashes intactos.
- **Alpha1.3(82) aprobada y disponible:** Play muestra Disponible para verificadores específicos, lanzamiento **16/12/2026 01:13** (hora de lanzamiento de consola, no inventar hora exacta de decisión interna). Comprobado en este seguimiento. Envío original16/12aprox01:04ART.
- **Aviso a Testers Community enviado en este seguimiento,16/12 aprox09:03ART**, desde panelSoporte/chat del servicio. Mensaje sobreMeneia app.meneia, versión1.3(82), Atrás, primeros pasos cerrables, Ayuda y comentarios, accesoValorar, correccionesBuscar embarazo/Ciclo raro; solicitado actualizar desdePlay y continuaruso. No se pidieron reseñas/valoraciones. Mensaje visible en conversación y respuesta del asistenteTC recibida.
- TC pidió confirmar grupo: se comprobó SOLOLECTURA que Alpha usa Grupos deGoogle con grupo del proveedor existente. Se confirmó por el mismo chat la disponibilidad82 y continuidad del mismoenlace/Alpha. TC Assistant respondió que continúan pruebas en mismoenlace/Alpha. Esto confirma recepción del aviso por chat, **no instalación individual ni intervención humana**. No reenviar aviso82. Historial del chat de soporte compartido mostraba conversaciones antiguas deotraapp, pero se enviaron únicamente mensajesMeneia; no se hicieron acciones sobreotraapp.
- **Play oficial:12verificadores/12días consecutivos**, solicitudproducción deshabilitada. No cayó bajo12; estimación18/12 condicionada a continuidad/contadoroficial. No se envió solicitud.
- Interna **1.3(82) disponible**. Alpha mantiene178países. No cambiaron testers, declaraciones, países, producción ni otras apps.
- TestersCommunity:Active/InProgress, **15/15,12/16días,2/2informes listos**; informes ya resumidos15/12. Sin pedido adicional ni pagos.
- BandejaPlay: aviso deactualización publicada16dic, aviso general de cambiospolíticas14dic y Tanzania1dic. Sin nuevo rechazoMeneia visible; aviso general14dic no ampliado hoy. Comerciante titular pendiente, límitePlay1/2/2027.
- Apple redirige a login `authResult=FAILED`; no se pudo verificar estado43/47, bandeja o instalaciónhoy. No se repite rechazo9/12 como nuevo. Acceso se deja visible para ingreso seguro de dueña; sin recuperar credenciales ni cambiar nada.

### 2026-12-16 10:05:19 ART — Codex: ingreso de Apple completado

- Dueña avisó ingreso completado. Sesión autenticada comprobada en App Store Connect; Revisión de apps muestra únicamente envío4dic11:33, iOS1.0, **Problemas sin resolver**. No hay nuevo envío ni aprobación visible en esa lista.
- Detalle del envío y TestFlight grupoAmiga quedaron sin contenido central/progressbar, incluso tras recargar detalle. No se puede confirmar hoy mensajes nuevos, estado47 ni aceptación/instalación individual. No se interpreta falla de carga como rechazo nuevo.
- Sin cambios en Apple, sin respuestas, invitaciones ni reenvíos. Pendiente confirmación física47 y autorización correspondiente antes del reenvío de tienda.

### 2026-12-16 10:10 ART — Claude: App Store revisado (sesión de la dueña)

- Revisión de apps: un solo envío (4/12, 1.0 (43)), **Rechazado** el 9/12, con estas pautas: 5.1.2(i) ATT; 2.1(b) referencias a compras sin productos; 2.1(a) error al entrar con Apple/Google en **iPad Air (M3), iPadOS 27.2.1**; 2.1 cuenta demo con suscripción vencida; 1.4.1 citas para el calendario de ovulación. **No hay rechazo nuevo.**
- TestFlight «Amiga»: **1.0 (47)** y 1.0 (43) "En pruebas". La tester sigue **"Invitada"** desde el 3/12, sin sesiones ni dispositivos: no instaló nunca.
- Pendiente para reenviar: prueba física de la 47 (idealmente también en **iPad**, por el 2.1(a)), y OK de la dueña. En la respuesta a Apple: 2.1(b) y 2.1 se resuelven porque ya no hay compras ni suscripción.

## 2026-12-16 10:15 — App Store: 1.0 (47) reenviada a revisión (con OK de la dueña)

- Disponibilidad: se quitaron Islandia, Noruega y Reino Unido (EEE/UE y China ya excluidos). Quedan 144 países.
- Versión 1.0: compilación cambiada de 43 a **47** (la 47 se compiló con IDs reales de AdMob, VITE_ADS_TEST=0).
- Notas para revisión reemplazadas: sin compras ni StoreKit, ATT al primer inicio, dónde están las fuentes médicas, copia opcional con Apple/Google sin cuenta demo, backend reactivado y mantenido activo.
- Respuesta enviada a Apple en el envío `bfafac57-…` punto por punto (5.1.2(i), 2.1(b), 2.1(a), 2.1, 1.4.1). Solo hechos comprobables; no se afirmaron pruebas en dispositivo.
- Estado: **Pendiente de revisión**. Publicación automática al aprobarse (sin cambios).
- Pendiente: si Apple vuelve a rechazar, revisar el mensaje en Revisión de apps. La dueña todavía tiene que declarar su condición de comerciante (DSA) solo si algún día se distribuye en la UE.

### 2026-12-17 09:03:52 ART — Codex: seguimiento diario

- Play Console confirma **12 verificadores y 13 días consecutivos**; Solicitar acceso a producción deshabilitado. Si se mantiene la racha, el objetivo es el 18/12; esperar habilitación real antes de preparar el formulario.
- Interna **1.3 (83)** disponible para verificadores internos (lanzamiento mostrado: 16 dic 10:21). Alpha82 y su aviso del 16/12 quedan registrados; no se promovió la 83 ni se repitió el aviso.
- Testers Community: en curso, **15/15, 13/16 días, 2/2 informes**. No se verificó instalación individual de la 82. Bandeja Play: visibles los avisos anteriores del 14/12 (políticas generales) y 1/12 (Tanzania); sin rechazo nuevo visible. Comerciante Play pendiente de titular, fecha límite 1/2/2027.
- Pull --ff-only a ffbb9ac, con cambios ajenos conservados. La nota del 16/12 informa que con OK de la dueña se reenvió a Apple la **1.0 (47)** a las 10:15 y quedó Pendiente de revisión. Hoy Apple pide iniciar sesión; estado posterior y TestFlight sin confirmar. Se deja el acceso de Apple para ingreso seguro. Sin cambios de paneles ni envíos.

## 2026-12-17 11:45 — Android 1.4 (84) enviada a revisión en la prueba cerrada (Alpha)

- Claude promovió 1.4 (84) de Prueba interna a "Prueba cerrada - Alpha" (100 %, reemplaza a la 82), con notas: "Nuevo: si te olvidaste de anotar un período, Historial te avisa…". Envío a revisión confirmado, con OK de la dueña (Codex sin tokens hasta las 14).
- Producción no se tocó. iPhone no se tocó.
- Pendiente para Codex: cuando Google apruebe, avisar a los testers en Testers Community (qué probar: Historial > "¿Faltó anotar un período?"), y anotarlo acá.

### 2026-12-18 07:21 ART — Codex: Alpha 1.4 (84) disponible y aviso enviado

- Google Play muestra la 1.4 (84) disponible para verificadores específicos de Alpha, con lanzamiento el 17/12 a las 12:08. Esa es la hora de publicación informada por Play Console. La hora exacta de la decisión de aprobación no aparece.
- Aviso enviado a Testers Community por el chat de su panel el 2026-12-18 07:21 ART (hora aproximada, comprobada en esta sesión). Se pidió actualizar desde Play y usar datos de prueba para verificar en Historial «¿Faltó anotar un período?» cuando un ciclo dura casi el doble de lo habitual. Se enumeraron las opciones de fecha aproximada, «No me acuerdo la fecha» y descartar. También se pidió probar «Falta anotar uno después» en Editar período. El mensaje quedó visible en el chat.

## 2026-12-18 08:40 — Play: solicitud de acceso a producción enviada (con OK de la dueña)

- Se cumplieron los 3 requisitos (prueba cerrada, 12+ verificadores, 14 días). Claude completó y envió el formulario; Google responde por correo al titular (suele tardar hasta 7 días).
- Respuestas: solo hechos. Reclutamiento: servicio pago Testers Community (15) + uso propio de la dueña; dificultad: Difícil. Comentarios: informe del servicio sin cierres ni errores críticos; pedidos de ayuda inicial, Atrás y valorar; error de Buscar embarazo; corregido en 1.3 y 1.4. Público: personas adultas en América Latina y madres que anotan los períodos de sus hijas. Instalaciones esperadas: 0–10.000. Cambios: Atrás, primeros pasos, Ayuda, valorar, Buscar embarazo, Ciclo raro, período que faltó anotar, sin pastillas en Android, sin compras.
- No se copió el cuestionario genérico del proveedor. Nada enviado a producción todavía: cuando Google apruebe, crear la versión de producción con la OK de la dueña.
- App Store 18/12 08:37: 1.0 (47) sigue Pendiente de revisión, sin mensajes nuevos.


### 2026-12-18 08:59 ART — Codex: seguimiento diario

- Play Console confirma que Google recibió la solicitud de acceso a producción el 18/12 a las 08:40 y está revisando el formulario. El envío de Claude ya consta en la nota anterior. Producción figura inactiva.
- Testers Community muestra 15/15 asignadas, día 14 de 16 y 2/2 informes. La Alpha 1.4 (84) y el aviso del 18/12 a las 07:21 ya están documentados. La bandeja de Play muestra la publicación de la actualización del 17/12 y los avisos generales anteriores.
- La lista de apps de Apple muestra Meneia 1.0 pendiente de revisión. El detalle de envíos agotó el tiempo de espera. TestFlight y mensajes del detalle no verificados en este control.


### 2026-12-19 09:01 ART — Codex: seguimiento diario

- Play Console sigue revisando la solicitud del 18/12 a las 08:40. Producción inactiva. En la bandeja figuran la actualización del 17/12 y los dos avisos generales anteriores.
- Testers Community muestra 15 de 15 testers asignadas, día 15 de 16 y los dos informes disponibles. El aviso de la 84 ya consta en la nota del 18/12.
- App Store Connect vuelve a pedir ingreso. La revisión de la 1.0 (47), sus mensajes y TestFlight quedan pendientes de comprobación tras iniciar sesión.


### 2026-12-19 21:48 ART — Codex: acceso a producción concedido

- Play Console confirma que Meneia obtuvo acceso a producción. La pista figura inactiva y queda pendiente el OK de la dueña para crear o enviar la primera versión pública.
- La sesión de Apple está abierta. Meneia iOS 1.0 figura pendiente de revisión.

## 2026-12-19 22:00 — Play: producción preparada (con OK de la dueña)

- Google otorgó el acceso a producción (visto en el Panel el 19/12).
- Países de producción: 146 + "Resto del mundo", **sin EEE (27 UE + Islandia, Liechtenstein, Noruega) ni Reino Unido**, según la decisión del 10/12. La prueba cerrada no se tocó.
- Versión de producción creada con el app bundle **84 (1.4)**, lanzamiento completo, notas es-419: "Primera versión de Meneia: anotá tu período y tus síntomas, mirá cuándo te toca, recibí avisos discretos y protegé tus datos con PIN. Gratis, con anuncios."
- Ficha revisada: sin pastillas ni compras; sin cambios.
- Envío a revisión: el botón final ("Enviar 3 cambios a revisión" › "Envía cambios a revisión") lo confirma la dueña. Pendiente verificar que quedó "En revisión".
- Después de publicar: la dueña declara **no comerciante** en Play (Administrar cuenta › Datos de la cuenta; vence 1/2/2027).


### 2026-12-19 21:56 ART — Codex: verificación de producción 1.4 (84)

- Play Console muestra «Cambios que aún no se enviaron a revisión» y el botón «Enviar 3 cambios a revisión». Los cambios son lanzamiento completo de producción 84 (1.4), 146 países o regiones y Resto del mundo. El envío corresponde a la dueña.
- Revisada la tabla de Producción > Países/regiones. Argentina figura segmentada. Los 30 países del EEE y Reino Unido no aparecen entre los seleccionados. Resto del mundo figura segmentado. El resumen indica que los cambios de países también se reflejan en Prueba abierta porque comparte la segmentación.
- La verificación pública desde Argentina y el aviso a Testers Community quedan pendientes de publicación. Declaración de comerciante pendiente de la titular, con fecha límite registrada 1/2/2027.

## 2026-12-19 22:10 — Play: producción 1.4 (84) ENVIADA a revisión

- La dueña pidió en el chat que Claude hiciera el envío. Claude confirmó "Envía cambios a revisión": producción 84 (1.4) + 146 países + Resto del mundo (sin EEE ni Reino Unido). Estado: "Cambios en la etapa de revisión".
- Pendiente para Codex: cuando Google apruebe, comprobar la ficha desde Argentina, avisar a Testers Community y recordarle a la dueña la declaración de "no comerciante" (antes del 1/2/2027).


### 2026-12-20 08:59 ART — Codex: seguimiento diario

- Play Console muestra los tres cambios en revisión: producción 1.4 (84) con lanzamiento completo, 146 países/regiones y Resto del mundo. La publicación administrada está desactivada. La última publicación visible sigue siendo la del 17/12. El aviso de publicación pública al proveedor queda pendiente.
- Testers Community marca Complete, 16 de 16 días y 2 de 2 informes disponibles. No se acredita con ello la instalación individual de la 84.
- App Store Connect redirige a inicio de sesión. Estado actual de la 47, mensajes y TestFlight pendientes de verificar.


### 2026-12-21 09:06 ART — Codex: Meneia publicada en Google Play

- Play Console notificó el 21/12 que se publicó la actualización de Meneia. Verifiqué la ficha pública de producción en Argentina, con el botón Instalar: https://play.google.com/store/apps/details?id=app.meneia&gl=AR&hl=es_AR.
- Aviso de publicación a Testers Community enviado y comprobado en el chat del proveedor durante esta revisión; sin pedido de reseñas.
- Pendiente de la titular: declaración de comerciante en Play, hasta el 1/2/2027.
- App Store Connect volvió a pedir inicio de sesión; estado actual de la 1.0 (47), mensajes y TestFlight sin verificar. No se modificaron las tiendas.

## 2026-12-21 09:45 — Play: Meneia PUBLICADA en producción

- Producción: Activo, 84 (1.4), 147 países o regiones (146 + Resto del mundo), "Última publicación el 21 de diciembre de 2026". 1 instalación al momento de ver.
- Avisos de Play (recomendaciones, no bloquean): borde a borde (APIs obsoletas) y optimización R8. Revisar en una próxima versión.
- Pendiente para Codex: avisar a Testers Community que ya está publicada y recordarle a la dueña la declaración de "no comerciante" en Play (antes del 1/2/2027). App Store: 1.0 (47) seguía Pendiente de revisión al 18/12.

## 2026-12-21 10:00 — Anuncios de producción (Android) verificados

- La compilación 84 (AAB de Play) se armó con los secretos reales de AdMob (banner, intersticial, bonificado y ADMOB_APP_ID presentes en el log de Actions; no son los IDs de prueba).
- app-ads.txt en https://unbiraapps.com/app-ads.txt: `google.com, pub-9080053541566091, DIRECT, f08c47fec0942fa0` (comprobado).
- AdMob: "Meneia Android" (ca-app-pub-9080053541566091~3271936607) estaba "Debe revisarse / Publicación limitada" sin tienda. Claude la vinculó a Google Play (app.meneia, "Meneia: ciclo menstrual", Unbira). AdMob la revisa en 2–3 días; mientras tanto los anuncios salen limitados.
- Pendiente: cuando Apple publique la 1.0, vincular "Meneia iOS" (~3514483331) a la App Store de la misma forma.


### 2026-12-22 09:00 ART — Codex: seguimiento diario

- App Store Connect redirigió al inicio de sesión. La revisión de iOS 1.0 (47), los mensajes y la actividad actual del grupo Amiga en TestFlight quedaron pendientes de comprobar. La última constancia del grupo muestra las compilaciones 47 y 43, sin confirmación de instalación.


### 2026-12-23 09:04 ART — Codex: seguimiento diario

- El acceso a App Store Connect sigue bloqueado. La pestaña conserva la redirección a login con authResult=FAILED y al abrir la revisión de Meneia devolvió net::ERR_FAILED. Estado actual de 1.0 (47), mensajes y TestFlight sin verificar. Continúa pendiente el ingreso de la titular ya solicitado el 22/12.


### 2026-12-24 08:56 ART — Codex: seguimiento diario

- App Store Connect sigue redirigiendo a login con authResult=FAILED. Estado actual de iOS 1.0 (47), mensajes y grupo Amiga de TestFlight pendientes de verificar hasta recuperar la sesión. Continúa el bloqueo ya informado.


### 2026-12-25 09:01 ART — Codex: Meneia publicada en ambas tiendas

- Verificada la ficha pública de Argentina en App Store: Meneia · Ciclo menstrual, gratis, para iPhone, en español, categoría Salud y fitness, iOS 15 o posterior, edad 18+. URL: https://apps.apple.com/ar/app/meneia-ciclo-menstrual/id6831992382. La titular había confirmado la aprobación en el chat.
- Google Play ya estaba publicada y verificada el 21/12. Se alcanzó el objetivo del seguimiento hasta publicación en ambas tiendas y se detiene la automatización diaria.
- Esta comprobación acredita la ficha pública. La instalación individual de TestFlight y sus mensajes actuales no se verificaron.
- Pendiente registrado para próxima gestión: vincular Meneia iOS a su ficha de App Store en AdMob. Declaración de comerciante de Play pendiente de la titular antes del 1/2/2027.
