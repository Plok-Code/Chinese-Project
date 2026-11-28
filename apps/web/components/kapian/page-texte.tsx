// Pages de texte simples (À propos, Mentions légales, Confidentialité), écrites dans content/kapian/pages/.
import { Ariane } from '@/components/kapian/elements';
import { pageSimple } from '@/lib/kapian/donnees';
import { markdown } from '@/lib/kapian/markdown';

export function PageTexte({
  nom,
  titre,
  remplacer = {},
}: {
  nom: string;
  titre: string;
  remplacer?: Record<string, string>;
}) {
  let src = pageSimple(nom);
  for (const [k, v] of Object.entries(remplacer))
    src = src.split(`{${k}}`).join(v);
  return (
    <>
      <Ariane etapes={[{ nom: titre }]} />
      <article className="fiche simple">
        <h1>{titre}</h1>
        <div
          className="texte"
          dangerouslySetInnerHTML={{ __html: markdown(src) }}
        />
      </article>
    </>
  );
}
