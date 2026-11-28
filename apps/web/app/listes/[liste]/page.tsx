import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Ariane, Zh } from '@/components/kapian/elements';
import { listes, titresListe } from '@/lib/kapian/donnees';

export const dynamicParams = false;

export function generateStaticParams() {
  return listes().map((l) => ({ liste: l.slug }));
}

interface Params {
  params: { liste: string };
}

export function generateMetadata({ params }: Params): Metadata {
  const l = listes().find((x) => x.slug === params.liste);
  return l
    ? {
        title: l.nom,
        description: `${l.nom} : ${l.n} titres choisis par Kapian.`,
      }
    : {};
}

export default function PageListe({ params }: Params) {
  const l = listes().find((x) => x.slug === params.liste);
  if (!l) notFound();
  const titres = titresListe(l.id);
  return (
    <>
      <Ariane etapes={[{ href: '/listes/', nom: 'Listes' }, { nom: l.nom }]} />
      <header className="rubrique-tete">
        <p className="sur-titre">
          {l.famille} · {l.n} titres
        </p>
        <h1>{l.nom}</h1>
      </header>
      <ol className="liste-titres">
        {titres.map((x, i) => {
          const meta = [x.original, x.createur, x.annee]
            .filter(Boolean)
            .join(' · ');
          return (
            <li key={i} id={`e${i + 1}`} className="titre-liste">
              <span className="num">{i + 1}</span>
              <div>
                <Zh as="h2">{x.titre}</Zh>
                {meta ? (
                  <Zh as="p" className="meta">
                    {meta}
                  </Zh>
                ) : null}
                {x.note ? <Zh as="p">{x.note}</Zh> : null}
                {x.ou || x.lien ? (
                  <p className="ou">
                    {x.ou ? (
                      <>
                        <b>Où le trouver</b>
                        <Zh>{x.ou}</Zh>{' '}
                      </>
                    ) : null}
                    {x.lien ? (
                      <a href={x.lien} rel="noopener">
                        Ouvrir
                      </a>
                    ) : null}
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
