import { Check, Monitor, Moon, Palette, Sun } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { accents, type Accent } from 'data/site'
import {
  applyTheme,
  getStoredAccent,
  getStoredTheme,
  setAccent,
  setTheme,
  type ThemeMode,
} from 'lib/theme'

const modes: { id: ThemeMode; label: string; Icon: typeof Sun }[] = [
  { id: 'light', label: 'Latte', Icon: Sun },
  { id: 'dark', label: 'Mocha', Icon: Moon },
  { id: 'system', label: 'Sistema', Icon: Monitor },
]

export default function ThemeMenu() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<ThemeMode>('system')
  const [accent, setAccentState] = useState<Accent>('mauve')
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMode(getStoredTheme())
    setAccentState(getStoredAccent())

    // Si está en "sistema", seguir los cambios del SO
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => getStoredTheme() === 'system' && applyTheme('system')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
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

  const Current = modes.find(m => m.id === mode)?.Icon ?? Palette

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
        <Current className="size-5" />
      </button>

      {open && (
        <div
          role="menu"
          className="bg-ctp-base border-ctp-surface0 absolute right-0 mt-2 w-64 rounded-xl border p-3 shadow-xl"
        >
          <p className="text-ctp-subtext0 mb-2 px-1 font-mono text-xs">Tema</p>
          <div className="mb-4 grid grid-cols-3 gap-1">
            {modes.map(({ id, label, Icon }) => (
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
            ))}
          </div>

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
                  setAccent(a)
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
