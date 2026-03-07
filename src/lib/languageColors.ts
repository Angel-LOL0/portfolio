export const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Rust: '#dea584',
  Astro: '#ff5d01',
  Java: '#b07219',
  C: '#555555',
  'C++': '#f34b7d',
  Python: '#3572A5',
  Go: '#00ADD8',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
  React: '#61dafb',
  Vue: '#42b883',
  Dockerfile: '#384d54',
  Kotlin: '#A97BFF',
  Swift: '#ffac45',
}

export function getLanguageColor(name: string) {
  return languageColors[name] ?? '#6b7280'
}
