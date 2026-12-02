import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import astro from 'eslint-plugin-astro'
import tseslint from 'typescript-eslint'

export default [
  // Ignorados
  {
    ignores: ['dist/', '.astro/', '.netlify/', 'node_modules/'],
  },

  // JS base
  js.configs.recommended,

  // TypeScript
  ...tseslint.configs.recommended,

  // Astro
  ...astro.configs.recommended,

  // Evita conflictos con Prettier
  prettier,

  // Reglas personalizadas
  {
    rules: {
      'no-unused-vars': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
      'no-console': 'off',
    },
  },
]
