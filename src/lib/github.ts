import { GITHUB_TOKEN } from 'astro:env/server'
import type {
  GitHubRepository,
  LanguageStat,
  PortfolioData,
  ProjectItem,
} from 'types/github'
import { sampleData } from 'data/sample'
import { site } from 'data/site'

const GITHUB_API = 'https://api.github.com/graphql'
const CACHE_TTL = 10 * 60 * 1000

const REPO_FIELDS = `
  name
  description
  stargazerCount
  forkCount
  url
  homepageUrl
  pushedAt
  primaryLanguage { name }
  watchers { totalCount }
  languages(first: 3, orderBy: {field: SIZE, direction: DESC}) { nodes { name } }
  repositoryTopics(first: 5) { nodes { topic { name } } }
`

// Una sola petición para toda la página (antes eran 4 endpoints + fetch a sí mismo)
// Con PUBLIC_GITHUB_USERNAME consulta ese usuario (`user(login:)`); si no, al dueño del token.
// El alias `viewer` mantiene la misma forma de respuesta en ambos casos.
const buildQuery = (login: string) => `
  query {
    viewer: ${login ? `user(login: "${login}")` : 'viewer'} {
      followers { totalCount }
      pinned: pinnedItems(first: 6, types: REPOSITORY) {
        nodes { ... on Repository { ${REPO_FIELDS} } }
      }
      popular: repositories(first: 6, orderBy: {field: STARGAZERS, direction: DESC}, privacy: PUBLIC, isFork: false, ownerAffiliations: OWNER) {
        nodes { ${REPO_FIELDS} }
      }
      recent: repositories(first: 9, orderBy: {field: PUSHED_AT, direction: DESC}, privacy: PUBLIC, isFork: false, ownerAffiliations: OWNER) {
        nodes { ${REPO_FIELDS} }
      }
      all: repositories(first: 100, privacy: PUBLIC, isFork: false, ownerAffiliations: OWNER) {
        totalCount
        nodes {
          stargazerCount
          languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
            edges { size node { name } }
          }
        }
      }
    }
  }
`

interface RawResponse {
  viewer: {
    followers: { totalCount: number }
    pinned: { nodes: GitHubRepository[] }
    popular: { nodes: GitHubRepository[] }
    recent: { nodes: GitHubRepository[] }
    all: {
      totalCount: number
      nodes: {
        stargazerCount: number
        languages: { edges: { size: number; node: { name: string } }[] }
      }[]
    }
  }
}

function computeLanguageRanking(nodes: RawResponse['viewer']['all']['nodes']) {
  const stats: Record<string, { bytes: number; repos: number }> = {}

  for (const repo of nodes) {
    for (const { size, node } of repo.languages.edges) {
      const entry = (stats[node.name] ??= { bytes: 0, repos: 0 })
      entry.bytes += size
      entry.repos += 1
    }
  }

  const total = Object.values(stats).reduce((a, b) => a + b.bytes, 0) || 1

  return Object.entries(stats)
    .map<LanguageStat>(([name, d]) => ({
      name,
      repos: d.repos,
      percent: (d.bytes / total) * 100,
    }))
    .sort((a, b) => b.percent - a.percent)
}

async function fetchFromGitHub(token: string): Promise<PortfolioData> {
  const res = await fetch(GITHUB_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ query: buildQuery(site.githubUser) }),
  })

  const json = await res.json()
  if (!res.ok || json.errors) {
    throw new Error(`GitHub GraphQL error: ${JSON.stringify(json.errors ?? res.status)}`)
  }

  const v = (json.data as RawResponse).viewer
  const languages = computeLanguageRanking(v.all.nodes)

  return {
    source: 'github',
    pinned: v.pinned.nodes,
    popular: v.popular.nodes.filter(r => r.stargazerCount > 0),
    recent: v.recent.nodes,
    languages,
    stats: {
      repos: v.all.totalCount,
      stars: v.all.nodes.reduce((sum, r) => sum + r.stargazerCount, 0),
      followers: v.followers.totalCount,
      languages: languages.length,
    },
  }
}

let cache: { at: number; data: PortfolioData } | null = null

/**
 * Datos de GitHub con caché en memoria. Si no hay GITHUB_TOKEN o la API falla,
 * devuelve datos de ejemplo para que el portfolio nunca se rompa.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  if (cache && Date.now() - cache.at < CACHE_TTL) return cache.data

  const token = GITHUB_TOKEN

  if (!token) {
    if (import.meta.env.DEV) {
      console.warn('[github] GITHUB_TOKEN no definido: usando datos de ejemplo')
    }
    return sampleData
  }

  try {
    const data = await fetchFromGitHub(token)
    cache = { at: Date.now(), data }
    return data
  } catch (error) {
    console.error('[github]', error)
    return cache?.data ?? sampleData
  }
}

/** Une pinned/popular/recent en una sola lista sin duplicados, con etiquetas */
export function toProjectItems(data: PortfolioData): ProjectItem[] {
  const map = new Map<string, ProjectItem>()

  const add = (repos: GitHubRepository[], tag: ProjectItem['tags'][number]) => {
    for (const r of repos) {
      const existing = map.get(r.name)
      if (existing) {
        existing.tags.push(tag)
        continue
      }
      map.set(r.name, {
        name: r.name,
        description: r.description,
        url: r.url,
        homepage: r.homepageUrl || null,
        stars: r.stargazerCount,
        forks: r.forkCount,
        language: r.primaryLanguage?.name ?? r.languages.nodes[0]?.name ?? null,
        languages: r.languages.nodes.map(l => l.name),
        topics: r.repositoryTopics.nodes.map(t => t.topic.name),
        pushedAt: r.pushedAt ?? null,
        tags: [tag],
      })
    }
  }

  add(data.pinned, 'pinned')
  add(data.popular, 'popular')
  add(data.recent, 'recent')

  return [...map.values()]
}
