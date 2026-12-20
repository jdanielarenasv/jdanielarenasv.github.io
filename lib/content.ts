export type Locale = 'en' | 'es'

type T = Record<Locale, string>
type TList = Record<Locale, string[]>

export type Project = {
  slug: string
  name: string
  year: string
  cover: string
  gallery: string[]
  stack: string[]
  context: T
  tagline: T
  problem: T
  built: TList
  architecture: { label: string; note: T }[]
  results: { value: string; label: T }[]
}

export const site = {
  name: 'Daniel Arenas',
  email: 'jdaniel.arenas@gmail.com',
  github: 'https://github.com/jdanielarenasv',
  fiverr: 'https://www.fiverr.com/danielarenas675',
}

export const ui = {
  en: {
    nav: { work: 'Work', services: 'Services', experience: 'Experience', contact: 'Contact' },
    switchLang: 'Español',
    switchHref: '/es/',
    status: 'Available for freelance projects and full-time roles',
    photoAlt: 'Portrait of Daniel Arenas',
    role: 'Senior Full Stack & AI Engineer',
    heroTitle: 'I design and build AI systems and web products that run in production.',
    heroBody:
      'Senior full stack and AI engineer with 10+ years of experience. I build AI agents, MCP servers, WhatsApp assistants and the web and mobile apps around them, from architecture to deploy.',
    heroMeta: 'Based in Arequipa, Peru. Working remotely in GMT-5, in English and Spanish.',
    ctaWork: 'See my work',
    ctaHire: 'Hire me on Fiverr',
    ctaEmail: 'Email me',
    clientsTitle: 'Companies I have worked with',
    workTitle: 'Selected work',
    workIntro:
      'Most of this work lives in private repositories. Each case explains the problem, what I built, how it is designed and what it achieved.',
    readCase: 'Read the case study',
    servicesTitle: 'Services',
    servicesIntro: 'Fixed-scope packages on Fiverr. For larger projects, write to me and we define the scope together.',
    from: 'from',
    viewGig: 'View on Fiverr',
    ossTitle: 'Open source',
    ossLink: 'See it on GitHub',
    experienceTitle: 'Experience',
    contactTitle: 'Have a project or a role in mind?',
    contactBody: 'Tell me what you need. I reply within 24 hours, in writing.',
    footer: 'Built with Next.js and deployed on GitHub Pages.',
    back: 'All work',
    context: 'Context',
    year: 'Year',
    stack: 'Stack',
    problem: 'The problem',
    built: 'What I built',
    architecture: 'How it is designed',
    results: 'Results',
    gallery: 'Screens',
    next: 'Next case',
  },
  es: {
    nav: { work: 'Proyectos', services: 'Servicios', experience: 'Experiencia', contact: 'Contacto' },
    switchLang: 'English',
    switchHref: '/',
    status: 'Disponible para proyectos freelance y puestos full time',
    photoAlt: 'Retrato de Daniel Arenas',
    role: 'Ingeniero full stack senior y de IA',
    heroTitle: 'Diseño y construyo sistemas con IA y productos web que funcionan en producción.',
    heroBody:
      'Ingeniero full stack senior y de IA con más de 10 años de experiencia. Construyo agentes de IA, servidores MCP, asistentes de WhatsApp y las apps web y móviles que los rodean, desde la arquitectura hasta el despliegue.',
    heroMeta: 'Vivo en Arequipa, Perú. Trabajo remoto en GMT-5, en español e inglés.',
    ctaWork: 'Ver proyectos',
    ctaHire: 'Contratarme en Fiverr',
    ctaEmail: 'Escribirme',
    clientsTitle: 'Empresas con las que he trabajado',
    workTitle: 'Proyectos destacados',
    workIntro:
      'La mayoría de este trabajo está en repositorios privados. Cada caso explica el problema, qué construí, cómo está diseñado y qué logró.',
    readCase: 'Ver el caso completo',
    servicesTitle: 'Servicios',
    servicesIntro: 'Paquetes con alcance fijo en Fiverr. Para proyectos más grandes, escríbeme y definimos el alcance juntos.',
    from: 'desde',
    viewGig: 'Ver en Fiverr',
    ossTitle: 'Código abierto',
    ossLink: 'Ver en GitHub',
    experienceTitle: 'Experiencia',
    contactTitle: '¿Tienes un proyecto o un puesto en mente?',
    contactBody: 'Cuéntame qué necesitas. Respondo en menos de 24 horas, por escrito.',
    footer: 'Hecho con Next.js y publicado en GitHub Pages.',
    back: 'Todos los proyectos',
    context: 'Contexto',
    year: 'Año',
    stack: 'Tecnologías',
    problem: 'El problema',
    built: 'Qué construí',
    architecture: 'Cómo está diseñado',
    results: 'Resultados',
    gallery: 'Pantallas',
    next: 'Siguiente caso',
  },
} as const

export const clients: Record<Locale, string[]> = {
  en: ['Quantos', 'Cencosud', 'Apside', 'Culqi (JoyIT)', 'Intéligo SAB', 'Land Gorilla', 'Mexican Football Federation', 'Casaideas'],
  es: ['Quantos', 'Cencosud', 'Apside', 'Culqi (JoyIT)', 'Intéligo SAB', 'Land Gorilla', 'Federación Mexicana de Fútbol', 'Casaideas'],
}

export const projects: Project[] = [
  {
    slug: 'fiara',
    name: 'Fiara',
    year: '2026',
    cover: '/work/fiara-1.jpg',
    gallery: ['/work/fiara-1.jpg', '/work/fiara-2.jpg', '/work/fiara-3.jpg'],
    stack: ['React', 'Vite', 'TypeScript', 'Supabase', 'pg_cron', 'WhatsApp Cloud API', 'Whisper', 'Vitest'],
    context: { en: 'Client project for an independent credit advisor', es: 'Proyecto para una asesora de créditos independiente' },
    tagline: {
      en: 'A WhatsApp assistant that answers clients 24/7 and builds their credit file.',
      es: 'Un asistente de WhatsApp que atiende clientes 24/7 y arma su expediente de crédito.',
    },
    problem: {
      en: 'Clients wrote at any hour asking the same questions, and the advisor lost leads at night and spent hours chasing documents one by one.',
      es: 'Los clientes escribían a cualquier hora con las mismas preguntas. La asesora perdía clientes de noche y pasaba horas pidiendo documentos uno por uno.',
    },
    built: {
      en: [
        'A WhatsApp assistant that answers, pre-qualifies clients and builds their document checklist.',
        'Voice notes transcribed with Whisper; intent classified by AI with strict JSON.',
        'Automatic reminders, quiet hours, approval messages, birthdays and after-sale follow-ups.',
        'A PWA for the advisor with the pipeline, each client file and a simulator to test conversations.',
      ],
      es: [
        'Un asistente de WhatsApp que responde, precalifica clientes y arma su lista de documentos.',
        'Notas de voz transcritas con Whisper; la intención la clasifica la IA con JSON estricto.',
        'Recordatorios automáticos, horario de silencio, mensajes de aprobación, cumpleaños y seguimiento posventa.',
        'Una PWA para la asesora con su embudo, el expediente de cada cliente y un simulador para probar conversaciones.',
      ],
    },
    architecture: [
      { label: 'WhatsApp Cloud API', note: { en: 'Webhook receives messages and voice notes', es: 'El webhook recibe mensajes y notas de voz' } },
      { label: 'Edge Functions', note: { en: 'Pure state machine decides the next step', es: 'Una máquina de estados pura decide el siguiente paso' } },
      { label: 'AI + Whisper', note: { en: 'Transcribes audio, classifies intent as JSON', es: 'Transcribe audio y clasifica la intención en JSON' } },
      { label: 'Postgres + pg_cron', note: { en: 'Clients, files, scheduled follow-ups, RLS on every table', es: 'Clientes, expedientes, seguimientos programados, RLS en cada tabla' } },
      { label: 'Advisor PWA', note: { en: 'Passkey login, Web Push, editable templates', es: 'Login con passkey, Web Push, plantillas editables' } },
    ],
    results: [
      { value: '24/7', label: { en: 'clients get an answer, even at night', es: 'los clientes reciben respuesta, incluso de noche' } },
      { value: 'RLS', label: { en: 'on every table, ID data encrypted', es: 'en cada tabla, datos de identidad cifrados' } },
      { value: '0', label: { en: 'free-text AI replies: clients only read templates the advisor edits', es: 'respuestas libres de la IA: el cliente solo lee plantillas que edita la asesora' } },
    ],
  },
  {
    slug: 'recompra',
    name: 'Recompra',
    year: '2026',
    cover: '/work/recompra-1.jpg',
    gallery: ['/work/recompra-1.jpg', '/work/recompra-2.jpg', '/work/recompra-3.jpg'],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Row Level Security', 'Claude API', 'Vitest', 'Playwright'],
    context: { en: 'Proposal and live demo for Semiagro, a Peruvian seed distributor', es: 'Propuesta y demo en vivo para Semiagro, distribuidora peruana de semillas' },
    tagline: {
      en: 'Predicts when each client will buy again and drafts the WhatsApp follow-up.',
      es: 'Predice cuándo cada cliente volverá a comprar y redacta el mensaje de seguimiento por WhatsApp.',
    },
    problem: {
      en: 'The sales team had years of invoices but no way to know which farmer was about to need seeds again, so follow-ups depended on memory.',
      es: 'El equipo de ventas tenía años de facturas, pero no sabía qué productor estaba por necesitar semillas otra vez. El seguimiento dependía de la memoria.',
    },
    built: {
      en: [
        'Repurchase prediction per client, crop and campaign cycle from the invoice history.',
        'A daily list of who to contact and when, with a WhatsApp draft written by the Claude API.',
        'Invoice import from Excel and CSV.',
        'Access by role and valley enforced in the database with row-level security.',
      ],
      es: [
        'Predicción de recompra por cliente, cultivo y ciclo de campaña a partir del historial de facturas.',
        'Una lista diaria de a quién contactar y cuándo, con un borrador de WhatsApp escrito por la API de Claude.',
        'Importación de facturas desde Excel y CSV.',
        'Acceso por rol y valle, controlado en la base de datos con seguridad a nivel de fila.',
      ],
    },
    architecture: [
      { label: 'Excel / CSV import', note: { en: 'Validated with Zod', es: 'Validado con Zod' } },
      { label: 'Domain rules', note: { en: 'Pure TypeScript, fully tested', es: 'TypeScript puro, totalmente probado' } },
      { label: 'Supabase', note: { en: 'Postgres, Auth and RLS by role and valley', es: 'Postgres, Auth y RLS por rol y valle' } },
      { label: 'Claude API', note: { en: 'Drafts each follow-up, server-side only', es: 'Redacta cada seguimiento, solo desde el servidor' } },
      { label: 'Next.js PWA', note: { en: 'Deployed on Vercel with GitHub Actions CI', es: 'Desplegada en Vercel con CI en GitHub Actions' } },
    ],
    results: [
      { value: '566', label: { en: 'automated tests (Vitest, PGlite, Playwright)', es: 'pruebas automatizadas (Vitest, PGlite, Playwright)' } },
      { value: '1.6 s', label: { en: 'to draft a WhatsApp follow-up', es: 'para redactar un seguimiento por WhatsApp' } },
      { value: '470 ms', label: { en: 'dashboard load, 0 npm audit vulnerabilities', es: 'de carga del panel, 0 vulnerabilidades en npm audit' } },
    ],
  },
  {
    slug: 'minka',
    name: 'Minka',
    year: '2026',
    cover: '/work/minka-1.jpg',
    gallery: ['/work/minka-1.jpg', '/work/minka-2.jpg', '/work/minka-3.jpg', '/work/minka-4.jpg'],
    stack: ['Next.js 16', 'React Native', 'NestJS 11', 'PostgreSQL', 'TypeORM', 'Turborepo', 'Storybook', 'Docker', 'MCP'],
    context: { en: 'Multi-sport events platform', es: 'Plataforma de eventos multideporte' },
    tagline: {
      en: 'Web, mobile and API in one monorepo, with an MCP server so AI assistants can operate it.',
      es: 'Web, móvil y API en un solo monorepo, con un servidor MCP para que asistentes de IA la operen.',
    },
    problem: {
      en: 'Organizers ran sports events with spreadsheets and chats. The platform needed three apps that stay consistent, and a safe way for AI assistants to act on real data.',
      es: 'Los organizadores manejaban eventos deportivos con hojas de cálculo y chats. Se necesitaban tres apps coherentes entre sí y una forma segura de que asistentes de IA actúen sobre datos reales.',
    },
    built: {
      en: [
        'NestJS backend, Next.js web app and React Native mobile app in a Turborepo monorepo, using DDD and Clean Architecture.',
        'An MCP server that exposes the platform to AI assistants, with human confirmation before any action runs.',
        'A shared rules package and a Storybook design system with synced tokens and tests that fail if they drift.',
        'Custom authentication with hashed session tokens, roles and login attempt limits.',
      ],
      es: [
        'Backend en NestJS, web en Next.js y app móvil en React Native dentro de un monorepo Turborepo, con DDD y Clean Architecture.',
        'Un servidor MCP que expone la plataforma a asistentes de IA, con confirmación humana antes de ejecutar cualquier acción.',
        'Un paquete de reglas compartido y un sistema de diseño en Storybook con tokens sincronizados y pruebas que fallan si se desalinean.',
        'Autenticación propia con tokens de sesión hasheados, roles y límite de intentos.',
      ],
    },
    architecture: [
      { label: 'Next.js web', note: { en: 'Organizers and athletes', es: 'Organizadores y deportistas' } },
      { label: 'React Native app', note: { en: 'Same rules, same tokens', es: 'Mismas reglas, mismos tokens' } },
      { label: 'NestJS API', note: { en: 'REST, Swagger, strict validation', es: 'REST, Swagger, validación estricta' } },
      { label: 'MCP server', note: { en: 'AI assistants act only after a human confirms', es: 'La IA actúa solo después de que una persona confirma' } },
      { label: 'PostgreSQL', note: { en: 'TypeORM, Docker Compose deploy', es: 'TypeORM, despliegue con Docker Compose' } },
    ],
    results: [
      { value: '3', label: { en: 'apps kept consistent from one monorepo', es: 'apps coherentes desde un solo monorepo' } },
      { value: '1', label: { en: 'quality gate: lint, types, tests and build', es: 'control de calidad: lint, tipos, pruebas y build' } },
      { value: 'MCP', label: { en: 'with human-in-the-loop confirmation', es: 'con confirmación humana' } },
    ],
  },
  {
    slug: 'microcursos',
    name: 'Microcursos',
    year: '2026',
    cover: '/work/microcursos-1.jpg',
    gallery: ['/work/microcursos-1.jpg', '/work/microcursos-2.jpg', '/work/microcursos-3.jpg', '/work/microcursos-4.jpg'],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase', 'Claude API', 'Zod', 'Web Speech API', 'PWA'],
    context: { en: 'Proposal and working demo for Semiagro', es: 'Propuesta y demo funcional para Semiagro' },
    tagline: {
      en: 'Two-minute audio lessons for farmers, written by AI and approved by an agronomist.',
      es: 'Lecciones de dos minutos en audio para productores, escritas con IA y aprobadas por un agrónomo.',
    },
    problem: {
      en: 'The company had the technical knowledge, but it did not reach farmers at the right moment, in a format they can use while working in the field.',
      es: 'La empresa tenía el conocimiento técnico, pero no llegaba al productor en el momento justo ni en un formato que pueda usar mientras trabaja en el campo.',
    },
    built: {
      en: [
        'Lessons organized by crop and campaign stage that farmers listen to on their phone or receive by WhatsApp.',
        'Claude drafts each script as validated JSON, written to be heard: short sentences, no lists or symbols.',
        'An editorial panel where an agronomist reviews, returns with comments or publishes. No lesson is published without human approval.',
        'A light public site that works with poor signal, with no account needed.',
      ],
      es: [
        'Lecciones organizadas por cultivo y etapa de la campaña, que el productor escucha en el celular o recibe por WhatsApp.',
        'Claude redacta cada guion como JSON validado, pensado para escuchar: oraciones cortas, sin listas ni símbolos.',
        'Un panel editorial donde un agrónomo revisa, devuelve con comentarios o publica. Ninguna lección se publica sin aprobación humana.',
        'Un sitio público liviano que funciona con poca señal y no pide cuenta.',
      ],
    },
    architecture: [
      { label: 'Editor', note: { en: 'Chooses crop, stage and focus', es: 'Elige cultivo, etapa y enfoque' } },
      { label: 'Claude API', note: { en: 'Returns a script validated with Zod', es: 'Devuelve un guion validado con Zod' } },
      { label: 'Agronomist review', note: { en: 'Draft, in review, published, with versions', es: 'Borrador, en revisión, publicada, con versiones' } },
      { label: 'Supabase RLS', note: { en: 'Public reads only published lessons', es: 'El público solo lee lecciones publicadas' } },
      { label: 'Public PWA', note: { en: 'Audio in the browser, share by WhatsApp', es: 'Audio en el navegador, compartir por WhatsApp' } },
    ],
    results: [
      { value: '2 min', label: { en: 'per lesson, designed to be heard', es: 'por lección, pensada para escuchar' } },
      { value: '100%', label: { en: 'of lessons approved by a human before publishing', es: 'de las lecciones aprobadas por una persona antes de publicarse' } },
      { value: '11', label: { en: 'crops across five campaign stages', es: 'cultivos en cinco etapas de campaña' } },
    ],
  },
  {
    slug: 'peinia',
    name: 'Peinia',
    year: '2026',
    cover: '/work/peinia-1.jpg',
    gallery: ['/work/peinia-1.jpg', '/work/peinia-2.jpg', '/work/peinia-3.jpg', '/work/peinia-4.jpg'],
    stack: ['Flutter', 'Riverpod', 'go_router', 'Supabase', 'Next.js 16', 'Culqi', 'YouCam API', 'FCM'],
    context: { en: 'Product for hair salons in Peru', es: 'Producto para peluquerías en Perú' },
    tagline: {
      en: 'Two Flutter apps and a booking site with AI hair try-on and deposits.',
      es: 'Dos apps en Flutter y una web de reservas con prueba de looks con IA y abonos.',
    },
    problem: {
      en: 'Salons lost money to no-shows and clients were unsure about a new look before booking.',
      es: 'Los salones perdían dinero por clientes que no llegaban, y las clientas dudaban de un look nuevo antes de reservar.',
    },
    built: {
      en: [
        'A client app with AI virtual try-on on a selfie and booking.',
        'A timed pre-reservation that holds the slot while the client pays a deposit with Yape or card.',
        'A salon app with agenda, cash register with tips and commissions, receipts and push notifications.',
        'A Next.js booking website connected to the same backend.',
      ],
      es: [
        'Una app para clientas con prueba virtual de looks sobre una selfie y reservas.',
        'Una pre-reserva temporizada que guarda el turno mientras la clienta paga un abono con Yape o tarjeta.',
        'Una app para el salón con agenda, caja con propinas y comisiones, comprobantes y notificaciones.',
        'Una web de reservas en Next.js conectada al mismo backend.',
      ],
    },
    architecture: [
      { label: 'Client app', note: { en: 'Flutter, AI try-on', es: 'Flutter, prueba con IA' } },
      { label: 'Salon app', note: { en: 'Flutter, agenda and cash register', es: 'Flutter, agenda y caja' } },
      { label: 'Pre-reservation engine', note: { en: 'Postgres, tested for concurrency', es: 'Postgres, probado para concurrencia' } },
      { label: 'Edge Functions', note: { en: 'Payments with Culqi, every provider behind an interface', es: 'Pagos con Culqi, cada proveedor detrás de una interfaz' } },
      { label: 'Booking web', note: { en: 'Next.js', es: 'Next.js' } },
    ],
    results: [
      { value: '2', label: { en: 'Flutter apps plus a booking website', es: 'apps en Flutter más una web de reservas' } },
      { value: 'Deposit', label: { en: 'holds the slot and reduces no-shows', es: 'guarda el turno y reduce las inasistencias' } },
      { value: 'pgTAP', label: { en: 'tests for the booking engine', es: 'pruebas del motor de reservas' } },
    ],
  },
  {
    slug: 'aquain',
    name: 'AQUAIN',
    year: '2026',
    cover: '/work/aquain-1.jpg',
    gallery: ['/work/aquain-1.jpg', '/work/aquain-2.jpg'],
    stack: ['Flutter', 'Dart', 'Drift (SQLite)', 'Riverpod', 'go_router', 'local_auth', 'Codemagic'],
    context: { en: 'Client project for AQUAIN S.A.C., Arequipa', es: 'Proyecto para AQUAIN S.A.C., Arequipa' },
    tagline: {
      en: 'One phone runs two water businesses, 100% offline.',
      es: 'Un solo celular maneja dos negocios de agua, 100% sin internet.',
    },
    problem: {
      en: 'The owner tracked sales, debts and returnable bottles for two brands in notebooks, and needed it to work on the street without signal.',
      es: 'El dueño anotaba ventas, deudas y bidones retornables de dos marcas en cuadernos, y necesitaba que funcionara en la calle sin señal.',
    },
    built: {
      en: [
        'Two fully separate businesses in one app, each with its own clients, products, prices and reports.',
        'Sales with partial payment or credit, debts, returnable bottles and repurchase reminders.',
        'Reports with CSV export and WhatsApp templates.',
        'PIN with optional biometrics, and backup and restore to a file.',
      ],
      es: [
        'Dos negocios totalmente separados en una sola app, cada uno con sus clientes, productos, precios y reportes.',
        'Ventas con pago parcial o fiado, deudas, bidones retornables y recordatorios de recompra.',
        'Reportes con exportación a CSV y plantillas de WhatsApp.',
        'PIN con huella opcional, y respaldo y restauración en un archivo.',
      ],
    },
    architecture: [
      { label: 'Flutter app', note: { en: 'Android and iOS', es: 'Android e iOS' } },
      { label: 'Riverpod', note: { en: 'State per active business', es: 'Estado por negocio activo' } },
      { label: 'Drift (SQLite)', note: { en: 'All data on the phone', es: 'Todos los datos en el teléfono' } },
      { label: 'Local notifications', note: { en: 'Repurchase and filter reminders', es: 'Recordatorios de recompra y filtros' } },
    ],
    results: [
      { value: '2', label: { en: 'businesses, nothing mixed', es: 'negocios, nada se mezcla' } },
      { value: '100%', label: { en: 'offline, no server or account', es: 'sin internet, sin servidor ni cuenta' } },
      { value: 'PIN', label: { en: 'plus optional fingerprint or Face ID', es: 'más huella o Face ID opcional' } },
    ],
  },
  {
    slug: 'erase-otra-vez',
    name: 'Érase Otra Vez',
    year: '2026',
    cover: '/work/erase-1.jpg',
    gallery: ['/work/erase-1.jpg'],
    stack: ['Remotion', 'React', 'Python', 'FFmpeg', 'edge-tts', 'faster-whisper', 'YouTube Data API', 'Claude Code'],
    context: { en: 'Own project: automated video channel about Peru', es: 'Proyecto propio: canal de videos automatizado sobre Perú' },
    tagline: {
      en: 'A pipeline that writes, voices, animates and publishes daily Shorts.',
      es: 'Un pipeline que escribe, narra, anima y publica Shorts todos los días.',
    },
    problem: {
      en: 'Making a short animated video every day by hand takes hours. I wanted to see how far a code pipeline could take it.',
      es: 'Hacer a mano un video animado corto cada día toma horas. Quise ver hasta dónde podía llegar un pipeline hecho con código.',
    },
    built: {
      en: [
        'Topic selection based on the channel analytics.',
        'Script, voice, subtitles and animation generated from code with Remotion.',
        'Automatic publishing to YouTube and Facebook.',
      ],
      es: [
        'Elección de temas a partir de las analíticas del canal.',
        'Guion, voz, subtítulos y animación generados con código usando Remotion.',
        'Publicación automática en YouTube y Facebook.',
      ],
    },
    architecture: [
      { label: 'Analytics', note: { en: 'YouTube Analytics API picks topics', es: 'La API de YouTube Analytics elige temas' } },
      { label: 'Script + voice', note: { en: 'edge-tts and faster-whisper subtitles', es: 'edge-tts y subtítulos con faster-whisper' } },
      { label: 'Remotion', note: { en: 'React components rendered to video', es: 'Componentes React renderizados a video' } },
      { label: 'Publish', note: { en: 'YouTube and Facebook', es: 'YouTube y Facebook' } },
    ],
    results: [
      { value: '28,900', label: { en: 'YouTube Shorts views in 28 days', es: 'vistas de Shorts en YouTube en 28 días' } },
      { value: '21,000+', label: { en: 'views on Facebook', es: 'vistas en Facebook' } },
      { value: '44', label: { en: 'new YouTube subscribers', es: 'nuevos suscriptores en YouTube' } },
    ],
  },
]

export const openSource = [
  {
    name: 'whatsapp-ai-agent',
    url: 'https://github.com/jdanielarenasv/whatsapp-ai-agent',
    image: '/work/whatsapp-ai-agent.jpg',
    size: [1100, 698],
    imageAlt: { en: 'Example conversation with the WhatsApp agent and its tool calls', es: 'Conversación de ejemplo con el agente de WhatsApp y sus llamadas a herramientas' },
    body: {
      en: 'A WhatsApp assistant built with Claude. It answers customers, books real appointments against opening hours, understands voice notes and photos, and hands the chat to a person when it should.',
      es: 'Un asistente de WhatsApp hecho con Claude. Atiende clientes, agenda citas reales según el horario, entiende notas de voz y fotos, y pasa la conversación a una persona cuando corresponde.',
    },
    command: 'npm run chat',
  },
  {
    name: 'supabase-rls-mcp',
    url: 'https://github.com/jdanielarenasv/supabase-rls-mcp',
    image: '/work/supabase-rls-mcp.jpg',
    size: [1100, 704],
    imageAlt: { en: 'Diagram of Claude querying Supabase through the MCP server as a real user', es: 'Diagrama de Claude consultando Supabase a través del servidor MCP como un usuario real' },
    body: {
      en: 'An MCP server that lets Claude query production data in Supabase as a real user, so Row Level Security decides what the AI can see. Read-only by default, with allowlisted tables and an audit log.',
      es: 'Un servidor MCP que deja a Claude consultar datos de producción en Supabase como un usuario real, así el RLS decide qué puede ver la IA. Solo lectura por defecto, con tablas permitidas y registro de auditoría.',
    },
    command: 'npx github:jdanielarenasv/supabase-rls-mcp init',
  },
  {
    name: 'vibe-audit',
    url: 'https://github.com/jdanielarenasv/vibe-audit',
    image: '/work/vibe-audit.jpg',
    size: [1100, 900],
    imageAlt: { en: 'vibe-audit report in a terminal', es: 'Reporte de vibe-audit en una terminal' },
    body: {
      en: 'Finds the security holes AI coding tools leave in Lovable, Bolt, Supabase and Next.js apps: exposed keys, tables without Row Level Security, policies open to everyone and the Next.js middleware bypass.',
      es: 'Encuentra los huecos de seguridad que dejan las herramientas de IA en apps hechas con Lovable, Bolt, Supabase y Next.js: claves expuestas, tablas sin Row Level Security, políticas abiertas a todos y el bypass del middleware de Next.js.',
    },
    command: 'npx github:jdanielarenasv/vibe-audit ./my-app',
  },
]

export const services = [
  {
    price: 150,
    url: 'https://www.fiverr.com/danielarenas675/build-a-whatsapp-ai-chatbot-for-your-business',
    title: { en: 'WhatsApp AI chatbot for your business', es: 'Chatbot de WhatsApp con IA para tu negocio' },
    body: {
      en: 'Answers clients 24/7, qualifies leads, books appointments and follows up.',
      es: 'Atiende clientes 24/7, califica interesados, agenda citas y hace seguimiento.',
    },
  },
  {
    price: 30,
    url: 'https://www.fiverr.com/danielarenas675/fix-bugs-in-your-vibe-coded-react-or-nextjs-app',
    title: { en: 'Fix bugs in your vibe coded React or Next.js app', es: 'Corrijo bugs en tu app React o Next.js hecha con IA' },
    body: {
      en: 'Apps built with Lovable, Bolt, Cursor, v0 or Claude Code: errors, auth, Supabase and deploys.',
      es: 'Apps hechas con Lovable, Bolt, Cursor, v0 o Claude Code: errores, login, Supabase y despliegues.',
    },
  },
  {
    price: 250,
    url: 'https://www.fiverr.com/danielarenas675/build-a-fast-and-scalable-nextjs-web-app-with-react-and-typescript',
    title: { en: 'Next.js web app with React and TypeScript', es: 'App web en Next.js con React y TypeScript' },
    body: {
      en: 'Dashboards, internal tools and products with clean architecture and tests.',
      es: 'Paneles, herramientas internas y productos con arquitectura limpia y pruebas.',
    },
  },
  {
    price: 150,
    url: 'https://www.fiverr.com/danielarenas675/build-a-custom-mcp-server-to-connect-your-tools-and-data-to-claude',
    title: { en: 'Custom MCP server for Claude', es: 'Servidor MCP a medida para Claude' },
    body: {
      en: 'Connect your APIs, databases and internal tools to Claude and AI agents, safely.',
      es: 'Conecta tus APIs, bases de datos y herramientas internas a Claude y agentes de IA, de forma segura.',
    },
  },
]

export const experience = [
  {
    company: 'Quantos',
    period: '2026',
    role: { en: 'Software Architect / AI Engineering Lead', es: 'Arquitecto de software / Líder de ingeniería de IA' },
    body: {
      en: 'AI platform for oil industry documents and data. Agent harnesses, MCP tools, migration to React 19, Next.js 16, FastAPI, AWS and Terraform.',
      es: 'Plataforma de IA para documentos y datos de la industria petrolera. Agentes, herramientas MCP, migración a React 19, Next.js 16, FastAPI, AWS y Terraform.',
    },
  },
  {
    company: 'Cencosud',
    period: '2025 – 2026',
    role: { en: 'Senior Frontend Developer / Software Architect', es: 'Desarrollador frontend senior / Arquitecto de software' },
    body: {
      en: 'Enterprise retail platform with React 19, Next.js 15, DDD and Clean Architecture. Started through Coderio, continued with a direct contract.',
      es: 'Plataforma retail empresarial con React 19, Next.js 15, DDD y Clean Architecture. Empecé por Coderio y continué con contrato directo.',
    },
  },
  {
    company: 'Apside',
    period: '2023 – 2025',
    role: { en: 'Senior Full Stack Developer', es: 'Desarrollador full stack senior' },
    body: {
      en: 'Modular healthcare APIs with Node.js, microservices and hexagonal architecture, secured with AWS Cognito.',
      es: 'APIs modulares para el sector salud con Node.js, microservicios y arquitectura hexagonal, aseguradas con AWS Cognito.',
    },
  },
  {
    company: 'JoyIT, Intéligo SAB, Dcanje',
    period: '2022 – 2023',
    role: { en: 'Senior Full Stack Developer', es: 'Desarrollador full stack senior' },
    body: {
      en: 'Culqi back office, financial back office in Vue 3 and POS payment monitoring with Kafka.',
      es: 'Back office de Culqi, back office financiero en Vue 3 y monitoreo de pagos POS con Kafka.',
    },
  },
  {
    company: 'Land Gorilla',
    period: '2020 – 2022',
    role: { en: 'Senior Frontend Developer / Software Architect', es: 'Desarrollador frontend senior / Arquitecto de software' },
    body: {
      en: 'Financial management features and modernization of legacy modules into reusable components.',
      es: 'Funciones de gestión financiera y modernización de módulos antiguos en componentes reutilizables.',
    },
  },
  {
    company: 'Terrasoft, Perú Apps',
    period: '2017 – 2020',
    role: { en: 'Frontend Developer', es: 'Desarrollador frontend' },
    body: {
      en: 'Web platforms with Angular, PHP Symfony, Node.js and React Native.',
      es: 'Plataformas web con Angular, PHP Symfony, Node.js y React Native.',
    },
  },
]
