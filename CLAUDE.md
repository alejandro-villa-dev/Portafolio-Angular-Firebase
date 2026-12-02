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

## Los 4 proyectos nuevos: dónde está la fuente real

Si necesitas más detalle, descripción o verificar algo de estos proyectos, **el código fuente real
vive fuera de este repo** (no lo copies tal cual al portafolio, pero sí consúltalo para no inventar):

| Proyecto | Repo real | Notas |
|---|---|---|
| MediTiempo | `C:\proyectos persoales\MediTiempo` | Repo privado en GitHub. Capturas reales en `marca/capturas-play/telefono/`. Sitio público: https://meditiempo-abc78.web.app |
| DemLauncher | `C:\proyectos persoales\DemLauncher` | Repo privado. Sin publicar en Play Store, pero tiene demo web real en https://demlauncher.web.app/ (ya enlazada en `links.live` del proyecto). Capturas usadas = diseño de referencia oficial `docs/DemLauncher-diseno.html` (no es la app corriendo de verdad; no hay emulador Android en este entorno) |
| La Boutique de la Tichier | `C:\proyectos persoales\la boutique de la tichier` | Repo privado. Sitio público real: https://laboutiquedelatichier.web.app (cliente real, papelería en Guadalupe/Zacatecas, México) |
| Ledger TI | `C:\proyectos persoales\Django\Ledger-TI` | Repo privado (Django). Ver sección dedicada más abajo para el detalle completo de cómo se agregó (capturas, logo, seguridad de los datos de prueba). |

Los repos `alejandro-villa-dev/MediTiempo`, `DemLauncher`, `La-boutique-de-la-tichier` y `Ledger-TI`
están confirmados **privados** (404 en la API pública de GitHub) — no enlazar "Ver código" para
ninguno de los 4. **Corrección (2026-12-02, mismo día):** en un primer momento el usuario pidió dejar
la URL del repo de Ledger TI en `links.repository` de todas formas ("tienes el acceso directamente a
los archivos, así que no necesitas el repositorio más que la URL para dejarla en el proyecto"), pero
luego corrigió eso explícitamente: el repositorio es privado y por eso NO debe mostrarse el botón
"Ver Código Fuente" — la instrucción vigente es la segunda. `links.repository` de Ledger TI quedó
vacío (`links: {}`) y en su lugar se agregó `availabilityNote` (campo nuevo del modelo, ver
`project.model.ts`) con el mensaje real que el usuario pidió comunicar: que el sistema está en
desarrollo y busca terminarlo para venderlo. Se renderiza en una sección "Disponibilidad" del modal de
detalles (acento ámbar) cuando el proyecto no tiene ningún link público.

## Ledger TI: cómo se agregó al portafolio (2026-12-02)

Proyecto nuevo agregado a pedido explícito del usuario (quiere eventualmente venderlo). Entrada en
`project.model.ts` con `id: 'ledger-ti'`, `displayOrder: 3` (insertado justo después de
`demlauncher`; se renumeraron +1 TODOS los demás proyectos desde el 3 en adelante, incluyendo los de
`CREATIVE_PROJECTS` — `displayOrder` es un ranking global entre los 3 arrays, no por array, ver
`getFeaturedProjects()`/`getProjectsByArea()`). `status: 'in-development'` (correcto, no tocar sin que
el usuario confirme que ya se puede vender/desplegar).

**Capturas reales**: el sistema no tenía ninguna captura (`README.md` del repo real lo marcaba como
"Pendiente"). Se armaron levantando el servidor Django local de verdad (no mockups): se inició el
servicio `postgresql-x64-18` (estaba detenido, requirió que el usuario lo iniciera como administrador
— esta sesión no tiene permisos para `Start-Service`/`net start`), se creó un superusuario temporal
(`temp_screenshot`, luego renombrado a `Admin` para que se viera mejor en la barra de navegación,
**eliminado al terminar**) y se generó una sesión autenticada directamente en la base de datos
(`SessionStore` de Django) para saltarse el CAPTCHA del login al tomar las capturas del panel.
Capturas tomadas con Playwright (instalado solo en el scratchpad de la sesión, no es dependencia del
portafolio) contra `http://127.0.0.1:8000`.

**Cuidado con los datos de prueba al elegir qué capturar — ya filtrado, pero queda como advertencia
para una próxima tanda de capturas**: la base de datos de prueba de Ledger TI tiene nombres y fotos
puestos por el propio usuario como broma (`Trabajador` id=1 "El Perro Chocolo Chocolito", fotos
`demi.png`/`el_consejo.jpg` que el usuario borró del disco él mismo porque "estaban mal" — dejaban la
foto rota en la UI). Se reemplazaron esas 2 fotos por avatares genéricos (iniciales "EC"/"AV" sobre
fondo degradado azul, generados con Playwright, sin pretender ser fotos reales) para que no quede un
ícono de imagen rota. Más importante: **el `Trabajador` id=2 es el propio Alejandro Villa con su
teléfono real** (`+56920913551`, patrón real chileno, no un número de prueba) — nunca usar ese
registro para una captura pública. Para la ficha de trabajador/equipo que sí se usó en el portafolio
se eligió en cambio un trabajador del fixture de prueba real (`id_trabajador=4120`, "Matías Muñoz
Castillo", correo `prueba.matias.munoz@empresa-prueba.cl`, claramente marcado como ficticio) y su
equipo asociado (`id_equipo=4202`, "[PRUEBA] PC-0002"). Si se vuelve a necesitar capturas de este
sistema, repetir ese filtro: nunca un registro con datos reales de una persona real, y evitar nombres-
broma en primer plano.

**Logo/ícono**: el usuario subió assets de marca reales a `static/img/` del repo de Ledger TI
(`logo-ledger-ti.png` horizontal y `icono-ledger-ti.png` cuadrado, más favicons) — no son un ícono
genérico de Ionicons como se había planeado antes de que aparecieran estos archivos. Se copiaron a
`assets/images/` del portafolio y se **comprimieron con `sharp`** (pesaban 930 KB/1.2 MB originales,
quedaron en ~33 KB/46 KB) antes de usarlos — revisar siempre el peso de cualquier imagen que venga de
fuera del portafolio antes de copiarla tal cual. `images.thumbnail` usa el logo horizontal;
`images.logo` usa el ícono cuadrado — **ojo**: `images.logo` no se renderiza en ningún componente
todavía (es un campo del modelo sin UI, igual que `education.model.ts`), así que hoy no se ve en
ningún lado pese a estar seteado. Si el usuario pide verlo, hay que agregar esa UI (gap pendiente, no
asumir que ya existe).

**Tecnologías**: iconos siguiendo la convención ya establecida, no inventados — `Django` reusa
exactamente `code-slash-outline`/`#092E20` (mismo que su entrada en `skill.model.ts`), `Python` reusa
`logo-python`/`#3776AB`, `Bootstrap` reusa `apps-outline`/`#7952b3` (mismo que la entrada de
`demwolf-ia-music`). `PostgreSQL` (`server-outline`/`#336791`) y `PowerShell` (`terminal-outline`/
`#5391FE`) no tenían convención previa en este portafolio, elegidos por analogía.

**`aiCollaboration` queda sin completar a propósito** — no hay un relato confirmado por el usuario de
cómo usó IA específicamente en este proyecto (a diferencia de MediTiempo/DemLauncher/Boutique, que sí
lo tienen). No inventarlo; agregarlo solo si el usuario lo cuenta explícitamente.

## Galería de capturas en el modal de detalles (2026-12-02)

Al verificar visualmente las capturas de Ledger TI se encontró que `images.screenshots` (poblado con
datos reales en **todos** los proyectos del portafolio, no solo Ledger TI) nunca se renderizaba en
ningún lado — gap preexistente, análogo al de `images.logo`/`education.model.ts`. Como el usuario pidió
explícitamente "añadir algunas fotos", se construyó la UI que faltaba en
`projects-section.component.{html,scss,ts}`: una sección "Capturas de Pantalla" (grid de miniaturas)
dentro del modal de detalles de proyecto, entre "Stack Tecnológico" y "Enlaces del Proyecto", con un
lightbox a pantalla completa al hacer click en una miniatura. El estado se guarda como
`selectedScreenshotIndex: number | null` (no la URL) para poder navegar a la anterior/siguiente sin
cerrar el visor (`openScreenshot(i)`/`closeScreenshot()`/`nextScreenshot()`/`prevScreenshot()` en el
`.ts`, con flechas visibles en el lightbox cuando hay más de una captura y soporte de teclado
`ArrowLeft`/`ArrowRight`/`Escape`, siguiendo el mismo patrón de `cdr.detectChanges()` ya establecido
para componentes lazy-loaded). Esto beneficia a todos los proyectos con `screenshots` poblado, no solo
a Ledger TI.

**Dos problemas de integración con Ionic, ya resueltos — tenerlos en cuenta para cualquier overlay
nuevo dentro de un `ion-modal`:**
1. Un `position: fixed` con `inset:0` puesto **dentro** de un `ion-content`/`ion-modal` NO cubre la
   ventana real: el navegador lo reinterpreta como relativo al `.modal-wrapper` transformado por
   Ionic (confirmado con `getBoundingClientRect()`: devolvía un rectángulo del tamaño del modal, no
   del viewport). Si el elemento se saca fuera del `ion-modal` (como hermano a nivel de componente),
   sí cubre toda la pantalla — pero entonces rompe el punto 2.
2. Ionic cierra un `ion-modal` por "click afuera" con un listener en **fase de captura** que solo
   comprueba si `event.target` cae fuera del `.modal-wrapper` — no depende de z-index ni de hit-test
   real, así que ni `$event.stopPropagation()` en el handler de destino lo frena (la captura ya corrió
   antes de que el evento llegue al target). Un overlay hijo del modal que se cierre con click-afuera
   (como este lightbox) **tiene que vivir dentro del `ion-content` del modal**, no como hermano a nivel
   de página, o Ionic lo trata como "click afuera" y cierra el modal padre entero.
   **Conclusión aplicada**: el lightbox quedó dentro del `ion-content`, aceptando que cubra el área del
   modal (no la ventana completa) — es el comportamiento correcto de todas formas, y evita el cierre
   accidental. El botón de cerrar (×) no puede ir con `position:absolute` en la esquina superior del
   overlay: el `<ion-header>` del modal se renderiza en una capa aparte siempre por encima del
   `ion-content` y lo tapa/bloquea clicks (confirmado con Playwright: "ion-toolbar ... intercepts
   pointer events"). Se resolvió poniendo el botón en el flujo normal (flex-column, `align-self:
   flex-end`, justo encima de la imagen) en vez de posicionarlo absoluto.

**Navegación anterior/siguiente del lightbox (mismo día, pedido explícito del usuario):** el estado
pasó de `selectedScreenshot: string` a `selectedScreenshotIndex: number | null` para poder calcular
la imagen anterior/siguiente (`prevScreenshot()`/`nextScreenshot()`, circular con `%`), con flechas
visibles solo si hay más de una captura y soporte de teclado (`ArrowLeft`/`ArrowRight`, y `Escape`
ahora cierra primero el lightbox si está abierto, no el modal completo). **Gotcha encontrada**: las
flechas puestas en el flujo normal junto a la imagen (flex-row) desbordaban el ancho limitado del
`ion-modal` (~600px) cuando la imagen era ancha, y el click en la flecha izquierda caía fuera del
`.modal-wrapper`, sobre el backdrop del propio `ion-modal` — mismo síntoma que el punto 2 de arriba,
pero por overflow de layout, no por anidación. Se resolvió sacando las flechas del flujo y anclándolas
con `position: absolute` a los bordes del `.screenshot-lightbox` (que es `position: fixed`, por lo que
ya es containing block), en vez de dejarlas empujando el ancho junto a la imagen.

## Contraste de colores de marca en modo oscuro (2026-12-02)

El usuario reportó (captura real) que los tags de tecnología de la card (`.tech-tag`) se veían con el
texto/ícono casi invisible en dark mode — colores de marca muy oscuros como Django (`#092E20`) quedan
sin contraste sobre el fondo oscuro de `var(--ion-background-color-secondary)`. Esto afectaba a
**cualquier** tecnología con color de marca oscuro en cualquier proyecto, no solo a Django/Ledger TI.
Solución: en vez de `[style.color]="tech.color"` inline (que no se puede sobreescribir fácil desde
CSS), se pasa el color como custom property `[style.--tech-color]="tech.color"` y el SCSS define
`color: var(--tech-color)` con un override `color-mix(in srgb, var(--tech-color) 55%, white)` dentro
de `:host-context(.dark-theme) &` (la clase de dark mode vive en `<body>`/`<html>`, ver
`theme.service.ts`). Se aplicó igual a `.modal-tech-icon` y al borde de `.modal-tech-item` (antes
`[style.border-color]` inline, ahora también vía `--tech-color`). En modo claro no cambia nada.

## Tamaño del modal de detalles en desktop (2026-12-02)

El usuario reportó que en PC el modal de "DETALLES" de un proyecto se veía muy chico (un card
centrado de ancho fijo ~600px con mucho espacio vacío alrededor y scroll interno apretado), mientras
que en mobile Ionic ya lo mostraba ocupando toda la pantalla (correcto, no tocar ese caso). Causa: sin
breakpoints ni CSS custom properties, Ionic usa un tamaño de "card" de escritorio fijo y chico por
defecto. Solución: clase `project-detail-modal` en el `<ion-modal>` + `@media (min-width: 768px)` en
el SCSS del componente seteando `--width: 90vw; --max-width: 960px; --height: 88vh; --max-height:
900px; --border-radius: 16px`. Como son custom properties, atraviesan el shadow DOM de Ionic sin
necesitar `::part()` ni `::ng-deep`. Por debajo de 768px no se aplica nada, así que el comportamiento
mobile (ya correcto) queda intacto.

## Conversión de imágenes a WebP (2026-12-02)

A pedido explícito del usuario ("convertir las imágenes en un formato más liviano"), las 7 imágenes de
Ledger TI (5 capturas + logo + ícono) se convirtieron de PNG a WebP con `sharp` (`quality: 82`):
~1.3 MB combinados bajaron a ~230 KB, sin pérdida de calidad perceptible (verificado visualmente,
incluido el CAPTCHA del login que sigue legible). Se actualizaron las 7 referencias en
`project.model.ts` y se eliminaron los PNG originales del repo. **El resto de imágenes del portafolio
(anteriores a esta sesión) siguen en PNG/JPG — no se tocaron porque no fue lo pedido; si el usuario
quiere extender la conversión a todo el sitio, hay que pedirlo explícitamente** (es un cambio de mayor
alcance, no asumir que aplica a todo el portafolio por extensión).

## Sección "Arquitectura y diferenciación de mercado" (2026-12-02)

A pedido explícito del usuario (quería que los proyectos mostraran "la arquitectura implementada",
"por qué usar estas tecnologías en dichos proyectos", "qué intentan cumplir" y "por qué no son una app
más del mercado"), se agregó el campo opcional `architectureNote?: { title: string; points: string[] }`
al modelo `Project` (mismo patrón que `aiCollaboration`), relleno en los 4 proyectos nuevos: Ledger TI,
MediTiempo, DemLauncher y La Boutique de la Tichier. Se renderiza en el modal de detalles entre "Stack
Tecnológico" y "Capturas de Pantalla", con acento teal (`#0D9488`) propio para distinguirlo del morado
de IA y el ámbar de disponibilidad.

**Antes de escribir el contenido se preguntó explícitamente al usuario el alcance** (a qué proyectos
aplicar, y si investigar competidores reales por internet o que él los diera) — confirmó los 4
proyectos y que investigara yo. La comparación con cada "alternativa de mercado" se basa en
características **verificadas por búsqueda web** (no inventadas): GLPI/Snipe-IT para Ledger TI (GLPI
hace inventario+mesa de ayuda ITIL y exige más conocimiento técnico para mantenerlo, según análisis de
proveedores del rubro; Snipe-IT es más simple pero enfocado en licencias/activos, no en localización
física), Medisafe/MyTherapy para MediTiempo (ambas con modelo freemium que suele pedir cuenta/nube
incluso para uso básico), launchers estilo Windows (Computer Launcher Pro, Launcher 10, Square Home)
para DemLauncher (la mayoría solo cambian la apariencia sin monitoreo real de recursos), y
Tiendanube/catálogos de WhatsApp Business para La Boutique de la Tichier (Tiendanube cobra mensualidad
desde ~$149 MXN que crece con las ventas, pensada para checkout con pago en línea que este negocio no
usa). **Si se agrega un proyecto nuevo con este campo, repetir el mismo patrón: preguntar alcance,
investigar competidores reales antes de comparar, nunca inventar características de terceros.**

## Filtros de la sección Proyectos: rediseño mobile + fix de combinación vacía (2026-12-02)

El usuario reportó con 5 capturas (3 mobile, 2 desktop) que el doble filtro de Proyectos (categoría
grande: Todos/Profesionales/Académicos/Personales/Creativos, + área pequeña: Todos/Desarrollo/Datos/
Sistemas-Soporte) usaba demasiado espacio vertical en mobile al mostrarse siempre ambos niveles a la
vez, y que una combinación inválida (ej. "Proyectos Creativos" + "Datos") podía dejar el grid vacío
("Todavía no hay proyectos en esta combinación de filtros"). Pidió explícitamente: no tener ambos
niveles grandes+pequeños visibles a la vez, que el filtro de categoría (Todos/Personales/Académicos/
Profesionales) se mantenga, que el área aparezca solo "cuando se seleccione uno", y que nunca más
pueda quedar sin nada que mostrar.

Solución en `projects-section.component.ts`:
- Nuevo método `getVisibleAreaFilters()`: filtra `areaFilters` dejando solo las áreas que tienen al
  menos un proyecto **dentro de la categoría activa** (`'all'` siempre se incluye). Así un chip de
  área nunca lleva a 0 resultados — se descubrió con esto que los 2 WADs de DOOM tienen `areas: []`,
  pero el tercer proyecto `category: 'creative'` (DemWolf IA Music) sí tiene `areas: ['development']`,
  por lo que en "Proyectos Creativos" solo se muestra el chip "Desarrollo" (nunca "Datos"/"Soporte").
- Nuevo método `showAreaFilters()`: el filtro de área solo se renderiza si `activeFilter !== 'all'` Y
  `getVisibleAreaFilters().length > 1` (si solo quedara "Todos" disponible, no tiene sentido mostrar
  el filtro).
- `setActiveFilter()` ahora resetea `activeArea = 'all'` si el área activa deja de estar entre las
  visibles para la nueva categoría (evita heredar una combinación que quedaría vacía al cambiar de
  categoría).
- La lógica de filtrado real (`updateFilteredProjects()`) no cambió — el fix es sobre qué opciones se
  OFRECEN, no sobre cómo se cruzan.

Solución en `.html`: `.area-filters` ahora lleva `*ngIf="showAreaFilters()"` y su `*ngFor` recorre
`getVisibleAreaFilters()` en vez del array crudo `areaFilters`. El estado vacío (`.projects-empty-state`)
se dejó como red de seguridad (ya no debería dispararse nunca en la práctica, pero no se quitó).

Solución en `.scss` (solo mobile, `@media (max-width: 600px)`): `.filters-container` pasa de grid
apilado en 1 columna a `display:flex` con `overflow-x:auto` (scroll horizontal de chips), y
`.filter-button` pierde la descripción larga (`display:none` en `.filter-description`), reduce el
ícono a 32px y deja de estirarse a lo ancho (`flex: 0 0 auto`) — de 5 tarjetas apiladas (~450px de
alto) pasa a una sola fila compacta (~60px). En desktop NO se tocó el estilo de tarjeta grande (el
usuario no reportó problema de espacio ahí, solo el bug de combinación vacía).

Verificado con Playwright (`http-server -p 4321 -s` sobre el build de producción) en mobile (375px) y
desktop (1280px): categoría "Proyectos Creativos" nunca muestra "Datos"/"Soporte" y no da estado
vacío; "Proyectos Profesionales"/"Personales" sí muestran sus áreas reales (ej. "Profesionales" +
"Datos" → "Detección y Depuración de Registros Duplicados", con resultados).

**Corrección el mismo día, tras ver el sitio ya desplegado (2026-12-02, más tarde):** el primer
intento en mobile usaba scroll horizontal de una sola fila (`display:flex; overflow-x:auto`). El
usuario, viendo capturas reales del sitio en su celular, pidió explícitamente que fuera una cuadrícula
2x2 en vez de ese carrusel — "el tamaño que está actualmente está correcto" (el tamaño compacto de
cada chip no se tocó). Se cambió `.filters-container` en el media query `max-width: 600px` a
`display:grid; grid-template-columns: repeat(2, 1fr)` (hereda el `display:grid` base, solo cambia
`grid-template-columns`), y se quitaron `flex: 0 0 auto`/`white-space: nowrap` de `.filter-button`/
`.filter-label` (ya no aplican a un grid item de ancho fijo; sin quitarlos el texto de labels largos
como "Proyectos Profesionales" se habría desbordado de la celda). Con 5 filtros en 2 columnas, el
último ("Proyectos Creativos") queda solo en su propia fila — comportamiento esperado, igual que ya
pasaba en el grid de tarjetas grandes de desktop.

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
  hicieron 3 deploys exitosos ese día: tras `dd04def`, tras `161ae16` (íconos + enlace DemLauncher), y
  tras `bc3837f` (actualización completa Angular 18→21/Ionic 8→9 + fix de change detection). Cuatro
  deploys adicionales el 2026-12-02: tras `4e59608` (proyecto Ledger TI + galería de capturas/lightbox
  en el modal de detalles), tras `998304f` (navegación anterior/siguiente en el lightbox + corrección
  del enlace de Ledger TI: se quitó "Ver Código Fuente" porque el repo es privado), tras `0e67f46`
  (contraste de tags en dark mode, modal más grande en desktop, imágenes de Ledger TI a WebP, y la
  sección de arquitectura/diferenciación de mercado en los 4 proyectos nuevos), tras `2bd7d51`
  (rediseño de los filtros de Proyectos: compactos en mobile, y el filtro de área ya nunca puede
  producir una combinación sin resultados), y tras `20c6c0b` (el filtro de categoría en mobile pasó de
  scroll horizontal a grilla 2x2, pedido explícito tras ver el sitio ya desplegado en el celular real).
  El sitio en vivo está al día con ese último commit — verificar con `git log`/`git status` si hay
  cambios más nuevos sin
  desplegar antes de asumir que el sitio en vivo ya los tiene.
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
- `storage.rules`: cerrado por completo (`allow read, write: if false`) desde el 2026-11-24 — Storage
  no se usa en ningún lugar del código (sin `getStorage()`/`AngularFireStorage`, bucket vacío
  verificado). Si en el futuro se necesita Storage para algo real, escribir una regla específica para
  esa ruta, nunca reabrir lectura pública genérica.

## Auditoría de seguridad "pentest" del sitio en vivo (2026-11-24)

A pedido explícito del usuario ("ve cómo se podría hackear o vulnerar el sitio... y solucionalo"), se
hizo una revisión de caja negra contra el sitio y el proyecto de Firebase REALES (no solo lectura de
código), probando los endpoints públicos con `curl` sin autenticación. Resultado completo:

**Confirmado seguro (no tocar sin razón):**
- Las reglas de Firestore SÍ están desplegadas y funcionan en producción: un `GET` directo a
  `contact-messages` devuelve `403 PERMISSION_DENIED` (lectura bloqueada, como debe ser), y un `POST`
  con forma inválida también se rechaza. Verificado contra el proyecto real, no solo el archivo.
- El `apiKey` del cliente (público por diseño en cualquier app web de Firebase, no es un secreto) está
  **restringido por API a nivel de Google Cloud**: funciona contra Firestore pero devuelve
  `API_KEY_INVALID` contra Identity Toolkit (Auth), Firebase Installations y Maps Geocoding —
  alguien ya lo acotó bien, o es el comportamiento por defecto de proyectos Firebase recientes. Esto
  limita el daño si alguien copia la key del bundle público: no puede usarla para otras APIs de Google
  Cloud de este proyecto.
- No hay credenciales de servicio (`service-account`/`firebase-adminsdk`/`.pem`) en ningún lugar del
  repo, tracked o no. El repo de GitHub es público (`alejandro-villa-dev/Portafolio-Angular-Firebase`,
  confirmado vía API), y su historial completo también — se revisó con `git log --all --diff-filter=A`
  que el único PDF con RUT/datos legales completos (`titulo.pdf`) NUNCA se commiteó (se movió fuera del
  proyecto antes de llegar a git); los PDFs que sí están en el historial son los CVs, que son
  documentos pensados para ser públicos (ese es su propósito).
- No hay source maps en el build de producción (`sourceMap` solo está en la config `development` de
  `angular.json`, confirmado que `www/*.map` no existe).
- No hay usos riesgosos de `innerHTML`; el único `bypassSecurityTrustResourceUrl` (embeds de YouTube en
  `projects-section.component.ts`, método `getYouTubeEmbedUrl`) extrae solo el ID del video por regex y
  lo inserta en una URL fija de `youtube.com/embed/`, sin inyección posible aunque la entrada fuera
  hostil (y en la práctica viene de `project.model.ts`, no de un usuario).
- Cabeceras de seguridad confirmadas EN VIVO con `curl -I` contra el sitio real (no solo en
  `firebase.json`): `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`, más `Strict-Transport-Security` (HSTS, lo agrega Firebase Hosting
  automáticamente). HTTPS forzado.
- Solo Firestore está inicializado en `app.module.ts` (`provideFirebaseApp` + `provideFirestore`) — sin
  Auth, sin Storage, sin Functions, sin Analytics. Superficie de ataque mínima a propósito.

**Hallazgo real sin resolver — el único gap concreto encontrado:**
- **El honeypot + trampa de tiempo + cooldown del formulario de contacto son 100% del lado cliente.**
  Cualquiera que copie el `apiKey` público del bundle (trivial, siempre visible) puede llamar
  directamente al API REST de Firestore (`POST .../contact-messages` o `.../downloads` con un payload
  con la forma exacta que exigen las reglas) y saltarse las 3 protecciones anti-bot sin que el
  navegador ni el JS del sitio intervengan en ningún momento — las reglas de Firestore solo validan
  la FORMA de los datos, nunca el comportamiento. Esto ya estaba documentado como limitación conocida
  antes de esta sesión, pero esta auditoría lo confirmó **explotable de verdad** (se probó con `curl`
  contra el proyecto real, sin llegar a escribir un documento real para no ensuciar los datos del
  usuario). **La única solución real es Firebase App Check** (reCAPTCHA v3), que exige 2 pasos que
  solo el usuario puede hacer porque requieren acceso a la consola de Firebase/Google Cloud de su
  cuenta:
  1. En Firebase Console → App Check → registrar la app web con reCAPTCHA v3 (esto genera un "site
     key" nuevo).
  2. Activar "Enforce" para Cloud Firestore en esa misma sección (si no se activa el enforcement, el
     App Check no bloquea nada, solo lo reporta).
  Una vez el usuario tenga ese site key, agregar `provideAppCheck(() => initializeAppCheck(app, {
  provider: new ReCaptchaV3Provider('SITE_KEY'), isTokenAutoRefreshEnabled: true }))` en
  `app.module.ts` (mismo patrón que `provideFirestore`) es inmediato — no agregar ese código ANTES de
  tener un site key real: con una key inválida, el SDK intenta cargar el script de reCAPTCHA y falla
  en cada carga de página sin aportar ninguna protección real (el enforcement sigue apagado).
  **Actualización 2026-11-24: evaluado y descartado a propósito, no pendiente.** Para cuando se
  intentó configurar, Google ya había retirado reCAPTCHA Classic v3 de App Check (bloqueado de
  verdad, no solo la advertencia de "obsoleto" que ya existía antes) — la única opción que queda es
  "Fraud Defense" (antes reCAPTCHA Enterprise), que es un nivel de pago: gratis hasta 10,000
  verificaciones/mes, pero con un salto a un cargo plano de ~US$8 apenas se cruza ese límite (no es
  gradual). El usuario estableció una regla dura para este proyecto: **no activar ningún servicio de
  Firebase/Google Cloud que tenga cualquier posibilidad de generar cobro, salvo que sea
  estrictamente necesario** — y dado que Firebase documenta App Check como una capa opcional (pensada
  para datos sensibles o backend caro), no obligatoria cuando ya hay Reglas de Seguridad de Firestore
  cubriendo datos de bajo valor como este formulario, se decidió NO activarlo. El spam de bajo
  volumen al formulario de contacto queda como riesgo aceptado (molestia, no pérdida de datos ni
  costo) mientras no se revierta esa decisión explícitamente. Confirmado además que el proyecto
  volvió al **plan Spark** (gratis, sin tarjeta asociada) tras haber estado brevemente en Blaze
  durante esta evaluación — no volver a subir a Blaze sin necesidad real y explícita del usuario. Ver
  también la regla equivalente en la memoria externa (`feedback_evitar_costos_firebase`).
- **CSP (Content-Security-Policy): evaluado de nuevo esta sesión, sigue sin agregarse a propósito.**
  Angular CLI inyecta automáticamente en `www/index.html` un `<style>` inline grande (CSS crítico,
  optimización de rendimiento vía "Beasties") y un `<link ... onload="this.media='all'">` con un
  manejador de evento inline — ambos exigirían `'unsafe-inline'` en `style-src`/`script-src-attr` para
  no romper el sitio, lo cual anula buena parte del valor real de una CSP contra XSS. Para una CSP
  estricta de verdad habría que desactivar la opción `optimization.styles.inlineCritical` del build
  (`angular.json`), a costa de un primer pintado más lento — es un trade-off rendimiento/seguridad que
  el usuario debe decidir explícitamente, no algo para cambiar sin avisar.
- **Restricción por HTTP referrer del `apiKey`**: no se pudo verificar/configurar esta sesión porque la
  cuenta de `gcloud` autenticada en este equipo (`alejandro.villa.dev@gmail.com`) no tiene acceso IAM a
  este proyecto (mismo problema de cuentas que bloqueó el deploy de Firebase antes de que el usuario
  cambiara de cuenta) — confirmado con `gcloud services api-keys list` → `PERMISSION_DENIED`. Si el
  usuario quiere esto, debe o (a) autenticar `gcloud` con `alejandro.villa91@gmail.com` para que una
  sesión futura lo haga por CLI, o (b) entrar a Google Cloud Console → APIs & Services → Credentials →
  esa key → restringirla por referrer HTTP a `https://portafolio-alejandro-villa.web.app/*` y
  `https://portafolio-alejandro-villa.firebaseapp.com/*`. Nota: esto NO reemplaza App Check (un
  atacante puede falsificar el header `Referer` en una llamada directa a la API), pero sí sube el
  costo de reutilizar la key copiada del bundle en OTRO sitio.

## Vista previa al compartir el link (Open Graph) — resuelto 2026-11-25

El usuario reportó que al compartir el link del portafolio en redes sociales (Facebook) no aparecía
su foto de perfil. Causa: `og:image`/`twitter:image` en `index.html` y el `defaultImage` de
`seo.service.ts` apuntaban a `assets/images/placeholder.svg` (un ícono genérico de 510 bytes, no una
foto), cuando la foto real del Hero es `assets/images/placeholder.jpg` (nombre confuso pero es la
foto real de Alejandro). Además, Facebook y la mayoría de crawlers de redes sociales no renderizan
SVG como miniatura de enlace de todas formas. Corregidas las 3 referencias para usar `placeholder.jpg`
(commit `07f6710`, desplegado). Verificado con el Facebook Sharing Debugger (`developers.facebook.com/
tools/debug/` + "Volver a extraer") que la vista previa ya muestra la foto correctamente.

Queda una advertencia cosmética en ese debugger ("Faltan las siguientes propiedades obligatorias:
fb:app_id") — es intencional no agregarla: solo sirve para vincular los links compartidos a una app
de Facebook for Developers y ver métricas ahí, no afecta que la vista previa se vea bien (ya
confirmado que se ve perfecto sin ella), y crear una app de Facebook solo para silenciar esa
advertencia sería complejidad innecesaria para un portafolio personal.

## Memoria externa

El asistente que mantiene este archivo también guarda memoria propia (fuera de este repo) con más
detalle histórico sesión por sesión. Este archivo es el resumen que **sobrevive aunque cambie de
sesión o de herramienta** — mantenerlo corto y accionable, no un changelog completo.
