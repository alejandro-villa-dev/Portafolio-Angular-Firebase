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
  (íconos de tecnologías + enlace de DemLauncher). El sitio en vivo está al día con esos dos commits —
  verificar con `git log`/`git status` si hay cambios más nuevos sin desplegar antes de asumir que el
  sitio en vivo ya los tiene.
- `src/environments/environment*.ts` están destrackeados de git (siguen en disco) pero el `apiKey`
  de Firebase nunca se rotó — pendiente de precaución, no bloqueante.
- `ng lint` tiene ~34 errores preexistentes (`@angular-eslint/prefer-inject`) por el desfase entre
  Angular 18 (core) y Angular CLI 20 — no corregir sin que el usuario pida esa migración.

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
