// /donnees/inventaire/<rubrique>.json : l'inventaire d'une rubrique, chargé seulement quand on l'ouvre.
// Chaque ligne : [chinois, pinyin, français, connu de, adresse de la fiche ou ""].
import { ficheDeUid, inventaire, rubriques } from '@/lib/kapian/donnees';
import { plier } from '@/lib/kapian/texte';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return rubriques.map((r) => ({ fichier: `${r.id}.json` }));
}

const CONNU: Record<string, string> = {
  tous: 'tout le monde',
  plupart: 'la plupart',
};

export function GET(
  _req: Request,
  { params }: { params: { fichier: string } }
) {
  const id = params.fichier.replace(/\.json$/, '');
  const lignes = inventaire()
    .filter((e) => e[1] === id)
    .sort(
      (a, b) =>
        b[7] - a[7] || plier(a[3] || a[4]).localeCompare(plier(b[3] || b[4]))
    )
    .map((e) => [
      e[2],
      e[3],
      e[4],
      CONNU[e[5]] ?? e[5],
      ficheDeUid(e[0])?.chemin ?? '',
    ]);
  return Response.json(lignes);
}
