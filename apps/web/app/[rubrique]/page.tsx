import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Ariane, Vignette } from '@/components/kapian/elements';
import { Inventaire } from '@/components/kapian/inventaire';
import {
  compteRubrique,
  fiches,
  rubrique,
  rubriques,
} from '@/lib/kapian/donnees';
import { nombre, plier, pluriel } from '@/lib/kapian/texte';

export const dynamicParams = false;

export function generateStaticParams() {
  return rubriques.map((r) => ({ rubrique: r.id }));
}

interface Params {
  params: { rubrique: string };
}

export function generateMetadata({ params }: Params): Metadata {
  const r = rubrique(params.rubrique);
  return r ? { title: r.nom, description: r.desc } : {};
}

export default function PageRubrique({ params }: Params) {
  const r = rubrique(params.rubrique);
  if (!r) notFound();
  const fs = fiches().filter((f) => f.rubrique === r.id);
  const c = compteRubrique(r.id);
  const parLettre = new Map<string, typeof fs>();
  for (const f of fs) {
    const l = plier(f.titre).slice(0, 1).toUpperCase() || '#';
    parLettre.set(l, [...(parLettre.get(l) ?? []), f]);
  }
  const lettres = [...parLettre.keys()].sort();

  return (
    <>
      <Ariane etapes={[{ nom: r.nom }]} />
      <header className="rubrique-tete">
        <p className="sur-titre">{r.groupe}</p>
        <h1>{r.nom}</h1>
        <p className="chapo">{r.desc}</p>
        <p className="compte-rub">
          <b>{pluriel(fs.length, 'fiche', 'fiches')}</b> à lire ·{' '}
          <b>{nombre(c.elements)}</b> éléments recensés, dont{' '}
          <b>{nombre(c.socle)}</b> que tout Chinois connaît
        </p>
      </header>

      <section aria-label="Les fiches">
        {fs.length ? (
          <>
            {fs.length > 12 ? (
              <nav className="lettres" aria-label="Lettres">
                {lettres.map((l) => (
                  <a key={l} href={`#l-${l}`}>
                    {l}
                  </a>
                ))}
              </nav>
            ) : null}
            {fs.length > 12 ? (
              lettres.map((l) => (
                <div key={l}>
                  <h2 className="lettre" id={`l-${l}`}>
                    {l}
                  </h2>
                  <ul className="grille-fiches">
                    {(parLettre.get(l) ?? []).map((f) => (
                      <Vignette key={f.chemin} fiche={f} />
                    ))}
                  </ul>
                </div>
              ))
            ) : (
              <ul className="grille-fiches">
                {fs.map((f) => (
                  <Vignette key={f.chemin} fiche={f} />
                ))}
              </ul>
            )}
          </>
        ) : (
          <p className="vide">
            Les premières fiches de cette rubrique arrivent avec les prochains
            albums.
          </p>
        )}
      </section>

      <Inventaire rubrique={r.id} nom={r.nom} total={c.elements} />
    </>
  );
}
