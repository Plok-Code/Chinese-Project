// Index de recherche : fiches, rubriques, albums et pages d'album, listes et leurs titres, outils.
// Écrit une fois au moment de la construction dans /donnees/recherche.json, chargé au premier usage.
import {
  albums,
  cheminAlbum,
  fiches,
  listes,
  rubrique,
  rubriques,
  titresListe,
} from './donnees';
import { plier } from './texte';

/** t : titre affiché, z : chinois, r : étiquette, u : adresse, k : clés de recherche */
export interface EntreeRecherche {
  t: string;
  z: string;
  r: string;
  u: string;
  k: string;
}

export const OUTILS = [
  {
    u: '/apprendre/',
    t: 'Apprendre le mandarin',
    k: 'apprendre mandarin chinois cours langue',
  },
  {
    u: '/apprendre/prononcer/',
    t: 'Prononcer en rythme',
    k: 'prononciation prononcer metronome lecture',
  },
  {
    u: '/apprendre/tons/',
    t: 'Reconnaître les tons',
    k: 'tons ton ecoute oreille',
  },
  {
    u: '/apprendre/pinyin/',
    t: 'Écrire le pinyin',
    k: 'pinyin ecriture ecrire',
  },
];

export function indexRecherche(): EntreeRecherche[] {
  const idx: EntreeRecherche[] = [];
  for (const f of fiches())
    idx.push({
      t: f.titre,
      z: f.zh,
      r: rubrique(f.rubrique)?.nom ?? '',
      u: f.chemin,
      k: [f.titre, f.zh, f.py, ...f.aussi].map(plier).join(' '),
    });
  for (const r of rubriques)
    idx.push({
      t: r.nom,
      z: '',
      r: 'Rubrique',
      u: `/${r.id}/`,
      k: plier(r.nom),
    });
  for (const o of OUTILS)
    idx.push({
      t: o.t,
      z: '',
      r: 'Apprendre',
      u: o.u,
      k: plier(o.k) + ' ' + o.k.split(' ').map(plier).join(' '),
    });
  for (const a of albums()) {
    idx.push({
      t: `${a.code} : ${a.titre}`,
      z: '',
      r: 'Album',
      u: cheminAlbum(a.n),
      k: plier(a.code + a.titre),
    });
    for (const p of a.pages)
      idx.push({
        t: `${a.code} · p. ${p.n} · ${p.titre}`,
        z: '',
        r: "Page d'album",
        u: cheminAlbum(a.n, p.n),
        k: `${plier(a.code)}p${p.n} ${plier(p.titre)}`,
      });
  }
  for (const l of listes()) {
    idx.push({
      t: l.nom,
      z: '',
      r: 'Liste',
      u: `/listes/${l.slug}/`,
      k: plier(l.nom),
    });
    titresListe(l.id).forEach((x, i) =>
      idx.push({
        t: x.titre,
        z: '',
        r: `Liste ${l.nom}`,
        u: `/listes/${l.slug}/#e${i + 1}`,
        k: [x.titre, x.original, x.createur].map(plier).join(' '),
      })
    );
  }
  return idx;
}
