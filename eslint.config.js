import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['dist', 'node_modules', 'prompts', 'SF.MD'],
    linterOptions: {
      reportUnusedDisableDirectives: 'error',
    },
  },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  {
    files: ['src/domain/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react',
              message: 'src/domain/ must remain pure TypeScript and cannot import react.',
            },
            {
              name: 'react-dom',
              message: 'src/domain/ must remain pure TypeScript and cannot import react-dom.',
            },
            {
              name: 'pixi.js',
              message: 'src/domain/ must remain pure TypeScript and cannot import pixi.js.',
            },
            {
              name: '@pixi/sound',
              message: 'src/domain/ must remain pure TypeScript and cannot import @pixi/sound.',
            },
            {
              name: '@supabase/supabase-js',
              message:
                'src/domain/ must remain pure TypeScript and cannot import @supabase/supabase-js.',
            },
          ],
          patterns: [
            {
              group: [
                'react/*',
                'react-dom/*',
                'pixi.js/*',
                '@pixi/sound/*',
                '@supabase/*',
                '@game/*',
                '@services/*',
                '@ui/*',
              ],
              message:
                'src/domain/ must remain pure and isolated from game, services, ui, React, PixiJS, and Supabase.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/game/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@supabase/supabase-js',
              message: 'src/game/ must remain decoupled from @supabase/supabase-js.',
            },
          ],
          patterns: [
            {
              group: ['@supabase/*'],
              message: 'src/game/ cannot import @supabase/supabase-js.',
            },
          ],
        },
      ],
    },
  },
);
