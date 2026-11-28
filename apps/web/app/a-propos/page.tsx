import type { Metadata } from 'next';
import { PageTexte } from '@/components/kapian/page-texte';

export const metadata: Metadata = {
  title: 'À propos',
  description:
    "Ce qu'est Kapian, comment suivre un renvoi d'album, et ce qui arrive sur le site.",
};

export default function APropos() {
  return <PageTexte nom="a-propos" titre="À propos" />;
}
