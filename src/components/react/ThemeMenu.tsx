import { Check, Monitor, Moon, Palette, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { accents, type Accent } from 'data/site'
import { themeList, themes, type ThemeId } from 'data/themes'
import {
  applyTheme,
  getStoredAccent,
  getStoredStyle,
  getStoredTheme,
  setAccent,
  setStyle,
  setTheme,
  type ThemeMode,
} from 'lib/theme'

const modeIcons = { light: Sun, dark: Moon, system: Monitor } as const

export default function ThemeMenu() {
  const [open, setOpen] = useState(false)
  const [style, setStyleState] = useState<ThemeId>('catppuccin')
  const [mode, setMode] = useState<ThemeMode>('system')
  const [accent, setAccentState] = useState<Accent>('mauve')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const s = getStoredStyle()
    setStyleState(s)
    setMode(getStoredTheme())
    setAccentState(getStoredAccent(s))

    // Si está en "sistema", seguir los cambios del SO
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => getStoredTheme() === 'system' && applyTheme('system')
    mq.addEventListener('change', onChange)

    // El tema también se puede cambiar desde la paleta de comandos
    const onStyle = (e: Event) => {
      const id = (e as CustomEvent<ThemeId>).detail
      setStyleState(id)
      setAccentState(getStoredAccent(id))
    }
    window.addEventListener('style-change', onStyle)

    return () => {
      mq.removeEventListener('change', onChange)
      window.removeEventListener('style-change', onStyle)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const theme = themes[style]
  const hasModes = theme.modes.length > 1

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-label="Personalizar tema"
        aria-expanded={open}
        aria-haspopup="menu"
        className="bg-ctp-surface0 text-ctp-text hover:bg-ctp-surface1 flex size-10 items-center justify-center rounded-lg transition"
      >
        <Palette className="size-5" />
      </button>

      {open && (
        <div
          role="menu"
          className="bg-ctp-base border-ctp-surface1 editor:lg:right-auto editor:lg:left-0 editor:lg:bottom-full editor:lg:mt-0 editor:lg:mb-2 terminal:bottom-full terminal:mt-0 terminal:mb-2 absolute right-0 z-10 mt-2 max-h-[80vh] w-72 overflow-y-auto rounded-xl border p-3 shadow-xl"
        >
          <p className="text-ctp-subtext0 mb-2 px-1 font-mono text-xs">Tema</p>
          <div className="mb-4 grid gap-1.5">
            {themeList.map(t => (
              <button
                key={t.id}
                type="button"
                role="menuitemradio"
                aria-checked={style === t.id}
                onClick={() => {
                  setStyleState(t.id)
                  setAccentState(getStoredAccent(t.id))
                  setStyle(t.id)
                }}
                className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-left transition ${
                  style === t.id
                    ? 'border-accent bg-accent/10'
                    : 'border-ctp-surface0 hover:border-ctp-surface2'
                }`}
              >
                <span
                  className="flex h-8 w-12 shrink-0 overflow-hidden rounded-md border border-black/20"
                  aria-hidden="true"
                >
                  {t.swatch.map((c, i) => (
                    <span
                      key={i}
                      style={{ backgroundColor: c }}
                      className={i === 0 ? 'w-3/12' : i === 1 ? 'w-3/12' : 'w-2/12'}
                    />
                  ))}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm leading-tight font-semibold">
                    {t.label}
                  </span>
                  <span className="text-ctp-subtext0 block truncate text-xs">
                    {t.blurb}
                  </span>
                </span>
                {style === t.id && <Check className="text-accent size-4 shrink-0" />}
              </button>
            ))}
          </div>

          {hasModes ? (
            <>
              <p className="text-ctp-subtext0 mb-2 px-1 font-mono text-xs">Modo</p>
              <div className="mb-4 grid grid-cols-3 gap-1">
                {(['light', 'dark', 'system'] as const).map(id => {
                  const Icon = modeIcons[id]
                  const label = id === 'system' ? 'Sistema' : theme.modeLabels[id]
                  return (
                    <button
                      key={id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={mode === id}
                      onClick={() => {
                        setMode(id)
                        setTheme(id)
                      }}
                      className={`flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-xs transition ${
                        mode === id
                          ? 'bg-accent text-on-accent font-semibold'
                          : 'bg-ctp-surface0 text-ctp-text hover:bg-ctp-surface1'
                      }`}
                    >
                      <Icon className="size-4" />
                      {label}
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            <p className="text-ctp-overlay1 mb-4 px-1 font-mono text-xs">
              {theme.label} solo tiene modo oscuro.
            </p>
          )}

          <p className="text-ctp-subtext0 mb-2 px-1 font-mono text-xs">Acento</p>
          <div className="grid grid-cols-5 gap-2">
            {accents.map(a => (
              <button
                key={a}
                type="button"
                role="menuitemradio"
                aria-checked={accent === a}
                aria-label={a}
                title={a}
                onClick={() => {
                  setAccentState(a)
                  setAccent(a, style)
                }}
                style={{ backgroundColor: `var(--ctp-${a})` }}
                className="text-ctp-crust flex size-9 items-center justify-center rounded-full transition hover:scale-110"
              >
                {accent === a && <Check className="size-4" strokeWidth={3} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
