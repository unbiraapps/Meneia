# Textos de las fichas de Meneia

Para que Codex los cargue en App Store Connect y en Google Play Console. Español rioplatense. Sin promesas médicas: las fechas son estimaciones y no sirven como anticonceptivo.

## Comunes

- Soporte: https://meneia.unbiraapps.com/soporte/
- Privacidad: https://meneia.unbiraapps.com/privacidad/
- Borrar cuenta: https://meneia.unbiraapps.com/borrar-cuenta/
- Contacto: contacto@unbiraapps.com
- Copyright (App Store): © 2026 UnbiraApps

## Descripción larga (App Store, máx. 4.000; Google Play, máx. 4.000)

Meneia te acompaña a seguir tu ciclo, cómo te sentís y tus recordatorios, con calma y sin ruido.

Anotá cuándo te vino y Meneia calcula cuándo te toca de nuevo, con un rango de días posibles que se ajusta a tus ciclos. Si son irregulares, te lo dice claro y podés ajustar el margen.

LO QUE PODÉS HACER
• Ver de un vistazo en qué día del ciclo estás y cuándo te viene.
• Calendario con tus días, los más probables y los posibles.
• "Todavía no me vino": si pasan los días estimados, lo ves como período pendiente.
• Anotar dolor, cuerpo y ánimo, y ver qué síntomas se repiten ciclo a ciclo.
• Historial con la duración de cada ciclo, editable cuando quieras.
• Pastillas anticonceptivas (opcional): aviso diario y aviso para reponer.
• Salud: tus consultas, un aviso para el próximo control y preguntas para llevar.
• Buscar embarazo (solo mayores de 18): días fértiles estimados y registro de tests.
• Embarazo: semana a semana, fecha probable de parto, la fecha que te dé tu médico y tus controles. Después, el posparto, hasta que vuelva tu ciclo.
• Familia: anotá los días de tus hijas desde tu celular y recibí un aviso antes de su próximo período. Ellas no necesitan la app.

PRIVACIDAD
• Tus registros se guardan en este dispositivo. Sin cuenta obligatoria.
• Bloqueo con PIN, huella o Face ID.
• Avisos con texto neutro: nunca nombran el período, el embarazo ni a nadie.
• La app se tapa en la lista de apps abiertas.
• Copia de seguridad opcional: en un archivo, o en la nube cifrada con una contraseña que solo sabés vos.

GRATIS CON ANUNCIOS
Todas las funciones son gratis. Los anuncios no son personalizados y nunca reciben tus datos de salud.

Las fechas son estimaciones según tus ciclos anteriores. Meneia no es un método anticonceptivo ni reemplaza la consulta médica.

## App Store

| Campo | Texto | Límite |
| --- | --- | --- |
| Nombre | Meneia · Ciclo menstrual | 30 |
| Subtítulo | Tu ciclo, a tu ritmo | 30 |
| Texto promocional | Seguí tu ciclo, tus pastillas y los días de tus hijas con avisos discretos. Con PIN o Face ID y copia de seguridad cifrada opcional. | 170 |
| Palabras clave | período,menstruación,regla,calendario,ovulación,fértil,pastillas,síntomas,hijas,ginecóloga,ciclo (App Store; en iPhone las pastillas siguen) | 100 |
| Categoría principal | Salud y forma física | |
| Categoría secundaria | Estilo de vida | |
| Precio de la app | Gratis | |

Si "Meneia · Ciclo menstrual" no está disponible, usar "Meneia: tu ciclo".

### Suscripción (App Store Connect) — EN PAUSA desde 2026-12-02: la app es solo gratis con anuncios; no crear la suscripción todavía

- Grupo: Sin anuncios
- Nombre visible: Sin anuncios
- Descripción (máx. 45): Usá Meneia sin publicidad
- Captura para la revisión: `store-assets/ios/revision-suscripcion.png` (pantalla Perfil con la opción de suscripción)

### Notas para la revisión de Apple

```
Meneia is a menstrual cycle tracker. All health data stays on the device; there is no required account.

How to test:
1. Complete the 4 onboarding steps (any birth date over 18; "Ahora no" skips the PIN; the last step only confirms the app is free with ads).
2. Today tab: tap "Me vino" to log a period. Calendar and History update.
3. Profile > Familia: add a daughter and log her period with "Le vino".
4. The app is free with ads; there are no in-app purchases. Profile > "Una semana sin anuncios" shows an optional rewarded video.
5. Profile > Copia de seguridad: optional encrypted cloud backup with Sign in with Apple (or Google). Any Apple ID works; no demo account is needed. The backup password is chosen by the user and never leaves the device.
6. Account deletion: Profile > Copia de seguridad > "Borrar mi copia y mi cuenta".

Ads are always non-personalized; the app does not track users and does not request App Tracking Transparency. Health data is never shared with the ad SDK.
Predictions are estimates and the app states it is not a contraceptive method.
```

### Qué probar (TestFlight)

```
Probá el recorrido completo: pasos de inicio, "Me vino", Calendario, Historial, "Cómo estoy", Pastillas, Salud y Familia (agregar una hija y anotar que le vino). Activá el PIN y Face ID en Perfil › Privacidad, cerrá la app y volvé a abrirla. Revisá que los avisos lleguen con texto neutro. Probá la copia en la nube (Perfil › Copia de seguridad › Guardar en la nube) entrando con Apple o con Google. La app es gratis con anuncios y no tiene compras. Anotá cualquier pantalla que se vea cortada o en inglés.
```

### Clasificación por edad (cuestionario nuevo)

| Pregunta | Respuesta |
| --- | --- |
| Violencia, contenido sexual, desnudez, lenguaje, terror, drogas, alcohol, tabaco, apuestas, concursos | Ninguno |
| Temas médicos o de tratamiento | Sí, poco frecuente o leve (seguimiento del ciclo, sin diagnóstico ni tratamiento) |
| Temas de salud o bienestar | Sí |
| Contenido generado por usuarios / mensajes entre usuarios | No |
| Acceso libre a la web | No |
| Publicidad | Sí |
| Controles parentales / verificación de edad | No |
| Clasificación final | Si el cálculo da menos de 18+, subirla a 18+ (igual que el público declarado en Google Play) |

### Privacidad de la app (App Store Connect)

Recopila datos: **Sí**.

| Tipo de dato | Para qué | Vinculado a la persona | Para rastreo | Origen |
| --- | --- | --- | --- | --- |
| Correo electrónico | Funcionalidad de la app (cuenta de la copia en la nube, opcional) | Sí | No | Cuenta |
| ID de usuario | Funcionalidad de la app | Sí | No | Cuenta (Supabase) |
| Salud | Funcionalidad de la app (copia en la nube cifrada, opcional) | Sí | No | Copia en la nube. Va cifrada y no podemos leerla, pero Apple no aclara ese caso: se declara por las dudas |
| ID del dispositivo | Publicidad de terceros, analíticas | No | No | AdMob |
| Datos de publicidad | Publicidad de terceros, analíticas | No | No | AdMob |
| Interacción con el producto | Publicidad de terceros | No | No | AdMob |
| Ubicación aproximada | Publicidad de terceros | No | No | AdMob (por la dirección IP) |
| Registros de fallos | Funcionalidad de la app | No | No | AdMob |
| Datos de rendimiento | Analíticas | No | No | AdMob |

Fuente para AdMob: https://developers.google.com/admob/ios/privacy/data-disclosure (revisarla al cargar, por si cambió).
Rastreo: **No** (sin ATT, sin IDFA).

**Compras: no se declara** (desde 2026-12-02 la app no tiene compras dentro de la app). Si figura «Historial de compras» de una versión anterior de esta declaración, quitarlo.

## Google Play

| Campo | Texto | Límite |
| --- | --- | --- |
| Nombre | Meneia: ciclo menstrual | 30 |
| Descripción breve | Tu ciclo a tu ritmo: síntomas, embarazo y avisos discretos. | 80 |
| Descripción completa | La descripción larga de arriba, **sin la línea «• Pastillas anticonceptivas (opcional)…»**: en Android las pastillas están apagadas (2026-12-02). | 4.000 |
| Categoría | Salud y bienestar | |
| Sitio web | https://meneia.unbiraapps.com/soporte/ | |
| Ícono | `store-assets/android/icono-play-512.png` (512×512) | |
| Gráfico destacado | `store-assets/android/grafico-destacado.png` (1024×500) | |
| Capturas de teléfono | `store-assets/android/`: 1-hoy, 2-calendario, 3-sintomas, 4-embarazo, 5-familia, 6-perfil (1080×1920) | mín. 2 |

### Notas de la versión para la prueba cerrada (máx. 500)

```
<es-419>
Primera versión de prueba de Meneia. Probá anotar tu período, cómo te sentís y tus recordatorios. Si algo no funciona o no se entiende, escribinos a contacto@unbiraapps.com con una captura. ¡Gracias por ayudarnos!
</es-419>
```

### Contenido de la app (Política › Contenido de la app)

| Declaración | Respuesta |
| --- | --- |
| Política de privacidad | https://meneia.unbiraapps.com/privacidad/ |
| Acceso a la app | Elegir **«Algunas o todas las funciones están restringidas»** y agregar una instrucción con el texto de abajo («Instrucciones de acceso para revisores»), sin usuario ni contraseña. Marcar la casilla que confirma que los revisores pueden acceder a todas las funciones: es cierto, porque sirve cualquier cuenta de Google. |
| Anuncios | Sí, contiene anuncios (AdMob, no personalizados). |
| Clasificación del contenido (IARC) | Categoría: referencia, noticias o educación / salud. Sin violencia, sexo, lenguaje, drogas ni apuestas. Sin interacción entre usuarias ni contenido generado. Comparte ubicación: no. Compras digitales: no. |
| Público objetivo | **18 años o más.** No está diseñada para niñas ni niños. Los perfiles de hijas los maneja la madre o el padre desde su celular. |
| Apps de salud (Health apps) | **Solo «Salud y fitness › Seguimiento del período»** (Period Tracking). **No marcar nada de la sección «Médico»** (ni «Administración de medicamentos y tratamientos» ni «Salud sexual y reproductiva»): Google exige cuenta de **organización** para las apps médicas y la cuenta de Unbira es personal. Los recordatorios de pastillas anticonceptivas y el registro de embarazo son parte del seguimiento del ciclo. |
| Seguridad de los datos | Ver la tabla siguiente. |
| Funciones financieras, app del gobierno, noticias, COVID-19 | No. |
| ID de publicidad | Sí, lo usa el SDK de AdMob (publicidad y análisis del anuncio). |

### Seguridad de los datos

Todo lo que se registra se guarda en el celular. Solo sale si la usuaria activa la copia en la nube, cifrada en el celular con su propia contraseña.

| Dato | ¿Se recopila? | Para qué | Opcional | Comentario |
| --- | --- | --- | --- | --- |
| Dirección de email | Sí | Administrar la cuenta | Sí | Solo si crea una cuenta para la copia en la nube |
| Información de salud (ciclo, síntomas, tests, embarazo) | Sí | Funcionalidad de la app (copia de seguridad) | Sí | Solo si activa la copia en la nube. Va cifrada en el celular; nadie más puede leerla |
| ID del dispositivo o de publicidad | Sí | Publicidad | No | AdMob |
| Interacciones con la app, diagnósticos | Sí | Publicidad y análisis | No | AdMob |
| Datos compartidos con terceros | Solo los de AdMob | | | Los datos de salud nunca se comparten |
| Cifrado en tránsito | Sí | | | |
| La usuaria puede pedir que se borren | Sí | | | Desde la app (Perfil › Mi cuenta › "Borrar mi copia y mi cuenta") o en https://meneia.unbiraapps.com/borrar-cuenta/ |

### Instrucciones de acceso para revisores (Play › Acceso a la app)

Nombre de la instrucción: `Optional cloud backup (Google sign-in)`

Usuario y contraseña: vacíos. Texto para «Otra información»:

```
No account or credentials are needed to use Meneia. All features (cycle tracking, calendar, history, symptoms, pregnancy, family profiles, reminders) work without signing in.

The only feature that asks to sign in is the optional cloud backup: Profile > Copia de seguridad > Guardar en la nube. It uses "Sign in with Google" and accepts any Google account, so reviewers can use their own; no prepared test account is required. After signing in, choose any backup password (8 characters or more). The backup is encrypted on the device before upload.

The app PIN lock is off by default and optional.
```

## Google Play: propuesta 2026-12-15 (después de los informes de testers)

Para que Codex la cargue **cuando la dueña la apruebe**. Reemplaza la descripción breve, la completa y las capturas de la ficha de Google Play. No cambia nada de la App Store.

**Descripción breve** (73 de 80):

> Tu ciclo, síntomas e historial en tu celular, con avisos discretos y PIN.

**Descripción completa** (Google Play, sin pastillas):

```
Meneia te ayuda a seguir tu ciclo y cómo te sentís, con calma y sin ruido. Tus registros se guardan en tu celular.

CÓMO EMPEZAR
1. Tocá "Me vino" el día que empieza tu período (o cargá períodos anteriores desde el Calendario).
2. Tocá "Cómo estoy" para anotar síntomas y ánimo.
3. Mirá tu Historial: cada período con su duración y lo que anotaste.
Con unos ciclos anotados, Meneia estima cuándo te toca de nuevo, con un rango de días posibles que se ajusta a vos.

TU CICLO
• En qué día del ciclo estás y cuándo te viene, de un vistazo.
• Calendario con tus días, los más probables y los posibles.
• Si pasan los días estimados, lo ves como período pendiente. Si tus ciclos son irregulares, te lo dice claro y podés ajustar el margen.

SÍNTOMAS
• Dolor, cuerpo y ánimo, en pocos toques.
• "Tus síntomas": qué se repite ciclo a ciclo y en qué días.

HISTORIAL
• Todos tus períodos con su duración, editables cuando quieras.
• Lo que se repite en tus últimos ciclos.

TAMBIÉN
• Salud: tus consultas, un aviso para el próximo control y preguntas para llevar.
• Buscar embarazo (solo mayores de 18): días fértiles estimados y registro de tests.
• Si quedás embarazada, podés registrarlo: Meneia pausa las fechas del ciclo y guarda tu historial.
• Familia: anotá los días de tus hijas desde tu celular y recibí un aviso antes. Ellas no necesitan la app.
• Ayuda dentro de la app, con primeros pasos que podés saltear.

PRIVACIDAD
• Tus registros quedan en este celular. Sin cuenta obligatoria.
• Bloqueo con PIN o huella.
• Avisos con texto neutro: nunca nombran el período ni a nadie.
• Copia de seguridad opcional: en un archivo, o en la nube cifrada con una contraseña que solo sabés vos.

GRATIS CON ANUNCIOS
Todas las funciones son gratis. Los anuncios no son personalizados y nunca reciben tus datos de salud.

Las fechas son estimaciones según tus ciclos anteriores. Meneia no es un método anticonceptivo ni reemplaza la consulta médica.
```

**Capturas con texto** (1080×1920, en `store-assets/android/con-texto/`, en este orden):

| # | Archivo | Título | Subtítulo |
| --- | --- | --- | --- |
| 1 | `1-hoy.png` | Tu ciclo de un vistazo | En qué día estás y cuándo te viene, con un rango que se ajusta a vos |
| 2 | `2-calendario.png` | Todo el mes en un calendario | Tus días, los más probables y los posibles |
| 3 | `3-sintomas.png` | Anotá cómo te sentís | Y mirá qué síntomas se repiten ciclo a ciclo |
| 4 | `4-historial.png` | Tu historial, ordenado | Cada período con su duración y lo que anotaste. Lo editás cuando quieras |
| 5 | `5-familia.png` | Los ciclos de tus hijas | Anotá sus días desde tu celular y recibí un aviso antes |
| 6 | `6-perfil.png` | Tus datos, en tu celular | Sin cuenta obligatoria, con PIN y copia cifrada opcional |
| 7 | `7-embarazo.png` | Si quedás embarazada | Registralo y Meneia pausa las fechas del ciclo, sin perder tu historial |

Las capturas sin texto siguen en `store-assets/android/` (más `4b-historial.png`, nueva). Los datos que se ven son inventados.
