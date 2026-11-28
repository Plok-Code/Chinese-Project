// Vérifications lancées avant chaque commit, sur les seuls fichiers modifiés.
module.exports = {
  'apps/web/**/*.{ts,tsx}': [
    'eslint --fix --max-warnings=0',
    'prettier --write',
    // Vérification des types du site entier : une modification peut casser un autre fichier.
    () => 'npx tsc --noEmit -p apps/web/tsconfig.json',
  ],
  '**/*.{css,scss}': ['prettier --write'],
  '**/*.{json,yaml,yml}': ['prettier --write'],
};
