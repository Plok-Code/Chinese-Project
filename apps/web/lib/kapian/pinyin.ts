// Compare deux écritures du pinyin : avec accents (nǐ hǎo) ou avec chiffres (ni3 hao3, ni3hao3).
// Un clavier français n'a pas ǎ : la saisie en chiffres doit valoir autant que la saisie en accents.

const ACCENTS: Record<string, [string, number]> = {
  ā: ['a', 1],
  á: ['a', 2],
  ǎ: ['a', 3],
  à: ['a', 4],
  ē: ['e', 1],
  é: ['e', 2],
  ě: ['e', 3],
  è: ['e', 4],
  ī: ['i', 1],
  í: ['i', 2],
  ǐ: ['i', 3],
  ì: ['i', 4],
  ō: ['o', 1],
  ó: ['o', 2],
  ǒ: ['o', 3],
  ò: ['o', 4],
  ū: ['u', 1],
  ú: ['u', 2],
  ǔ: ['u', 3],
  ù: ['u', 4],
  ǖ: ['v', 1],
  ǘ: ['v', 2],
  ǚ: ['v', 3],
  ǜ: ['v', 4],
};

/** Ramène une syllabe à « lettres + chiffre du ton » : hǎo → hao3, ma → ma, lǜ → lv4. */
function syllabe(s: string): string {
  let ton = 0;
  let lettres = '';
  for (const c of s) {
    const a = ACCENTS[c];
    if (a) {
      lettres += a[0];
      ton = a[1];
    } else if (/[1-4]/.test(c)) {
      ton = Number(c);
    } else if (/[05]/.test(c)) {
      ton = 0;
    } else {
      lettres += c;
    }
  }
  return ton ? lettres + ton : lettres;
}

/** Forme comparable d'une saisie : minuscules, ü écrit u: ou v, syllabes collées. */
export function pinyinComparable(saisie: string): string {
  const s = saisie
    .normalize('NFC')
    .toLowerCase()
    .replace(/u:|ü/g, 'v')
    .replace(/[’'`-]/g, ' ')
    .trim();
  // Les chiffres ferment une syllabe : ni3hao3 devient ni3 hao3.
  return s
    .replace(/([1-5])(?=[a-z])/g, '$1 ')
    .split(/\s+/)
    .filter(Boolean)
    .map(syllabe)
    .join('');
}

export function memePinyin(saisie: string, attendu: string): boolean {
  return pinyinComparable(saisie) === pinyinComparable(attendu);
}
