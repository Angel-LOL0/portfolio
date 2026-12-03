import { CornerDownLeft, Mail, Moon, Monitor, Palette, Search, Sun } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GithubIcon, LinkedinIcon, XIcon } from './BrandIcons'
import { setStyle, setTheme } from 'lib/theme'
import { themeList } from 'data/themes'

interface Props {
  sections: readonly { id: string; label: string }[]
  email: string
  socials: { github: string; linkedin: string; twitter: string }
}

interface Item {
  id: string
  label: string
  group: string
  icon: React.ReactNode
  run: () => void
}

export default function CommandPalette({ sections, email, socials }: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const items = useMemo<Item[]>(() => {
    const go = (id: string) => () =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    const ext = (url: string) => () => window.open(url, '_blank', 'noopener,noreferrer')
    const icon = 'size-4'

    return [
      ...sections.map(s => ({
        id: `go-${s.id}`,
        label: `Ir a ${s.label}`,
        group: 'Navegar',
        icon: <CornerDownLeft className={icon} />,
        run: go(s.id),
      })),
      ...themeList.map(t => ({
        id: `style-${t.id}`,
        label: `Tema ${t.label}`,
        group: 'Tema',
        icon: <Palette className={icon} />,
        run: () => setStyle(t.id),
      })),
      {
        id: 'theme-light',
        label: 'Modo claro',
        group: 'Tema',
        icon: <Sun className={icon} />,
        run: () => setTheme('light'),
      },
      {
        id: 'theme-dark',
        label: 'Modo oscuro',
        group: 'Tema',
        icon: <Moon className={icon} />,
        run: () => setTheme('dark'),
      },
      {
        id: 'theme-system',
        label: 'Modo del sistema',
        group: 'Tema',
        icon: <Monitor className={icon} />,
        run: () => setTheme('system'),
      },
      // Las redes sin usuario en .env se omiten
      ...(socials.github
        ? [
            {
              id: 'github',
              label: 'Abrir GitHub',
              group: 'Enlaces',
              icon: <GithubIcon className={icon} />,
              run: ext(socials.github),
            },
          ]
        : []),
      ...(socials.linkedin
        ? [
            {
              id: 'linkedin',
              label: 'Abrir LinkedIn',
              group: 'Enlaces',
              icon: <LinkedinIcon className={icon} />,
              run: ext(socials.linkedin),
            },
          ]
        : []),
      ...(socials.twitter
        ? [
            {
              id: 'twitter',
              label: 'Abrir X / Twitter',
              group: 'Enlaces',
              icon: <XIcon className={icon} />,
              run: ext(socials.twitter),
            },
          ]
        : []),
      {
        id: 'mail',
        label: 'Enviar correo',
        group: 'Enlaces',
        icon: <Mail className={icon} />,
        run: () => (window.location.href = `mailto:${email}`),
      },
    ]
  }, [sections, email, socials])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? items.filter(i => i.label.toLowerCase().includes(q)) : items
  }, [items, query])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(o => !o)
      } else if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-palette', onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQuery('')
      setCursor(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => setCursor(0), [query])

  if (!open) return null

  const run = (item?: Item) => {
    if (!item) return
    setOpen(false)
    item.run()
  }

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor(c => Math.min(c + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor(c => Math.max(c - 1, 0))
    } else if (e.key === 'Enter') run(filtered[cursor])
  }

  let lastGroup = ''

  return (
    <div
      className="bg-ctp-crust/60 fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[15vh] backdrop-blur-sm"
      onMouseDown={e => e.target === e.currentTarget && setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Paleta de comandos"
    >
      <div className="bg-ctp-base border-ctp-surface1 w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl">
        <div className="border-ctp-surface0 flex items-center gap-3 border-b px-4">
          <Search className="text-ctp-subtext0 size-4" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onInputKey}
            placeholder="Buscar una acción…"
            className="placeholder:text-ctp-overlay1 h-12 w-full bg-transparent text-sm outline-none"
          />
          <kbd className="bg-ctp-surface0 text-ctp-subtext0 rounded px-1.5 py-0.5 font-mono text-[10px]">
            ESC
          </kbd>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 && (
            <li className="text-ctp-subtext0 px-3 py-6 text-center text-sm">
              Sin resultados
            </li>
          )}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup
            lastGroup = item.group
            return (
              <li key={item.id} role="presentation">
                {header && (
                  <p className="text-ctp-overlay1 px-3 pt-2 pb-1 font-mono text-[11px] uppercase">
                    {item.group}
                  </p>
                )}
                <button
                  type="button"
                  role="option"
                  aria-selected={i === cursor}
                  onMouseEnter={() => setCursor(i)}
                  onClick={() => run(item)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition ${
                    i === cursor ? 'bg-accent/15 text-accent' : 'text-ctp-text'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
