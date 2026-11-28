import type { Metadata } from 'next';
import Link from 'next/link';
import { Ariane } from '@/components/kapian/elements';
import { listes, rubrique } from '@/lib/kapian/donnees';

export const metadata: Metadata = {
  title: 'Apprendre le mandarin',
  description:
    "Les tons du mandarin, trois outils pour s'y entraîner, et les premiers mots.",
};

const OUTILS = [
  {
    href: '/apprendre/prononcer/',
    zh: '读',
    nom: 'Prononcer en rythme',
    desc: "Des mots courants défilent au rythme d'un métronome. Vous les lisez à voix haute, syllabe après syllabe.",
  },
  {
    href: '/apprendre/tons/',
    zh: '听',
    nom: 'Reconnaître les tons',
    desc: "Le site joue la mélodie d'un ton. Vous dites lequel c'est.",
  },
  {
    href: '/apprendre/pinyin/',
    zh: '写',
    nom: 'Écrire le pinyin',
    desc: "Un caractère s'affiche. Vous tapez sa prononciation.",
  },
];

const TONS = [
  {
    zh: '妈',
    py: 'mā',
    ton: 'Premier ton',
    forme: 'haut et plat',
    sens: 'maman',
  },
  {
    zh: '麻',
    py: 'má',
    ton: 'Deuxième ton',
    forme: 'il monte',
    sens: 'chanvre',
  },
  {
    zh: '马',
    py: 'mǎ',
    ton: 'Troisième ton',
    forme: 'il plonge puis remonte',
    sens: 'cheval',
  },
  {
    zh: '骂',
    py: 'mà',
    ton: 'Quatrième ton',
    forme: 'il tombe net',
    sens: 'gronder',
  },
  {
    zh: '吗',
    py: 'ma',
    ton: 'Ton neutre',
    forme: 'bref et léger',
    sens: 'marque la question',
  },
];

export default function PageApprendre() {
  const premiers = listes().filter(
    (l) => l.id === 'quizlet_40_mots' || l.id === 'kit_apprendre_chinois'
  );
  const mots = rubrique('mots');
  return (
    <>
      <Ariane etapes={[{ nom: 'Apprendre le mandarin' }]} />
      <header className="rubrique-tete">
        <p className="sur-titre">Langue</p>
        <h1>Apprendre le mandarin</h1>
        <p className="chapo">
          Le mandarin a quatre tons, plus un ton neutre. Changer de ton change
          le mot : mā veut dire maman, mǎ veut dire cheval. Les cours arrivent.
          En attendant, trois outils pour habituer l&apos;oreille et la bouche.
        </p>
      </header>

      <ul className="outils">
        {OUTILS.map((o) => (
          <li key={o.href}>
            <Link className="outil-carte" href={o.href}>
              <span className="outil-zh" lang="zh-Hans" aria-hidden="true">
                {o.zh}
              </span>
              <span className="outil-nom">{o.nom}</span>
              <span className="outil-desc">{o.desc}</span>
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="les-tons">
        <h2 id="les-tons">Cinq mots sur une seule syllabe</h2>
        <p>La syllabe ma, dite de cinq façons, donne cinq mots.</p>
        <ul className="tons">
          {TONS.map((t) => (
            <li key={t.zh} className="ton">
              <span className="ton-zh" lang="zh-Hans">
                {t.zh}
              </span>
              <span className="ton-py">{t.py}</span>
              <small>
                {t.ton} : {t.forme}
              </small>
              <small>{t.sens}</small>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="premiers-mots">
        <h2 id="premiers-mots">Les premiers mots</h2>
        <ul>
          {premiers.map((l) => (
            <li key={l.id}>
              <Link href={`/listes/${l.slug}/`}>{l.nom}</Link> ({l.n} titres)
            </li>
          ))}
          {mots ? (
            <li>
              La rubrique <Link href="/mots/">{mots.nom}</Link> : les mots que
              les albums expliquent, et tous ceux que les Chinois connaissent
            </li>
          ) : null}
        </ul>
      </section>

      <div className="a-venir">
        <p>
          <b>Ce qui arrive</b> : les sons du pinyin un par un, les caractères et
          l&apos;ordre des traits, le vocabulaire par niveau, et des révisions
          qui se souviennent de vous si vous avez un compte.{' '}
          <Link href="/a-propos/#feuille-de-route">
            Voir la feuille de route
          </Link>
        </p>
      </div>
    </>
  );
}
