import type { Accent } from 'data/site'
import { DEFAULT_THEME, themes, type ThemeId } from 'data/themes'

/** Preferencia de modo del visitante (claro / oscuro / sistema) */
export type ThemeMode = 'light' | 'dark' | 'system'

const safe = <T>(fn: () => T, fallback: T): T => {
  try {
    return fn()
  } catch {
    return fallback
  }
}

/* ------------------------------ Tema (estilo) ----------------------------- */

export const getStoredStyle = (): ThemeId => {
  const id = safe(() => localStorage.getItem('style'), null)
  return id && id in themes ? (id as ThemeId) : DEFAULT_THEME
}

/* ------------------------------- Acento ---------------------------------- */
// Cada tema recuerda su propio acento

export const getStoredAccent = (style: ThemeId = getStoredStyle()): Accent =>
  safe(
    () =>
      (localStorage.getItem(`accent-${style}`) as Accent) || themes[style].defaultAccent,
    themes[style].defaultAccent
  )

export function setAccent(accent: Accent, style: ThemeId = getStoredStyle()) {
  safe(() => localStorage.setItem(`accent-${style}`, accent), undefined)
  document.documentElement.dataset.accent = accent
}

/* --------------------------------- Modo ---------------------------------- */

export const getStoredTheme = (): ThemeMode =>
  safe(() => (localStorage.getItem('theme') as ThemeMode) || 'system', 'system')

export function applyTheme(mode: ThemeMode, style: ThemeId = getStoredStyle()) {
  const supportsLight = themes[style].modes.includes('light')
  const dark =
    !supportsLight ||
    mode === 'dark' ||
    (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.classList.toggle('dark', dark)
}

export function setTheme(mode: ThemeMode) {
  safe(() => localStorage.setItem('theme', mode), undefined)
  applyTheme(mode)
}

/* ------------------------- Cambio de tema completo ------------------------ */

export function setStyle(style: ThemeId) {
  const root = document.documentElement
  safe(() => localStorage.setItem('style', style), undefined)
  root.dataset.theme = style
  root.dataset.layout = themes[style].layout
  root.dataset.accent = getStoredAccent(style)
  applyTheme(getStoredTheme(), style)
  window.dispatchEvent(new CustomEvent('style-change', { detail: style }))
}
