// ESLint pour tout le dépôt. Le site (apps/web) suit les règles de Next.js et de TypeScript.
module.exports = {
  root: true,
  extends: ['eslint:recommended', 'plugin:@typescript-eslint/recommended', 'next/core-web-vitals'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  plugins: ['@typescript-eslint'],
  settings: {
    next: { rootDir: 'apps/web/' },
  },
  rules: {
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
    // Les outils d'apprentissage parlent aux API audio du navigateur, mal typées.
    '@typescript-eslint/no-explicit-any': 'warn',
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'prefer-const': 'error',
    'no-var': 'error',
    'react/jsx-boolean-value': ['error', 'never'],
    'react/self-closing-comp': 'error',
    'react-hooks/exhaustive-deps': 'warn',
    // Le site n'a pas de dossier pages/ : tout est dans app/.
    '@next/next/no-html-link-for-pages': 'off',
  },
  overrides: [
    {
      files: ['*.js'],
      env: { node: true },
      rules: { '@typescript-eslint/no-var-requires': 'off' },
    },
  ],
  ignorePatterns: [
    'node_modules/',
    '.next/',
    'out/',
    'dist/',
    'build/',
    'apps/web/public/',
    'content/',
    '*.config.js',
    '*.config.ts',
  ],
};
