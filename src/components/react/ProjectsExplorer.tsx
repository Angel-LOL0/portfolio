import { Clock, ExternalLink, GitFork, Search, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { GithubIcon } from './BrandIcons'
import { getLanguageColor } from 'lib/languageColors'
import type { ProjectItem } from 'types/github'

type Tab = 'all' | 'pinned' | 'popular' | 'recent'

const tabs: { id: Tab; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'pinned', label: 'Destacados' },
  { id: 'popular', label: 'Populares' },
  { id: 'recent', label: 'Recientes' },
]

const rtf = new Intl.RelativeTimeFormat('es', { numeric: 'auto' })

function timeAgo(iso: string | null) {
  if (!iso) return null
  const days = Math.round((new Date(iso).getTime() - Date.now()) / 86_400_000)
  if (Math.abs(days) < 30) return rtf.format(days, 'day')
  if (Math.abs(days) < 365) return rtf.format(Math.round(days / 30), 'month')
  return rtf.format(Math.round(days / 365), 'year')
}

export default function ProjectsExplorer({ projects }: { projects: ProjectItem[] }) {
  const [tab, setTab] = useState<Tab>('all')
  const [lang, setLang] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const languages = useMemo(() => {
    const counts = new Map<string, number>()
    projects.forEach(
      p => p.language && counts.set(p.language, (counts.get(p.language) ?? 0) + 1)
    )
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name)
  }, [projects])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter(p => {
      if (tab !== 'all' && !p.tags.includes(tab)) return false
      if (lang && !p.languages.includes(lang)) return false
      if (!q) return true
      return [p.name, p.description ?? '', ...p.topics]
        .join(' ')
        .toLowerCase()
        .includes(q)
    })
  }, [projects, tab, lang, query])

  return (
    <div>
      {/* Controles */}
      <div className="mb-8 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            className="bg-ctp-mantle border-ctp-surface0 flex rounded-xl border p-1"
          >
            {tabs.map(t => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                  tab === t.id
                    ? 'bg-accent text-on-accent'
                    : 'text-ctp-subtext1 hover:text-ctp-text'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <label className="bg-ctp-mantle border-ctp-surface0 focus-within:border-accent flex w-full items-center gap-2 rounded-xl border px-3 sm:w-64">
            <Search className="text-ctp-subtext0 size-4" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Buscar proyecto…"
              aria-label="Buscar proyecto"
              className="placeholder:text-ctp-overlay1 h-10 w-full bg-transparent text-sm outline-none"
            />
          </label>
        </div>

        {languages.length > 1 && (
          <div className="flex flex-wrap gap-2" aria-label="Filtrar por lenguaje">
            {languages.map(l => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(cur => (cur === l ? null : l))}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition ${
                  lang === l
                    ? 'border-accent bg-accent/15 text-accent'
                    : 'border-ctp-surface0 text-ctp-subtext1 hover:border-ctp-surface2'
                }`}
              >
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: getLanguageColor(l) }}
                />
                {l}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <p className="card text-ctp-subtext0 py-16 text-center">
          Ningún proyecto coincide con tu búsqueda.
        </p>
      ) : (
        <ul className="editor:lg:grid-cols-2 terminal:sm:grid-cols-1 terminal:lg:grid-cols-1 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(p => (
            <li key={p.name}>
              <article className="card hover:border-accent/50 group flex h-full flex-col p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h3 className="group-hover:text-accent text-lg font-semibold break-words transition">
                    {p.name}
                  </h3>
                  {p.tags.includes('pinned') && (
                    <span className="bg-accent/15 text-accent shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px]">
                      PIN
                    </span>
                  )}
                </div>

                <p className="text-ctp-subtext0 mb-4 line-clamp-3 flex-1 text-sm">
                  {p.description || 'Sin descripción'}
                </p>

                {p.topics.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {p.topics.slice(0, 4).map(t => (
                      <span key={t} className="chip">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}

                <div className="text-ctp-subtext1 mb-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  {p.language && (
                    <span className="flex items-center gap-1.5">
                      <span
                        className="size-3 rounded-full"
                        style={{ backgroundColor: getLanguageColor(p.language) }}
                      />
                      {p.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Star className="text-ctp-yellow size-4" /> {p.stars}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="text-ctp-teal size-4" /> {p.forks}
                  </span>
                  {p.pushedAt && (
                    <span className="flex items-center gap-1" title="Último push">
                      <Clock className="size-4" /> {timeAgo(p.pushedAt)}
                    </span>
                  )}
                </div>

                <div className="border-ctp-surface0 flex gap-3 border-t pt-4">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost px-4 py-2"
                  >
                    <GithubIcon className="size-4" /> Código
                  </a>
                  {p.homepage && (
                    <a
                      href={p.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary px-4 py-2"
                    >
                      <ExternalLink className="size-4" /> Demo
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
