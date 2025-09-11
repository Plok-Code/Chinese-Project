module.exports = {
  // TypeScript and JavaScript files
  '**/*.{ts,tsx,js,jsx}': [
    'eslint --fix',
    'prettier --write',
    // Run type checking for TypeScript files
    () => 'tsc --noEmit --skipLibCheck',
  ],
  
  // CSS, SCSS, and style files
  '**/*.{css,scss,sass}': [
    'prettier --write',
  ],
  
  // JSON, YAML, and Markdown files
  '**/*.{json,yaml,yml,md}': [
    'prettier --write',
  ],
  
  // Package.json files
  '**/package.json': [
    'prettier --write',
  ],
};