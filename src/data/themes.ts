import type { Accent } from './site'

export type ThemeId = 'catppuccin' | 'monokai' | 'gruvbox' | 'pixel'
export type Layout = 'classic' | 'editor' | 'terminal' | 'arcade'
export type Mode = 'light' | 'dark'

export interface ThemeDef {
  id: ThemeId
  label: string
  /** Frase corta que se muestra en el selector */
  blurb: string
  /** Distribución de la página (ver src/styles/themes.css) */
  layout: Layout
  /** Modos que soporta. Monokai solo existe en oscuro */
  modes: Mode[]
  modeLabels: Record<Mode, string>
  /** Acento con el que arranca el tema */
  defaultAccent: Accent
  /** Muestra de colores para el selector: [fondo, superficie, acento1, acento2, acento3] */
  swatch: [string, string, string, string, string]
}

export const themes: Record<ThemeId, ThemeDef> = {
  catppuccin: {
    id: 'catppuccin',
    label: 'Catppuccin',
    blurb: 'Clásico · Latte / Mocha',
    layout: 'classic',
    modes: ['light', 'dark'],
    modeLabels: { light: 'Latte', dark: 'Mocha' },
    defaultAccent: 'mauve',
    swatch: ['#1e1e2e', '#313244', '#cba6f7', '#89b4fa', '#a6e3a1'],
  },
  monokai: {
    id: 'monokai',
    label: 'Monokai',
    blurb: 'Editor de código con barra lateral',
    layout: 'editor',
    modes: ['dark'],
    modeLabels: { light: 'Claro', dark: 'Oscuro' },
    defaultAccent: 'green',
    swatch: ['#272822', '#3e3d32', '#f92672', '#a6e22e', '#66d9ef'],
  },
  gruvbox: {
    id: 'gruvbox',
    label: 'Gruvbox',
    blurb: 'Terminal con barra tmux',
    layout: 'terminal',
    modes: ['light', 'dark'],
    modeLabels: { light: 'Claro', dark: 'Oscuro' },
    defaultAccent: 'yellow',
    swatch: ['#282828', '#3c3836', '#fabd2f', '#b8bb26', '#fe8019'],
  },
  pixel: {
    id: 'pixel',
    label: 'Pixel Art',
    blurb: 'Videojuego retro con HUD',
    layout: 'arcade',
    modes: ['light', 'dark'],
    modeLabels: { light: 'Día', dark: 'Noche' },
    defaultAccent: 'green',
    swatch: ['#1a1c2c', '#333c57', '#a7f070', '#73eff7', '#ffcd75'],
  },
}

export const themeList = Object.values(themes)
export const DEFAULT_THEME: ThemeId = 'catppuccin'
