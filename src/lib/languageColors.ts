/**
 * Colores de lenguaje tomados de la paleta Catppuccin (variables CSS),
 * así cambian solos entre Latte/Mocha en vez de usar los hex de GitHub.
 */
const languageColors: Record<string, string> = {
  TypeScript: 'var(--ctp-blue)',
  JavaScript: 'var(--ctp-yellow)',
  Rust: 'var(--ctp-peach)',
  Astro: 'var(--ctp-mauve)',
  Python: 'var(--ctp-sapphire)',
  Java: 'var(--ctp-maroon)',
  C: 'var(--ctp-overlay1)',
  'C++': 'var(--ctp-pink)',
  Go: 'var(--ctp-teal)',
  HTML: 'var(--ctp-red)',
  CSS: 'var(--ctp-lavender)',
  SCSS: 'var(--ctp-pink)',
  Shell: 'var(--ctp-green)',
  Vue: 'var(--ctp-green)',
  Svelte: 'var(--ctp-red)',
  Dockerfile: 'var(--ctp-sky)',
  Kotlin: 'var(--ctp-flamingo)',
  Swift: 'var(--ctp-peach)',
}

export function getLanguageColor(name?: string | null) {
  return (name && languageColors[name]) || 'var(--ctp-overlay1)'
}
