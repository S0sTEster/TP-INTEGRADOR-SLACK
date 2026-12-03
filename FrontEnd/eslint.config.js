import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import { reactRefresh } from 'eslint-plugin-react-refresh'
import importPlugin from 'eslint-plugin-import'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite(),
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]', argsIgnorePattern: '^[A-Z_]' }],
    },
  },
  {
    files: ['src/**/*.{js,jsx}'],
    plugins: {
      import: importPlugin,
    },
    settings: {
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx'],
        },
      },
    },
    rules: {
      'import/no-cycle': 'error',
      'import/no-restricted-paths': ['error', {
        zones: [
          // components/ y screens/ no importan services/ (siempre via hooks)
          { target: './src/Components', from: './src/services' },
          { target: './src/screens', from: './src/services' },
          { target: './src/middleware', from: './src/services' },
          // hooks/ no importa UI
          { target: './src/hooks', from: './src/Components' },
          { target: './src/hooks', from: './src/screens' },
          { target: './src/hooks', from: './src/middleware' },
          // services/ no importa contexts/, hooks/ ni UI
          { target: './src/services', from: './src/contexts' },
          { target: './src/services', from: './src/hooks' },
          { target: './src/services', from: './src/Components' },
          { target: './src/services', from: './src/screens' },
          { target: './src/services', from: './src/middleware' },
          // contexts/ no importa services/ (siempre via hooks)
          { target: './src/contexts', from: './src/services' },
          // utils/ no importa de ninguna otra capa
          { target: './src/utils', from: './src', except: ['./utils'] },
        ],
      }],
    },
  },
])