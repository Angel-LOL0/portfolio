/**
 * Configuración central del portfolio.
 *
 * Los datos que se repiten (nombre, usuario de GitHub, redes, correo, dominio)
 * viven en el archivo `.env` (ver `.env.example`). Aquí se leen UNA vez y de ahí
 * se derivan URLs, iniciales, SEO, etc. Los demás archivos solo importan `site`.
 *
 * Usan el prefijo PUBLIC_ porque también se necesitan en el navegador
 * y no son secretos. El token de GitHub (GITHUB_TOKEN) NO lleva prefijo.
 */
const env = import.meta.env

const clean = (v: unknown, fallback = ''): string =>
  typeof v === 'string' && v.trim() ? v.trim() : fallback

const strip = (v: unknown) => clean(v).replace(/^@/, '')

const name = clean(env.PUBLIC_SITE_NAME, 'Tu Nombre')
const location = clean(env.PUBLIC_SITE_LOCATION, 'México')
const title = clean(env.PUBLIC_SITE_TITLE, 'Desarrollador Full-stack')

// Solo caracteres válidos de un usuario de GitHub (se interpola en la consulta GraphQL)
const githubUser = /^[A-Za-z0-9-]{1,39}$/.test(strip(env.PUBLIC_GITHUB_USERNAME))
  ? strip(env.PUBLIC_GITHUB_USERNAME)
  : ''
const linkedinUser = strip(env.PUBLIC_LINKEDIN_USERNAME)
const twitterUser = strip(env.PUBLIC_TWITTER_USERNAME)

export const site = {
  name,
  // Iniciales automáticas: "Angel Salvador" -> "AS"
  initials: name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join(''),
  title,
  location,
  flag: clean(env.PUBLIC_SITE_FLAG, '🇲🇽'),
  email: clean(env.PUBLIC_SITE_EMAIL, 'tu@email.com'),
  url: clean(env.PUBLIC_SITE_URL, 'http://localhost:4321'),
  description: clean(
    env.PUBLIC_SITE_DESCRIPTION,
    `Portfolio de ${name}: ${title.toLowerCase()} en ${location}. Proyectos open source y desarrollo web.`
  ),
  githubUser,
  // Si una red no está definida en .env, queda en '' y se oculta en la interfaz
  socials: {
    github: githubUser ? `https://github.com/${githubUser}` : '',
    linkedin: linkedinUser ? `https://linkedin.com/in/${linkedinUser}` : '',
    twitter: twitterUser ? `https://x.com/${twitterUser}` : '',
  },
}

export const typedPhrases = [
  'Transformando ideas en código',
  'Full-stack con TypeScript',
  'Construyendo cosas con Astro y React',
  'De México para el mundo',
  'Open source y aprendizaje continuo',
]

export const nav = [
  { id: 'about', label: 'Sobre mí' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'contact', label: 'Contacto' },
] as const

export const focusAreas = [
  {
    icon: 'layout',
    title: 'Frontend',
    text: 'Interfaces rápidas y accesibles con React, Astro, Vue y Tailwind.',
    color: 'blue',
  },
  {
    icon: 'server',
    title: 'Backend',
    text: 'APIs y servicios con Node.js, Python y bases de datos SQL.',
    color: 'green',
  },
  {
    icon: 'cpu',
    title: 'Herramientas',
    text: 'CLIs y apps de escritorio con Rust, pensadas para el flujo del developer.',
    color: 'peach',
  },
  {
    icon: 'users',
    title: 'Comunidad',
    text: 'Open source, compartir lo que aprendo e impulsar tecnología en Latinoamérica.',
    color: 'mauve',
  },
] as const

export const skills: { label: string; items: string[] }[] = [
  {
    label: 'Frontend',
    items: ['React', 'Astro', 'Next.js', 'Vue', 'Vite', 'Tailwind CSS'],
  },
  { label: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'Rust', 'Python'] },
  { label: 'Backend', items: ['Node.js', 'FastAPI', 'SQLite', 'Supabase'] },
  { label: 'Herramientas', items: ['Git', 'Tauri', 'Netlify', 'Linux'] },
]

/** Acentos de Catppuccin que el visitante puede elegir */
export const accents = [
  'mauve',
  'pink',
  'flamingo',
  'peach',
  'yellow',
  'green',
  'teal',
  'sky',
  'blue',
  'lavender',
] as const

export type Accent = (typeof accents)[number]
