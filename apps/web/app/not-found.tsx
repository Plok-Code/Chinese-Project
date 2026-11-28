import Link from 'next/link';
import { Recherche } from '@/components/kapian/recherche';

export default function PageIntrouvable() {
  return (
    <section className="introuvable">
      <p className="sur-titre">Page introuvable</p>
      <h1>Cette page n&apos;existe pas, ou pas encore.</h1>
      <p className="chapo">
        Le site grandit album après album : une fiche annoncée peut arriver un
        peu plus tard. Tapez le nom lu dans l&apos;album, en pinyin, en
        caractères ou en français.
      </p>
      <Recherche grand />
      <ul className="introuvable-liens">
        <li>
          <Link href="/albums/">Retrouver une page d&apos;album</Link>
        </li>
        <li>
          <Link href="/apprendre/">Apprendre le mandarin</Link>
        </li>
        <li>
          <Link href="/">Revenir à l&apos;accueil</Link>
        </li>
      </ul>
    </section>
  );
}
