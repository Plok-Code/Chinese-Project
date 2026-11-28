// Petits outils de texte partagés par le serveur (construction) et le navigateur (recherche).

/** Clé de recherche : sans accents ni tons, en minuscules, lettres, chiffres et caractères chinois seulement. */
export function plier(s: string | undefined | null): string {
  return String(s ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^0-9a-z㐀-鿿]/g, '');
}

/** Nom de fichier et d'adresse : « Gâteau de lune » → « gateau-de-lune ». */
export function slug(s: string): string {
  const t = s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return t || 'sans-nom';
}

/** 18589 → « 18 589 » (espace fine insécable, comme en typographie française). */
export function nombre(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function pluriel(n: number, un: string, plusieurs: string): string {
  return `${nombre(n)} ${n > 1 ? plusieurs : un}`;
}

export function echapper(s: string | undefined | null): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const CJK =
  /([\u3400-\u9FFF\u3000-\u303F\uFF00-\uFFEF](?:[\u3400-\u9FFF\u3000-\u303F\uFF00-\uFFEF\s\u00B7]*[\u3400-\u9FFF\u3000-\u303F\uFF00-\uFFEF])?)/g;

/** Entoure les passages chinois d'un <span lang="zh-Hans"> (bonne police, bonne lecture d'écran), hors balises. */
export function zhSpans(html: string): string {
  return html
    .split(/(<[^>]+>)/)
    .map((p) =>
      p.startsWith('<') ? p : p.replace(CJK, '<span lang="zh-Hans">$1</span>')
    )
    .join('');
}

/** Préfixe des adresses quand le site vit dans un sous-dossier (GitHub Pages). */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Adresse absolue d'une page du site, pour du HTML écrit à la main (le composant Link l'ajoute tout seul). */
export function adresse(chemin: string): string {
  const c = chemin.startsWith('/') ? chemin : `/${chemin}`;
  return `${BASE}${c}`;
}
