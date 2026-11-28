/** @type {import('tailwindcss').Config} */
// Les couleurs viennent des jetons de app/kapian.css (clair et sombre) : les outils d'apprentissage
// suivent ainsi le papier, l'encre et la laque du site, dans les deux thèmes.
const jeton = (nom) => `var(--${nom})`;

module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        hanzi: ['var(--zh)'],
        sans: ['var(--sans)'],
        serif: ['var(--serif)'],
      },
      colors: {
        papier: jeton('papier'),
        'papier-2': jeton('papier-2'),
        surface: jeton('surface'),
        encre: jeton('encre'),
        'encre-2': jeton('encre-2'),
        trait: jeton('trait'),
        laque: jeton('laque'),
        'laque-fonce': jeton('laque-fonce'),
        'sur-laque': jeton('sur-laque'),
        or: jeton('or'),
        'or-vif': jeton('or-vif'),
        lien: jeton('lien'),
        neutre: jeton('neutre'),
        'neutre-fonce': jeton('neutre-fonce'),
        ok: jeton('ok'),
        alerte: jeton('alerte'),
        tone: {
          1: '#2ECC71',
          2: '#3498DB',
          3: '#9B59B6',
          4: '#E74C3C',
          neutral: '#95A5A6',
        },
      },
    },
  },
  plugins: [],
};
