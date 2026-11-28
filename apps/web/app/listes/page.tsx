import type { Metadata } from 'next';
import Link from 'next/link';
import { Ariane } from '@/components/kapian/elements';
import { listes, reglages } from '@/lib/kapian/donnees';
import { plier } from '@/lib/kapian/texte';

export const metadata: Metadata = {
  title: 'Listes',
  description:
    'Les listes Kapian : chansons, films, séries, livres et lieux que tout Chinois connaît.',
};

export default function PageListes() {
  const toutes = listes();
  const familles = [...reglages.listes_familles.map((f) => f.nom), 'Divers'];
  return (
    <>
      <Ariane etapes={[{ nom: 'Listes' }]} />
      <header className="rubrique-tete">
        <p className="sur-titre">Les albums</p>
        <h1>Les listes</h1>
        <p className="chapo">
          Les chansons, films, séries, livres et lieux que tout Chinois connaît,
          rangés en {toutes.length} listes. Chaque titre dit qui l&apos;a fait,
          quand, pourquoi il compte et, quand c&apos;est possible, où le voir ou
          l&apos;écouter depuis la France.
        </p>
      </header>
      {familles.map((nom) => {
        const ls = toutes
          .filter((l) => l.famille === nom)
          .sort((a, b) => plier(a.nom).localeCompare(plier(b.nom)));
        if (!ls.length) return null;
        return (
          <section key={nom}>
            <h2>{nom}</h2>
            <ul className="grille-listes">
              {ls.map((l) => (
                <li key={l.id}>
                  <Link href={`/listes/${l.slug}/`}>
                    <span>{l.nom}</span>
                    <small>{l.n} titres</small>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
