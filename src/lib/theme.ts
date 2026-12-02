import type { Accent } from 'data/site'

export type ThemeMode = 'light' | 'dark' | 'system'

const safe = <T>(fn: () => T, fallback: T): T => {
  try {
    return fn()
  } catch {
    return fallback
  }
}

export const getStoredTheme = (): ThemeMode =>
  safe(() => (localStorage.getItem('theme') as ThemeMode) || 'system', 'system')

export const getStoredAccent = (): Accent =>
  safe(() => (localStorage.getItem('accent') as Accent) || 'mauve', 'mauve')

export function applyTheme(mode: ThemeMode) {
  const dark =
    mode === 'dark' ||
    (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', dark)
}

export function setTheme(mode: ThemeMode) {
  safe(() => localStorage.setItem('theme', mode), undefined)
  applyTheme(mode)
}

export function setAccent(accent: Accent) {
  safe(() => localStorage.setItem('accent', accent), undefined)
  document.documentElement.dataset.accent = accent
}
