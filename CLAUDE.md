# CLAUDE.md — Contexto para trabajar en este portafolio

Este archivo es para cualquier sesión de Claude que trabaje en este repo (no solo la mía): documenta
reglas que **no son obvias leyendo el código** y decisiones ya tomadas, para no repetir trabajo ni
contradecir algo que el usuario (Alejandro) ya pidió explícitamente. Actualízalo cada vez que termines
un cambio importante — es la memoria persistente del proyecto, no solo del asistente.

## Reglas que no se negocian

- **Responder siempre en español.** Comentarios de código en español.
- **No inflar nada.** Nunca redondear hacia arriba ni inventar cifras, tecnologías, certificaciones o
  responsabilidades. Si un dato no está confirmado por el usuario o por los repos reales de sus
  proyectos, no se usa.
- **Años de experiencia: NO tocar sin que el usuario lo pida explícitamente.**
  - **5+ años** = experiencia profesional formal en TI (Hero, Footer, Sobre Mí, Experiencia).
  - **10+ años** = experiencia freelance/práctica reparando equipos (Sobre Mí, Experiencia "Técnico
    Independiente", página 404, skill "Reparación y mantención de equipos").
  - **~19 años / "cerca de 20 años"**: SOLO existe dentro de la narrativa personal de
    `about-section.component.ts` (`biography.earlyStart`/`practicalExperience`, cuenta desde los 15
    años en 2007) — nunca usar ese número como cifra de experiencia profesional.
  - El usuario confirmó (2026-11-24) que desde que se mudó a México siente su experiencia profesional
    **estancada** — no asumas que el tiempo transcurrido implica más años de experiencia. Estos
    números son fijos (hardcodeados), no calculados desde una fecha — y así deben seguir.
- **No inventar certificaciones ni cursos.** Si el usuario menciona que está haciendo un curso, usar
  exactamente el estado que él da (ej: "recién empezado", no "en curso avanzado").

## Posicionamiento actual (2026-11-24)

Identidad: **"Ingeniero Informático | Soporte de Aplicaciones · Desarrollo · Datos"** — 3 áreas
relacionadas de una misma trayectoria, con 3 CV distintos (Analista TI, Desarrollador Jr, Analista de
Datos/BI) en `src/assets/cv/`.

**Nuevo eje (pedido explícito del usuario, 2026-11-24): mostrar que sabe usar IA (Claude) de forma
profesional**, no "le pedí a la IA que me hiciera todo". El framing correcto es: él define el problema,
el contexto y los límites técnicos; usa Claude/agentes de IA para investigar, implementar y acelerar;
revisa cada resultado con su propio criterio. Esto vive en 3 lugares:
1. Bloque **"Cómo trabajo con IA"** en `about-section.component.html` (sección `.ai-approach-section`).
2. Campo opcional `Project.aiCollaboration` en `project.model.ts` — úsalo para contar el proceso real
   de un proyecto (qué decidió él vs. dónde usó IA), nunca un genérico "hecho con IA". Hoy solo lo
   tienen MediTiempo, DemLauncher y La Boutique de la Tichier.
3. Skill `ai-tools` en `skill.model.ts` ("Desarrollo Asistido por IA (Claude y agentes de IA)").

Está **recién empezando** formación de Anthropic sobre Claude (no lleva meses, no está avanzada) —
ver `education.model.ts` (`id: 'claude-ai-anthropic'`). Mantener ese tono de "recién iniciado" en
cualquier texto que lo mencione.

**Íconos de tecnologías (2026-11-24):** todas las `Technology` en `project.model.ts` (card-level
`.tech-tag` y el modal "Stack Tecnológico" `.modal-tech-item`) tienen ahora un campo `icon` (nombre de
Ionicon), renderizado en `projects-section.component.html`/`.scss`. Sigue la misma convención que
`BADGE_ICONS` en `hero-section.component.ts` y los `icon:` de `skill.model.ts` (`logo-angular`,
`flame-outline` para Firebase, `phone-portrait-outline` para Ionic, `code-slash-outline` para
TypeScript, etc.). Si se agrega una tecnología nueva a cualquier proyecto, hay que asignarle su
`icon` siguiendo esa misma convención — no dejarla sin ícono.

## Los 3 proyectos nuevos: dónde está la fuente real

Si necesitas más detalle, descripción o verificar algo de estos proyectos, **el código fuente real
vive fuera de este repo** (no lo copies tal cual al portafolio, pero sí consúltalo para no inventar):

| Proyecto | Repo real | Notas |
|---|---|---|
| MediTiempo | `C:\proyectos persoales\MediTiempo` | Repo privado en GitHub. Capturas reales en `marca/capturas-play/telefono/`. Sitio público: https://meditiempo-abc78.web.app |
| DemLauncher | `C:\proyectos persoales\DemLauncher` | Repo privado. Sin publicar en Play Store, pero tiene demo web real en https://demlauncher.web.app/ (ya enlazada en `links.live` del proyecto). Capturas usadas = diseño de referencia oficial `docs/DemLauncher-diseno.html` (no es la app corriendo de verdad; no hay emulador Android en este entorno) |
| La Boutique de la Tichier | `C:\proyectos persoales\la boutique de la tichier` | Repo privado. Sitio público real: https://laboutiquedelatichier.web.app (cliente real, papelería en Guadalupe/Zacatecas, México) |

Los 3 repos (`alejandro-villa-dev/MediTiempo`, `DemLauncher`, `La-boutique-de-la-tichier`) están
confirmados **privados** (404 en la API pública de GitHub) — no enlazar "Ver código" para ninguno.

## Gaps conocidos / deuda técnica

- **`education.model.ts` no se renderiza en ningún componente.** Tiene datos reales (título DuocUC,
  Python Full Stack, .NET, autoformación, y ahora el curso de Claude) pero no existe ninguna UI que
  los muestre. Si el usuario pide una sección "Formación" visible, hay que construir esa UI desde
  cero — hoy no existe.
- **El sitio en vivo (`portafolio-alejandro-villa.web.app`) puede estar desactualizado respecto al
  código de este repo** por el punto siguiente. Si el usuario reporta algo "raro" que ya está
  corregido en el código (ej: cifras que parecen auto-actualizarse), antes de asumir que hay un bug
  nuevo, verifica con `grep` si existe realmente en el código, y recuerda que puede estar viendo la
  versión vieja todavía en línea.
- **Despliegue a Firebase: ya resuelto (2026-11-24).** El usuario inició sesión en la Firebase CLI con
  la cuenta correcta (`alejandro.villa91@gmail.com`, con acceso a `portafolio-alejandro-villa`). Se
  hicieron 2 deploys exitosos ese mismo día: tras el commit `dd04def`, y luego tras el commit `161ae16`
  (íconos de tecnologías + enlace de DemLauncher). **La actualización de versiones (Angular 18→21,
  Ionic 8→9, fix de change detection) quedó en el working tree sin commit ni deploy** al cerrar esa
  ronda — verificar con `git log`/`git status` si hay cambios más nuevos sin desplegar antes de asumir
  que el sitio en vivo ya los tiene.
- `src/environments/environment*.ts` están destrackeados de git (siguen en disco) pero el `apiKey`
  de Firebase nunca se rotó — pendiente de precaución, no bloqueante.
- `ng lint` tiene ~162 hallazgos (no errores de build) de puro estilo/convención, NO bugs:
  `@angular-eslint/prefer-inject` (inyección por constructor en vez de `inject()`) y
  `@angular-eslint/template/prefer-control-flow` (plantillas con `*ngIf`/`*ngFor` en vez de la
  sintaxis `@if`/`@for` de Angular 17+, que ahora angular-eslint recomienda por defecto desde que las
  versiones de Angular/CLI/eslint quedaron alineadas — antes el desfase de versiones ocultaba parte de
  estos hallazgos). Es deuda de estilo pura; no corregir sin que el usuario pida esa migración (sería
  un cambio de patrón en TODO el código, no algo puntual).
- **El formulario de contacto está deshabilitado desde el primer commit del repo**
  (`contact-section.component.html`, `<div class="contact-form ..." *ngIf="false">`) — NO es un bug
  introducido en ninguna sesión posterior, verificado con `git log -S` hasta el commit inicial
  (`3d04d4d`, jul-2025). La sección de Contacto que SÍ se ve y funciona es la tarjeta de "Contacto
  Directo" (email/teléfono/WhatsApp/LinkedIn). Si el usuario pide reactivar el formulario, solo hay
  que quitar ese `*ngIf="false"` — la lógica de `onSubmit()` (validación, honeypot, cooldown, envío a
  Firestore) está completa y fue reforzada con `detectChanges()` en la sesión de actualización de
  versiones (ver más abajo), pero nunca se probó en vivo porque hoy es inalcanzable para un usuario
  real.

## Versiones de dependencias (actualizado 2026-11-24): Angular 18→21, Ionic 8→9

Se hizo una actualización completa a pedido explícito del usuario ("ver vulnerabilidades de las
versiones... y actualizarlo, solucionar vulnerabilidades"). Versiones actuales:

| Paquete | Antes | Ahora | Por qué no más arriba |
|---|---|---|---|
| `@angular/core` y resto de `@angular/*` | 18.0.0 | **21.2.26** | `@angular/fire` (ver abajo) no tiene versión estable para Angular 22 todavía (solo canary/rc) |
| `@angular/cli` / `@angular-devkit/build-angular` | 20.0.x | **21.2.31** | mismo motivo |
| `@angular/fire` | 18.0.0 | **21.0.0** | es el límite real: fija el techo de todo lo demás |
| `firebase` (SDK cliente) | 11.0.0 | **12.19.0** | `@angular/fire@21` exige `firebase: ^12.18.0` exacto, no 13.x |
| `@ionic/angular` | 8.6.3 | **9.0.13** | — |
| `typescript` | 5.4.0 | **5.9.3** | Angular 21 acepta hasta <6.1, pero `@angular-devkit/build-angular@21.2.31` fija `<6.0` — NO subir a 6.x mientras ese paquete no lo permita |
| `zone.js` | 0.14.0 | **0.16.3** | — |
| `@angular-eslint/*` | 20.x (desalineado) | **21.4.0** | fijado a la línea compatible con Angular 21, NO a la 22.x más nueva (angular-eslint 22 es para Angular 22) |
| `eslint` | 9.16.0 | **9.39.5** (NO 10.x) | ESLint 10 eliminó el soporte del `.eslintrc.json` legado que usa este proyecto (requiere flat config `eslint.config.js`) — migrar sería un cambio de infraestructura aparte, no pedido |
| `@capacitor/*` | 7.x | **8.x** (core 8.6.2) | Capacitor está en `package.json`/`capacitor.config.ts` pero **no se usa en ningún `.ts` de `src/app`** (ni carpetas `android`/`ios`) — es resabio del template de Ionic, bajo riesgo real |
| `ionicons` | 7.0.0 | **8.1.1** | — |

**`npm audit`: de 96 vulnerabilidades (6 críticas, 44 altas) a 29 (0 críticas, 5 altas, 24
moderadas).** Las 29 restantes son deuda aceptada, no arreglable sin riesgo mayor:
- Todas son de **herramientas de build/dev** (`@angular/cli`, `webpack-dev-server`, `sockjs`, `uuid`,
  `sigstore`, `pacote`, etc.) — nunca se empaquetan en `www/` (verificado con `grep` sobre el bundle
  final), solo corren en la máquina de quien compila/despliega.
- Las de `@grpc/grpc-js`/`@firebase/firestore` (altas) son del transporte gRPC de Firestore para
  **Node.js/servidor** — el navegador usa WebChannel, no gRPC. Verificado con `grep "grpc"` sobre
  `www/*.js`: la única coincidencia es el nombre de una opción de configuración
  (`grpcFlowControlWindow`), no el paquete real.
- La única forma de llegar a 0 sería saltar a Angular 22 + un `@angular/fire` en canary/rc — peor
  relación riesgo/beneficio que aceptar esta deuda (un paquete pre-release en producción).

**Bug crítico encontrado y corregido durante la actualización — leer antes de tocar cualquier
`ngOnInit`/callback async en un componente de ruta (`about`, `experience`, `projects`, `skills`,
`contact`, `404`):**

Con el nuevo builder de Angular 21 (esbuild/vite, incluso bajo el nombre de builder "browser"
heredado), los componentes que Angular instancia vía **lazy loading de rutas**
(`loadChildren: () => import(...)`) se crean **fuera de la zona de Angular** (confirmado con
`NgZone.isInAngularZone()` → `false` dentro de su propio `ngOnInit`). Esto es un límite conocido de
zone.js con el `import()` nativo de ES modules (el builder anterior, basado en webpack, no lo sufría
porque usaba su propia promesa interna, que sí quedaba parcheada). Consecuencia práctica: **cualquier
mutación de estado que ocurra en un `setTimeout`/`interval`/callback async dentro de esos componentes
nunca dispara un nuevo ciclo de detección de cambios automático** — la propiedad cambia en el objeto
TypeScript, pero el binding del template se queda congelado hasta que algo externo (un click en OTRO
componente, por ejemplo) fuerza un tick por otro motivo. Síntoma típico: una sección entera quedaba en
`opacity:0` para siempre (la animación de entrada con `[class.loaded]="animationsLoaded"` activada por
`setTimeout(…, 300)` nunca se reflejaba), o un modal (`<ion-modal [isOpen]="!!selectedProject">`)
nunca se abría pese a que `selectedProject` sí se seteaba correctamente.

`NgZone.run()` alrededor del código **no alcanza** (se probó y no resuelve nada, confirmado con
pruebas). **La única solución que funciona es llamar explícitamente a
`ChangeDetectorRef.detectChanges()` justo después de cada mutación de estado** que un binding del
template necesite reflejar — exactamente el patrón que una sesión anterior ya había aplicado (sin
saber la causa real) en `setActiveFilter()`/`setActiveArea()` de `projects-section.component.ts` y en
el `ngOnInit` de `skills-section.component.ts` para otro bug (el de doble-click). Se extendió ese
mismo patrón a:
- `about-section`, `experience-section`, `contact-section`, `page-not-found`: al activar
  `animationsLoaded = true` en el `setTimeout` de `ngOnInit`.
- `projects-section`: además de lo anterior, en `openProjectDetail()`, `openWADDetail()`,
  `closeProjectDetail()`, `closeWADDetail()` (el modal de detalles y el de WAD).
- `page-not-found`: también en el callback `next` del `interval(1000)` del countdown de redirección
  automática (si no, el número no bajaba visualmente aunque sí redirigía al terminar).
- `header.component.ts` (no es lazy, pero se vio afectado indirectamente): la suscripción a
  `router.events` mutaba `activeRoute` de forma síncrona y a veces colisionaba con un ciclo de
  detección de cambios ya en curso (`NG0100 ExpressionChangedAfterItHasBeenCheckedError`, solo visible
  en modo desarrollo); se corrigió difiriendo esa mutación con un `setTimeout()` sin delay.

**Regla para el futuro:** cualquier componente NUEVO de ruta (`loadChildren`) que mute una propiedad
ligada al template desde un `setTimeout`, `setInterval`, `Promise`/`async-await`, o una suscripción
RxJS, debe inyectar `ChangeDetectorRef` y llamar `this.cdr.detectChanges()` justo después de la
mutación. Los cambios de estado disparados por un `(click)` normal del propio template SÍ se reflejan
solos (confirmado con el modal de proyectos) — el problema es específicamente el código que se
ejecuta fuera del ciclo de eventos de Angular.

Verificado exhaustivamente con Playwright tras cada fix: entrada de las 6 secciones sin clicks extra,
modal de detalles de proyecto y modal de WAD (abrir con click real + cerrar con Escape), cambio de
vista en Skills, tema oscuro, vista móvil (375px) y la página 404 — todo visible y funcional. Dos
screenshots quedaron en el scratchpad de esa sesión, no en el repo.

## Seguridad (ya resuelto, no reabrir sin razón)

- `firestore.rules`: solo permite `create` validado en `contact-messages` y `downloads`, nunca
  `read`/`update`/`delete`, y nunca una colección sin declarar. No cambiar a `allow write: if true`
  para "arreglar" nada.
- Formulario de contacto tiene honeypot + trampa de tiempo mínimo (3s) + cooldown (30s) anti-spam.
- Firestore Security Rules no pueden hacer rate-limiting real — si aparece spam de verdad, la
  respuesta es Firebase App Check (consola de Firebase), no abrir las reglas.

## Memoria externa

El asistente que mantiene este archivo también guarda memoria propia (fuera de este repo) con más
detalle histórico sesión por sesión. Este archivo es el resumen que **sobrevive aunque cambie de
sesión o de herramienta** — mantenerlo corto y accionable, no un changelog completo.
