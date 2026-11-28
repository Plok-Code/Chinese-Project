import type { Metadata } from 'next';
import { PageTexte } from '@/components/kapian/page-texte';

export const metadata: Metadata = { title: 'Mentions légales' };

export default function MentionsLegales() {
  return <PageTexte nom="mentions-legales" titre="Mentions légales" />;
}
