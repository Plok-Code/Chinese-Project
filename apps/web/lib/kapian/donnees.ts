// Lecture du contenu Kapian (content/kapian/) au moment de la construction du site.
// Tout est lu une fois par processus puis gardé en mémoire. Une erreur de contenu arrête la
// construction avec un message clair : mieux vaut pas de mise en ligne qu'un renvoi d'album cassé.
import fs from 'node:fs';
import path from 'node:path';
import { plier, slug } from './texte';

export interface Rubrique {
  id: string;
  nom: string;
  groupe: string;
  desc: string;
}
export interface InfosAlbum {
  code: string;
  titre: string;
  cuir: string;
}
export interface Reglages {
  site: {
    nom: string;
    sous_titre: string;
    accroche: string;
    adresse: string;
    langue: string;
    region_donnees: string;
  };
  albums_publies: number[];
  albums: Record<string, InfosAlbum>;
  groupes: string[];
  rubriques: Rubrique[];
  listes_familles: { nom: string; prefixes: string[] }[];
}
/** [uid, rubrique, chinois, pinyin, français, connu de, carte, socle] */
export type Element = [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  number,
];
export interface PageAlbum {
  n: number;
  titre: string;
  cartes: string[];
  elements: string[];
  renvois: [string, string][];
}
export interface Album extends InfosAlbum {
  n: number;
  intro: string;
  slug: string;
  pages: PageAlbum[];
}
export interface ListeResume {
  id: string;
  nom: string;
  famille: string;
  n: number;
  slug: string;
}
export interface TitreListe {
  titre: string;
  original: string;
  createur: string;
  annee: string;
  note: string;
  ou: string;
  lien: string;
}
export interface Fiche {
  rubrique: string;
  slug: string;
  chemin: string;
  titre: string;
  zh: string;
  py: string;
  aussi: string[];
  type: string;
  resume: string;
  uids: string[];
  renvois: { album: number; page: number }[];
  carte: string;
  liens: string[];
  statut: string;
  faits: [string, string][];
  sources: [string, string][];
  corps: string;
  fichier: string;
}

function racine(): string {
  for (const c of [
    path.resolve(process.cwd(), '../../content/kapian'),
    path.resolve(process.cwd(), 'content/kapian'),
  ]) {
    if (fs.existsSync(path.join(c, 'site.json'))) return c;
  }
  throw new Error('Kapian : dossier content/kapian introuvable');
}
const RACINE = racine();
const lire = (f: string) => fs.readFileSync(path.join(RACINE, f), 'utf8');
const json = <T>(f: string): T => JSON.parse(lire(f)) as T;

export const reglages = json<Reglages>('site.json');
export const site = reglages.site;
export const rubriques = reglages.rubriques;
const RUB = new Map(rubriques.map((r) => [r.id, r]));
export function rubrique(id: string): Rubrique | undefined {
  return RUB.get(id);
}

// ---------------------------------------------------------------- inventaire
let _inv: Element[] | null = null;
export function inventaire(): Element[] {
  _inv ??= json<Element[]>('donnees/inventaire.json');
  return _inv;
}
let _el: Map<string, Element> | null = null;
export function element(uid: string): Element | undefined {
  _el ??= new Map(inventaire().map((e) => [e[0], e]));
  return _el.get(uid);
}

// ---------------------------------------------------------------- albums
let _albums: Album[] | null = null;
export function albums(): Album[] {
  _albums ??= reglages.albums_publies.map((n) => {
    const infos = reglages.albums[String(n)];
    if (!infos)
      throw new Error(
        `Kapian : l'album ${n} est publié mais n'a pas de ligne dans site.json`
      );
    const d = json<{ intro: string; pages: PageAlbum[] }>(
      `donnees/albums/${n}.json`
    );
    return {
      ...infos,
      n,
      intro: d.intro,
      pages: d.pages,
      slug: slug(infos.code),
    };
  });
  return _albums;
}
export function album(n: number): Album | undefined {
  return albums().find((a) => a.n === n);
}
export function cheminAlbum(n: number, page?: number): string {
  const a = album(n);
  const base = `/albums/${a ? a.slug : `chine-${n}`}/`;
  return page ? `${base}#p${page}` : base;
}
/** uid → pages d'album où l'élément apparaît */
let _pagesDe: Map<string, [number, number][]> | null = null;
export function pagesDe(uid: string): [number, number][] {
  if (!_pagesDe) {
    _pagesDe = new Map();
    for (const a of albums())
      for (const p of a.pages)
        for (const u of p.elements) {
          const l = _pagesDe.get(u) ?? [];
          l.push([a.n, p.n]);
          _pagesDe.set(u, l);
        }
  }
  return _pagesDe.get(uid) ?? [];
}

// ---------------------------------------------------------------- listes
let _listes: ListeResume[] | null = null;
export function listes(): ListeResume[] {
  _listes ??= json<Omit<ListeResume, 'slug'>[]>(
    'donnees/listes/_index.json'
  ).map((l) => ({
    ...l,
    slug: slug(l.nom),
  }));
  return _listes;
}
export function titresListe(id: string): TitreListe[] {
  return json<{ elements: TitreListe[] }>(`donnees/listes/${id}.json`).elements;
}

// ---------------------------------------------------------------- fiches
const BROUILLONS =
  process.env.NODE_ENV === 'development' ||
  process.env.KAPIAN_BROUILLONS === '1';

function lireFiche(fichier: string, rub: string): Fiche {
  const txt = lire(fichier).replace(/\r\n/g, '\n');
  const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(txt);
  if (!m)
    throw new Error(
      `Kapian : ${fichier} n'a pas d'en-tête entre deux lignes ---`
    );
  const meta = new Map<string, string[]>();
  for (const ligne of (m[1] ?? '').split('\n')) {
    const i = ligne.indexOf(':');
    if (i < 0 || ligne.startsWith('#')) continue;
    const k = ligne.slice(0, i).trim();
    meta.set(k, [...(meta.get(k) ?? []), ligne.slice(i + 1).trim()]);
  }
  const un = (k: string, d = '') => meta.get(k)?.[0] ?? d;
  const liste = (k: string) =>
    (meta.get(k) ?? [])
      .flatMap((v) => v.split(','))
      .map((x) => x.trim())
      .filter(Boolean);
  const paire = (v: string): [string, string] => {
    const i = v.indexOf('|');
    return i < 0
      ? [v.trim(), '']
      : [v.slice(0, i).trim(), v.slice(i + 1).trim()];
  };
  const s = path.basename(fichier, '.md');
  const renvois = liste('renvois').map((x) => {
    const [a, p] = x.split(':').map(Number);
    if (!a || !p)
      throw new Error(
        `Kapian : ${fichier}, renvoi illisible « ${x} » (attendu album:page, par exemple 1:67)`
      );
    return { album: a, page: p };
  });
  const f: Fiche = {
    rubrique: rub,
    slug: s,
    chemin: `/${rub}/${s}/`,
    titre: un('titre'),
    zh: un('zh'),
    py: un('py'),
    aussi: liste('aussi'),
    type: un('type'),
    resume: un('resume'),
    uids: liste('uids'),
    renvois,
    carte: un('carte'),
    liens: liste('liens'),
    statut: un('statut', 'brouillon'),
    faits: (meta.get('fait') ?? []).map(paire),
    sources: (meta.get('source') ?? []).map(paire),
    corps: m[2] ?? '',
    fichier,
  };
  if (!f.titre) throw new Error(`Kapian : ${fichier} n'a pas de titre`);
  for (const u of f.uids)
    if (!element(u))
      throw new Error(
        `Kapian : ${fichier} cite l'uid ${u}, absent de l'inventaire`
      );
  return f;
}

let _fiches: Fiche[] | null = null;
/** Les fiches publiées (et les brouillons en développement), rangées par rubrique puis par titre. */
export function fiches(): Fiche[] {
  if (_fiches) return _fiches;
  const out: Fiche[] = [];
  for (const r of rubriques) {
    const dossier = path.join(RACINE, 'fiches', r.id);
    if (!fs.existsSync(dossier)) continue;
    for (const nom of fs
      .readdirSync(dossier)
      .filter((n) => n.endsWith('.md'))
      .sort()) {
      const f = lireFiche(`fiches/${r.id}/${nom}`, r.id);
      if (f.statut === 'publie' || BROUILLONS) out.push(f);
    }
  }
  out.sort(
    (a, b) =>
      a.rubrique.localeCompare(b.rubrique) ||
      plier(a.titre).localeCompare(plier(b.titre))
  );
  _fiches = out;
  return out;
}
export function fiche(rub: string, s: string): Fiche | undefined {
  return fiches().find((f) => f.rubrique === rub && f.slug === s);
}
export function ficheParChemin(chemin: string): Fiche | undefined {
  const c = `/${chemin.replace(/^\/+|\/+$/g, '')}/`;
  return fiches().find((f) => f.chemin === c);
}
export function ficheDeUid(uid: string): Fiche | undefined {
  return fiches().find((f) => f.uids.includes(uid));
}
/** Fiches liées à une page d'album : celles que la page annonce d'abord, puis celles qu'elle croise. */
export function fichesDePage(n: number, p: PageAlbum): Fiche[] {
  const out: Fiche[] = [];
  for (const f of fiches())
    if (f.renvois.some((r) => r.album === n && r.page === p.n)) out.push(f);
  for (const u of p.elements) {
    const f = ficheDeUid(u);
    if (f && !out.includes(f)) out.push(f);
  }
  return out;
}

/** Chaque « ▸ La suite : menu Rubrique > Titre » imprimé dans un album doit mener à une fiche publiée. */
export function verifierRenvoisImprimes(): void {
  const publiees = new Set(
    fiches()
      .filter((f) => f.statut === 'publie')
      .map((f) => `${rubrique(f.rubrique)?.nom ?? ''} > ${f.titre}`)
  );
  const casses: string[] = [];
  for (const a of albums())
    for (const p of a.pages)
      for (const [rub, titre] of p.renvois)
        if (!publiees.has(`${rub} > ${titre}`))
          casses.push(
            `${a.code} p. ${p.n} renvoie à « menu ${rub} > ${titre} »`
          );
  if (casses.length)
    throw new Error(
      `Kapian : ${casses.length} renvoi(s) d'album sans fiche publiée :\n  ${casses.join('\n  ')}`
    );
}

// ---------------------------------------------------------------- pages simples (À propos, Mentions légales…)
export function pageSimple(nom: string): string {
  const f = `pages/${nom}.md`;
  return fs.existsSync(path.join(RACINE, f)) ? lire(f) : '';
}

// ---------------------------------------------------------------- comptes par rubrique
export function compteRubrique(id: string): {
  fiches: number;
  elements: number;
  socle: number;
} {
  const els = inventaire().filter((e) => e[1] === id);
  return {
    fiches: fiches().filter((f) => f.rubrique === id).length,
    elements: els.length,
    socle: els.reduce((s, e) => s + (e[7] ? 1 : 0), 0),
  };
}
