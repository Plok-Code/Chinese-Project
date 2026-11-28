// Second index de recherche, chargé seulement quand le premier trouve peu de chose :
// tout l'inventaire, pour qu'un nom lu dans un album mène au moins à sa rubrique.
// { r : noms des rubriques, l : lignes [chinois, pinyin, français, rubrique] }.
import { inventaire, rubriques } from '@/lib/kapian/donnees';

export const dynamic = 'force-static';

export function GET() {
  return Response.json({
    r: Object.fromEntries(rubriques.map((x) => [x.id, x.nom])),
    l: inventaire().map((e) => [e[2], e[3], e[4], e[1]]),
  });
}
