export interface GitHubRepository {
  name: string
  description: string | null
  stargazerCount: number
  forkCount: number
  url: string
  homepageUrl?: string | null
  pushedAt?: string | null
  primaryLanguage?: { name: string } | null
  watchers: { totalCount: number }
  languages: { nodes: { name: string }[] }
  repositoryTopics: { nodes: { topic: { name: string } }[] }
}

export interface LanguageStat {
  name: string
  percent: number
  repos: number
}

export interface PortfolioStats {
  repos: number
  stars: number
  followers: number
  languages: number
}

export interface PortfolioData {
  /** 'github' si viene de la API, 'sample' si se usan datos de ejemplo */
  source: 'github' | 'sample'
  pinned: GitHubRepository[]
  popular: GitHubRepository[]
  recent: GitHubRepository[]
  languages: LanguageStat[]
  stats: PortfolioStats
}

/** Repo ya normalizado para el explorador de proyectos (isla React) */
export interface ProjectItem {
  name: string
  description: string | null
  url: string
  homepage: string | null
  stars: number
  forks: number
  language: string | null
  languages: string[]
  topics: string[]
  pushedAt: string | null
  tags: ('pinned' | 'popular' | 'recent')[]
}
