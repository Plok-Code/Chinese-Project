import type { Metadata } from 'next';
import Script from 'next/script';
import CharacterReader from '@/components/reader/character-reader';
import { Ariane } from '@/components/kapian/elements';
import { BASE } from '@/lib/kapian/texte';

export const metadata: Metadata = {
  title: 'Prononcer en rythme',
  description:
    "Lire à voix haute des mots courants au rythme d'un métronome, avec les tons en couleur.",
};

export default function PagePrononcer() {
  return (
    <>
      <Script src={`${BASE}/data_hsk3.js`} strategy="afterInteractive" />
      <Ariane
        etapes={[
          { href: '/apprendre/', nom: 'Apprendre le mandarin' },
          { nom: 'Prononcer en rythme' },
        ]}
      />
      <div className="outil-page">
        <header className="rubrique-tete">
          <h1>Prononcer en rythme</h1>
          <p className="chapo">
            Des mots courants, tirés des trois premiers niveaux du HSK,
            l&apos;examen officiel de chinois, défilent au rythme d&apos;un
            métronome. Lisez chaque syllabe à voix haute quand elle
            s&apos;allume. La couleur donne le ton. Commencez lentement, puis
            montez la vitesse.
          </p>
        </header>
        <div className="outil-zone">
          <CharacterReader />
        </div>
      </div>
    </>
  );
}
