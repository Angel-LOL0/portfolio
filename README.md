# Portfolio · Astro + React + TypeScript + Tailwind + Catppuccin

Portfolio personal con tema **Catppuccin** (Latte/Mocha + 14 acentos elegibles), datos de GitHub en vivo y islas React.

## Inicio rápido

```sh
pnpm install
cp .env.example .env   # agrega tu GITHUB_TOKEN
pnpm dev               # http://localhost:4321
```

## Personalizar

Todo lo editable está en `src/data/site.ts` (nombre, correo, redes, frases, skills, áreas de enfoque).
Busca los comentarios `TODO` y reemplaza los placeholders (correo, dominio, usuarios de redes).

## Estructura

- `src/styles/global.css` — paleta Catppuccin como variables CSS + tokens Tailwind (`bg-ctp-base`, `text-accent`…)
- `src/components/*.astro` — secciones estáticas (Hero, About, Stack, Projects, Contact, Footer)
- `src/components/react/` — islas: Navbar (scroll-spy), ThemeMenu (tema + acento), CommandPalette (Ctrl/⌘+K), ProjectsExplorer (tabs, búsqueda, filtro), Typewriter, CopyEmail
- `src/lib/github.ts` — una sola consulta GraphQL con caché de 10 min y fallback a datos de ejemplo

## Scripts

`pnpm dev` · `pnpm build` · `pnpm lint` · `pnpm format`
