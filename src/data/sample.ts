import type { GitHubRepository, PortfolioData } from 'types/github'

/**
 * Datos de ejemplo: se muestran cuando no hay GITHUB_TOKEN (o la API falla)
 * para que el diseño se vea completo en desarrollo.
 * Define GITHUB_TOKEN en .env para ver tus repos reales.
 */
const repo = (
  name: string,
  description: string,
  language: string,
  extra: string[],
  topics: string[],
  stars: number,
  pushedAt: string
): GitHubRepository => ({
  name,
  description,
  stargazerCount: stars,
  forkCount: Math.floor(stars / 4),
  url: `https://github.com/tuusuario/${name}`,
  homepageUrl: null,
  pushedAt,
  primaryLanguage: { name: language },
  watchers: { totalCount: Math.max(1, Math.floor(stars / 3)) },
  languages: { nodes: [language, ...extra].map(name => ({ name })) },
  repositoryTopics: { nodes: topics.map(name => ({ topic: { name } })) },
})

const pinned = [
  repo(
    'proyecto-ejemplo-web',
    'Aplicación web full-stack con autenticación, panel de control y despliegue continuo.',
    'TypeScript',
    ['CSS'],
    ['react', 'typescript', 'tailwind'],
    42,
    '2026-11-20T12:00:00Z'
  ),
  repo(
    'cli-ejemplo',
    'Herramienta de línea de comandos para automatizar flujos de trabajo con Git.',
    'Rust',
    [],
    ['rust', 'cli', 'git'],
    27,
    '2026-10-02T12:00:00Z'
  ),
  repo(
    'api-ejemplo',
    'API REST documentada con FastAPI, pruebas automatizadas y base de datos SQL.',
    'Python',
    ['Dockerfile'],
    ['fastapi', 'python', 'sql'],
    15,
    '2026-09-14T12:00:00Z'
  ),
]

const recent = [
  repo(
    'landing-ejemplo',
    'Landing page estática y veloz construida con Astro y Tailwind CSS.',
    'Astro',
    ['TypeScript'],
    ['astro', 'tailwind'],
    6,
    '2026-11-29T12:00:00Z'
  ),
  repo(
    'dashboard-ejemplo',
    'Dashboard con gráficas interactivas y modo claro/oscuro.',
    'TypeScript',
    ['CSS'],
    ['react', 'vite'],
    3,
    '2026-11-25T12:00:00Z'
  ),
]

export const sampleData: PortfolioData = {
  source: 'sample',
  pinned,
  popular: [pinned[0], pinned[1], pinned[2]],
  recent,
  languages: [
    { name: 'TypeScript', percent: 38, repos: 14 },
    { name: 'Rust', percent: 18, repos: 5 },
    { name: 'Python', percent: 14, repos: 6 },
    { name: 'Astro', percent: 11, repos: 4 },
    { name: 'CSS', percent: 9, repos: 12 },
    { name: 'JavaScript', percent: 6, repos: 7 },
    { name: 'Vue', percent: 4, repos: 2 },
  ],
  stats: { repos: 28, stars: 93, followers: 12, languages: 7 },
}
