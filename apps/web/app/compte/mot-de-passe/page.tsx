import type { Metadata } from 'next';
import { Ariane } from '@/components/kapian/elements';
import { MotDePasse } from '@/components/kapian/mot-de-passe';

export const metadata: Metadata = {
  title: 'Mot de passe',
  robots: { index: false },
};

export default function PageMotDePasse() {
  return (
    <>
      <Ariane
        etapes={[
          { href: '/compte/', nom: 'Mon compte' },
          { nom: 'Mot de passe' },
        ]}
      />
      <div className="espace-compte">
        <h1>Mot de passe</h1>
        <MotDePasse />
      </div>
    </>
  );
}
