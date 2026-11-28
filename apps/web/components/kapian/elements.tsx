// Petits éléments communs aux pages (rendus au moment de la construction).
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import type { Album, Fiche } from '@/lib/kapian/donnees';
import { echapper, zhSpans } from '@/lib/kapian/texte';

/** Texte qui peut contenir du chinois : le chinois reçoit sa police et sa langue. */
export function Zh({
  children,
  as: Balise = 'span',
  className,
}: {
  children: string;
  as?: 'span' | 'p' | 'h1' | 'h2';
  className?: string;
}) {
  return (
    <Balise
      className={className}
      dangerouslySetInnerHTML={{ __html: zhSpans(echapper(children)) }}
    />
  );
}

export function Ariane({
  etapes,
}: {
  etapes: { href?: string; nom: string }[];
}) {
  return (
    <nav className="ariane" aria-label="Fil d'Ariane">
      <Link href="/">Kapian</Link>
      {etapes.map((e) => (
        <span key={e.nom}>
          {' › '}
          {e.href ? (
            <Link href={e.href}>{e.nom}</Link>
          ) : (
            <span aria-current="page">{e.nom}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Vignette({ fiche }: { fiche: Fiche }) {
  return (
    <li className="vignette">
      <Link href={fiche.chemin}>
        {fiche.zh ? (
          <span className="vignette-zh" lang="zh-Hans" aria-hidden="true">
            {fiche.zh.slice(0, 4)}
          </span>
        ) : null}
        <span className="vignette-type">{fiche.type}</span>
        <Zh className="vignette-titre">{fiche.titre}</Zh>
        <Zh className="vignette-resume">{fiche.resume}</Zh>
      </Link>
    </li>
  );
}

export function Couverture({
  album,
  grande = false,
  lien = true,
}: {
  album: Album;
  grande?: boolean;
  lien?: boolean;
}) {
  const contenu: ReactNode = (
    <>
      <span className="couv-code">{album.code}</span>
      <span className="couv-titre">{album.titre}</span>
    </>
  );
  const style = { '--cuir': album.cuir } as CSSProperties;
  if (!lien)
    return (
      <div className={grande ? 'couv grande' : 'couv'} style={style}>
        {contenu}
      </div>
    );
  return (
    <Link
      className={grande ? 'couv grande' : 'couv'}
      href={`/albums/${album.slug}/`}
      style={style}
    >
      {contenu}
    </Link>
  );
}

export function CouvertureAVenir() {
  return (
    <div className="couv couv-vide">
      <span className="couv-code">La suite</span>
      <span className="couv-titre">arrive album par album</span>
    </div>
  );
}
