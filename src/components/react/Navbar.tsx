import { Command, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import ThemeMenu from './ThemeMenu'

interface Props {
  name: string
  initials: string
  links: readonly { id: string; label: string }[]
}

export default function Navbar({ name, initials, links }: Props) {
  const [active, setActive] = useState<string>('')
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isMac, setIsMac] = useState(false)

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.userAgent))
  }, [])

  // Barra de progreso de lectura
  useEffect(() => {
    let raf = 0
    const update = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  // Scroll-spy: resalta la sección visible
  useEffect(() => {
    // Se observa también el hero para limpiar el resaltado al volver arriba
    const sections = ['hero', ...links.map(l => l.id)]
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)

    const observer = new IntersectionObserver(
      entries => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [links])

  const openPalette = () => window.dispatchEvent(new Event('open-palette'))

  return (
    <header className="site-header bg-ctp-base/80 border-ctp-surface0 editor:lg:right-auto editor:lg:bottom-0 editor:lg:w-64 editor:lg:border-r editor:lg:border-b-0 editor:lg:bg-ctp-mantle terminal:top-auto terminal:bottom-0 terminal:border-t terminal:border-b-0 terminal:bg-ctp-mantle fixed inset-x-0 top-0 z-50 border-b backdrop-blur-lg">
      <div
        className="bg-accent editor:lg:hidden terminal:top-0 terminal:bottom-auto absolute bottom-0 left-0 h-0.5 transition-[width] duration-100"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />
      <nav
        className="editor:lg:h-full editor:lg:flex-col editor:lg:items-stretch editor:lg:justify-start editor:lg:gap-4 editor:lg:px-3 editor:lg:py-5 terminal:h-11 terminal:max-w-none mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
        aria-label="Principal"
      >
        <a href="#hero" className="group flex items-center gap-2" aria-label="Inicio">
          <span className="bg-accent text-on-accent flex size-10 items-center justify-center rounded-full font-bold transition-transform group-hover:scale-110">
            {initials}
          </span>
          <span className="hidden text-lg font-bold sm:block">{name}</span>
        </a>

        <p className="text-ctp-overlay1 editor:lg:block hidden px-3 font-mono text-[11px] tracking-widest">
          EXPLORER
        </p>

        <ul className="editor:lg:flex-col editor:lg:items-stretch editor:lg:gap-0.5 hidden items-center gap-1 md:flex">
          {links.map((l, i) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={`nav-link editor:lg:font-mono terminal:py-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active === l.id
                    ? 'text-accent bg-accent/10'
                    : 'text-ctp-subtext1 hover:text-ctp-text hover:bg-ctp-surface0/60'
                }`}
              >
                <span className="text-ctp-overlay1 terminal:inline mr-1 hidden">
                  {i}:
                </span>
                <span className="text-ctp-overlay1 editor:lg:inline mr-2 hidden">›</span>
                {l.label}
                <span className="text-ctp-overlay1 editor:lg:inline hidden">.tsx</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="editor:lg:mt-auto editor:lg:justify-between flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            className="bg-ctp-surface0 text-ctp-subtext0 hover:bg-ctp-surface1 hidden items-center gap-2 rounded-lg px-3 py-2 text-xs transition lg:flex"
            aria-label="Abrir paleta de comandos"
          >
            <Command className="size-4" />
            <kbd className="font-mono">{isMac ? '⌘' : 'Ctrl'} K</kbd>
          </button>
          <ThemeMenu />
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            className="bg-ctp-surface0 flex size-10 items-center justify-center rounded-lg md:hidden"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-ctp-surface0 space-y-1 border-t px-4 py-3 md:hidden">
          {links.map(l => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-4 py-2 transition ${
                  active === l.id ? 'text-accent bg-accent/10' : 'hover:bg-ctp-surface0'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}
