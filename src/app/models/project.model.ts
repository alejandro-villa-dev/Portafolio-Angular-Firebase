/**
 * ARCHIVO: src/app/models/project.model.ts
 * 
 * DESCRIPCIÓN:
 * Modelo de datos para los proyectos del portafolio de Alejandro Villa.
 * Define la estructura de proyectos profesionales, académicos y creativos
 * incluyendo información técnica, enlaces, capturas y descripciones detalladas.
 * ACTUALIZADO: Soporte completo para WADs de DOOM con videos y modales personalizados.
 */

/**
 * Interfaz principal para proyectos del portafolio
 * Cubre proyectos profesionales, académicos y creativos (WADs)
 */
export interface Project {
  /** ID único del proyecto */
  id: string;
  
  /** Nombre del proyecto */
  title: string;
  
  /** Descripción corta para cards */
  shortDescription: string;
  
  /** Descripción detallada del proyecto */
  fullDescription: string;
  
  /** Categoría del proyecto (origen: profesional/académico/personal/creativo) */
  category: ProjectCategory;

  /**
   * Área(s) profesional(es) que demuestra el proyecto (Desarrollo/Datos/Soporte).
   * Es independiente de `category`: un proyecto puede pertenecer a varias áreas
   * a la vez (ej: el SRM es Desarrollo y también Datos por su QA/validación de datos).
   * Se usa para el filtro "Desarrollo / Datos / Sistemas-Soporte" de la sección de Proyectos.
   */
  areas: ProjectArea[];

  /** Tipo específico del proyecto */
  type: ProjectType;
  
  /** Stack tecnológico utilizado */
  technologies: Technology[];
  
  /** URLs y enlaces relacionados */
  links: ProjectLinks;
  
  /** Imágenes del proyecto */
  images: ProjectImages;
  
  /** Fechas del proyecto */
  dates: ProjectDates;
  
  /** Rol desempeñado en el proyecto */
  role: string;
  
  /** Cliente o organización */
  client?: string;
  
  /** Estado del proyecto */
  status: ProjectStatus;
  
  /** Logros y resultados específicos */
  achievements: string[];
  
  /** Desafíos técnicos enfrentados */
  challenges: string[];
  
  /** Destacar en portafolio */
  featured: boolean;
  
  /** Orden de visualización */
  displayOrder: number;
  
  /** URL de video de YouTube (para WADs) */
  videoUrl?: string;
  
  /** Indica si el WAD está disponible para descarga */
  wadAvailable?: boolean;
  
  /** Imagen de fondo para modal personalizado */
  modalBackgroundImage?: string;
  
  /** Motor de juego requerido (ej: Zandronum) */
  engineRequired?: string;
  
  /** Juego base requerido (ej: DOOM II) */
  requiredGame?: string;
  
  /** Características especiales del proyecto */
  features?: string[];
  
  /** Instrucciones de instalación */
  installInstructions?: string[];

  /**
   * Cómo se usó IA (Claude) en este proyecto específicamente, más allá de un
   * genérico "hecho con IA". El objetivo es mostrar el proceso real: qué
   * problema/necesidad identifiqué yo, qué decisión tomé, y en qué parte
   * usé IA como apoyo (investigación, implementación, revisión) — nunca
   * "le pedí a la IA que hiciera todo el proyecto".
   */
  aiCollaboration?: {
    /** Título corto del enfoque (ej: "Cómo optimizamos el consumo de recursos") */
    title: string;
    /** Puntos concretos del proceso, en primera persona */
    points: string[];
  };

  /**
   * Nota de disponibilidad para proyectos sin enlaces públicos (repo privado sin
   * publicar, sin demo en vivo, etc.). Se muestra en el modal de detalles en vez
   * de la sección "Enlaces del Proyecto" cuando no hay ningún link disponible.
   * Pensada para comunicar intención real (ej: "busco terminarlo y venderlo"),
   * nunca para rellenar un hueco con texto genérico.
   */
  availabilityNote?: string;

  /**
   * Arquitectura implementada, por qué se eligió cada tecnología para ESTE
   * proyecto en particular, y en qué se diferencia de alternativas reales ya
   * existentes en el mercado (no "somos mejores" genérico: comparación honesta
   * basada en características verificables de esas alternativas). Se usa solo
   * cuando hay información real que respalde cada punto — nunca para rellenar.
   */
  architectureNote?: {
    /** Título corto (ej: "Arquitectura y por qué no es una app más del mercado") */
    title: string;
    /** Puntos concretos: arquitectura, justificación técnica y diferenciación */
    points: string[];
  };
}

/**
 * Categorías principales de proyectos (origen del proyecto)
 */
export type ProjectCategory = 'professional' | 'academic' | 'creative' | 'personal';

/**
 * Áreas profesionales que un proyecto puede demostrar (independiente de `category`).
 * Usadas para el filtro "Todos / Desarrollo / Datos / Sistemas-Soporte".
 */
export type ProjectArea = 'development' | 'data' | 'support';

/**
 * Tipos específicos de proyectos
 */
export type ProjectType = 
  | 'web-application' 
  | 'mobile-app' 
  | 'system-modernization'
  | 'process-analysis'
  | 'academic-project'
  | 'game-mod'
  | 'tool-development';

/**
 * Estado actual del proyecto
 */
export type ProjectStatus = 'completed' | 'in-production' | 'maintenance' | 'archived' | 'in-development';

/**
 * Interfaz para tecnologías utilizadas
 */
export interface Technology {
  /** Nombre de la tecnología */
  name: string;
  
  /** Versión específica utilizada */
  version?: string;
  
  /** Categoría de la tecnología */
  category: TechCategory;
  
  /** Icono o imagen representativa */
  icon?: string;
  
  /** Color asociado para UI */
  color?: string;
}

/**
 * Categorías de tecnologías
 */
export type TechCategory = 
  | 'frontend' 
  | 'backend' 
  | 'database' 
  | 'cloud' 
  | 'tools' 
  | 'mobile'
  | 'game-engine';

/**
 * Enlaces relacionados al proyecto
 */
export interface ProjectLinks {
  /** URL del proyecto en vivo */
  live?: string;
  
  /** Repositorio de código (si es público) */
  repository?: string;
  
  /** Enlace a demo o presentación */
  demo?: string;
  
  /** Documentación del proyecto */
  documentation?: string;
  
  /** Archivo descargable (para WADs) */
  download?: string;
  
  /** Video explicativo */
  video?: string;
  
  /** Caso de estudio detallado */
  caseStudy?: string;
}

/**
 * Imágenes del proyecto
 */
export interface ProjectImages {
  /** Imagen principal/thumbnail */
  thumbnail: string;
  
  /** Capturas de pantalla adicionales */
  screenshots: string[];
  
  /** Logo del proyecto */
  logo?: string;
  
  /** Imagen de arquitectura/diagrama */
  architecture?: string;
}

/**
 * Fechas relevantes del proyecto
 */
export interface ProjectDates {
  /** Fecha de inicio */
  startDate: Date;
  
  /** Fecha de finalización */
  endDate?: Date;
  
  /** Fecha de lanzamiento/producción */
  launchDate?: Date;
  
  /** Última actualización */
  lastUpdate?: Date;
}

/**
 * Datos específicos de proyectos profesionales reales de Alejandro
 * Basado en la información del prompt
 */
export const ALEJANDRO_PROJECTS: Project[] = [
  {
    id: 'srm-portal-superacion',
    title: 'Sistema SRM - Portal Superación de la Pobreza',
    shortDescription: 'Modernización completa de sistema legacy crítico con Angular, Ionic y Firebase',
    fullDescription: 'Coordinación técnica y análisis de procesos para reemplazo de sistema on-premise con fallas constantes. Implementación de arquitectura moderna en la nube con eliminación total de caídas del sistema. Incluyó formularios, validaciones, navegación, gestión de postulaciones/documentos, QA funcional y reglas de negocio.',
    category: 'professional',
    areas: ['development'],
    type: 'system-modernization',
    technologies: [
      { name: 'Angular', version: '18', category: 'frontend', icon: 'logo-angular', color: '#dd0031' },
      { name: 'Ionic', version: '8', category: 'mobile', icon: 'phone-portrait-outline', color: '#3880ff' },
      { name: 'Firebase', version: '11', category: 'cloud', icon: 'flame-outline', color: '#ffca28' },
      { name: 'TypeScript', version: '5.4', category: 'frontend', icon: 'code-slash-outline', color: '#3178c6' }
    ],
    links: {
      live: 'https://portal-superacionpobreza.web.app/tesis-pais'
    },
    images: {
      thumbnail: 'assets/projects/srm-portal-thumb.jpg',
      screenshots: [
        'assets/projects/srm-portal-1.jpg',
        'assets/projects/srm-portal-2.jpg'
      ]
    },
    dates: {
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-01-01'),
      launchDate: new Date('2024-12-01')
    },
    role: 'Analista Desarrollador y Especialista en Infraestructura TI',
    client: 'Fundación Superación de la Pobreza',
    status: 'in-production',
    achievements: [
      'Sistema funcionando en producción sin caídas',
      'Eliminación completa de fallas del sistema legacy',
      'Modernización exitosa de infraestructura crítica',
      'Coordinación efectiva entre múltiples stakeholders'
    ],
    challenges: [
      'Migración de datos críticos sin downtime',
      'Coordinación con diferentes áreas organizacionales',
      'Análisis de procesos complejos existentes'
    ],
    featured: true,
    displayOrder: 4
  },
  {
    id: 'sistema-unidad-territorial',
    title: 'Sistema Unidad Territorial - Proyecto de Título',
    shortDescription: 'Proyecto académico de alta complejidad técnica con gestión integral de datos',
    fullDescription: 'Desarrollo completo de sistema para gestión territorial como proyecto de título de Ingeniería Informática. Implementación de arquitectura robusta con manejo avanzado de datos geoespaciales.',
    category: 'academic',
    areas: ['development'],
    type: 'web-application',
    technologies: [
      { name: 'Angular', category: 'frontend', icon: 'logo-angular', color: '#dd0031' },
      { name: 'Ionic', category: 'mobile', icon: 'phone-portrait-outline', color: '#3880ff' },
      { name: 'Firebase', category: 'cloud', icon: 'flame-outline', color: '#ffca28' },
      { name: 'Node.js', category: 'backend', icon: 'logo-nodejs', color: '#68a063' }
    ],
    links: {
      live: 'https://sistema-unidad-terrritorial.web.app/#/login'
    },
    images: {
      thumbnail: 'assets/projects/unidad-territorial-thumb.jpg',
      screenshots: [
        'assets/projects/unidad-territorial-1.jpg',
        'assets/projects/unidad-territorial-2.jpg'
      ]
    },
    dates: {
      startDate: new Date('2024-03-01'),
      endDate: new Date('2024-12-01')
    },
    role: 'Desarrollador y Analista Principal',
    client: 'DuocUC - Proyecto de Título',
    status: 'completed',
    achievements: [
      'Proyecto académico de máxima complejidad técnica',
      'Implementación exitosa de arquitectura escalable',
      'Integración de múltiples servicios de Firebase'
    ],
    challenges: [
      'Manejo de datos geoespaciales complejos',
      'Optimización de performance para grandes datasets',
      'Implementación de autenticación y autorización robusta'
    ],
    featured: true,
    displayOrder: 5
  },
  {
    id: 'deteccion-registros-duplicados',
    title: 'Detección y Depuración de Registros Duplicados',
    shortDescription: 'Caso real de limpieza de datos: SQL + Python sobre más de 30.000 registros previo al lanzamiento de un nuevo portal',
    fullDescription: 'Caso de validación y limpieza de datos realizado como parte de la preparación/migración de información hacia un nuevo portal. Sobre una base de más de 30.000 registros, se aplicaron consultas SQL y un script en Python para detectar cerca de 500 registros duplicados o inconsistentes, dejándolos identificados para su revisión y depuración antes de la puesta en marcha. No se exponen datos reales, nombres, RUT ni información interna: se presenta únicamente el caso conceptual y la metodología aplicada.',
    category: 'professional',
    areas: ['data'],
    type: 'process-analysis',
    technologies: [
      { name: 'SQL', category: 'database', icon: 'server-outline', color: '#336791' },
      { name: 'Python', category: 'backend', icon: 'logo-python', color: '#3776ab' },
      { name: 'Excel', category: 'tools', icon: 'grid-outline', color: '#217346' }
    ],
    links: {},
    images: {
      thumbnail: 'assets/projects/data-cleaning-thumb.jpg',
      screenshots: []
    },
    dates: {
      startDate: new Date('2024-06-01'),
      endDate: new Date('2024-09-01')
    },
    role: 'Analista de Datos',
    client: 'Fundación Superación de la Pobreza',
    status: 'completed',
    achievements: [
      'Más de 30.000 registros analizados como parte de la preparación de datos para el nuevo portal',
      'Cerca de 500 registros duplicados detectados y dejados listos para validación y depuración',
      'Metodología reutilizable combinando consultas SQL y un script de Python para el mismo tipo de problema'
    ],
    challenges: [
      'Detectar duplicados e inconsistencias sin un identificador único confiable en todos los registros',
      'Procesar un volumen considerable de datos sin herramientas de limpieza automatizada previamente disponibles',
      'Documentar el proceso para que fuera repetible antes del lanzamiento del portal'
    ],
    featured: true,
    displayOrder: 6
  }
];

/**
 * Proyectos personales de Alejandro Villa, desarrollados por cuenta propia
 * (fuera de un contexto laboral o académico) y publicados en su GitHub.
 * Datos técnicos verificados directamente desde los repositorios reales.
 */
export const PERSONAL_PROJECTS: Project[] = [
  {
    id: 'la-boutique-de-la-tichier',
    title: 'La Boutique de la Tichier - Tienda en Línea',
    shortDescription: 'Catálogo web en vivo para una papelería kawaii en México, con panel de administración separado por seguridad',
    fullDescription: 'Catálogo web de una tienda de papelería y accesorios kawaii (Guadalupe y Zacatecas, México), desarrollado de forma independiente para una conocida. Las clientas arman su pedido y lo envían por WhatsApp; la entrega es en persona. El proyecto tiene tres partes separadas a propósito: la tienda pública (HTML/CSS/JS puro, sin servidor ni base de datos), un panel de administración que solo corre en la computadora de la vendedora (127.0.0.1, nunca accesible desde internet) y una app Android del mismo panel para administrar desde el celular. Cada una funciona de forma independiente pero sincronizada a través de un bucket privado de Google Cloud Storage.',
    category: 'personal',
    areas: ['development', 'support'],
    type: 'web-application',
    technologies: [
      { name: 'HTML5', category: 'frontend', icon: 'logo-html5', color: '#e34f26' },
      { name: 'CSS3', category: 'frontend', icon: 'logo-css3', color: '#264de4' },
      { name: 'JavaScript', category: 'frontend', icon: 'logo-javascript', color: '#f7df1e' },
      { name: 'Node.js', category: 'backend', icon: 'logo-nodejs', color: '#68a063' },
      { name: 'Firebase', category: 'cloud', icon: 'flame-outline', color: '#ffca28' },
      { name: 'Angular', category: 'frontend', icon: 'logo-angular', color: '#dd0031' },
      { name: 'Ionic', category: 'mobile', icon: 'phone-portrait-outline', color: '#3880ff' },
      { name: 'Capacitor', category: 'mobile', icon: 'hardware-chip-outline', color: '#119eff' }
    ],
    links: {
      live: 'https://laboutiquedelatichier.web.app'
    },
    images: {
      thumbnail: 'assets/images/boutique-tichier-desktop.png',
      screenshots: [
        'assets/images/boutique-tichier-mobile.png'
      ]
    },
    dates: {
      startDate: new Date('2026-11-10')
    },
    role: 'Desarrollador Full Stack (tienda pública + panel de administración + app móvil + funciones en la nube)',
    status: 'in-production',
    achievements: [
      'Tienda pública sin login, sin base de datos propia y sin servidor: no existe ninguna "puerta" de administración en internet que alguien pueda intentar vulnerar',
      'Panel de administración que solo escucha en 127.0.0.1 (ni siquiera es visible desde otro equipo en la misma red Wi-Fi), con token de sesión aleatorio y validación de origen contra CSRF y DNS rebinding',
      'Flujo de borrador: cada cambio del catálogo se revisa como "antes/después" antes de publicarlo, y "Publicar" revisa automáticamente que no se filtre ningún secreto antes de subir el sitio',
      'Fotos de productos convertidas automáticamente a WebP y limpiadas de metadatos EXIF/GPS en el servidor',
      'Instalador de Windows cifrado y firmado (ECDSA P-256), con su propio Node.js privado, que nunca modifica lo que el equipo de la vendedora ya tenía instalado',
      'Tope automático de gasto en la nube (Google Cloud) para que un error de código nunca genere una factura inesperada'
    ],
    challenges: [
      'Diseñar la arquitectura para que una vulnerabilidad en el panel (uso interno) nunca pudiera afectar la tienda pública, ni al revés',
      'Sincronizar el catálogo entre dos computadoras sin que una publicación pisara a la otra (se resolvió con fusión de tres vías y bloqueo de despliegue manual)',
      'Mantener el panel simple de usar para la vendedora (sin conocimientos técnicos) sin sacrificar ninguna de las validaciones de seguridad'
    ],
    aiCollaboration: {
      title: 'Cómo usé IA (Claude) en este proyecto',
      points: [
        'La decisión de separar la tienda, el panel y la app móvil en tres partes independientes fue mía, pensando primero en seguridad y privacidad: si la tienda pública no tiene login ni base de datos, no hay nada que alguien pueda "hackear" para cambiar precios o robar datos.',
        'Usé Claude para investigar e implementar las defensas concretas de esa decisión (validación de origen y Host contra CSRF/DNS rebinding, cifrado de credenciales con DPAPI, firma de código con manifiesto ECDSA), explicándole primero el modelo de amenazas que yo había definido.',
        'El incidente real de dos publicaciones pisándose entre sí (dos PCs subiendo cambios al mismo tiempo) lo diagnostiqué yo mismo revisando los registros; a partir de ahí usé IA para diseñar la fusión de tres vías y el bloqueo de despliegue manual que lo evitan.',
        'La revisión de seguridad final (anti-spam, cabeceras HTTP, sanitización de fotos) la hice como una auditoría dirigida: yo definí qué probar (igual que en una auditoría de seguridad real) y usé Claude para ejecutar y documentar cada prueba.'
      ]
    },
    architectureNote: {
      title: 'Arquitectura y por qué no es "una tienda online más"',
      points: [
        'Arquitectura de 3 partes con un solo propósito: que ninguna pueda comprometer a las otras. La tienda pública es HTML/CSS/JS estático (sin servidor propio ni base de datos que alguien pueda vulnerar); el panel de administración solo escucha en 127.0.0.1 de la computadora de la vendedora (nunca expuesto a internet, ni siquiera a la red Wi-Fi); la app Android es un cliente más del mismo panel. Las tres se sincronizan a través de un bucket privado de Google Cloud Storage, nunca entre sí de forma directa.',
        'Elegí HTML/CSS/JS puro para la tienda pública (en vez de un framework) a propósito: es el catálogo, no necesita estado ni interactividad compleja, y mientras menos código corra en el navegador de la clienta, menos superficie de ataque hay. Angular/Ionic/Capacitor sí tienen sentido en el panel y la app, donde hace falta manejar formularios, estado y una base de código compartida entre plataformas.',
        'Plataformas como Tiendanube o Shopify están pensadas para pago en línea y envío con logística propia, y cobran una mensualidad que crece con las ventas (Tiendanube: desde ~$149 MXN/mes en México, más comisiones según el plan). El negocio real de esta clienta es otro: pedidos por WhatsApp y entrega en persona en Guadalupe/Zacatecas, sin checkout ni pasarela de pago. Montar una de esas plataformas habría significado pagar mensualidades por funciones (carrito, pagos, envíos) que el negocio no usa.',
        'La alternativa más común para un negocio de este tamaño es un catálogo de WhatsApp Business directo (gratis, pero limitado a lo que Meta permite y sin panel de administración propio ni control total del diseño). Esta solución da a la vendedora un catálogo con su propia identidad visual (kawaii, no una plantilla genérica) y un panel que ella controla por completo, sin depender de que un tercero apruebe cada cambio.'
      ]
    },
    featured: true,
    displayOrder: 0
  },
  {
    id: 'meditiempo',
    title: 'MediTiempo - Recordatorio de Medicamentos',
    shortDescription: 'App Android de alarmas de medicamentos para toda la familia, pensada para no saltarse ni duplicar dosis. Próximamente en Google Play.',
    fullDescription: 'Aplicación móvil que calcula automáticamente todas las dosis de un tratamiento y hace sonar una alarma a pantalla completa en cada una, pensada para personas mayores, cuidadores y personas con dificultades para ver u oír. El problema central que resuelve no es solo "recordar": es evitar los dos errores reales de un tratamiento (saltarse una dosis o tomarla duplicada) incluso cuando la vida real se cruza — un atraso, un cambio de horario del celular o un viaje. Permite un perfil por cada persona (familiares o pacientes a cargo), calcula intervalos de 1 a 72 horas sin perder ni agregar dosis de más, y deja que la propia persona le diga a la app que se atrasó para que recalcule el resto del tratamiento, en vez de arriesgarse a una doble dosis. Los datos se guardan cifrados en el teléfono; la versión Pro suma informes en PDF para el médico, avisos de retiro de medicamentos en farmacia/consultorio y sincronización opcional entre 2 teléfonos vía Firebase. Desarrollo en curso como proyecto personal, sin publicidad.',
    category: 'personal',
    areas: ['development'],
    type: 'mobile-app',
    technologies: [
      { name: 'Angular', version: '22', category: 'frontend', icon: 'logo-angular', color: '#dd0031' },
      { name: 'Ionic', version: '9', category: 'mobile', icon: 'phone-portrait-outline', color: '#3880ff' },
      { name: 'Capacitor', category: 'mobile', icon: 'hardware-chip-outline', color: '#119eff' },
      { name: 'TypeScript', category: 'frontend', icon: 'code-slash-outline', color: '#3178c6' },
      { name: 'SQLite', category: 'database', icon: 'server-outline', color: '#003b57' },
      { name: 'Firebase', category: 'cloud', icon: 'flame-outline', color: '#ffca28' }
    ],
    links: {
      live: 'https://meditiempo-abc78.web.app'
    },
    images: {
      thumbnail: 'assets/images/meditiempo-alarma.png',
      screenshots: [
        'assets/images/meditiempo-inicio.png'
      ]
    },
    dates: {
      startDate: new Date('2026-09-24')
    },
    role: 'Desarrollador Full Stack (App Android + backend Firebase)',
    status: 'in-development',
    achievements: [
      'Alarma a pantalla completa que suena incluso con el teléfono bloqueado o reiniciado, y se adapta a fabricantes (Xiaomi, Huawei, Oppo, Vivo, entre otros) con restricciones propias sobre alarmas en segundo plano',
      'Cálculo exacto de dosis en intervalos de 1 a 72 horas, sin perder ni agregar dosis de más, usando tiempo real (UTC) para que un cambio de horario de verano o de zona horaria nunca adelante ni atrase la siguiente dosis',
      '"Recalcular por atraso": la persona indica cuánto se atrasó y la app rehace el resto del tratamiento en vez de sugerir dos dosis juntas; para medicamentos sensibles (insulina, anticoagulantes) activa un modo estricto que deriva la decisión al médico',
      'Datos cifrados en el teléfono, sin necesidad de cuenta ni de internet para la versión gratuita',
      'Accesibilidad real para adultos mayores y personas con baja visión o dificultad auditiva: asistente inicial de configuración, 4 tamaños de letra, temas para daltonismo y alto contraste, volumen y vibración reforzados',
      'Versión Pro: informe en PDF del tratamiento completo para el médico, y aviso de retiro de medicamentos en farmacia u hospital antes de que se terminen',
      'Sitio informativo propio ya publicado en Firebase Hosting, con los textos legales y de privacidad'
    ],
    challenges: [
      'Garantizar que la alarma suene de forma confiable en Android pese a las restricciones de ahorro de batería de distintos fabricantes',
      'Diseñar el cálculo de dosis para que nunca sugiera tomar dos juntas tras un atraso, con un modo "horario estricto" para medicamentos sensibles',
      'Que un cambio de horario (verano, zona horaria o reloj del teléfono) nunca desalinee la hora real de la siguiente dosis',
      'Sincronizar cambios entre 2 teléfonos en segundos (versión Pro) sin que dos cuidadores dupliquen una misma dosis'
    ],
    aiCollaboration: {
      title: 'Cómo usé IA (Claude) en este proyecto',
      points: [
        'El riesgo real que definí yo antes de escribir código: en una app de medicamentos, el peor error no es una alarma que no suena — es una dosis duplicada o un tratamiento que queda mal calculado tras un atraso. Ese fue el criterio que guió cada decisión de diseño.',
        'Usé Claude como asistente técnico para investigar cómo Android bloquea alarmas en segundo plano según el fabricante (Xiaomi, Huawei, Oppo...) y para redactar el código de cada caso, pero la lista de fabricantes a cubrir y el criterio de "nunca sugerir dos dosis juntas" los definí yo a partir de cómo se usa la app en la vida real.',
        'Para el cálculo de horarios, pedí explícitamente revisar el manejo de horario de verano y cambios de zona horaria con tiempo UTC en vez de horas locales — un error típico que yo ya conocía y que quería evitar desde el diseño, no descubrir después en producción.',
        'Las funciones de accesibilidad (tamaños de letra, temas para daltonismo, volumen reforzado) partieron de pensar primero en quién usa realmente la app — adultos mayores, cuidadores, personas con dificultad visual o auditiva — y usé IA para iterar rápido las variantes de cada tema, no para decidir cuáles hacían falta.',
        'Recién comencé formación de Anthropic sobre el uso profesional de Claude, para seguir afinando este criterio en vez de usar la IA a ciegas.'
      ]
    },
    architectureNote: {
      title: 'Arquitectura y por qué no es "una app de recordatorios más"',
      points: [
        'Angular/Ionic/Capacitor para tener una sola base de código entre la lógica de negocio (cálculo de dosis, accesibilidad) y la capa nativa Android que necesita la alarma; SQLite local para que el tratamiento exista y funcione sin depender de internet; Firebase solo como pieza opcional de la versión Pro (sincronización entre 2 teléfonos), nunca como requisito para usar la app.',
        'Apps conocidas de este rubro, como Medisafe o MyTherapy, resuelven bien el recordatorio pero están pensadas para el seguimiento general de un tratamiento (reposición de recetas, diario de salud, citas médicas) y en su modelo freemium suelen pedir cuenta o sincronización en la nube incluso para el uso básico. MediTiempo resuelve un problema más específico y, para mí, más crítico: que un atraso real nunca termine en una dosis duplicada o en un cálculo erróneo del resto del tratamiento — por eso existe el "recalcular por atraso" y el modo horario estricto para medicamentos sensibles.',
        'La versión gratuita funciona completa sin crear cuenta y con los datos cifrados solo en el teléfono: no hay telemetría ni backend propio de por medio para usarla. Eso es distinto del patrón típico de estas apps, donde la cuenta en la nube es parte del flujo inicial aunque el uso sea individual.',
        'La accesibilidad (tamaños de letra, temas para daltonismo y alto contraste, volumen y vibración reforzados, asistente inicial de configuración) no es un añadido de último momento: se pensó desde el diseño para quien realmente depende de no fallar una dosis — adultos mayores, cuidadores, personas con baja visión o dificultad auditiva — un público que las apps más genéricas de recordatorios no siempre priorizan.'
      ]
    },
    featured: true,
    displayOrder: 1
  },
  {
    id: 'demlauncher',
    title: 'DemLauncher - Launcher de Escritorio para Android',
    shortDescription: 'Launcher Android con estética de escritorio Windows, con monitoreo de recursos en vivo y modo de ahorro. En desarrollo activo.',
    fullDescription: 'Launcher para Android (reemplaza la pantalla de inicio) con un escritorio inspirado en Windows: menú inicio, barra de tareas, ventanas con minimizar/maximizar/cerrar, explorador de archivos propio y temas (incluyendo Windows 98, XP, macOS y Linux). Todo funciona sin root, sin cuentas y sin nube: los únicos datos salen del teléfono para consultar el clima. El desarrollo avanza por fases documentadas (actualmente en la fase 7 de 10), cada una con su propio alcance, límites técnicos y pruebas antes de pasar a la siguiente.',
    category: 'personal',
    areas: ['development'],
    type: 'mobile-app',
    technologies: [
      { name: 'Angular', version: '22', category: 'frontend', icon: 'logo-angular', color: '#dd0031' },
      { name: 'Ionic', version: '9', category: 'mobile', icon: 'phone-portrait-outline', color: '#3880ff' },
      { name: 'Capacitor', version: '8', category: 'mobile', icon: 'hardware-chip-outline', color: '#119eff' },
      { name: 'Kotlin', category: 'mobile', icon: 'logo-android', color: '#7f52ff' },
      { name: 'TypeScript', category: 'frontend', icon: 'code-slash-outline', color: '#3178c6' },
      { name: 'SQLite', category: 'database', icon: 'server-outline', color: '#003b57' }
    ],
    links: {
      live: 'https://demlauncher.web.app/'
    },
    images: {
      thumbnail: 'assets/images/demlauncher-home-dark.png',
      screenshots: [
        'assets/images/demlauncher-home-light.png',
        'assets/images/demlauncher-quick-settings.png'
      ]
    },
    dates: {
      startDate: new Date('2026-10-20')
    },
    role: 'Desarrollador Full Stack (interfaz Angular/Ionic + capa nativa Android en Kotlin)',
    status: 'in-development',
    achievements: [
      'Uso de recursos en vivo (RAM, GPU y CPU del propio launcher) con un botón de "boost" para liberar memoria al instante',
      'Temas visuales completos (claro, oscuro, Windows 98/XP, macOS, Linux) con efectos de vidrio translúcido y desenfoque, todos desactivables para equipos más limitados',
      'Ningún permiso se pide al instalar: cada uno se solicita solo cuando la persona activa la función que lo necesita',
      'Compatibilidad desde Android 7 hasta Android 16, con alternativa automática para equipos más antiguos en cada función moderna',
      'Datos siempre locales, cifrados con SQLCipher (AES-256) y claves en el Android Keystore: sin cuentas, sin telemetría, sin servidor propio'
    ],
    challenges: [
      'Un launcher reemplaza la pantalla de inicio y puede quedar "siempre corriendo": había que evitar que consumiera batería o RAM de más solo por estar activo',
      'Medir el consumo real (RAM/CPU/GPU) del propio launcher para poder mostrarlo en vivo y dar opciones reales de reducirlo, no solo una promesa de "launcher liviano"',
      'Lograr la estética de vidrio/desenfoque sin penalizar el rendimiento en equipos de gama baja, dejando cada efecto visual como opción desactivable',
      'Dar soporte desde Android 7 hasta las versiones más nuevas sin duplicar código, activando cada función según lo que el sistema realmente permite'
    ],
    aiCollaboration: {
      title: 'Cómo usé IA (Claude) en este proyecto',
      points: [
        'El problema de fondo lo identifiqué yo antes de escribir una sola línea: un launcher reemplaza la pantalla de inicio de Android, así que si no se diseña con cuidado, queda corriendo todo el tiempo y puede consumir más batería/RAM de la que un usuario esperaría de un launcher.',
        'A partir de ahí definí qué medir (RAM, CPU y GPU del propio launcher) y usé Claude para investigar las APIs de Android correctas para medirlo en tiempo real y para implementar el botón de "boost" que libera memoria — la métrica a mostrar la elegí yo, no la IA.',
        'Para no sacrificar la estética de escritorio (vidrio, desenfoque, temas clásicos), decidí que cada efecto visual debía ser opcional y desactivable por separado en vez de todo-o-nada; usé IA como apoyo para implementar esa capa de configuración de forma ordenada.',
        'El proyecto avanza en fases documentadas (alcance, límites y pruebas de cada una por escrito antes de programarla) precisamente para dirigir el trabajo con IA con contexto claro en cada fase, en vez de pedir cambios sueltos sin un plan.',
        'Recién comencé formación de Anthropic sobre el uso profesional de Claude, buscando aplicar ese criterio de forma cada vez más consciente.'
      ]
    },
    architectureNote: {
      title: 'Arquitectura y por qué no es "un launcher más"',
      points: [
        'Angular/Ionic para toda la interfaz de escritorio (menú inicio, barra de tareas, ventanas, explorador de archivos, temas) y Kotlin nativo para lo que Android solo expone a bajo nivel: reemplazar la pantalla de inicio, medir RAM/CPU/GPU en tiempo real y gestionar permisos. Separar ambas capas permite iterar rápido la interfaz sin tocar la parte nativa, y viceversa.',
        'La mayoría de los launchers que imitan un escritorio Windows (Computer Launcher Pro, Launcher 10, Square Home, entre otros) cambian la apariencia pero no dan control real sobre el consumo de recursos del propio launcher — ni siquiera lo muestran. DemLauncher mide en vivo cuánta RAM/CPU/GPU usa él mismo y da un botón de "boost" para liberar memoria al instante, en vez de solo prometer ser "liviano".',
        'Reemplazar la pantalla de inicio significa que el launcher puede quedar corriendo todo el tiempo; por eso cada efecto visual (vidrio, desenfoque, temas clásicos) es opcional y desactivable por separado, pensando primero en equipos de gama baja — no en que el modo "bonito" sea obligatorio.',
        'Sin cuentas, sin nube y sin telemetría: los datos quedan cifrados en el teléfono con SQLCipher (AES-256) y claves en el Android Keystore, y los únicos permisos pedidos son los que la función activa en ese momento realmente necesita — no todos de entrada al instalar, como suele pedir un launcher genérico.'
      ]
    },
    featured: true,
    displayOrder: 2
  },
  {
    id: 'ledger-ti',
    title: 'Ledger TI - Inventario y Localización de Activos',
    shortDescription: 'Sistema web (Django) para que soporte N2 ubique en segundos qué equipo tiene cada trabajador y dónde está, desde el celular. En desarrollo, pensado para ofrecerlo como producto.',
    fullDescription: 'Sistema de inventario TI pensado para organizaciones pequeñas/medianas (clínicas, colegios, municipalidades) que hoy no tienen ningún control centralizado de sus equipos. Resuelve un problema puntual y acotado a propósito: que un técnico de soporte N2 pueda consultar desde cualquier dispositivo, incluido el celular en terreno, qué trabajador tiene asignado cada equipo o impresora y su ubicación física exacta (sede → piso → departamento → puesto) — no intenta ser una mesa de ayuda completa ni un gestor de licenciamiento. Un agente opcional (script para Windows, sin dependencias) reporta solo el hardware/SO/software de cada equipo al encenderlo, instalarse y cada 8 horas, sin depender de Active Directory. El acceso está protegido con roles separados, CAPTCHA local, bloqueo automático por intentos fallidos en 3 niveles (cuenta/IP/sesión) y auditoría completa de accesos y cambios — construido así desde el inicio, no agregado después. Por ahora corre localmente sobre PostgreSQL mientras se termina de pulir; la arquitectura (Django + PostgreSQL, sin nada atado a un solo servidor) permite tanto una instalación local controlada por el propio cliente como una versión alojada en la nube, según lo que cada organización prefiera. Frente a alternativas ya instaladas como GLPI o Snipe-IT (ambas de código abierto y gratuitas, pero con un alcance mucho más amplio —mesa de ayuda, licenciamiento, CMDB completo— que vuelve su puesta en marcha más compleja para una organización pequeña sin equipo de TI dedicado), la idea de Ledger TI es ser deliberadamente más simple: resolver bien un solo problema (dónde está cada equipo y quién lo tiene) en vez de intentar cubrirlo todo. Falta por resolver antes de poder ofrecerlo como producto: que dar de baja a un trabajador desactive automáticamente su cuenta de acceso (hoy es manual, es el hallazgo de seguridad más importante pendiente), sincronización opcional con Active Directory, y definir cómo se vería el cobro por cantidad de dispositivos.',
    category: 'personal',
    areas: ['development', 'support', 'data'],
    type: 'web-application',
    technologies: [
      { name: 'Django', version: '6.0', category: 'backend', icon: 'code-slash-outline', color: '#092E20' },
      { name: 'Python', version: '3.10+', category: 'backend', icon: 'logo-python', color: '#3776AB' },
      { name: 'PostgreSQL', category: 'database', icon: 'server-outline', color: '#336791' },
      { name: 'Bootstrap', category: 'frontend', icon: 'apps-outline', color: '#7952b3' },
      { name: 'JavaScript', category: 'frontend', icon: 'logo-javascript', color: '#f7df1e' },
      { name: 'PowerShell', category: 'tools', icon: 'terminal-outline', color: '#5391FE' }
    ],
    links: {},
    availabilityNote: 'El repositorio es privado: este sistema todavía está en desarrollo y no está publicado. El objetivo es terminarlo y ofrecerlo como producto — si tu organización necesita algo así, hablemos.',
    images: {
      thumbnail: 'assets/images/ledger-ti-logo.webp',
      logo: 'assets/images/ledger-ti-icono.webp',
      screenshots: [
        'assets/images/ledger-ti-dashboard-general.webp',
        'assets/images/ledger-ti-dashboard-equipos.webp',
        'assets/images/ledger-ti-ficha-trabajador.webp',
        'assets/images/ledger-ti-ficha-equipo.webp',
        'assets/images/ledger-ti-login.webp'
      ]
    },
    dates: {
      startDate: new Date('2026-03-03')
    },
    role: 'Desarrollador Full Stack (backend Django + frontend Bootstrap/JS + agente de inventario en PowerShell)',
    status: 'in-development',
    achievements: [
      'Dashboards con KPIs y filtros combinables (Sede/Departamento/Piso/Estado) para Personal, Equipos e Impresoras, con exportación a CSV y Excel',
      'Agente de inventario automático (compilado como .exe) que reporta hardware, sistema operativo y software instalado sin cargar nada a mano, autenticado con un token propio por equipo separado del login humano',
      'Control de acceso por roles (Administrador TI / Trabajador TI) con bloqueo automático por intentos fallidos en 3 niveles a la vez (cuenta, IP y sesión) y auditoría completa de logins, bloqueos y cambios sobre cuentas',
      'Cadena de mando completa entre trabajadores (jefe directo sin límite de niveles) con reasignación automática de subordinados al dar de baja a un jefe',
      '100% ORM de Django (sin una sola consulta SQL armada a mano) y CSRF/autoescape activos en todo el sitio'
    ],
    challenges: [
      'Diseñar la auditoría y el control de acceso completos desde cero (no estaba contemplado en el plan original del proyecto) sin frenar el resto del desarrollo',
      'Que el agente de inventario reporte software/hardware de forma confiable sin depender de Active Directory, que muchas organizaciones pequeñas no tienen configurado',
      'Definir qué sí y qué no cubre el sistema a propósito (sin mesa de ayuda, sin licenciamiento, sin gestión de servidores) para mantenerlo simple de poner en marcha'
    ],
    architectureNote: {
      title: 'Arquitectura y por qué no es "un GLPI o Snipe-IT más"',
      points: [
        'Arquitectura clásica en capas con Django: el ORM modela trabajadores, equipos, impresoras y su jerarquía (sede → piso → departamento → puesto) sin una sola consulta SQL armada a mano; PostgreSQL maneja bien esas relaciones jerárquicas; el agente de inventario es un proceso aparte en PowerShell, autenticado con su propio token por equipo, separado del login humano para que nunca comparta privilegios con una cuenta de persona.',
        'Django se eligió por su ORM maduro y su capa de seguridad ya integrada (CSRF, autoescape) en vez de armar esas protecciones desde cero; PostgreSQL por ser gratuito, robusto y sin límite práctico de relaciones para una jerarquía de mando sin tope de niveles.',
        'GLPI hace dos trabajos a la vez (inventario + mesa de ayuda con buenas prácticas ITIL) y, según análisis de proveedores del rubro, exige más conocimiento técnico para instalar, hospedar y mantener. Snipe-IT es más simple y se enfoca en seguir licencias y activos a lo largo de su ciclo de vida, pero no en la pregunta que más le importa a un técnico de soporte en terreno: "¿dónde está físicamente este equipo ahora mismo y quién lo tiene?". Ledger TI existe para responder exactamente esa pregunta, sin forzar a una organización pequeña sin equipo de TI dedicado a instalar y mantener una mesa de ayuda completa que no necesita.'
      ]
    },
    featured: true,
    displayOrder: 3
  },
  {
    id: 'carrito-control',
    title: 'CarritoControl - App de Compras y Presupuesto',
    shortDescription: 'App Android nativa para organizar compras y controlar el presupuesto, 100% offline y sin cuentas de usuario',
    fullDescription: 'Aplicación móvil desarrollada con Angular, Ionic y Capacitor para gestionar listas de compras, controlar el presupuesto en tiempo real y llevar un registro de gastos. Funciona completamente offline, sin necesidad de crear una cuenta, con almacenamiento local y un enfoque centrado en la privacidad del usuario.',
    category: 'personal',
    areas: ['development'],
    type: 'mobile-app',
    technologies: [
      { name: 'Angular', version: '18', category: 'frontend', icon: 'logo-angular', color: '#dd0031' },
      { name: 'Ionic', version: '8', category: 'mobile', icon: 'phone-portrait-outline', color: '#3880ff' },
      { name: 'Capacitor', version: '7.4', category: 'mobile', icon: 'hardware-chip-outline', color: '#119eff' },
      { name: 'TypeScript', version: '5.4', category: 'frontend', icon: 'code-slash-outline', color: '#3178c6' },
      { name: 'Android (Java)', category: 'mobile', icon: 'logo-android', color: '#3ddc84' }
    ],
    links: {
      repository: 'https://github.com/alejandro-villa-dev/carrito'
    },
    images: {
      thumbnail: 'assets/images/carrito control.jpeg',
      screenshots: []
    },
    dates: {
      startDate: new Date('2025-06-20')
    },
    role: 'Desarrollador Full Stack (App Android)',
    status: 'maintenance',
    achievements: [
      'App funcional 100% offline, sin dependencia de backend ni cuentas de usuario',
      'Construcción y empaquetado de APK para instalación directa en Android',
      'Múltiples temas visuales, incluyendo opciones de accesibilidad para daltonismo'
    ],
    challenges: [
      'Integración de Capacitor con la capa nativa de Android (Java) para el build de producción',
      'Diseño de persistencia local robusta sin backend ni base de datos remota',
      'Definición de un modelo freemium simple (límite de listas y productos) sin sistema de cuentas'
    ],
    featured: true,
    displayOrder: 7
  },
  {
    id: 'ast-digital-formulario',
    title: 'AST Digital - Formulario Web',
    shortDescription: 'Formulario web desarrollado de forma independiente como favor a un conocido',
    fullDescription: 'Formulario web con validaciones e interfaz simple, desarrollado por cuenta propia (fuera de un contexto laboral o académico) a pedido de un conocido. Quedó alojado y disponible desde entonces.',
    category: 'personal',
    areas: ['development'],
    type: 'web-application',
    technologies: [
      { name: 'Angular', category: 'frontend', icon: 'logo-angular', color: '#dd0031' },
      { name: 'Ionic', category: 'mobile', icon: 'phone-portrait-outline', color: '#3880ff' }
    ],
    links: {
      live: 'https://ast-digital.web.app/'
    },
    images: {
      thumbnail: 'assets/projects/ast-digital-thumb.jpg',
      screenshots: [
        'assets/projects/ast-digital-1.jpg'
      ]
    },
    dates: {
      startDate: new Date('2024-06-01'),
      endDate: new Date('2024-08-01')
    },
    role: 'Desarrollador',
    status: 'completed',
    achievements: [
      'Formulario funcional con validaciones en tiempo real',
      'Interfaz simple y clara entregada en un plazo corto'
    ],
    challenges: [
      'Balancear simplicidad de uso con validaciones robustas en poco tiempo'
    ],
    featured: false,
    displayOrder: 8
  },
  {
    id: 'portafolio-personal',
    title: 'Este Portafolio (Angular + Ionic + Firebase)',
    shortDescription: 'Este sitio también es uno de mis proyectos: SPA responsive con Angular, Ionic y Firebase Hosting',
    fullDescription: 'El propio portafolio web, desarrollado como proyecto personal para presentar mi perfil profesional. Incluye diseño responsive, modo claro/oscuro, componentes reutilizables, routing con lazy loading por sección, integración con Firebase (Firestore y Hosting), SEO dinámico por sección y despliegue continuo en Firebase Hosting.',
    category: 'personal',
    areas: ['development'],
    type: 'web-application',
    technologies: [
      { name: 'Angular', version: '18', category: 'frontend', icon: 'logo-angular', color: '#dd0031' },
      { name: 'Ionic', version: '8', category: 'mobile', icon: 'phone-portrait-outline', color: '#3880ff' },
      { name: 'TypeScript', version: '5.4', category: 'frontend', icon: 'code-slash-outline', color: '#3178c6' },
      { name: 'Firebase', version: '11', category: 'cloud', icon: 'flame-outline', color: '#ffca28' },
      { name: 'Firestore', category: 'database', icon: 'flame-outline', color: '#ffa000' },
      { name: 'SCSS', category: 'frontend', icon: 'logo-sass', color: '#cc6699' }
    ],
    links: {
      live: 'https://portafolio-alejandro-villa.web.app',
      repository: 'https://github.com/alejandro-villa-dev/Portafolio-Angular-Firebase'
    },
    images: {
      thumbnail: 'assets/projects/portafolio-thumb.jpg',
      screenshots: []
    },
    dates: {
      startDate: new Date('2024-06-01')
    },
    role: 'Desarrollador Full Stack (Frontend + Firebase)',
    status: 'in-production',
    achievements: [
      'Sitio 100% responsive desplegado en Firebase Hosting',
      'Routing con lazy loading por sección y SEO dinámico (meta tags y structured data por página)',
      'Componentes reutilizables (header, footer, cards de CV) y modo claro/oscuro'
    ],
    challenges: [
      'Mantener la arquitectura modular y reutilizable a medida que crecen las secciones',
      'Configurar reglas de Firestore seguras para el formulario de contacto sin exponer datos'
    ],
    featured: true,
    displayOrder: 9
  }
];

/**
 * Datos de proyectos creativos: WADs para Doom + proyecto musical personal.
 * ACTUALIZADO: Incluye WAD de 11 niveles, proyecto experimental DOOM 3 y el sitio
 * web de DemWolf IA Music (proyecto musical personal, agrupado aquí por su naturaleza
 * creativa, no técnica/laboral).
 */
export const CREATIVE_PROJECTS: Project[] = [
  {
    id: 'waterdoom-11-levels',
    title: 'DOOM - WAD de 11 Niveles Completos',
    shortDescription: 'WAD completo para DOOM II con 11 niveles originales demostrando creatividad técnica',
    fullDescription: 'Desarrollo de modificación completa para DOOM II con 11 niveles únicos. Demuestra capacidad de pensamiento espacial, diseño de experiencias y resolución de problemas creativos bajo limitaciones técnicas.',
    category: 'creative',
    areas: [],
    type: 'game-mod',
    technologies: [
      { name: 'Doom Builder', category: 'tools', icon: 'map-outline', color: '#8b0000' },
      { name: 'SLADE', category: 'tools', icon: 'layers-outline', color: '#4169e1' },
      { name: 'Level Design', category: 'game-engine', icon: 'cube-outline', color: '#ff6347' }
    ],
    links: {
      download: 'assets/wads/Wad_para_DOOMII.wad',
      video: 'https://youtu.be/VzD9NT5F_Z0'
    },
    images: {
      thumbnail: 'assets/wads/wad_11niveles.png',
      screenshots: [
        'assets/projects/waterdoom-level-1.jpg',
        'assets/projects/waterdoom-level-2.jpg',
        'assets/projects/waterdoom-level-3.jpg'
      ]
    },
    dates: {
      startDate: new Date('2010-01-01'),
      endDate: new Date('2015-01-01')
    },
    role: 'Level Designer & Modder',
    status: 'completed',
    achievements: [
      '11 niveles completamente funcionales',
      'Diseño innovador de espacios y mecánicas',
      'Demostración de pensamiento sistemático aplicado',
      'Optimización para múltiples dificultades'
    ],
    challenges: [
      'Limitaciones técnicas del engine original de DOOM',
      'Optimización de performance en niveles complejos',
      'Balance entre dificultad y diversión',
      'Coherencia narrativa entre los 11 niveles'
    ],
    featured: true,
    displayOrder: 10,
    videoUrl: 'https://youtu.be/VzD9NT5F_Z0',
    wadAvailable: true,
    modalBackgroundImage: 'assets/wads/wad_11niveles.png',
    engineRequired: 'Zandronum',
    requiredGame: 'DOOM II',
    features: [
      '11 niveles completos y únicos',
      'Diseño original de espacios',
      'Optimizado para multijugador',
      'Compatible con diferentes dificultades'
    ],
    installInstructions: [
      'Descargar e instalar Zandronum desde zandronum.com',
      'Tener una copia legal de DOOM II',
      'Descargar el archivo Wad_para_DOOMII.wad',
      'Ejecutar Zandronum y cargar el WAD desde el menú'
    ]
  },
  {
    id: 'doom3-experimental-wad',
    title: 'Proyecto Experimental DOOM 3 - Luces y Sombras',
    shortDescription: 'Nivel experimental explorando técnicas avanzadas de iluminación inspiradas en DOOM 3',
    fullDescription: 'Proyecto experimental que explora las posibilidades de luces y sombras en el engine clásico de DOOM. Inspirado en las técnicas de iluminación de DOOM 3, demuestra capacidad de innovación dentro de limitaciones técnicas.',
    category: 'creative',
    areas: [],
    type: 'game-mod',
    technologies: [
      { name: 'Doom Builder', category: 'tools', icon: 'map-outline', color: '#8b0000' },
      { name: 'SLADE', category: 'tools', icon: 'layers-outline', color: '#4169e1' },
      { name: 'Advanced Lighting', category: 'game-engine', icon: 'bulb-outline', color: '#ff6347' }
    ],
    links: {
      video: 'https://youtu.be/5-E392uGTj8'
    },
    images: {
      thumbnail: 'assets/wads/wad_video.png',
      screenshots: [
        'assets/projects/doom3-experimental-1.jpg',
        'assets/projects/doom3-experimental-2.jpg'
      ]
    },
    dates: {
      startDate: new Date('2012-01-01'),
      endDate: new Date('2013-01-01')
    },
    role: 'Level Designer & Lighting Specialist',
    status: 'archived',
    achievements: [
      'Técnicas innovadoras de iluminación',
      'Simulación de efectos DOOM 3 en engine clásico',
      'Experimentación con nuevas mecánicas',
      'Documentación visual completa'
    ],
    challenges: [
      'Limitaciones del engine clásico para efectos modernos',
      'Simulación de luces dinámicas',
      'Optimización de efectos visuales',
      'Mantener jugabilidad fluida'
    ],
    featured: true,
    displayOrder: 11,
    videoUrl: 'https://youtu.be/5-E392uGTj8',
    wadAvailable: false,
    modalBackgroundImage: 'assets/wads/wad_video.png',
    engineRequired: 'GZDoom',
    requiredGame: 'DOOM II',
    features: [
      'Efectos avanzados de iluminación',
      'Técnicas experimentales de sombras',
      'Atmósfera inspirada en DOOM 3',
      'Innovación en engine clásico'
    ]
  },
  {
    id: 'demwolf-ia-music',
    title: 'DemWolf IA Music - Sitio Web Personal',
    shortDescription: 'Sitio web para presentar mi proyecto musical personal, desplegado en GitHub Pages',
    fullDescription: 'Sitio web desarrollado con HTML, CSS y JavaScript puro (sin frameworks) para presentar DemWolf, mi proyecto musical personal, con reproductores de Spotify embebidos y acceso centralizado a distintas plataformas de streaming. Usado aquí también como demostración de desarrollo web puro y despliegue con GitHub Pages, más allá del contenido musical en sí.',
    category: 'creative',
    areas: ['development'],
    type: 'web-application',
    technologies: [
      { name: 'HTML5', category: 'frontend', icon: 'logo-html5', color: '#e34f26' },
      { name: 'CSS3', category: 'frontend', icon: 'logo-css3', color: '#264de4' },
      { name: 'JavaScript', category: 'frontend', icon: 'logo-javascript', color: '#f7df1e' },
      { name: 'Bootstrap', version: '5.3', category: 'frontend', icon: 'apps-outline', color: '#7952b3' }
    ],
    links: {
      live: 'https://alejandro-villa-dev.github.io/DemWolfIAMusic/',
      repository: 'https://github.com/alejandro-villa-dev/DemWolfIAMusic'
    },
    images: {
      thumbnail: 'assets/images/DemWolf.jpg',
      screenshots: []
    },
    dates: {
      startDate: new Date('2026-04-09')
    },
    role: 'Desarrollador Web Frontend',
    status: 'in-production',
    achievements: [
      'Sitio 100% responsive (móvil, tablet y escritorio) publicado en GitHub Pages',
      'Integración de reproductores embebidos de Spotify para dos proyectos musicales distintos',
      'Centralización de accesos a plataformas de streaming (Spotify, Apple Music, Deezer, YouTube, TikTok)'
    ],
    challenges: [
      'Maquetación y diseño visual completo con HTML/CSS/JS puro, sin frameworks de frontend',
      'Organización de contenido para dos identidades musicales distintas dentro de un mismo sitio',
      'Configuración y despliegue del sitio con GitHub Pages'
    ],
    featured: true,
    displayOrder: 12
  }
];

/**
 * Helper function para obtener proyectos por categoría
 */
export function getProjectsByCategory(category: ProjectCategory): Project[] {
  const allProjects = [...ALEJANDRO_PROJECTS, ...PERSONAL_PROJECTS, ...CREATIVE_PROJECTS];
  return allProjects.filter(project => project.category === category);
}

/**
 * Helper function para obtener proyectos por área profesional (Desarrollo/Datos/Soporte).
 * Un proyecto puede pertenecer a varias áreas a la vez (ver `Project.areas`).
 */
export function getProjectsByArea(area: ProjectArea): Project[] {
  const allProjects = [...ALEJANDRO_PROJECTS, ...PERSONAL_PROJECTS, ...CREATIVE_PROJECTS];
  return allProjects
    .filter(project => project.areas.includes(area))
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

/**
 * Helper function para obtener proyectos destacados
 */
export function getFeaturedProjects(): Project[] {
  const allProjects = [...ALEJANDRO_PROJECTS, ...PERSONAL_PROJECTS, ...CREATIVE_PROJECTS];
  return allProjects
    .filter(project => project.featured)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

/**
 * Helper function para obtener proyectos creativos (WADs)
 */
export function getCreativeProjects(): Project[] {
  return CREATIVE_PROJECTS.sort((a, b) => a.displayOrder - b.displayOrder);
}

/**
 * Helper function para obtener tecnologías únicas de todos los proyectos
 */
export function getAllTechnologies(): Technology[] {
  const allProjects = [...ALEJANDRO_PROJECTS, ...PERSONAL_PROJECTS, ...CREATIVE_PROJECTS];
  const techMap = new Map<string, Technology>();
  
  allProjects.forEach(project => {
    project.technologies.forEach(tech => {
      techMap.set(tech.name, tech);
    });
  });
  
  return Array.from(techMap.values());
}