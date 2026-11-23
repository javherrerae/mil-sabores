
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  // Ignorar archivos generados y librerías minificadas
  globalIgnores([
    '**/dist/**',
    '**/.jasmine-build/**',
    'src/js/bootstrap.bundle.min.js',
  ]),

  // Configuración principal de React
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
  },

  // Reconocer las funciones globales de Jasmine
  {
    files: ['src/tests/**/*.{js,jsx}'],
    languageOptions: {
      globals: globals.jasmine,
    },
  },
])
