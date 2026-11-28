import type { Metadata } from 'next';
import PinyinPractice from '@/components/training/pinyin-practice';
import { Ariane } from '@/components/kapian/elements';

export const metadata: Metadata = {
  title: 'Écrire le pinyin',
  description:
    'Taper la prononciation en pinyin des caractères les plus courants.',
};

export default function PagePinyin() {
  return (
    <>
      <Ariane
        etapes={[
          { href: '/apprendre/', nom: 'Apprendre le mandarin' },
          { nom: 'Écrire le pinyin' },
        ]}
      />
      <div className="outil-page">
        <header className="rubrique-tete">
          <h1>Écrire le pinyin</h1>
          <p className="chapo">
            Le pinyin écrit le chinois en lettres latines. Tapez la
            prononciation du caractère affiché. Le ton s&apos;écrit avec un
            accent, mā, ou avec un chiffre, ma1 : les deux sont acceptés.
          </p>
        </header>
        <div className="outil-zone">
          <PinyinPractice />
        </div>
      </div>
    </>
  );
}
