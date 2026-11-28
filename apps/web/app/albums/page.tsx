import type { Metadata } from 'next';
import { AllerPage } from '@/components/kapian/aller-page';
import {
  Ariane,
  Couverture,
  CouvertureAVenir,
} from '@/components/kapian/elements';
import { albums } from '@/lib/kapian/donnees';

export const metadata: Metadata = {
  title: 'Albums',
  description:
    'Les albums CHINE page par page, avec leurs cartes et les fiches qui prolongent le récit.',
};

export default function PageAlbums() {
  const lesAlbums = albums();
  return (
    <>
      <Ariane etapes={[{ nom: 'Albums' }]} />
      <header className="rubrique-tete">
        <p className="sur-titre">Les albums</p>
        <h1>Les albums CHINE</h1>
        <p className="chapo">
          Chaque album raconte un morceau de la vie d&apos;une famille chinoise.
          Ici, chaque album a sa page, page par page, avec ses cartes et les
          fiches qui prolongent le récit.
        </p>
      </header>
      <div className="mode-emploi">
        <p>
          <b>Vous lisez une page en ce moment ?</b> Tapez son numéro.
        </p>
        <AllerPage
          albums={lesAlbums.map((a) => ({
            n: a.n,
            code: a.code,
            slug: a.slug,
            pages: a.pages.length,
          }))}
        />
      </div>
      <ul className="couvs" style={{ marginTop: '2rem' }}>
        {lesAlbums.map((a) => (
          <li key={a.n}>
            <Couverture album={a} grande />
          </li>
        ))}
        <li>
          <CouvertureAVenir />
        </li>
      </ul>
    </>
  );
}
