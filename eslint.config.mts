import globals from 'globals';
import tseslint from 'typescript-eslint';
import prettier from 'eslint-config-prettier';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    languageOptions: { globals: globals.browser },
  },
  {
    rules: {
      'spaced-comment': ['error', 'always'],
      '@typescript-eslint/explicit-function-return-type': 'error',
    },
  },
  tseslint.configs.recommended,
  prettier,
]);
