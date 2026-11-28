import type { Metadata } from 'next';
import { Ariane } from '@/components/kapian/elements';
import { EspaceCompte } from '@/components/kapian/espace-compte';

export const metadata: Metadata = {
  title: 'Mon compte',
  description:
    'Créer votre compte Kapian, gratuit : garder les fiches, et être prévenu quand un album sort.',
};

export default function PageCompte() {
  return (
    <>
      <Ariane etapes={[{ nom: 'Mon compte' }]} />
      <div className="espace-compte">
        <h1>Votre compte</h1>
        <EspaceCompte />
      </div>
    </>
  );
}
