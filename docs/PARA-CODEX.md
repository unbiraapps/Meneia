# Pendientes para Codex

Tareas fuera del repositorio. Marcá con `[x]` y anotá el resultado debajo de cada una, sin claves ni contraseñas.



## Período pendiente, tests y embarazo (2026-11-11)

Hecho en el código, igual en Android y en iPhone. No hay conexiones nuevas: los datos nuevos quedan en el celular y, si la copia en la nube está activa, viajan dentro del mismo sobre cifrado. Nada publicado ni enviado a revisión.

- [ ] **Play Console › Seguridad de los datos y App Store Connect › Privacidad de la app:** revisar que la categoría "Salud" (información de salud) ya cubra los tests y el embarazo registrado. No cambia nada de lo que se recopila ni se comparte: queda en el dispositivo y no hay seguimiento. Solo dejarlo en borrador si hace falta tocarlo, sin enviar a revisión.
- Compilaciones del commit `58f3a26`: Android #58 correcta (Drive: `Meneia/APK/Meneia 1.2 (58).apk`), iPhone simulador #20 correcto.
- La política de privacidad (`public/privacidad/`) ya menciona los tests y los registros de embarazo. Se publica con el próximo deploy de la web.

## Identidad visual aprobada (2026-11-10)

Hecho en el código (Android e iPhone, interfaz compartida). Nada publicado ni enviado a revisión.

- Paleta nocturna en `src/styles.css`: noche `#120b23`, superficie `#211632`, marfil `#fff1d9`, lavanda `#c9b1e7`, texto secundario `#b6a9c6`. El botón principal ahora es marfil. El nombre "Meneia" usa Georgia, igual que la maqueta.
- **Bienvenida** (`src/app/Bienvenida.tsx`): marca, "Meneia", "Tu ciclo, a tu ritmo.", "Comenzar" y "Ya uso Meneia". Solo la ve quien todavía no terminó Inicio. Quien ya usa la app no la ve, y no se tocan sus datos (probado: al recargar, una usuaria existente entra directo). No dice "Todas las funciones gratis. Sin tarjeta".
- **"Ya uso Meneia"** abre la recuperación real: desde un archivo o desde la nube (misma cuenta + contraseña de la copia). Después de recuperar, sigue con los pasos de Inicio con los datos ya cargados.
- **Copia de seguridad** (`src/app/Copia.tsx`, `src/app/Nube.tsx`): primero se elige "Guardar un archivo" o "Guardar en la nube". En la nube: paso 1 cuenta (Google o email en Android; Apple o email en iPhone) y paso 2 contraseña de la copia. Explica que es distinta de la contraseña de la cuenta y que si se pierde no podemos recuperar la copia. Usa las funciones reales; no hay nada simulado.
- **Acerca de** (Perfil › Acerca de Meneia): marca, nombre, versión, textos de la maqueta, enlaces a Copia de seguridad, Política de privacidad y Ayuda y contacto, logo de UnbiraApps y "Creado por UnbiraApps".
- Se sacó la afirmación general "Tus datos quedan en tu celular" de la app, de la política de privacidad y de `docs/tienda/textos.md`. Ahora dice "Tus registros se guardan en este dispositivo" y menciona la copia cifrada opcional.
- Compilaciones del commit `09de636`: Android #57 correcta (APK subido al Drive por el workflow); iPhone simulador correcto, sin cierres, con capturas en la rama `ios-capturas`. TestFlight no se subió.
- Pruebas: 70/70 pasan y la compilación web está bien. Con Playwright, en 320×568 y 390×844, se probaron bienvenida, recuperar (archivo y nube), Inicio, Acerca de y Copia (archivo y nube). Sin desborde horizontal, todos los botones con nombre accesible y de al menos 40 px de alto. Se puede usar con teclado. El contraste del texto es de 6,9:1 o más.

### Pendiente

- [x] **Ícono original de la M lunar.** Listo el 2026-11-24, a partir de `meneia-icono-lunar-alta-resolucion.png`. Se guardó en el repo como `branding/meneia-icono-maestro.png` y desde ahí se generaron Android, iPhone, web, PWA y la marca dentro de la app. Lista de archivos en `docs/ICONOS.md`.
- [ ] **Play Console › Ficha de Play Store (borrador):** subir `store-assets/android/icono-play-512.png` como ícono de la app. No enviar a revisión.
- [ ] **App Store Connect:** no hace falta subir nada. El ícono viaja dentro de la próxima compilación de TestFlight.
- [ ] El gráfico destacado de Play y las capturas de las tiendas todavía muestran el ícono anterior. Claude las regenera cuando la dueña lo pida.
- [ ] Revisar en Play Console y App Store Connect los textos nuevos de `docs/tienda/textos.md` (subtítulo "Tu ciclo, a tu ritmo", descripción breve y texto promocional). Solo dejarlos cargados como borrador, sin enviar a revisión.
- Sin conexiones nuevas: la copia en la nube sigue necesitando lo que ya estaba pendiente (SMTP, Google OAuth de producción, Apple en Supabase).

## Ahora

- [x] **Firma de la app.** Generar un keystore de Android (alias `meneia`) y guardarlo en un lugar seguro de la dueña. Cargar en Settings › Secrets and variables › Actions del repo `unbiraapps/Meneia`:
  - `ANDROID_KEYSTORE_BASE64` (el archivo .jks en base64)
  - `ANDROID_KEYSTORE_PASSWORD`
  - `ANDROID_KEY_ALIAS` (`meneia`)
  - `ANDROID_KEY_PASSWORD`
  Importante: si se pierde este keystore, no se puede actualizar la app en Google Play.
  Aviso para la dueña: la primera versión firmada con esta clave no se instala encima de la versión de prueba anterior. Antes hay que guardar una copia (Copia de seguridad), desinstalar la versión vieja, instalar la nueva y restaurar la copia.
- [x] **Web en Cloudflare Pages.** Proyecto conectado al repo `unbiraapps/Meneia`, rama `main`, comando `npm run build`, carpeta `dist`, Node 22. Dominio propio `meneia.unbiraapps.com`.

### Resultado de firma (2026-11-04)

- Keystore JKS RSA de 4096 bits, alias `meneia`, generado y verificado. Certificado válido hasta 2126-10-11.
- SHA-256 del certificado: `6B:AA:2B:9B:CC:E4:CC:0A:3F:2E:09:28:BD:82:45:78:AE:A9:8D:61:C1:44:FB:83:84:96:1C:81:89:57:7A:10`.
- Los cuatro secretos solicitados fueron cargados y su existencia se verificó en GitHub Actions. No se guardaron valores secretos en el repositorio.
- Respaldo local de la dueña fuera del repo, en `C:\Users\lenovo\Documents\Meneia-firma`. Acceso restringido al usuario de Windows y SYSTEM; contraseñas cifradas con DPAPI para ese usuario. Conviene conservar una segunda copia recuperable fuera de esta computadora.
- La carga de secretos no cambia el workflow: Claude debe implementar la compilación release firmada, según `docs/PARA-CLAUDE.md`.

### Resultado de Cloudflare Pages (2026-11-04)

- Proyecto `meneia` conectado a `unbiraapps/Meneia`, rama de producción `main`, con despliegue automático en cada push.
- Build: `npm run build`; salida: `dist`; variable `NODE_VERSION=22` para producción y previews; raíz del repositorio.
- Web publicada y verificada en navegador por HTTPS: https://meneia.unbiraapps.com y https://meneia.pages.dev.
- DNS: CNAME `meneia.unbiraapps.com` hacia `meneia.pages.dev`, proxied, TTL automático. Se verificó en la zona `unbiraapps.com`. El 522 inicial desapareció al activarse el dominio.
- Panel: https://dash.cloudflare.com/b1afff1f0d25617022fb22196fc4899c/pages/view/meneia
- Primer despliegue exitoso: `6448510f-41ed-4ddc-a1d8-bb6a4a27e0ab`, commit `f5b1dc5062d10008bc089a9fd94a37017516f28d`.
- App oficial Cloudflare Workers and Pages instalada con autorización de la dueña, limitada al repositorio Meneia (instalación GitHub `178654163`).
- No se modificó código de la app ni se agregaron secretos al repositorio. La ruta `/privacidad` sigue siendo trabajo de Claude según el plan.

## Drive para probar la app

- [x] **Subida automática del APK al Drive de unbira.** El workflow `App de Android` ya tiene el paso "Subir al Drive de unbira": corre solo si existe el secreto `RCLONE_CONF`.
  1. Crear en el Drive de la cuenta de unbira la carpeta `Meneia/APK`.
  2. Con rclone en la compu de la dueña: `rclone config` › nuevo remoto llamado exactamente `unbira`, tipo `drive`, scope `drive` (acceso completo) o `drive.file`, y autorizar con la cuenta de unbira en el navegador.
  3. Copiar el contenido completo de `rclone.conf` (`rclone config file` muestra dónde está) al secreto de GitHub `RCLONE_CONF` del repo `unbiraapps/Meneia`. Ese archivo tiene un token: no subirlo al repo ni pegarlo en chats.
  4. Si la carpeta tiene otro nombre, crear la variable de Actions `DRIVE_FOLDER` con la ruta (por ejemplo `Apps/Meneia`).
  5. Correr el workflow a mano (Actions › App de Android › Run workflow) y verificar que aparezcan `Meneia/APK/meneia.apk` y una copia con fecha en `Meneia/APK/anteriores/`.
  Mientras no esté, subir a mano el APK de https://github.com/unbiraapps/Meneia/releases/download/ultima-version/meneia.apk a esa carpeta.

### Resultado de Drive (2026-11-04)

- Cuenta autorizada por la dueña: `unbiraapps@gmail.com`. Remoto `unbira`, alcance `drive.file` (archivos usados con rclone).
- Carpeta `Meneia/APK`: https://drive.google.com/drive/u/0/folders/14aGADyhyMKo-HMdwPD2v_XeoSLACCJOr
- Subida manual completada mediante rclone fuera del workflow: `meneia.apk`, 5.980.932 bytes, correspondiente al armado exitoso `41897777856` (commit `5f479e7`). SHA-256 verificado contra el archivo descargado: `6d5bb59294c6bf710f00a93dae39b25c2fb63e047771abdc734f2c2728772f6e`.
- Secreto `RCLONE_CONF` cargado cifrado en GitHub Actions; no hay tokens ni configuración de acceso en el repo. Copia local protegida fuera del repo, en `C:\Users\lenovo\Documents\Meneia-firma\Drive`.
- Se conserva la ruta por defecto `Meneia/APK`; no hizo falta definir `DRIVE_FOLDER`.
- Workflow manual de prueba: https://github.com/unbiraapps/Meneia/actions/runs/41899977280. Finalizó en `success`, incluido el paso "Subir al Drive de unbira".
- Se verificaron `Meneia/APK/meneia.apk` y `Meneia/APK/anteriores/meneia_2026-11-04_1649.apk`, ambos de 5.980.932 bytes. SHA-256 de ambos y del APK publicado por ese workflow en GitHub: `ea3f0fcb4fa063a36eed9a3ca27546fc1d0bcbfebaa5fb7ebbffa28e28d5ccb5`. La copia actual reemplazó correctamente la subida manual.
- Verificaciones locales previas al commit: `npm test` (40 pruebas) y `npm run build`, sin errores.
- Mantenimiento: rclone v1.75.2 advirtió que su cliente OAuth compartido será retirado durante 2026. Migrar a un cliente OAuth propio de unbira y reautorizar/actualizar `RCLONE_CONF` para evitar una interrupción futura.

## Anuncios y Google Play (etapa 4: el código ya está)

El código de anuncios y de "Sin anuncios" ya está en la app y usa IDs de prueba de Google hasta que estén los reales.
- [x] **App en Play Console:** la cuenta de desarrollador ya existe. Crear la app "Meneia", paquete `app.meneia`, gratuita, categoría Salud y bienestar, idioma español (Argentina). Activar la firma de apps de Google Play con la clave de subida que está en los secretos (alias `meneia`).
- [x] **AdMob:** crear la app Android `app.meneia` y tres bloques: banner adaptable, intersticial y bonificado. Cargar en los secretos del repo: `ADMOB_APP_ID` (formato `ca-app-pub-…~…`), `ADMOB_BANNER_ID`, `ADMOB_INTERSTITIAL_ID` y `ADMOB_REWARDED_ID` (formato `ca-app-pub-…/…`). En AdMob › Bloquear contenido: bloquear las categorías sensibles (sexualidad, citas, embarazo/bebés si aparece, apuestas). La app pide siempre anuncios no personalizados.
- [x] **app-ads.txt:** AdMob pide publicarlo en el dominio de la ficha de Play. Si el sitio del desarrollador es `unbiraapps.com`, poner `https://unbiraapps.com/app-ads.txt` con la línea que da AdMob. Si fuera `meneia.unbiraapps.com`, avisar en `docs/PARA-CLAUDE.md` y lo agrego en `public/app-ads.txt`.
- [x] **Mensaje de consentimiento (UMP):** en AdMob › Privacidad y mensajería, crear el mensaje de GDPR para Europa. La app ya lo muestra solo donde Google lo pide.
- [x] **Suscripción "Sin anuncios" en Play (cambio de la dueña, 2026-11-05):** USD 9,99 por mes, renovación mensual; plan gratuito completo con anuncios sin tarjeta ni trial de pago. Sustituye el pedido anterior de producto único `sin_anuncios`, que permanece en borrador. Producto mensual `sin_anuncios_mensual`, plan básico `mensual`; ver resultado y coordinación con Claude más abajo.
- [ ] **Ficha y formularios de Play:** público objetivo **18 años o más** (la app no está dirigida a menores: los perfiles de hijas los maneja una persona adulta); formulario de apps de salud (Seguimiento del período); Seguridad de los datos: la app **sí** muestra anuncios y comparte el ID de publicidad y datos del dispositivo con AdMob; los datos de salud **no** se recopilan ni se comparten (quedan en el celular); política de privacidad `https://meneia.unbiraapps.com/privacidad`. Declarar el permiso de ID de publicidad.
- [x] Subir `meneia.aab` (sale en cada release: `https://github.com/unbiraapps/Meneia/releases/download/ultima-version/meneia.aab`) a la prueba cerrada.

## Prueba de la suscripción

- [x] ~~**Cuentas de prueba de licencias:**~~ En pausa: la app no tiene compras desde 2026-12-02. en Play Console › Configuración › Prueba de licencias, agregar el Gmail con el que la dueña prueba la app (respuesta "RESPOND_NORMALLY"). Así puede suscribirse sin cobro real desde la versión de la prueba cerrada (instalada desde Play, no desde el Drive: la facturación solo funciona con la app instalada desde Play).
- [ ] Verificar con esa cuenta: entrar gratis sin tarjeta; cerrar el pago y seguir gratis; suscribirse y que desaparezcan los anuncios; cancelar desde Play y seguir sin anuncios hasta el vencimiento; y que al vencer vuelva a gratis sin perder datos. Anotar el resultado.

## Android · prueba cerrada de Google Play (2026-11-07)

**Compilación para cargar en Play:** commit `95d6cb7`, compilación de GitHub Actions **App de Android #55**, `versionCode 55`, `versionName 1.2`. AAB firmado con la clave de subida (SHA-256 del certificado `6B:AA:2B:9B:CC:E4:CC:0A:3F:2E:09:28:BD:82:45:78:AE:A9:8D:61:C1:44:FB:83:84:96:1C:81:89:57:7A:10`). Se descarga de GitHub › Releases › "Meneia (última versión)" › `meneia.aab` (si hubo commits después, verificar en el registro de la corrida #55 o en el artefacto de esa corrida). La APK de prueba equivalente está en el Drive: `Meneia/APK/Meneia 1.2 (55).apk` (anuncios de prueba).

Lo que el código ya resuelve (revisado y con pruebas, 70 en verde):
- Entrar gratis sin tarjeta y sin cuenta: "Continuar gratis con anuncios"; el cobro solo se abre con "Suscribirme".
- Cuenta opcional con Google o email y contraseña (Perfil › Copia de seguridad), copia cifrada en el celular, restauración y "Borrar mi copia y mi cuenta" (llama a `borrar_mi_cuenta`).
- Suscripción `sin_anuncios_mensual`, plan `mensual`: compra, pago pendiente, "Restaurar suscripción", "Administrar o cancelar" (abre Play), cancelada sigue sin anuncios hasta el fin del mes pagado, vencida vuelve a gratis sin tocar datos. Las compras que quedaron sin reconocer se reconocen al abrir la app.
- Política de privacidad coherente con cuenta y copia opcionales (`/privacidad/`), páginas `/borrar-cuenta/`, `/cuenta-confirmada/`, `/nueva-clave/`, `/soporte/`.
- La compilación #55 ya tiene `SUPABASE_URL`, `SUPABASE_ANON_KEY` y `GOOGLE_WEB_CLIENT_ID`: la copia en la nube aparece activa.

Bloqueos (conexiones y formularios, sin cambios de código):
- [ ] **Correos de Supabase (SMTP propio).** Sin esto, "Crear cuenta" con email no manda el mail de confirmación y "Me olvidé la contraseña" no llega. Pasos en la sección "Copia cifrada…", 3b.
- [ ] **Google OAuth en producción.** Publicar la pantalla de consentimiento y tener clientes OAuth de **Android** para `app.meneia` con el SHA-1 de la clave de subida **y** el SHA-1 de la clave de firma de apps de Play (Play Console › Integridad de la app). Sin el segundo, "Entrar con Google" falla en la versión instalada desde Play aunque funcione en la del Drive.
- [ ] **URLs de Supabase.** Site URL `https://meneia.unbiraapps.com` y Redirect URLs `…/cuenta-confirmada/` y `…/nueva-clave/` (sección 3b).
- [x] ~~**Suscripción en Play.**~~ En pausa (2026-12-02), plan inactivo. `sin_anuncios_mensual` activa con el plan base `mensual` activo (USD 9,99, renovación mensual, sin prueba gratis). Testers de licencias agregados (Configuración › Pruebas de licencias) para probar la compra sin cobro.
- [ ] **Prueba cerrada.** Subir el AAB #55 al track de prueba cerrada, con la lista de testers que defina la dueña. No pasar a producción.
  - Decisión de la dueña (2026-11-08): esperar a que termine la prueba cerrada de Código de Estilo (unos 3 días más 1 de aprobación). Si sale bien, contrata a los mismos testers para Meneia. Hasta entonces dejar todo listo (AAB cargado en el track, lista de testers vacía o preparada) sin iniciar la prueba. Los testers tienen que aceptar la invitación de Meneia por separado y los 14 días cuentan desde que Meneia tiene 12 testers activos.
- [ ] **Seguridad de los datos y Contenido de la app.** Declarar, como opcionales: dirección de email (cuenta) e información de salud (copia en la nube cifrada en tránsito y en el celular, el usuario puede pedir que se borre); datos de AdMob (ID del dispositivo, interacción, diagnóstico; publicidad). URL de borrado: `https://meneia.unbiraapps.com/borrar-cuenta/`. Acceso para revisión: la app funciona sin cuenta.
- [ ] **Ficha de Play.** Sección "Fichas de las tiendas: materiales listos".
- [ ] **Drive.** Sección "Drive: client_id propio para rclone" (si deja de andar, las APK no llegan al Drive).
- [ ] **Avisar a Claude** en `docs/PARA-CLAUDE.md` si algo de esto falla en la prueba, con el error textual.

## iPhone · etapa 2: conectar cuentas (2026-11-06)

Contexto: `docs/IOS.md`. La app de iPhone ya está preparada (etapa 1). Usar la cuenta Apple Developer y App Store Connect que ya existen (equipo `72L65TRKSY`, las mismas de Código de Estilo). No tocar Código de Estilo ni sus claves. No enviar nada a revisión de Apple. No pegar claves en el repo ni en el chat.

- [x] **1. Identificador.** (Codex informó el 7/11: App ID `com.unbiraapps.meneia` creado con Sign In with Apple e In-App Purchase.) developer.apple.com › Certificates, Identifiers & Profiles › Identifiers › nuevo App ID explícito `com.unbiraapps.meneia`, descripción "Meneia". Capacidades: **Sign In with Apple** (como App ID principal). In-App Purchase viene activada.
  - Resultado 2026-11-07: registrado y verificado en la lista del equipo `72L65TRKSY`, sesión Barbara Dalonso. Sign In with Apple principal e In-App Purchase habilitados. No se modificó el identificador de Código de Estilo.
- [ ] **2. Ficha en App Store Connect.** Apps › nueva app iOS: nombre "Meneia" (si está tomado, "Meneia: tu ciclo"), idioma principal español (el mismo que Código de Estilo), bundle `com.unbiraapps.meneia`, SKU `meneia-ios`, acceso completo. Anotar acá el Apple ID numérico. Publicación de versiones: **manual**.
  - [x] Ficha creada el 2026-11-07: **Apple ID `6831992382`**, nombre Meneia, iOS, español (México), bundle `com.unbiraapps.meneia`, SKU `meneia-ios`, acceso ilimitado. URL: https://appstoreconnect.apple.com/apps/6831992382/distribution
  - [ ] Confirmar guardado de textos y publicación manual de 1.0. Campos preparados desde `docs/tienda/textos.md`; manual seleccionada, pero no se verificó el guardado. El gestor multimedia abrió el aviso «¿Seguro que quieres salir de esta página? Los cambios que no hayas guardado se perderán» y luego la pestaña dejó de responder a las herramientas. Se pidió a la dueña Cancelar y Guardar; nunca Añadir a revisión. Las capturas 1320×2868 requieren elegir el tamaño grande de iPhone en el gestor, no el encabezado ni el tamaño mediano predeterminado. Ninguna captura se declara cargada todavía.
- [ ] **3. Acuerdo de apps pagas.** *En pausa: no hace falta mientras la app sea gratis.* Business › Paid Apps: la dueña acepta el acuerdo y carga cuenta bancaria y formulario de impuestos ella misma (Codex la guía, no escribe sus datos). Sin esto no se pueden crear suscripciones.
- [ ] **4. Programa para pequeños desarrolladores.** https://developer.apple.com/app-store/small-business-program/enroll/ (sirve para todas las apps de la cuenta). Lo envía la dueña.
- [x] ~~**5. Suscripción.**~~ En pausa (2026-12-02). En la ficha de Meneia › Suscripciones: grupo "Sin anuncios"; producto ID `com.unbiraapps.meneia.sinanuncios.mensual`, nombre de referencia "Sin anuncios mensual", duración 1 mes, precio base USD 9,99 (países: los que Apple calcule). Localización español: nombre "Sin anuncios", descripción "Usá Meneia sin publicidad". Sin prueba gratis ni ofertas. La captura para la revisión se agrega en la etapa 4.
- [ ] **6. Disponibilidad.** Precios y disponibilidad: todos los países **menos los de la Unión Europea**. En Business › Compliance, declarar el estado de comerciante (DSA) de la cuenta si todavía no se hizo: como Meneia no se distribuye en la UE, no se publican dirección ni teléfono.
- [ ] **7. Clave de la API para GitHub.** Users and Access › Integrations › App Store Connect API › Team Keys › nueva clave "GitHub Meneia" con rol **Admin** (Xcode la necesita para crear el certificado de distribución en la nube con `-allowProvisioningUpdates`). Descargar el .p8 una sola vez. Secretos en GitHub (`unbiraapps/Meneia` › Settings › Secrets › Actions):
  - `ASC_API_KEY_ID`, `ASC_API_ISSUER_ID`, `ASC_API_KEY_P8` (el contenido completo del .p8), `APPLE_TEAM_ID` = `72L65TRKSY`.
  - Si la dueña prefiere no crear una clave Admin: avisar en `docs/PARA-CLAUDE.md` y pasamos la firma a Codemagic con la clave que ya existe.
- [ ] **8. AdMob para iPhone.** En la cuenta de AdMob de Meneia: nueva app iOS "Meneia" (todavía no publicada). Bloques: banner, intersticial y bonificado, como los de Android. Secretos: `ADMOB_IOS_APP_ID` (el `~`), `ADMOB_IOS_BANNER_ID`, `ADMOB_IOS_INTERSTITIAL_ID`, `ADMOB_IOS_REWARDED_ID`. Revisar que el mensaje de consentimiento (UMP) también aplique a la app de iOS. No crear mensaje de rastreo (ATT): no rastreamos.
- [ ] **9. Apple en Supabase** (cuando el proyecto de la copia en la nube exista). Authentication › Providers › Apple: activar; Client IDs: `com.unbiraapps.meneia`. Para el ingreso nativo no hace falta el secreto. Anotar si Supabase pide la clave de "Sign in with Apple" para revocar el acceso al borrar la cuenta: lo necesitamos antes de la etapa 4.
- [x] **7b. Clave del certificado de distribución (nuevo, 2026-11-08).** La firma automática falló en la corrida 16 ("Your team has no devices… No profiles for 'com.unbiraapps.meneia'"): Xcode intentaba crear un perfil de **desarrollo**. Claude cambió el workflow a firma de **distribución App Store** con las herramientas de Codemagic (`app-store-connect fetch-signing-files --type IOS_APP_STORE --create`), que no necesita dispositivos. No registrar dispositivos.
  - En tu compu: `ssh-keygen -t rsa -b 2048 -m PEM -f meneia_cert_key -q -N ""`. Guardar el contenido completo de `meneia_cert_key` (empieza con `-----BEGIN RSA PRIVATE KEY-----`) como secreto de GitHub **`IOS_CERTIFICATE_PRIVATE_KEY`** y borrar el archivo local. Con esa clave, la primera corrida crea un certificado Apple Distribution nuevo para Meneia (los de Código de Estilo no se tocan) y el perfil App Store; las siguientes los reutilizan.
  - La clave de la API (`ASC_API_KEY_*`) tiene que poder crear certificados y perfiles: rol Admin, o Gestor de apps con acceso a "Certificados, identificadores y perfiles".
  - Resultado 2026-11-08: no existía IOS_CERTIFICATE_PRIVATE_KEY y no se encontró meneia_cert_key en las carpetas habituales. Se generó una clave exclusiva RSA 2048 en PEM, se validaron delimitadores RSA PRIVATE KEY sin mostrar contenido y se cargó cifrada en GitHub Secrets; existencia verificada. Los archivos temporales privado y público se eliminaron después de la carga. No se modificaron las claves de Código de Estilo.
  - Corrida manual **18** iniciada y verificada en curso: https://github.com/unbiraapps/Meneia/actions/runs/42481872413, commit `430b290c5b898dd15af9bfa564e80288d4011bad`, subir=true y anuncios_reales=false. Se avisó a Claude para seguirla. El número 18 identifica la corrida; todavía no se confirma una compilación procesada en TestFlight.
- [x] **10. Primera subida.** Resultado (Claude, 2026-11-08): corrida 18 (`42481872413`) verde. IPA firmada para App Store y subida sin errores: **Meneia 1.0 (18)**, «UPLOAD SUCCEEDED with no errors». Falta confirmar en App Store Connect que Apple terminó de procesarla (10 a 30 minutos). GitHub › Actions › "App de iPhone" › Run workflow con **subir** marcado (anuncios reales sin marcar). Confirmar en el registro "Subida a TestFlight" y en App Store Connect que la compilación se procesa. No agregar probadores ni enviar a Beta App Review: eso es la etapa 3.
- [ ] **11. Avisar a Claude** en `docs/PARA-CLAUDE.md` con el Apple ID de la ficha y el número de compilación procesada (o el error textual si falla).

## iPhone · etapa 3: prueba en el iPhone de la amiga (2026-11-08)

Requiere el visto bueno de la dueña para enviar a la revisión beta de Apple. No enviar la versión 1.0 a revisión del App Store.

- [ ] **1. Procesada.** App Store Connect › Meneia › TestFlight: la compilación **1.0 (18)** figura lista. Si pide cumplimiento de exportación, ya está declarado en la app (`ITSAppUsesNonExemptEncryption = NO`).
- [ ] **2. Información de prueba.** TestFlight › Información de prueba: "Qué probar" de `docs/tienda/textos.md`, email de contacto `contacto@unbiraapps.com`, política de privacidad, y en la información para la revisión beta las mismas notas para el revisor (sin cuenta de demostración si la copia en la nube todavía no está lista para iPhone).
- [ ] **3. Grupo externo.** Crear el grupo "Amiga" (prueba externa), agregar la compilación 18 y **con el OK de la dueña** enviarla a la revisión beta de Apple (suele tardar 1 día).
- [ ] **4. Invitación.** Cuando Apple la apruebe: invitar a la amiga por su email de Apple ID, o un enlace público limitado a 1 persona. La amiga instala TestFlight desde el App Store y acepta.
- [ ] **5. Avisar a Claude** en `docs/PARA-CLAUDE.md` con el estado de la revisión beta y lo que la amiga encuentre (con capturas si puede).

## Fichas de las tiendas: materiales listos (2026-11-06)

Todo está en el repo. Cargar sin enviar nada a revisión (ni en Play ni en Apple) hasta que la dueña lo pida.

- [ ] **Google Play (ficha principal de la tienda).** Textos de `docs/tienda/textos.md` (sección Google Play y descripción larga). Gráfico destacado `store-assets/android/grafico-destacado.png`. Capturas de teléfono `store-assets/android/1-hoy.png` a `6-como-estoy.png` (1080×1920). Ícono `public/pwa-512.png`. Sitio web `https://meneia.unbiraapps.com/soporte/`.
  - [x] Resultado 2026-11-07: nombre y descripciones de docs/tienda/textos.md, ícono 512, gráfico 1024×500 y seis capturas Android cargados; consola confirmó «Se guardaron los cambios». Borrador, sin enviar a revisión. Falta verificar el enlace de soporte en la configuración de contacto. Panel: https://play.google.com/console/u/1/developers/7592822914289724121/app/4975223863463427352/store-listings/default/edit
- [ ] **App Store (después de la etapa 2 de iPhone, cuando exista la ficha).** En la versión 1.0, idioma español:
  - Textos, palabras clave, URL de soporte y de privacidad, copyright y categorías: `docs/tienda/textos.md` (sección App Store).
  - Capturas de iPhone 6,9": `store-assets/ios/1-hoy.png` a `6-perfil.png` (1320×2868). No hace falta iPad: la app es solo para iPhone.
  - Clasificación por edad y privacidad de la app: tablas de `docs/tienda/textos.md`. Revisar la guía de AdMob enlazada ahí antes de guardar la privacidad.
  - Información para la revisión: notas de `docs/tienda/textos.md`; cuenta de demostración cuando la copia en la nube esté activa (la contraseña la escribe la dueña).
  - Suscripción: nombre y descripción de `docs/tienda/textos.md`; captura para la revisión `store-assets/ios/6-perfil.png`.
  - Publicación de la versión: **manual**. No enviar a revisión.

## Drive: client_id propio para rclone (2026-11-05, urgente)

El log de la subida al Drive avisa: "This remote uses rclone's shared Google Drive client_id, which is being retired and will stop working during 2026". Si deja de andar, las APK no llegan más al Drive.

- [x] En Google Cloud (proyecto de Unbira), activar la API de Google Drive y crear un cliente OAuth de tipo "App de escritorio" (guía: https://rclone.org/drive/#making-your-own-client-id).
  - Resultado 2026-11-07: API Drive habilitada en el proyecto separado de Meneia `disco-catcher-513914-n8`; cliente «Unbira - rclone Meneia Drive», ID público `564661569637-3b4grvgv82rn1i3r9lq5ktume05rkd80.apps.googleusercontent.com`. Configuración nueva preparada fuera del repo, original conservada. Reautorización bloqueada: «Acceso bloqueado: Meneia no completó el proceso de verificación de Google», «Error 403: access_denied»; proyecto OAuth en Prueba. No se agregó ningún probador ni se reemplazó RCLONE_CONF sin validar el nuevo token.
- [ ] En tu compu, `rclone config` › editar el remoto `unbira` › poner ese `client_id` y `client_secret` › volver a autorizar.
- [ ] Actualizar el secreto `RCLONE_CONF` de GitHub con el contenido nuevo de `rclone.conf` y correr el workflow a mano para probar.

## Copia cifrada en la nube con Google o email (2026-11-05, decidido por la dueña)

El código ya está (`src/cloud.ts`, `src/crypt.ts`, `src/app/Nube.tsx`). Hasta que estén estos pasos, la app muestra "Muy pronto" en Perfil › Copia de seguridad. Los datos se cifran en el celular: al servidor llega solo un sobre cifrado. No guardes ni pegues claves en el repo.

- [ ] **1. Proyecto en Supabase.** Cuenta de Unbira (la misma de Código de Estilo sirve), proyecto nuevo `meneia`, región São Paulo (`sa-east-1`), plan gratis. En SQL Editor, correr:
  ```sql
  create table public.copias (
    user_id uuid primary key references auth.users(id) on delete cascade,
    data text not null check (length(data) < 5000000),
    updated_at timestamptz not null default now()
  );
  alter table public.copias enable row level security;
  create policy "cada una ve solo su copia" on public.copias
    for all to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

  create or replace function public.borrar_mi_cuenta() returns void
    language sql security definer set search_path = ''
    as $$ delete from auth.users where id = auth.uid(); $$;
  revoke all on function public.borrar_mi_cuenta() from public, anon;
  grant execute on function public.borrar_mi_cuenta() to authenticated;
  ```
  Verificar en Table Editor que `copias` tiene RLS activado y que con la clave anon, sin sesión, un `select` devuelve vacío.
- [ ] **2. Google Cloud (OAuth).** En el proyecto de Google Cloud de Unbira (o uno nuevo `meneia`):
  - Pantalla de consentimiento OAuth: externa, nombre "Meneia", email de soporte `contacto@unbiraapps.com`, dominio `unbiraapps.com`, política `https://meneia.unbiraapps.com/privacidad/`. Scopes solo `openid`, `email`, `profile`. Publicarla (pasar a producción) para que cualquier cuenta pueda entrar.
  - Credencial **Android**: paquete `app.meneia`, SHA-1 de la clave de subida (keystore `meneia`, sacarla con `keytool -list -v`). Crear **otra** credencial Android con el SHA-1 de la **clave de firma de apps de Play** (Play Console › Meneia › Prueba y lanzamiento › Configuración › Integridad de la app › Firma de apps).
  - Credencial **Aplicación web** (se llama "web client" aunque sea para Android): sin orígenes ni redirecciones. Su ID de cliente es el que usa la app.
- [ ] **3. Google en Supabase.** Authentication › Sign In / Providers › Google: activar, pegar el ID y el secreto del cliente **web** del paso 2. En "Authorized Client IDs" poner también el ID del cliente web. Dejar desactivado "Skip nonce checks" (la app manda nonce).
- [ ] **3b. Email y contraseña en Supabase** (la dueña lo pidió además de Google).
  - Authentication › Sign In / Providers › Email: activado, "Confirm email" activado, largo mínimo de contraseña 8.
  - Authentication › URL Configuration: Site URL `https://meneia.unbiraapps.com`. Redirect URLs: `https://meneia.unbiraapps.com/cuenta-confirmada/` y `https://meneia.unbiraapps.com/nueva-clave/`.
  - **SMTP propio** (el de Supabase solo manda a miembros del equipo): Authentication › Emails › SMTP Settings. Usar Resend (plan gratis) con el dominio `unbiraapps.com` verificado por DNS en Cloudflare, remitente `Meneia <no-responder@unbiraapps.com>`.
  - Plantillas en español (Authentication › Emails › Templates):
    - Confirm signup: asunto "Confirmá tu cuenta de Meneia"; cuerpo "Tocá este link para confirmar tu email: {{ .ConfirmationURL }}. Si no creaste una cuenta en Meneia, ignorá este mail."
    - Reset password: asunto "Elegí una contraseña nueva para Meneia"; cuerpo "Tocá este link para elegir una contraseña nueva: {{ .ConfirmationURL }}. Tu contraseña de copia no cambia. Si no lo pediste, ignorá este mail."
  - Los mails nunca mencionan el período ni datos de salud.
- [ ] **3c. Cloudflare Pages** (proyecto `meneia`): agregar las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` (producción y previews) y volver a desplegar. Las usa la página `/nueva-clave/`.
- [ ] **4. Secretos de GitHub** (Settings › Secrets and variables › Actions de `unbiraapps/Meneia`):
  - `SUPABASE_URL` (Project Settings › API › Project URL)
  - `SUPABASE_ANON_KEY` (la clave pública `anon`, **no** la `service_role`)
  - `GOOGLE_WEB_CLIENT_ID` (el ID del cliente web del paso 2)
  Con solo los dos primeros ya funciona el ingreso con email; el botón de Google aparece cuando está el tercero.
  Después, correr a mano el workflow "App de Android" para que la APK del Drive salga con la copia activada.
- [ ] **5. Play Console.**
  - Seguridad de los datos: ahora se recopilan, de forma **opcional**, "Dirección de correo electrónico" (gestión de la cuenta, con Google o con email y contraseña) y "Información de salud" (copia de seguridad, **cifrada en tránsito**, el usuario puede pedir que se borren, no se comparten). Marcar que los datos se cifran en tránsito y que hay forma de pedir el borrado.
  - Borrado de cuenta: URL `https://meneia.unbiraapps.com/borrar-cuenta/` (ya está en el repo, se publica sola con Cloudflare).
  - Acceso a la app para revisión: indicar que la app funciona sin cuenta; la cuenta es opcional, solo para la copia en la nube.
- [ ] **6. Avisar a Claude** en `docs/PARA-CLAUDE.md` cuando esté todo, con el número de la corrida del workflow que salió con los secretos.

## Más adelante

- [ ] Prueba cerrada con el servicio de testers contratado (12 personas, 14 días seguidos). Lo coordina la dueña.


### Publicación: preparación en curso (2026-11-04)

- Cuenta de desarrollador existente: Unbira, ID `7592822914289724121`, sesión `bdalonso87@gmail.com`. No crear cuenta nueva en `unbiraapps@gmail.com`.
- Alta preparada: Meneia, paquete `app.meneia` disponible, aplicación gratuita. Play ofrece `Español (Latinoamérica), es-419`; no hay variante `es-AR` en el selector. El alta se completó con autorización expresa de la dueña sobre las declaraciones de políticas y exportación; ver resultado más abajo.
- Precio propuesto y aprobado condicionalmente por la dueña: USD 9,99, pago único para `sin_anuncios`, siempre que sea superior a Código de Estilo. En Play, Código de Estilo figura gratuita y sin productos únicos. Si la comparación es con una venta externa, falta confirmar ese importe. Producto creado como borrador con base USD 9,99 y opciones regionales calculadas por Play; no activado. Ver resultado más abajo.
- Materiales faltantes de ficha pedidos a Claude en `docs/PARA-CLAUDE.md`: gráfico destacado, capturas y textos.


### Alta de Meneia en Play y contacto (2026-11-04)

- App creada: Meneia, paquete `app.meneia`, gratuita, desarrollador Unbira `7592822914289724121`, app ID `4975223863463427352`.
- Panel: https://play.google.com/console/u/1/developers/7592822914289724121/app/4975223863463427352/app-dashboard
- Idioma: `es-419`, Español (Latinoamérica); la consola no ofrece es-AR. Categoría de salud guardada (la traducción es-419 la llama "Salud y deportes").
- Firma de apps de Play activa. Certificado de firma de Play SHA-256: `8D:AB:45:F2:4F:D6:3D:CF:99:75:BA:43:50:8C:16:86:66:DF:76:8B:22:6C:D1:88:81:06:C7:72:19:A9:8B:76`.
- AAB firmado con la clave de subida `meneia` aceptado por Play: versión 16 (1.2), SDK objetivo 36, Android 24+. La dueña confirmó en el chat la huella pública de subida `6B:AA:2B:9B:CC:E4:CC:0A:3F:2E:09:28:BD:82:45:78:AE:A9:8D:61:C1:44:FB:83:84:96:1C:81:89:57:7A:10`. No se descargó el certificado público de Play: el navegador denegó esa descarga.
- Prueba cerrada Alpha, track `4699722410051328089`: AAB cargado y guardado como borrador de release 1, con notas en es-419. No se lanzó: faltan configuración de ficha/formularios y testers.
- Borrador: https://play.google.com/console/u/1/developers/7592822914289724121/app/4975223863463427352/tracks/4699722410051328089/releases/1/prepare
- SHA-256 del AAB descargado de la release GitHub (commit `35f4b83`): `424a21a9caf0b7256de47efff4cd80688f547008dd7880f94023a2b38c1af7b8`.
- Correo del dominio ya existente, verificado en el ingreso de Zoho: `contacto@unbiraapps.com`. Reutilizarlo para soporte. No se creó otro buzón ni se contrató otro plan.
- Alta de AdMob autorizada por la dueña para `unbiraapps@gmail.com`, Argentina, aceptando los términos: pendiente de verificación de teléfono por la dueña. Todavía no hay IDs reales de anuncios ni secretos ADMOB.


### Formularios y soporte: avance (2026-11-04)

- Datos de contacto guardados en la ficha de Play: `contacto@unbiraapps.com`, sitio `https://unbiraapps.com`. El buzón ya existía en Zoho; se reutiliza para Meneia, como pidió la dueña. No se crearon credenciales ni se contrató un servicio nuevo.
- URL de privacidad guardada: `https://meneia.unbiraapps.com/privacidad`.
- Declaración de anuncios guardada: sí, la app contiene anuncios.
- Público objetivo guardado: solo mayores de 18 años; no se activó la restricción opcional adicional de acceso por edad de Play.
- Acceso para revisión guardado: instrucciones en inglés, sin cuenta ni contraseña; elegir plan gratuito para acceder a todas las funciones de seguimiento. PIN y biometría son opcionales y están desactivados inicialmente. La compra solo quita anuncios.
- Declaración de salud: seguimiento del período y administración de medicamentos/tratamientos por la función de recordatorio de pastillas. Google incluye recordatorios de medicación en esa categoría; la predicción de ovulación/fertilidad ya está comprendida en seguimiento del período. No pidió requisitos regionales adicionales.
- Clasificación IARC: datos preparados con `contacto@unbiraapps.com`, tipo "El resto de los tipos de app"; pendiente de autorización de términos IARC por la dueña antes de enviar el cuestionario.


### Datos y producto de pago: resultado parcial (2026-11-04)

- Seguridad de los datos guardada en Play: recopila y comparte ubicación aproximada (IP), diagnóstico, interacciones en la app y dispositivo/otros IDs mediante AdMob; fines de publicidad/marketing, estadísticas y prevención de fraude/seguridad. Sin personalización. Recopilación opcional por la modalidad Sin anuncios, no efímera; cifrado TLS en tránsito. No hay creación de cuentas ni acceso con cuentas externas. No se declaró un servicio de solicitud de borrado de datos técnicos de terceros.
- No se declararon datos de salud, perfiles, síntomas ni consultas como recopilados o compartidos: permanecen en el dispositivo. Fuente de los datos del SDK: https://developers.google.com/admob/android/privacy/play-data-disclosure
- ID de publicidad guardado: sí; publicidad/marketing, estadísticas y prevención de fraude/seguridad del SDK AdMob. No se marcó personalización.
- Declaraciones adicionales de Play guardadas: no es una app gubernamental y no ofrece funciones financieras. La compra de quitar anuncios es un producto digital, no un servicio financiero.
- Producto único `sin_anuncios` creado y guardado como **borrador**, nombre "Sin anuncios", opción de compra `pago-unico`, tipo Comprar y retrocompatibilidad. Precio base USD 9,99; Play calculó precios para 174 países/regiones. No está activado ni disponible para compras reales. Falta despejar la condición de precio superior a Código de Estilo si la dueña se refiere a una venta externa a Play.
- Producto: https://play.google.com/console/u/1/developers/7592822914289724121/app/4975223863463427352/one-time-products/sku/sin_anuncios
- AdMob sigue en verificación de teléfono del alta autorizada; no hay todavía app ni bloques reales. Por eso aún no se cargaron secretos ADMOB, no se publicó app-ads.txt, no se configuró UMP y no se corrió el workflow con IDs reales. La dueña debe completar teléfono y SMS directamente en Google.
- IARC pendiente de autorización específica de la dueña para aceptar sus términos y compartir `contacto@unbiraapps.com` con las autoridades clasificadoras. No se aceptaron ni se envió el cuestionario sin autorización.
- [x] **Correo de soporte del dominio:** reutilizado `contacto@unbiraapps.com`, ya existente en Zoho; guardado como contacto público de Meneia en Play. No se creó un buzón ni un alias adicional. La sesión de Zoho quedó en el aviso de MFA; no se modificó la seguridad de la cuenta ni se enviaron mensajes de prueba.


### Corrección de cuenta AdMob (2026-11-05)

- La dueña pidió usar la misma cuenta de AdMob que Código de Estilo. Se verificó en el panel existente: `bdalonso87@gmail.com`, editor `pub-9080053541566091`, con Código de Estilo (`ca-app-pub-9080053541566091~8919382510`, dos bloques) y Saldapp (`ca-app-pub-9080053541566091~5700596386`, dos bloques). Perfil de pagos ya completado en esa cuenta.
- Las notas antiguas locales que indicaban anuncios solo de demostración eran insuficientes para identificar la cuenta actual. Se corrigió con la comprobación del panel en vivo.
- La cuenta recién creada con `unbiraapps@gmail.com`, editor `pub-6061137724315991`, no se usará para Meneia. Allí se creó una app y un banner antes de la corrección; no se cargó ningún ID de esa cuenta en GitHub. No se cerró ni borró la cuenta ni se modificaron sus pagos.
- Continuar la configuración de Meneia únicamente bajo `pub-9080053541566091`. No reutilizar bloques de Código de Estilo ni Saldapp: crear los propios de Meneia en esa misma cuenta.


### AdMob correcto y APK de prueba (2026-11-05)

- App Meneia creada en la misma cuenta que Código de Estilo: `bdalonso87@gmail.com`, editor `pub-9080053541566091`. App ID `ca-app-pub-9080053541566091~3271936607`.
- Bloques propios de Meneia: banner adaptable `ca-app-pub-9080053541566091/8316379720`; intersticial `ca-app-pub-9080053541566091/1668220053`; bonificado `ca-app-pub-9080053541566091/9782513797` (recompensa: 7 días sin anuncios).
- Los cuatro secretos `ADMOB_APP_ID`, `ADMOB_BANNER_ID`, `ADMOB_INTERSTITIAL_ID` y `ADMOB_REWARDED_ID` se cargaron cifrados en GitHub Actions. Nunca se usaron IDs de la cuenta nueva descartada.
- Bloqueos guardados exclusivamente para Meneia: Citas, Referencias al sexo, Salud sexual y reproductiva, Juegos de casino sociales y Apuestas mayores de 18 años. Alcohol ya estaba bloqueado. En categorías generales se bloqueó Bebés (las cuatro subcategorías, incluida Alimentación de bebés); la búsqueda de embarazo no devolvió resultados.
- Vinculación a la ficha pública de Play pendiente hasta que esté publicada/indexada; Meneia se registró como Android aún no publicada. No se modificaron Código de Estilo ni Saldapp.
- Workflow ejecutado manualmente con los IDs reales: https://github.com/unbiraapps/Meneia/actions/runs/42014114800, versión de compilación 18, commit `6554c30`. Resultado `success`, incluidos Compilar APK y Subir al Drive de unbira.
- APK disponible: https://github.com/unbiraapps/Meneia/releases/download/ultima-version/meneia.apk. Tamaño 10.458.101 bytes. Copia actual en Drive `Meneia/APK/meneia.apk` (archivo `1OPEa3cjsacexfv4HADy2wcgwnW-x5Xjz`) y copia fechada `anteriores/meneia_2026-11-05_0755.apk`, ambas verificadas. SHA-256 idéntico entre descarga de GitHub y Drive: `9dd41d66158ffc89ae3dd09ba48e03c1ad082449aeeac000933abbe8f06ec0b1`.
- Carpeta para instalar desde el celular: https://drive.google.com/drive/u/0/folders/14aGADyhyMKo-HMdwPD2v_XeoSLACCJOr. Esto es instalación por APK; la prueba cerrada de Play todavía no se lanzó.


### Consentimiento europeo publicado (2026-11-05)

- Mensaje `Meneia - Consentimiento europeo` publicado en AdMob, editor `pub-9080053541566091`, exclusivamente para Meneia. Español predeterminado e inglés adicional; consentimiento, administrar opciones y no consentir disponibles. Opción No consentir habilitada en todas las regiones; segmentación del mensaje limitada a EEE, Reino Unido y Suiza.
- Política asociada: https://meneia.unbiraapps.com/privacidad. Implementación mediante el SDK UMP que ya tiene la app; no se habilitó la implementación alternativa en unidades de anuncios.
- Panel muestra estado Publicado: https://admob.google.com/v2/privacymessaging/gdpr?authuser=1. Google advierte hasta una hora para que aparezca; no se verificó la visualización en un teléfono ubicado en Europa. No se modificaron mensajes de otras apps.


### Clasificación de contenido completada (2026-11-05)

- La dueña autorizó aceptar las condiciones IARC y usar `contacto@unbiraapps.com`. Cuestionario completado y guardado; listo para enviar junto con la publicación, aún sin enviarla a revisión.
- Categoría: resto de los tipos de app; sin contenido descargado de sexo/violencia/lenguaje, sin interacción social ni catálogo de contenido remoto, sin promoción de productos restringidos, sin ubicación precisa compartida. Compras digitales: sí; artículos aleatorios, recompensas monetarias/cripto/NFT: no. No es navegador ni producto principalmente educativo o de noticias.
- Resultado de autoridades: Brasil 14+, ESRB Todos, PEGI 3, USK todas las edades, IARC resto del mundo 3+ (también Rusia y Corea del Sur 3+). Estas clasificaciones de contenido son distintas del público objetivo, que se mantiene **18+**.
- Play confirmó: «Se guardó el cambio. Envíalo a revisión en Descripción general de la publicación».


### app-ads.txt publicado (2026-11-05)

- Línea obtenida del panel AdMob de la cuenta correcta y publicada por HTTPS en https://unbiraapps.com/app-ads.txt: `google.com, pub-9080053541566091, DIRECT, f08c47fec0942fa0`.
- Cloudflare Worker externo al repo `unbira-app-ads`, versión activa `2a999900`, dominio personalizado de producción `unbiraapps.com`. Panel: https://dash.cloudflare.com/b1afff1f0d25617022fb22196fc4899c/workers/services/view/unbira-app-ads/production/domains
- Dominio raíz incluye un texto breve de contacto y enlaces a Meneia/privacidad. No se cambió código de la app, el correo ni los subdominios existentes.
- Archivo abierto en navegador y contenido verificado. AdMob pide al menos 24 horas para rastrearlo; la validación de Meneia también requiere que su ficha esté pública y vinculada. No se declara todavía rastreo verificado por AdMob.


### Borrador Alpha actualizado (2026-11-05)

- AAB de la compilación manual con IDs AdMob reales, versión **18 (1.2)**, subido y aceptado. Se quitó la versión 16 solamente de este borrador (sigue recuperable en la biblioteca). Guardado como borrador con nombre `18 (1.2)` y sin iniciar distribución.
- SHA-256 del AAB v18: `f8f3f3e70192b4a9ade5c75cfca17d54b5f8554f56f7deae451083eeceb8231a`. SDK objetivo 36 y Android 24+.
- Pendientes para continuar: materiales de ficha solicitados a Claude (textos, gráfico destacado y capturas), lista de testers de la dueña, y aclaración del precio de Código de Estilo para activar `sin_anuncios` respetando la condición aprobada de USD 9,99. Play también muestra un aviso de declaración de estado de comerciante de la cuenta; revisar ese requisito antes de enviar a revisión, sin inventar declaraciones legales de la titular.
- Pedido adicional a Claude: mostrar responsable y correo de contacto en la política de privacidad. No se cambió código de la app.
- Verificación local antes del commit de coordinación: `npm test` (60 pruebas) y `npm run build` correctos.


### Decisión vigente: mensual y gratis sin tarjeta (2026-11-05)

- La dueña corrigió expresamente la modalidad: **USD 9,99 al mes para quitar anuncios**, en lugar de pago único. Confirmó «exacto» al resumen de suscripción mensual y modalidad gratuita que no solicita tarjeta ni prueba de pago.
- La decisión de pago único anterior queda reemplazada. No se activa el producto único `sin_anuncios`; no se borra para conservar el registro. No hay compras ni usuarios pagadores del producto antiguo.
- Se creó la suscripción **`sin_anuncios_mensual`**, nombre «Meneia sin anuncios». Panel: https://play.google.com/console/u/1/developers/7592822914289724121/app/4975223863463427352/subscriptions/s/sin_anuncios_mensual
- La app actual todavía usa el producto único y textos de pago único. Pedido detallado a Claude en `docs/PARA-CLAUDE.md`: Billing de suscripción, estado vigente/cancelación/vencimiento, precio mensual claro, actualización de plan/política y acceso gratis sin abrir el cobro. No se cambió código de la app.


### Resultado de la suscripción mensual en Play (2026-11-05)

- [x] **Configuración en consola:** suscripción `sin_anuncios_mensual`, plan básico `mensual`, **Mensual, renovación automática**, estado **Activo** verificado en la tabla de Play. No se creó ninguna oferta ni trial de suscripción. Es una configuración de catálogo; no publica la app ni realizó cobros.
- Precio base ingresado **USD 9,99**, convertido por Play para las regiones habilitadas; verificado Estados Unidos USD 9,99/mes y Argentina ARS 15.500/mes. La app debe mostrar siempre el importe y período de facturación que informa Play, no un precio fijo inventado. Disponibilidad: 175 países/regiones.
- Se conservaron valores predeterminados de recuperación de pagos: gracia de 7 días y suspensión automática de 53 días. Esto solo corresponde a cobros de una suscripción ya contratada, no a una prueba gratuita ni a un requisito para el plan gratis. No confundirlo con la cortesía local de los primeros 7 días sin anuncios.
- Panel del plan: https://play.google.com/console/u/1/developers/7592822914289724121/app/4975223863463427352/subscriptions/s/sin_anuncios_mensual/base-plans/b/mensual
- Producto único anterior `sin_anuncios` continúa en borrador, sin activar. La consulta anterior sobre comparar el precio único con Código de Estilo queda superada por la confirmación posterior de la dueña de USD 9,99 mensuales.
- [ ] **Implementación y validación en app (Claude):** cambiar Billing y textos a la suscripción indicada, verificar vencimiento/restauración y entrada gratuita sin tarjeta. Pedido detallado en PARA-CLAUDE. No se publica ni se presenta la APK actual como adaptación mensual terminada.
- Verificaciones previas al commit de coordinación: `npm test` (60 pruebas) y `npm run build`, correctos. Solo se modificaron documentos de coordinación.


### Preparación para Play, Google e identidad (2026-11-06)

- [x] **Última entrega de Claude verificada:** `main` commit `c9da8443a69c94df0bcde94f62c4e3fc9d58bef7`; compilación **37**, corrida https://github.com/unbiraapps/Meneia/actions/runs/42230593203, resultado `success`. Release `ultima-version` contiene APK y AAB de ese commit.
- [x] **Firma de UnbiraApps comprobada en la entrega:** `src/assets/unbiraapps/horizontal-color.png` y pie de Perfil con texto exacto «Creado por UnbiraApps», alt UnbiraApps, sobre placa clara. Se mantiene el ícono propio de Meneia. No se volvió a integrar ni se cambió código.
- [x] **Ficha de Play preparada parcialmente y guardada como borrador:** nombre Meneia, descripción breve «Tu ciclo, síntomas y recordatorios. Gratis y sin tarjeta.», descripción larga de 1.517 caracteres y `public/pwa-512.png` como ícono 512x512. Incluye cuenta opcional, modalidad gratuita sin tarjeta, suscripción opcional y advertencia de estimaciones. Falta gráfico destacado y capturas antes de finalizar la ficha. La referencia a Google/email es preparación para la función aún no habilitada; revisar texto final cuando se valide el login.
- Panel de ficha: https://play.google.com/console/u/1/developers/7592822914289724121/app/4975223863463427352/store-listings/default/edit. Play confirmó «Se guardaron los cambios». No se publicó ni se envió a revisión.
- [ ] **Activar ingreso/copia:** se verificó que aún faltan los tres secretos `SUPABASE_URL`, `SUPABASE_ANON_KEY` y `GOOGLE_WEB_CLIENT_ID`. Por eso la compilación 37 no tiene habilitado el login de nube aunque su código y botón estén implementados.
- Supabase existente: organización gratuita Unbira App `drrjwgiyjhtrjjuvvlor`, sesión unbiraapps. Proyectos existentes de Código de Estilo `whldhhvuanyotmniscis` y `wsnlpvkwbzzsjeunrbnr`; no se modificaron. Alta de proyecto Meneia preparada en https://supabase.com/dashboard/new/drrjwgiyjhtrjjuvvlor: nombre meneia, São Paulo sa-east-1, Data API habilitada, exposición automática de tablas desactivada y RLS automática habilitada. **No se creó el proyecto:** la dueña debe definir/guardar la nueva contraseña directamente en el panel; no reutilizar la contraseña autocompletada. Mantener plan gratis y detenerse si pide pago.
- Google Cloud: sesión `unbiraapps@gmail.com`, proyecto existente `codigo-de-estilo`. Acceso bloqueado por verificación en dos pasos obligatoria desde el 4 de noviembre; pantalla https://console.cloud.google.com/enable-mfa. Se pidió a la dueña completar personalmente su activación. No se cambió el OAuth de Código de Estilo ni se crearon credenciales de Meneia todavía.
- Tras resolver esos accesos: completar SQL/RLS con permisos mínimos (al desactivar la exposición automática, otorgar explícitamente a authenticated los permisos necesarios sobre copias), OAuth Android para ambas firmas, cliente web/Supabase con nonce, email SMTP, secretos y variables Pages; correr workflow y validar login. Actualizar Seguridad de los datos y borrado de cuenta de Play antes de enviar una versión con nube. No marcar estas tareas como terminadas sin verificarlas.
- El pedido local de logo que se había detenido quedó preservado en git stash «Pedido local de logo detenido por la duena el 2026-11-06»; las copias locales no versionadas en docs/branding no se agregaron a esta entrega, porque Claude ya integró la firma.

- Verificación local de esta entrega de coordinación: instalación desde lockfile, `npm test` (66 pruebas aprobadas) y `npm run build` correctos; el build incluye el recurso horizontal UnbiraApps. No se editaron archivos de código.


### Avance Google OAuth (2026-11-06)

- [x] **Acceso a Google Cloud recuperado:** la dueña activó la verificación en dos pasos; se comprobó que la consola ya abre normalmente con `unbiraapps@gmail.com`.
- [x] **Proyecto separado de Meneia creado:** nombre Meneia, ID `disco-catcher-513914-n8`, número `564661569637`, sin activar facturación ni prueba de pago. Se mantuvo intacto el OAuth del proyecto Código de Estilo.
- [x] **Configuración inicial de identidad OAuth:** app Meneia, público externo (todavía en Prueba); Google solo permite elegir para soporte una cuenta Google/grupo administrado, por lo que quedó `unbiraapps@gmail.com`. Contacto de desarrollador `contacto@unbiraapps.com`; página principal `https://meneia.unbiraapps.com`; política `https://meneia.unbiraapps.com/privacidad/`; dominio autorizado `unbiraapps.com`. Google confirmó guardado. La dueña autorizó expresamente aceptar la Política de Datos del Usuario de los Servicios de las APIs de Google y se completó esa aceptación.
- Panel: https://console.cloud.google.com/auth/branding?project=disco-catcher-513914-n8
- Huellas públicas SHA-1 para Android `app.meneia`: subida/APK directo `00:CD:5E:64:5A:D7:0F:0F:DE:FD:DF:6B:1D:AA:98:C5:C3:C3:47:E4`; firma de Google Play `95:27:E8:89:7D:21:91:5A:7D:67:52:F8:5A:A1:51:F6:D4:97:3C:63`. La de Play se copió desde su botón público al formulario Android, sin descargar certificados. No se rotó ni cambió ninguna clave.
- [ ] **Clientes OAuth y producción:** cliente web preparado (sin orígenes ni redirecciones, para ID token nativo) y cliente Android de Play preparado con paquete/huella correctos. Falta autorización solicitada para crear las credenciales y guardar el secreto web solamente en Supabase; todavía no hay cliente web ni secreto creado, ni secreto GOOGLE_WEB_CLIENT_ID cargado. Crear también cliente Android de la firma de subida. Limitar datos de ingreso a openid/email/profile; no pedir Gmail, Drive ni salud. Pasar el consentimiento a producción después de completar la configuración.
- [ ] **Supabase:** la dueña informó que el formulario anterior no le aparecía visible. Se abrió otra pestaña explícitamente visible: https://supabase.com/dashboard/new/drrjwgiyjhtrjjuvvlor, con meneia, São Paulo, exposición automática desactivada y RLS automática activada. Sigue pendiente que defina su contraseña y complete Create new project en plan gratis. No se leyó ni se reutilizó la contraseña autocompletada. No hay todavía proyecto Meneia, tabla, RLS por usuaria, proveedor Google, SMTP ni claves Supabase configuradas.
- Resend: sin sesión iniciada al revisar; no se creó cuenta ni se enviaron correos. SMTP propio sigue pendiente, además de los pasos de backend/secretos/workflow/validación de login de la lista original.


### Credenciales OAuth de Meneia creadas (2026-11-06)

- La dueña autorizó crear/conectar los clientes web y Android de `app.meneia` y guardar el secreto web exclusivamente en Supabase.
- [x] **Android Google Play:** `564661569637-bfi4temn7132d25g0d1a3s4qvh65n1p7.apps.googleusercontent.com`, nombre «Meneia - Android Google Play», paquete `app.meneia`, SHA-1 `95:27:E8:89:7D:21:91:5A:7D:67:52:F8:5A:A1:51:F6:D4:97:3C:63`.
- [x] **Android APK directo:** `564661569637-t4al9rb99hb6ttik2jp5ev2enh8uv5ak.apps.googleusercontent.com`, nombre «Meneia - Android APK directo», mismo paquete, SHA-1 `00:CD:5E:64:5A:D7:0F:0F:DE:FD:DF:6B:1D:AA:98:C5:C3:C3:47:E4`.
- [x] **Cliente web para Android/Supabase:** `564661569637-3ihegfafcqspb68gvmgjjpov4mj59ocf.apps.googleusercontent.com`, nombre «Meneia - ingreso Android y Supabase», sin orígenes JavaScript ni URIs de redirección (ingreso nativo por ID token). Se verificaron los tres en la lista de Google Auth Platform.
- [x] **GOOGLE_WEB_CLIENT_ID:** cargado cifrado y existencia verificada en GitHub Actions. Solo contiene el ID público del cliente web; el secreto del cliente NO se envió a GitHub ni al repo.
- [ ] **Guardar secreto web en Supabase:** el cliente web se creó, pero Supabase sigue sin proyecto Meneia creado. Mantener abierto su diálogo de Google hasta transferir el secreto a la configuración del proveedor Google en Supabase; Google avisa que no podrá volver a verse/descargarse al cerrarlo. No guardar el secreto en documentación, chat, capturas ni archivos del repo.
- La dueña consultó por la región: se confirmó que São Paulo es la prevista y se indicó pulsar Create new project solo si continúa FREE, después de guardar su contraseña. Al verificar, la pantalla todavía muestra el formulario de alta; no se pulsó su envío por ella.
- Continúan pendientes Supabase, SQL/RLS, proveedores Google/email, SMTP, variables Pages, los dos secretos Supabase, consentimiento OAuth en producción, nuevo workflow y pruebas de ingreso. No presentar Google como login funcionando todavía.
- Verificaciones de coordinación: 66 pruebas y build web correctos; sin cambios en código. Commit documental con skip ci para no generar otra APK incompleta mientras falta el backend.

## Prueba interna de Google Play para una amiga de la dueña (2026-11-25)

La dueña quiere que una amiga pruebe Meneia en Android desde Google Play. La prueba interna **no** cuenta para el requisito de 12 testers durante 14 días: eso se hace después, en la prueba cerrada. No enviar nada a revisión ni a producción.

- [x] **Play Console › Meneia › Pruebas › Prueba interna › Crear versión.** Subir el AAB más reciente, que está en la versión de GitHub "Meneia (última versión)" (`ultima-version`, archivo `meneia.aab`, versionCode = número de compilación de Android, hoy 63). Si Play pide aceptar la firma de apps de Google Play, aceptarla.
- [x] **Testers:** crear la lista "Amigas" con el Gmail que pase la dueña. El correo no se escribe en el repo.
- [x] **Publicar en la prueba interna** y pasarle a la dueña el link de invitación ("Copiar enlace").
- [ ] Si Play Console pide completar antes alguna declaración de "Contenido de la app" (acceso, anuncios, clasificación, público objetivo, seguridad de los datos), completarla con lo que dice `docs/tienda/textos.md` y avisar qué faltaba.
- Aviso: el AAB trae anuncios reales. Pedirle a la amiga que no los toque a propósito.
- Si la amiga ya instaló el APK del Drive, tiene que desinstalarlo antes, porque la firma de Play es otra.
- [ ] **Opcional, para que las próximas versiones se suban solas:** crear una cuenta de servicio en Google Cloud con acceso a Play Console, limitado a Meneia y a las pruebas. Guardar su JSON como secreto de GitHub `PLAY_SERVICE_ACCOUNT_JSON` y avisarle a Claude, que agrega el paso al workflow (solo el canal `internal`, nunca producción).


### Resultado de Codex (2026-11-25)

- Versión **63 (1.2)** publicada exclusivamente en prueba interna. Play confirmó «Disponible para verificadores internos» y «Sin revisar». No pidió completar declaraciones para este lanzamiento.
- AAB descargado de `ultima-version`, commit de la release `b6a842e11e8428e0f52a12d3389c56905ffb80b2`. SHA-256 verificado contra GitHub: `d79f20acbe30f479028b3d12384b9324b88fbb5b3005b4c21e897f5ad0408212`.
- Invitación: https://play.google.com/apps/internaltest/4700723054209566308
- **Lista Amigas pendiente por decisión de la dueña.** La revisión automática bloqueó su creación porque Google la guarda como lista reutilizable a nivel de cuenta. Se explicó el alcance y la dueña eligió «Dejar pendiente la lista». Se canceló el formulario. Sin verificadores seleccionados, la amiga todavía no puede instalar desde este enlace. Su correo no se guarda en el repo.
- Advertencia adicional de Play: falta archivo de desofuscación asociado al App Bundle. No impidió la publicación interna.
- Cuenta de servicio creada sin roles IAM y sin claves, pendiente de autorización de acceso a Play y generación de JSON: `meneia-github-play-internal@disco-catcher-513914-n8.iam.gserviceaccount.com`.

- Actualización 2026-11-25: la dueña autorizó crear la lista reutilizable Amigas y vincularla solo a Meneia. Lista creada con una verificadora, seleccionada y guardada en la prueba interna. Play confirmó segmento **Activo**. Invitación: https://play.google.com/apps/internaltest/4700723054209566308. El correo se conserva exclusivamente en Play Console. Esto resuelve el pendiente de la lista indicado arriba.

## Embarazo, posparto y síntomas por ciclo (2026-11-25)

Hecho en el código, igual en Android y en iPhone, según los mockups aprobados por la dueña. No hay conexiones nuevas: todo queda en el celular y viaja dentro de la copia cifrada. No se publicó nada ni se envió a revisión.

- [ ] **Antes de publicar en las tiendas:** una obstetra o partera tiene que revisar el contenido de salud que figura en `docs/EMBARAZO-CONTENIDO.md` (tamaños, textos de cada semana, controles y "Cuándo consultar"). La dueña decide quién lo revisa.
- [ ] **Seguridad de los datos (Play) y Privacidad de la app (App Store):** la categoría "Salud" ya cubre esto, pero conviene revisarlo como borrador. Sigue sin recopilarse ni compartirse nada.
- La política de privacidad (`public/privacidad/`) ya menciona la fecha del médico y los controles.



## Prueba interna 64 (1.2) y credenciales de automatización (Codex, 2026-11-25)

- [x] Descargado `meneia.aab` de `ultima-version`. GitHub identifica commit `8a0b3e24a3620e7d654bf28efea84ad98e2a10c0`. SHA-256 local y publicado coinciden: `dfac602bfbec3dab7198df72f4c2cf91b92177a3b5fd9db9fab50cd4e46c8346`. Play leyó **64 (1.2)**, paquete app.meneia, min SDK 24 y target SDK 36.
- [x] Publicada exclusivamente en prueba interna. Notas exactas: «Embarazo y posparto, síntomas por ciclo, interruptor de pastillas.» Play confirmó **Disponible para verificadores internos**, **Sin revisar**, segmento **Activo**. Lista **Amigas** seleccionada con una verificadora.
- Invitación vigente: https://play.google.com/apps/internaltest/4700723054209566308
- Versión: https://play.google.com/console/u/1/developers/7592822914289724121/app/4975223863463427352/tracks/4700723054209566308/releases/2/details
- Advertencia no bloqueante de Play: falta archivo de desofuscación asociado al App Bundle. No pidió nuevas declaraciones.
- [x] Cuenta `meneia-github-play-internal@disco-catcher-513914-n8.iam.gserviceaccount.com` agregada a Play y verificada **Activa**, solo para Meneia. Permisos de lectura de información/calidad y **Lanzar apps a los segmentos de pruebas**. Google agrupa los canales de pruebas bajo ese permiso.
- [x] Clave privada RSA generada en memoria y certificado público registrado en Google Cloud. Se transfirió la configuración JSON directamente al secreto **PLAY_SERVICE_ACCOUNT_JSON** de Meneia. GitHub confirmó **Repository secret added**. La clave privada no se escribió en archivos ni se imprimió. Certificado público vigente hasta 2036-11-25.
- [x] **Google Play Android Developer API** (`androidpublisher.googleapis.com`) habilitada y estado **Habilitada** verificado en el proyecto `disco-catcher-513914-n8`.
- [ ] Claude debe agregar el uso del secreto al workflow para publicar exclusivamente en `internal`. La conexión todavía no se probó mediante una subida automática. Esta versión 64 se publicó manualmente.

## Subida automática a la prueba interna (Claude, 2026-11-25)

- `.github/workflows/android.yml` ahora sube el AAB firmado a Google Play **solo al canal `internal`** en cada compilación de `main`, con el secreto `PLAY_SERVICE_ACCOUNT_JSON`. El canal está fijo en el workflow; no hay forma de que vaya a producción ni a la prueba cerrada.
- Validado: la compilación **66 (1.2)** se subió sola a la prueba interna ("Successfully committed"). También quedó en el Drive.
- La primera subida automática es la compilación que sigue a la 65. Si falla, revisar en Play Console que la cuenta de servicio siga activa con "Lanzar apps a los segmentos de pruebas".

## TestFlight 1.0 (29) para la amiga (Claude, 2026-11-27)

La compilación **1.0 (29)** del commit `8219136` se subió a TestFlight ("UPLOAD SUCCEEDED") con todo lo nuevo: ícono de la M lunar, embarazo y posparto, síntomas por ciclo, interruptor de pastillas y el arreglo del período duplicado. Trae anuncios de prueba, porque AdMob para iPhone todavía no está.

**La dueña autorizó el 27/11/2026 enviarla a la revisión beta de Apple.** No tiene el email de su amiga: se usa un link público limitado a 1 persona.

- [ ] **1. Procesada.** App Store Connect › Meneia › TestFlight: esperar a que la 1.0 (29) figure lista. El cumplimiento de exportación ya está declarado en la app.
- [ ] **2. Información de prueba.** "Qué probar" de `docs/tienda/textos.md`, email de contacto `contacto@unbiraapps.com`, política de privacidad y notas para la revisión beta, sin cuenta de demostración.
- [ ] **3. Grupo externo "Amiga".** Crearlo, agregar la 1.0 (29) y **enviarla a la revisión beta** (autorizado). No enviar nada a la revisión de la App Store.
- [ ] **4. Link público.** Cuando Apple la apruebe: activar el link público del grupo con un **límite de 1 verificador** y pasárselo a la dueña. La amiga instala TestFlight desde el App Store y abre el link.
- [ ] **5.** Anotar el resultado (o el error textual) al final de este archivo.

## Revisión de errores de Codex: arreglos (Claude, 2026-11-29)

Los cuatro errores que informó Codex quedaron arreglados, con pruebas nuevas (96 en total):

- **Alta, mezcla de perfiles:** después de guardar algo en el perfil de una hija, la app volvía al perfil propio. Ahora se mantiene el perfil abierto. Comprobado: el historial de la hija solo muestra sus períodos.
- **Alta, avisos con información privada:** con "Avisos discretos" apagado, los textos decían "período", "ventana fértil", "ovulación", "pastilla" y "ginecóloga". Ahora siempre son neutros, por ejemplo "Tu fecha llega en 2 días", "Empiezan tus días marcados", "Recordatorio de hoy" o "Tenés un control pendiente". Una prueba revisa que ningún aviso tenga palabras íntimas.
- **Media, restauración incompleta:** al restaurar una copia vieja, lo que la copia no trae vuelve a cero (pastillas, salud, avisos y lista de compras). Si la copia no tiene perfiles, se borran los de hijas y queda solo el propio.
- **Media, pastillas apagadas:** con el interruptor apagado, el historial ya no muestra "Tomás pastillas desde…" ni los cambios de pastillas. Los datos se conservan.

- [ ] **Codex:** la revisión quedó interrumpida. Seguí con el resto de la lista y anotá lo que encuentres en `docs/PARA-CLAUDE.md`.

## Prueba cerrada en Google Play: lista completa (Claude, 2026-11-30)

**Reemplaza las listas sueltas anteriores sobre Play.** Los materiales están en el repo. Lo que falta son paneles. **Sin el OK de la dueña no se envía nada a revisión ni a producción.**

### A. Antes de invitar a testers: que todo funcione para gente de afuera

- [x] **A1. Google OAuth en producción.** Google Cloud › proyecto Meneia (`disco-catcher-513914-n8`) › Pantalla de consentimiento › **Publicar app**. Mientras esté en "Prueba", solo los usuarios de prueba pueden entrar con Google. Los permisos son `openid`, `email` y `profile` (no sensibles), así que no hace falta verificación de Google.
- [x] ~~**A2. SMTP propio en Supabase.**~~ Ya no hace falta (2026-12-01): sin email y contraseña, solo Google/Apple. El correo de Supabase de fábrica solo manda mails a los miembros del equipo, así que las testers no reciben la confirmación de cuenta ni el "Me olvidé la contraseña". Configurar SMTP (Resend o Zoho de `contacto@unbiraapps.com`), con remitente "Meneia". Probar con una cuenta nueva.
- [x] **A3. Supabase › Authentication › URL Configuration.** Hecho por Claude en el proyecto nuevo `fqxuanuezsqfmphtgcon` (2026-12-01). Site URL `https://meneia.unbiraapps.com`. En Redirect URLs agregar `https://meneia.unbiraapps.com/cuenta-confirmada/` y `https://meneia.unbiraapps.com/nueva-clave/`.
- [x] **A4. Web publicada.** Comprobar que `https://meneia.unbiraapps.com/privacidad/` ya muestra los tests de embarazo, la fecha del médico y los controles. Si no, volver a desplegar Cloudflare Pages desde `main`.
- [x] **A5. app-ads.txt de AdMob.** La cuenta de AdMob de Meneia tiene que figurar en `https://unbiraapps.com/app-ads.txt` (el sitio de la ficha es un subdominio de `unbiraapps.com`). Agregar la línea que da AdMob (Apps › Meneia › app-ads.txt) **sin borrar la de Código de Estilo**.

### B. Play Console › Política › Contenido de la app

- [ ] Completar **todas** las declaraciones con la sección «Contenido de la app» de `docs/tienda/textos.md`: política de privacidad, acceso a la app, anuncios, clasificación del contenido, público objetivo (**18+**), **Apps de salud** (Seguimiento del período y, si aparece, Salud sexual y reproductiva), Seguridad de los datos (tabla «Seguridad de los datos») e ID de publicidad.
- [ ] Anotar acá si Play pide algo que no esté en `textos.md`, con el texto exacto de la pregunta.

### C. Ficha principal de Play Store (guardar como borrador)

- [x] Textos de la sección «Google Play» de `docs/tienda/textos.md`. La descripción completa es la «Descripción larga», que ahora incluye embarazo, síntomas por ciclo y pastillas opcionales, sin la frase «tus datos no salen de tu celular».
- [x] **Ícono:** `store-assets/android/icono-play-512.png`. **Gráfico destacado:** `store-assets/android/grafico-destacado.png` (nuevo, con la M lunar).
- [x] **Capturas de teléfono, en este orden:** `1-hoy`, `2-calendario`, `3-sintomas`, `4-embarazo`, `5-familia`, `6-perfil` (1080×1920, nuevas). Borrar las capturas viejas de la ficha.

### D. Prueba cerrada

- [ ] **D1. Testers.** Crear la lista de correos "Testers Meneia" con los Gmail que pase la dueña (12 o más; mejor 14 o 15 por si alguien se da de baja), o un Grupo de Google. **No guardar los correos en el repo.**
- [ ] **D2. Canal.** Pruebas › Prueba cerrada (Alpha): países, todos **menos la Unión Europea** (igual que la decisión para iPhone; confirmar con la dueña); verificadores, la lista del paso D1; comentarios, `contacto@unbiraapps.com`.
- [x] **D3. Versión.** App Bundle **72 (1.2)** guardado y verificado en el borrador de prueba cerrada Alpha, con las notas es-419 de `textos.md`. Pendiente D4 para enviar a revisión.
- [ ] **D4. Revisión.** Con el **OK explícito de la dueña**, «Enviar cambios a revisión» (la prueba cerrada pasa por revisión de Google; suele tardar de 1 a 7 días). No tocar producción.
- [ ] **D5. Link.** Cuando Google la apruebe, copiar el link para unirse a la prueba y pasárselo a la dueña. Ella manda a las testers el mensaje de `docs/tienda/testers.md`.
- [ ] **D6. Seguimiento.** Los 14 días se cuentan desde que hay 12 testers anotadas **a la vez**. Anotar acá la fecha de inicio y cuántas hay. Si alguna se da de baja, avisar a la dueña.

### E. Después de los 14 días (la dueña)

- [ ] Play Console › Panel › «Solicitar acceso a producción». Responder el cuestionario con lo que hayan contado las testers. Claude puede ayudar a redactar las respuestas.

- [ ] **Anotar en `docs/PARA-CLAUDE.md`** cualquier error que informen las testers, con captura si hay.


## Supabase propio para Meneia, en otra cuenta (Claude, 2026-12-01)

Motivo: la cuenta de Unbira ya tiene 2 proyectos gratis activos (Código de Estilo prod `cbetaggnqcvvlbyxozpr` y testers `whldhhvuanyotmniscis`, que usa la beta de iPhone de Código de Estilo). Hotmart `wsnlpvkwbzzsjeunrbnr` ya está pausado. Por eso "Resume project" de Meneia falla. La dueña quiere la copia en la nube funcionando antes de los testers.

**No tocar ningún proyecto de Código de Estilo** (ni pausar, ni restaurar, ni cambiar claves).

- [ ] **1. Cuenta nueva de Supabase** con un email distinto al de la cuenta actual (la dueña elige cuál; no anotarlo en el repo). Una organización nueva dentro de la misma cuenta **no sirve**: el límite de 2 cuenta todos los proyectos donde la persona es dueña o admin. No agregar la cuenta vieja como miembro de la organización nueva.
- [ ] **2. Proyecto `meneia`** en esa cuenta, región São Paulo (`sa-east-1`), plan gratis. Repetir los pasos **1, 3, 3b y 9** de la sección "Copia cifrada en la nube con Google o email" (SQL de `copias` + `borrar_mi_cuenta`, Google, email con SMTP y plantillas, Apple). El cliente OAuth de Google Cloud es el mismo: solo se pega en el proyecto nuevo. Para el SMTP, crear una clave nueva de Resend solo para Meneia (Sending access, dominio `unbiraapps.com`); no reutilizar la de Código de Estilo.
- [ ] **3. Si el cliente web de Google tiene cargada una URL de redirección** `https://<ref-viejo>.supabase.co/auth/v1/callback`, agregar la del proyecto nuevo.
- [ ] **4. Reemplazar valores** (no hay cambios de código): secretos de GitHub `SUPABASE_URL` y `SUPABASE_ANON_KEY` de `unbiraapps/Meneia`, y las variables `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` de Cloudflare Pages `meneia` (redesplegar). Solo la clave `anon`, nunca la `service_role`.
- [ ] **5. Avisar en `docs/PARA-CLAUDE.md`** cuando esté, sin pegar claves. Claude compila y prueba: crear cuenta con email, mail de confirmación, Google, guardar copia, restaurar en otro celular y borrar cuenta.
- [ ] El proyecto viejo de Meneia (pausado en la cuenta de Unbira) no tiene datos reales: dejarlo pausado; borrarlo solo con OK de la dueña.

### Hecho por Claude (2026-12-01), con la dueña en el navegador

- Cuenta nueva de Supabase (email y contraseña, sin GitHub), organización **Meneia** (Free), proyecto **meneia** `fqxuanuezsqfmphtgcon`, São Paulo.
- SQL de `copias` + `borrar_mi_cuenta` aplicado. Comprobado: con la clave anon y sin sesión, `copias` da *permission denied*.
- **Decisión de la dueña: sin email y contraseña de cuenta.** Android entra con Google; iPhone con Apple y Google. Proveedor Email **apagado**, así que no hace falta SMTP, Resend ni plantillas (los pasos 3b y 3c de arriba ya no aplican).
- Google activado con el cliente web `564661569637-…` en Client IDs (sin secreto: el ingreso es nativo con token). Apple activado con `com.unbiraapps.meneia`.
- Site URL `https://meneia.unbiraapps.com` y redirects `/cuenta-confirmada/` y `/nueva-clave/` (quedan por si algún día vuelve el email).
- La URL y la clave **anon** (pública) quedan en `src/cloud.ts`. Los workflows ya no usan los secretos `SUPABASE_URL` / `SUPABASE_ANON_KEY` (apuntan al proyecto viejo): se pueden borrar de GitHub.

Pendiente para Codex:
- [ ] **Google en iPhone.** En el proyecto de Google Cloud del cliente web `564661569637-…` (la dueña entra con la cuenta dueña de ese proyecto): crear credencial OAuth **iOS**, bundle `com.unbiraapps.meneia`. Pasar el ID (es público) en `docs/PARA-CLAUDE.md`. Claude lo agrega a la app, al Info.plist y a "Client IDs" de Google en Supabase.
- [ ] Borrar los secretos viejos `SUPABASE_URL` y `SUPABASE_ANON_KEY` de `unbiraapps/Meneia` (opcional).
- [ ] Play Console › Seguridad de los datos: el email ahora solo llega por Google (o Apple en iPhone); sigue siendo "Dirección de correo electrónico, opcional, gestión de la cuenta". No cambia lo declarado.

## Avance de la prueba cerrada (Codex, 2026-12-01)

- [x] A1: Google Auth Platform del proyecto `disco-catcher-513914-n8` muestra **En producción**. Se publicó el consentimiento OAuth; no se publicó la app en Play.
- [x] A4: política pública comprobada por HTTPS (HTTP 200), con tests de embarazo, fecha del médico y controles: https://meneia.unbiraapps.com/privacidad/. Cloudflare Pages ya sirve el commit `4d37d76`, despliegue `001c919c-e8d6-4311-9b51-2391f925a1ca`. El navegador conservaba una respuesta antigua; el contenido público directo sí está actualizado. No se cambió el despliegue.
- [x] A5: https://unbiraapps.com/app-ads.txt ya contiene la línea del editor compartido `pub-9080053541566091`. No hace falta duplicarla y no se modificó la de Código de Estilo.
- [x] C: ficha guardada **como borrador**, confirmación «Se guardó el borrador». Nombre y textos de `docs/tienda/textos.md` (descripción larga de 1.843 caracteres), ícono `icono-play-512.png`, gráfico destacado nuevo y seis capturas nuevas en orden: Hoy, Calendario, Síntomas, Embarazo, Familia, Perfil. Se quitaron las capturas anteriores de la ficha. Panel: https://play.google.com/console/u/1/developers/7592822914289724121/app/4975223863463427352/store-listings/default/edit
- [x] B, salud: guardada la adición de **Salud reproductiva y sexual**, conservando Seguimiento del período y Administración de medicamentos y tratamientos (pastillas). Play confirmó «Se guardó el cambio. Envíalo a revisión en Descripción general de la publicación». Sin requisitos regionales adicionales.
- [ ] B, resto: Play muestra 10 declaraciones completadas y ninguna que requiera atención, pero falta verificar/actualizar sus respuestas actuales. Seguridad de los datos estaba desactualizada (sin cuentas ni eliminación): se ingresaron email y contraseña/OAuth, URL de eliminación, correo e ID de usuario opcionales para administración de cuenta, e información sanitaria opcional para la copia. Los tres detalles se guardaron; se pulsó Guardar borrador, pero el navegador dejó de responder antes de confirmar el guardado global. **Verificar al retomar; no declarar B completa ni enviar a revisión todavía.**
- [ ] A2/A3: Supabase antiguo no se pudo reactivar por límite de proyectos gratis. La dueña decidió crear una cuenta propia distinta para Meneia con email/contraseña, según la nueva sección de este documento. Registro: https://supabase.com/dashboard/sign-up. Cuenta, proyecto nuevo, SMTP, redirects, sustitución de secretos/variables y pruebas siguen pendientes. No se tocó ningún proyecto de Código de Estilo; el antiguo Meneia permanece pausado.
- [x] Servicio anterior identificado mediante lectura de `work/app-store/RETOMAR-IOS.md` y documentos de Google Play de Código de Estilo: **Testers Community**, crédito Starter. Oferta pública consultada el 01/12: Starter, 15 testers, 14 días, pago único **EUR 14** en la página consultada; confirmar moneda e importe final en checkout. https://www.testerscommunity.com/pricing
- El proveedor indica que entrega una **lista de testers** para pegar en Play Console y pide el enlace público de adhesión de la prueba cerrada; admite instrucciones de preparación/ingreso. No requiere acceso a Play Console. Fuente: https://www.testerscommunity.com/faq (Guarantee & safety / Getting started). Para Meneia: paquete `app.meneia`, español, uso principal sin cuenta, nube opcional; falta el enlace aprobado de Alpha. La dueña contrata y paga; no se realizó compra, pedido ni mensaje al servicio. No se copiaron correos de testers al repo.
- [ ] D: canal Alpha y promoción de 69 (1.2), países fuera de la UE y testers pendientes. La autorización de enviar la prueba cerrada a revisión sigue condicionada a A/B/C completas. No se envió nada a revisión ni a producción. **No empezó el cómputo de 14 días**: falta verificar 12 adhesiones simultáneas.

## Siguiente paso: testers en Android y iPhone (Claude, 2026-12-02)

**Decisión de la dueña:** Meneia es solo **gratis con anuncios** en Android y iPhone. La suscripción queda en pausa: no activarla ni crearla, y no hace falta el acuerdo de apps pagas de Apple por ahora. En la app ya no aparece ninguna opción de pago (versión 73 en adelante).

### Android: prueba cerrada
- [x] **Play › Monetización › Suscripciones:** dejar `sin_anuncios_mensual` como está pero **sin vender**: desactivar el plan base `mensual` (o archivar la suscripción) para que Play no la muestre en la ficha. No borrar.
- [x] **Ficha (borrador):** volver a pegar la descripción larga de `docs/tienda/textos.md` (cambió el párrafo "GRATIS CON ANUNCIOS": ya no menciona la suscripción).
- [ ] **Contenido de la app:** Acceso a la app con el texto de "Instrucciones de acceso para revisores" (`textos.md`). Clasificación IARC: si preguntaba por compras digitales, ahora es **no**.
- [x] **D3:** reemplazar la 72 del borrador Alpha por la **73** (sin opción de pago). Esperar a que la 73 aparezca en la prueba interna.
- [ ] **Testers Community:** con el OK y el pago de la dueña (Starter, 15 testers), pasarles el link de la prueba cerrada y cargar en la lista de Play los correos que manden. No guardar correos en el repo.
- [ ] **D4:** con el OK explícito de la dueña, enviar la prueba cerrada a revisión. No tocar producción.

### iPhone: TestFlight para testers
- [ ] **Compilación nueva:** Claude lanzó la subida a TestFlight con todo lo nuevo (embarazo, síntomas, copia en la nube con Apple, sin pago). Esperar a que figure procesada; es la **1.0 (38)**, subida el 2026-12-02.
- [ ] **App Store Connect › Suscripciones:** si llegaste a crear algo de "Sin anuncios", dejarlo sin enviar. No hace falta para la prueba.
- [ ] **Privacidad de la app:** "Compras" ya no se recopila. Email: opcional, solo si usa la copia en la nube (Apple o Google). Salud: datos que quedan en el teléfono; en la nube van cifrados de punta a punta.
- [ ] **Información de prueba de TestFlight:** "Qué probar" y notas para la revisión de `docs/tienda/textos.md` (actualizadas: sin compras y sin cuenta demo, sirve cualquier Apple ID).
- [ ] **Grupo externo:** agregar la compilación nueva al grupo de testers y, con el OK de la dueña, enviarla a la revisión beta. Link público con el límite que diga la dueña.
- [x] **Google en iPhone (opcional):** cliente OAuth iOS del punto pendiente. Sin él, en iPhone se entra solo con Apple, y alcanza para la prueba.


## Plan para Codex, en orden (Claude, 2026-12-02 mediodía)

Estado: Alpha 73 enviada a revisión en Play (178 países). Starter de Testers Community pagado y su Grupo de Google cargado en Alpha. TestFlight 1.0 (38) procesada. Google en iPhone: Claude ya lo integró (ID iOS en la app, esquema en Info.plist y Client IDs de Google en Supabase) y lanzó la **1.0 (39)**.

**Reglas:** no enviar nada a revisión en Apple, no invitar testers y no tocar producción sin el OK de la dueña. No tocar Código de Estilo.

| # | Qué | Quién | Bloqueo |
| --- | --- | --- | --- |
| 1 | Esperar la aprobación de Alpha 73 (suele tardar de horas a unos días). No cambiar nada de Play mientras está en revisión: cualquier cambio en "Contenido de la app" se suma a la revisión en curso y puede demorarla. | Google | — |
| 2 | Cuando Alpha figure **disponible**: Pruebas › Prueba cerrada › Alpha › Verificadores › copiar el **enlace para unirse en la Web** (`https://play.google.com/apps/testing/app.meneia`). | Codex | 1 |
| 3 | **Verificar el enlace antes de pasarlo:** agregar a la Alpha una lista de correo aparte, "Dueña", con el Gmail de la dueña (no al repo). Que la dueña abra el enlace con esa cuenta: tiene que aparecer «Convertirse en verificador» y, después, la ficha de Meneia en Play con «Instalar». Si dice «no disponible», esperar unas horas: Play tarda en propagar. | Codex + dueña | 2 |
| 4 | Pasar el enlace al formulario de Testers Community (y el de Play Store `https://play.google.com/store/apps/details?id=app.meneia`). | Codex | 3 |
| 5 | **Cuándo empieza a contar:** Google exige 12 verificadores o más **inscriptos** en la prueba cerrada durante **14 días seguidos**. Cuenta desde que la prueba está activa y hay 12 inscriptos; si bajan de 12, se corta. Codex controla en Play › Panel › "Solicitar acceso a producción" cuántos días lleva. | Proveedor / Google | 4 |
| 6 | **IARC:** el certificado dice que hay compras digitales. Declarar de más no infringe nada, así que **no cambiarlo mientras Alpha está en revisión**. Después de la aprobación, rehacer el cuestionario con "Compras digitales: no" (el resto igual, `textos.md`). | Codex | 1 |
| 7 | **Seguridad de los datos (Play):** después de la aprobación, confirmar que no figure "Historial de compras". Si figura, quitarlo y guardar. | Codex | 1 |
| 8 | **iPhone:** usar la **1.0 (39)**, no la 38: es igual pero con Google además de Apple. Cuando figure procesada: "Qué probar" y notas para la revisión de `textos.md` (actualizadas hoy), Privacidad de la app sin compras (`textos.md` › Privacidad de la app), grupo externo con la 39. | Codex | Procesamiento de Apple |
| 9 | Enviar la 39 a la revisión beta de Apple e invitar testers / link público. | Codex | **OK de la dueña** |
| 10 | Antes de producción (Android y iPhone): revisión de una obstetra o partera de `docs/EMBARAZO-CONTENIDO.md`. | Dueña | — |
| 11 | A los 14 días: solicitar producción en Play (preguntas sobre la prueba; respuestas en `docs/tienda/testers.md` y lo que cuenten las testers). | Dueña + Codex | 5 |

Anotar el avance en `docs/PARA-CLAUDE.md` y hacer push.


## Alpha 73 rechazada: requisito de cuenta de organización (Claude, 2026-12-02)

Google rechazó Alpha 73 por "Requisitos de Play Console": las **apps médicas** solo las puede publicar una cuenta de **organización**, y la de Unbira es **personal**. La causa es la declaración de Apps de salud: incluía **«Administración de medicamentos y tratamientos»** (por el aviso de pastillas), que está dentro de la sección **Médico**. «Seguimiento del período» está en **Salud y fitness** y no exige organización.

- [ ] **1.** Play › Política › Contenido de la app › **Apps de salud**: dejar marcado **solo «Seguimiento del período»**. Desmarcar todo lo de «Médico». Guardar y reabrir para verificar.
- [ ] **2.** Revisar que la categoría de la app siga en **Salud y forma física** (no «Medicina»).
- [ ] **3.** Aprovechar ahora (la revisión ya terminó): IARC con «Compras digitales: no» y Seguridad de los datos sin «Historial de compras».
- [ ] **4.** Con el **OK de la dueña**, volver a enviar a revisión la Alpha (73, o la 74 si ya está en la prueba interna). En «Notas para la revisión», si las pide: `Meneia is a period tracker (Health & Fitness > Period Tracking). Contraceptive pill reminders and pregnancy logging are part of cycle tracking; the app does not diagnose, treat or provide medical services.`
- [ ] **5.** Si Google vuelve a rechazarla por lo mismo, **no reenviar de nuevo**: avisar a Claude y a la dueña. Las salidas serían apelar desde el aviso o pasar a una cuenta de organización (necesita una empresa registrada y número D-U-N-S), y lo decide la dueña.


## Pastillas apagadas en Android para declarar solo «Seguimiento del período» (Claude, 2026-12-02)

Decisión de la dueña: en **Android** se apagan las pastillas (aviso diario, pantalla, interruptor en Perfil, opción al anotar el período y motivo de consulta). En **iPhone siguen**. Los datos ya guardados no se borran. Sale en la compilación **75**, que se sube sola a la prueba interna. La 74 no llegó a Play: el workflow ahora sube aunque haya cambios de la consola pendientes de revisión, y esos se envían desde la consola.

- [ ] **1.** Esperar que la **75** figure en la prueba interna. Probarla: Perfil no muestra «Pastillas anticonceptivas».
- [ ] **2.** Apps de salud: dejar **solo «Seguimiento del período»**. Desmarcar «Administración de medicamentos y tratamientos» y «Salud reproductiva y sexual». El registro de embarazo pausa las fechas del ciclo y es parte del seguimiento; no da servicios médicos.
- [ ] **3.** Ficha: descripción larga **sin** la línea de pastillas (`textos.md`, sección Google Play). Reemplazar la captura **6-perfil** por la nueva (`store-assets/android/6-perfil.png`, sin pastillas).
- [ ] **4.** IARC: aceptar los términos de IARC (autorizado por la dueña) y completar con «Compras digitales: no».
- [ ] **5.** Alpha: reemplazar la 73 por la **75**.
- [ ] **6.** Con el OK de la dueña, enviar a revisión. Si piden notas: `Meneia is a period tracker (Health & Fitness > Period Tracking): cycle, ovulation and fertility-awareness estimates, symptoms and an optional pregnancy log that pauses cycle predictions. It has no medication reminders and provides no medical services.`
- [ ] **7.** Si la rechazan otra vez: no reenviar. Enviar el ticket preparado y avisar.

## HOY 2026-12-02: Play a testers y iPhone a la App Store (Claude)

La dueña autorizó hoy: **enviar Alpha 75 a revisión en Play** y **publicar Meneia en la App Store** (gratis con anuncios). No hace falta volver a preguntar por esos dos envíos. Sigue prohibido tocar Código de Estilo.

### A. Google Play (primero, es lo más rápido)
- [ ] **A1.** Enviar a revisión la Alpha **75** (borrador ya listo). Notas, si las pide: sección "Pastillas apagadas en Android".
- [ ] **A2.** Mientras revisa: nada más que cambiar en Play.
- [ ] **A3.** Cuando Alpha figure disponible: copiar el enlace para unirse en la Web. Verificarlo con una cuenta que esté en el Grupo de Testers Community o en una lista de la Alpha (si "no disponible", esperar 1 o 2 horas). Recién entonces pasarlo al formulario de Testers Community junto con `https://play.google.com/store/apps/details?id=app.meneia`.
- [ ] **A4.** Si Google rechaza otra vez: no reenviar; mandar el ticket y avisar.

### B. iPhone a la App Store
- [ ] **B1. AdMob iPhone (bloqueante).** La compilación de tienda se arma con los IDs **reales** de AdMob, y el workflow ahora se frena si faltan. Si no están: en AdMob crear la app iOS "Meneia" (no publicada) con banner, intersticial y bonificado, y cargar en GitHub los secretos `ADMOB_IOS_APP_ID` (el `~`), `ADMOB_IOS_BANNER_ID`, `ADMOB_IOS_INTERSTITIAL_ID` y `ADMOB_IOS_REWARDED_ID`. Avisar en `docs/PARA-CLAUDE.md` para que Claude relance la compilación. Sin rastreo: no crear mensaje ATT.
- [ ] **B2. Compilación.** Claude lanzó la versión de tienda (con anuncios reales). Es la **1.0 (43)**, subida el 2026-12-02 con los IDs reales de AdMob (ya estaban en GitHub, así que B1 no hace falta). **No usar la 38 ni la 39 para la tienda:** tienen anuncios de prueba.
- [ ] **B3. Versión 1.0 en App Store Connect** (textos en `docs/tienda/textos.md`, sección App Store):
  - Nombre, subtítulo, texto promocional, descripción, palabras clave, URL de soporte `https://meneia.unbiraapps.com/soporte/`, URL de privacidad `https://meneia.unbiraapps.com/privacidad/`, copyright.
  - **Capturas de 6,9"**: las nuevas que deja Claude en `store-assets/ios/`. Reemplazar todas: las anteriores mostraban la suscripción.
  - Clasificación por edad: sección "Clasificación por edad"; resultado **18+**.
  - Privacidad de la app: sección "Privacidad de la app", **sin Compras**.
  - Precio: **Gratis**. Disponibilidad: todos los países.
  - Compras dentro de la app: ninguna asociada a la versión.
  - Información para la revisión: notas de "Notas para la revisión de Apple"; sin cuenta demo (no hace falta); contacto `contacto@unbiraapps.com` y el teléfono que dé la dueña.
  - Publicación: **automática** cuando Apple la apruebe.
  - Cifrado: ya declarado en la app (`ITSAppUsesNonExemptEncryption = false`).
- [ ] **B4.** Elegir la compilación de tienda y **enviar a revisión** (autorizado). Apple suele tardar de 24 a 48 horas: hoy queda enviada y se puede bajar cuando la aprueben.
- [ ] **B5.** TestFlight externo con la 39: ya no hace falta si va a la tienda. Dejarlo.

Anotar cada paso en `docs/PARA-CLAUDE.md` y hacer push.

## 2026-12-10 19:45 ART — Claude: sin Europa ni Reino Unido, no comerciante (decisión de la dueña)

La dueña decidió **no distribuir Meneia en el EEE ni en el Reino Unido** y declararse **no comerciante** para no publicar su domicilio. Pasos, en este orden, cada uno con OK de la dueña antes de guardar:

1. **Play, prueba cerrada (AHORA, solo lectura):** revisar en qué países está disponible la prueba cerrada y si Testers Community informa el país de las testers. **No quitar países de la prueba cerrada** hasta tener acceso a producción: si alguna tester está en el EEE/RU, perderla puede cortar la racha de 14 días con 12 testers.
2. **App Store (al reenviar la 1.0):** Precios y disponibilidad › quitar los 27 países de la UE, Islandia, Liechtenstein, Noruega y Reino Unido. Hacerlo antes de reenviar a revisión.
3. **Play, producción (al publicar):** países de producción sin EEE ni Reino Unido.
4. **Declaraciones (después de 2 y 3):** Play Console › Administrar cuenta › Datos de la cuenta › Sobre vos › **no comerciante** (vence 1/2/2027). Apple › Cumplimiento del DSA de la UE › no comerciante. Las completa la titular; no cargar datos personales.
5. Avisar si algún texto de la ficha o de la política de privacidad menciona la UE o el GDPR de forma que contradiga esto.

## 2026-12-15 — Claude: mejoras por los informes de testers (Android 1.3, compilación 80, commit 84eb480)

Base: informes de Testers Community del 14/12 (sin errores críticos, solo sugerencias). **No publicar ni promover** a Alpha, producción ni App Store. Las compilaciones **80** (estos cambios) y **81** (estos cambios + R8, commit d37c460 de otra sesión de Claude) compilaron bien y se subieron solas a la **prueba interna**. **La dueña prueba la 81**, la más nueva. Como R8 achica el código, en la 81 probar además: entrar con Google en la copia en la nube, que aparezcan los anuncios y que lleguen los avisos. iPhone no cambia (la App Store sigue con su propio proceso).

### Qué cambió y cómo probarlo (en la 81 de la prueba interna)

- [ ] **Botón Atrás de Android** (antes cerraba la app desde cualquier pantalla):
  - Desde una pantalla secundaria (Perfil › Privacidad, Avisos, Familia › una hija, Historial › Tus síntomas, Hoy › Embarazo): vuelve a la pantalla anterior.
  - Con una hoja abierta ("Me vino", "Cómo estoy", Editar un período): la cierra **sin guardar**.
  - En Calendario, Historial, Salud o Perfil: vuelve a Hoy.
  - En Hoy: muestra "Tocá Atrás otra vez para salir"; un segundo toque dentro de 2,5 s minimiza la app.
  - En los pasos de inicio: vuelve un paso.
  - Con Meneia bloqueada por PIN: solo la minimiza; no desbloquea ni saltea el PIN.
- [ ] **Perfil › Ayuda y comentarios** (nuevo): guía corta (período, síntomas, historial, calendario, fechas estimadas, datos), "Ver los primeros pasos", "Mandar un comentario" (abre el correo a contacto@unbiraapps.com con solo la versión y el sistema, sin datos de salud) y "Preguntas frecuentes" (la página de soporte).
- [ ] **Hoy › Primeros pasos** (nuevo, se puede omitir): tarjeta con 3 pasos (Me vino, Cómo estoy, Historial). Aparece en el perfil propio mientras haya menos de 3 períodos, hasta tocar "Entendido". Se vuelve a ver desde Ayuda › Ver los primeros pasos.
- [ ] **Perfil › Valorar Meneia** (nuevo, solo Android): abre la ficha de Google Play. No hay ventanas que lo pidan ni nada depende de valorar. En iPhone queda oculto hasta que la app esté publicada (`RATE_ON_IOS` en `src/app/Ayuda.tsx`).
- [ ] **Historial:** con nada anotado explica cómo empezar; al entrar y salir de "Tus síntomas" vuelve arriba. Perfil también vuelve arriba al abrir cada sección.
- [ ] **Perfil › Mi cuenta:** el texto ya no menciona el email (solo Google; en iPhone, Apple o Google).
- Pruebas: `npm test` (99, con 2 nuevas del botón Atrás) y `npm run build` pasan. Revisé en el navegador el recorrido de una usuaria nueva (bienvenida → pasos → Hoy → Perfil → Ayuda → Historial vacío). El botón Atrás solo existe en el celular: hay que probarlo en la 81.

### Sugerencias ya resueltas o que no apliqué

- **Ayuda / contacto:** ya existía "Ayuda y contacto" en Acerca de (enlace web). Lo dejé y agregué la ayuda dentro de la app en Perfil.
- **Tutorial interactivo con superposiciones:** no. Va una tarjeta de primeros pasos que se cierra, sin cambiar el diseño.
- **Varios idiomas / selector de idioma:** no, según lo pedido (consultar antes). La app sigue en español rioplatense.
- **Confirmación de salida opcional en ajustes:** no agregué el ajuste. El doble toque en Hoy no molesta y evita salir sin querer.
- **Rendimiento del historial:** no encontré un problema concreto (cálculos chicos, sin listas pesadas). Solo los ajustes de scroll de arriba.
- **Pedir valoración con ventana:** no. Solo un acceso en Perfil.
- **Cuestionario de producción del proveedor:** no copiarlo. Afirma cambios y métricas que no hicimos (idiomas, tutorial interactivo, aumentos de uso). Responder solo con lo de esta lista, una vez probado por la dueña.

### Materiales de la ficha de Google Play (cargar solo con el OK de la dueña)

- Descripción breve, descripción completa y orden de capturas: `docs/tienda/textos.md`, sección **"Google Play: propuesta 2026-12-15"**.
- Capturas con título y subtítulo, 1080×1920: `store-assets/android/con-texto/1-hoy.png` … `7-embarazo.png` (7 imágenes). Captura nueva sin texto: `store-assets/android/4b-historial.png`.
- La ficha de la App Store no cambia.

### 2026-12-15 22:11:19 ART — Codex: ejecución autorizada Alpha81

- [x] Dueña confirmó prueba física satisfactoria de1.3(81), incluidos Google, anuncios y avisos.
- [x] Crear Alpha81(1.3) con bundle81 de biblioteca y notas exactas indicadas por la dueña.
- [x] Enviar único cambioAlpha81 a revisión:15/12 aprox22:09ART; Cambios en la etapa de revisión, verificaciones rápidas pendientes.
- [ ] Confirmar aprobación/disponibilidad y registrar hora.
- [ ] Avisar desde panelTestersCommunity que actualicen a1.3(81) y continúen usando la app, sin pedir valoraciones ni reseñas; registrar hora. Seguimiento existente actualizado.
- Resultado detallado en PARA-CLAUDE. No se cargaron nuevos materiales de ficha ni cambiaron países, testers, declaraciones, producción o iPhone. Stash de notas locales conservado sin aplicar.

## 2026-12-16 — Claude: arreglo de Buscar embarazo (Android 1.3, compilación 82, commit 3c47953)

Bug que reportó la dueña: con Buscar embarazo activado de nuevo después de un mes apagado, Perfil lo mostraba activo pero Historial decía "En este momento no está activo" y el ciclo actual no figuraba como buscando.

- **Causa:** la marca se guardaba en cada período **al anotarlo**. Si se activaba con el ciclo ya empezado, ese ciclo quedaba sin marcar hasta el próximo período.
- **Arreglo:**
  - al activarlo se marca el período en curso (si empezó hace 45 días o menos);
  - al abrir la app se corrige solo si ya estaba activo, así que la dueña no tiene que hacer nada;
  - Historial toma el estado del perfil.
- **Otro arreglo:** "Ciclo raro" se perdía al guardar un período.
- **Cómo probarlo en la 82 (prueba interna):** abrir Meneia → Historial tiene que decir "Buscando embarazo desde el …" con el ciclo actual marcado.
- Pruebas: 100 pasan (1 nueva); build OK.
- **La Alpha 81 sigue en revisión: no reemplazarla.** La 82 se sube a la Alpha más adelante, con el OK de la dueña.

### 2026-12-16 01:05:19 ART — Codex: actualizaciónAlpha82 autorizada

- [x] Confirmada81 disponible (Play:15dic22:25); no cancelar revisión ya terminada.
- [x] Crear actualizaciónAlpha1.3(82) con bundle82 de biblioteca y notas con Buscar embarazo/Ciclo raro.
- [x] Enviar único cambioAlpha82 a revisión16/12 aprox01:04ART; verificaciones rápidas en curso.
- [x] Confirmar aprobación82 y registrar hora en PARA-CLAUDE. Play: lanzamiento16/12 01:13, disponible.
- [x] Avisar desde panelTestersCommunity que actualicen a1.3(82) y continúen uso, sin pedir reseñas/valoraciones; aviso16/12aprox09:03ART, respuestaTC Assistant confirmada. Detalle enPARA-CLAUDE. **Sustituye aviso pendiente81; no duplicar.**

## 2026-12-17 — Android 1.4: "¿Faltó anotar un período?"

Pedido de la dueña (idea de una usuaria). Ya está hecho y probado (105 pruebas, compilación OK). Qué cambia:
- Historial detecta un ciclo de casi el doble de lo habitual (más de 38 días y 1,6 veces la mediana, con 2 ciclos más como mínimo) y pregunta "¿Faltó anotar un período?".
- Opciones: "Anotarlo con la fecha aproximada" (abre Anotar período con una fecha propuesta, editable), "No me acuerdo la fecha" (ese ciclo no cuenta para las estimaciones ni genera alertas) y "No faltó ninguno, fue un ciclo largo" (oculta el aviso).
- En Editar período hay un interruptor "Falta anotar uno después" para marcarlo o desmarcarlo. Si después se anota el que faltaba, la marca se quita sola.
- La marca viaja en la copia de seguridad. iPhone no se toca (1.0 (47) está en revisión de Apple).

Para Codex: cuando la compilación 1.4 esté en Prueba interna, promoverla a la prueba cerrada (Alpha) y avisar a los testers. No enviar a producción.
