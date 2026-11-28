import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AllerPage } from '@/components/kapian/aller-page';
import { Ariane, Couverture, Zh } from '@/components/kapian/elements';
import {
  albums,
  element,
  fichesDePage,
  verifierRenvoisImprimes,
} from '@/lib/kapian/donnees';

export const dynamicParams = false;

export function generateStaticParams() {
  // Un renvoi imprimé dans un album qui ne mène à aucune fiche arrête la construction.
  verifierRenvoisImprimes();
  return albums().map((a) => ({ album: a.slug }));
}

interface Params {
  params: { album: string };
}

export function generateMetadata({ params }: Params): Metadata {
  const a = albums().find((x) => x.slug === params.album);
  return a
    ? {
        title: `${a.code} : ${a.titre}`,
        description: `${a.code}, ${a.titre} : l'album page par page.`,
      }
    : {};
}

export default function PageAlbum({ params }: Params) {
  const a = albums().find((x) => x.slug === params.album);
  if (!a) notFound();
  const sauts: number[] = [];
  for (let k = 1; k <= a.pages.length; k += 10) sauts.push(k);

  return (
    <>
      <Ariane etapes={[{ href: '/albums/', nom: 'Albums' }, { nom: a.code }]} />
      <header className="album-tete">
        <Couverture album={a} grande lien={false} />
        <div>
          <p className="sur-titre">{a.pages.length} pages</p>
          <h1>{a.titre}</h1>
          <Zh as="p" className="chapo">
            {a.intro}
          </Zh>
          <div className="mode-emploi">
            <p>
              Quand une page de l&apos;album finit par{' '}
              <b>▸ La suite : menu Légendes &gt; Cháng&apos;é</b>, ouvrez le
              Menu en haut à droite, puis la rubrique, puis la fiche. Ou
              cherchez simplement le nom avec la loupe.
            </p>
          </div>
        </div>
      </header>

      <div className="barre-album">
        <AllerPage
          albums={[
            { n: a.n, code: a.code, slug: a.slug, pages: a.pages.length },
          ]}
          album={a.n}
        />
        <nav className="sauts" aria-label="Aller à la page">
          {sauts.map((k) => (
            <a key={k} href={`#p${k}`}>
              {k}
            </a>
          ))}
        </nav>
      </div>

      <ol className="pages-album">
        {a.pages.map((p) => {
          const fs = fichesDePage(a.n, p);
          const noms = p.elements
            .map((u) => element(u))
            .map((e) => (e ? e[4] || e[2] : ''))
            .filter(Boolean);
          const cartes = p.cartes.filter(Boolean);
          return (
            <li key={p.n} id={`p${p.n}`} className="page-album">
              <span className="num">{p.n}</span>
              <div className="page-album-corps">
                <Zh as="h2">{p.titre}</Zh>
                {fs.length ? (
                  <p className="sur-site">
                    <b>Sur le site</b>
                    {fs.map((f) => (
                      <Link key={f.chemin} className="renvoi" href={f.chemin}>
                        ▸ {f.titre}
                      </Link>
                    ))}
                  </p>
                ) : null}
                {cartes.length ? (
                  <p className="cartes-page">
                    <b>Cartes</b>
                    <Zh>{cartes.join(', ')}</Zh>
                  </p>
                ) : null}
                {noms.length ? (
                  <details className="croise">
                    <summary>
                      Ce que la page fait croiser ({noms.length})
                    </summary>
                    <Zh as="p">{noms.join(' · ')}</Zh>
                  </details>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </>
  );
}
