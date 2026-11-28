import type { Metadata } from 'next';
import { PageTexte } from '@/components/kapian/page-texte';
import { site } from '@/lib/kapian/donnees';

export const metadata: Metadata = {
  title: 'Confidentialité',
  description:
    'Ce que le compte Kapian enregistre, pourquoi, où, et comment le supprimer.',
};

export default function Confidentialite() {
  return (
    <PageTexte
      nom="confidentialite"
      titre="Confidentialité"
      remplacer={{
        region_donnees:
          site.region_donnees || 'à compléter par l’éditeur du site',
      }}
    />
  );
}
