import type { Metadata } from 'next';
import ToneTrainer from '@/components/training/tone-trainer';
import { Ariane } from '@/components/kapian/elements';

export const metadata: Metadata = {
  title: 'Reconnaître les tons',
  description: "Entendre la mélodie d'un ton du mandarin et dire lequel c'est.",
};

export default function PageTons() {
  return (
    <>
      <Ariane
        etapes={[
          { href: '/apprendre/', nom: 'Apprendre le mandarin' },
          { nom: 'Reconnaître les tons' },
        ]}
      />
      <div className="outil-page">
        <header className="rubrique-tete">
          <h1>Reconnaître les tons</h1>
          <p className="chapo">
            Un caractère s&apos;affiche. Appuyez sur Écouter : le site joue la
            mélodie de son ton, une note qui reste plate, qui monte, qui plonge
            puis remonte, ou qui tombe. Ce n&apos;est pas encore une voix
            enregistrée, seulement la courbe du ton. Dites lequel vous entendez.
          </p>
        </header>
        <div className="outil-zone">
          <ToneTrainer />
        </div>
      </div>
    </>
  );
}
