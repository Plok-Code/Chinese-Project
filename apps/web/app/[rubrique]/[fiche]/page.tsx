import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Ariane, Zh } from '@/components/kapian/elements';
import { Garder } from '@/components/kapian/garder';
import {
  album,
  cheminAlbum,
  element,
  fiche,
  ficheParChemin,
  fiches,
  pagesDe,
  rubrique,
} from '@/lib/kapian/donnees';
import { enLigneZh, markdown } from '@/lib/kapian/markdown';

export const dynamicParams = false;

export function generateStaticParams() {
  return fiches().map((f) => ({ rubrique: f.rubrique, fiche: f.slug }));
}

interface Params {
  params: { rubrique: string; fiche: string };
}

export function generateMetadata({ params }: Params): Metadata {
  const f = fiche(params.rubrique, params.fiche);
  if (!f) return {};
  return {
    title: f.titre,
    description: f.resume,
    openGraph: { title: f.titre, description: f.resume },
  };
}

export default function PageFiche({ params }: Params) {
  const f = fiche(params.rubrique, params.fiche);
  const r = rubrique(params.rubrique);
  if (!f || !r) notFound();

  // Où les albums en parlent : d'abord la page qui renvoie ici, puis les pages qui croisent la fiche.
  const renvois = f.renvois.filter((x) => album(x.album));
  const vus = new Set(renvois.map((x) => `${x.album}:${x.page}`));
  const cites: { album: number; page: number }[] = [];
  for (const u of f.uids)
    for (const [a, p] of pagesDe(u))
      if (!vus.has(`${a}:${p}`)) {
        vus.add(`${a}:${p}`);
        cites.push({ album: a, page: p });
      }
  cites.sort((x, y) => x.album - y.album || x.page - y.page);
  const carte =
    f.carte || f.uids.map((u) => element(u)?.[6] ?? '').find(Boolean) || '';
  const liens = f.liens
    .map((c) => ficheParChemin(c))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const retour = renvois[0] ?? cites[0];

  return (
    <>
      {f.statut !== 'publie' ? (
        <p className="bandeau-brouillon">
          Brouillon : cette fiche n&apos;est pas encore publiée.
        </p>
      ) : null}
      <Ariane etapes={[{ href: `/${r.id}/`, nom: r.nom }, { nom: f.titre }]} />
      <article className="fiche">
        <header className="fiche-tete">
          <p className="sur-titre">{f.type || r.nom}</p>
          <Zh as="h1">{f.titre}</Zh>
          {f.zh || f.py ? (
            <p className="noms">
              {f.zh ? (
                <span className="zh" lang="zh-Hans">
                  {f.zh}
                </span>
              ) : null}
              {f.py ? <span className="py">{f.py}</span> : null}
            </p>
          ) : null}
          {f.resume ? (
            <Zh as="p" className="resume">
              {f.resume}
            </Zh>
          ) : null}
          {renvois.length || cites.length ? (
            <div className="dans-albums">
              {renvois.map((x) => (
                <Link
                  key={`r${x.album}:${x.page}`}
                  className="renvoi"
                  href={cheminAlbum(x.album, x.page)}
                >
                  ▸ La suite de {album(x.album)?.code} · p. {x.page}
                </Link>
              ))}
              {cites.length ? (
                <p className="aussi-cite">
                  {renvois.length ? 'Aussi dans' : 'Dans'} :{' '}
                  {cites.map((x) => (
                    <Link
                      key={`c${x.album}:${x.page}`}
                      className="renvoi"
                      href={cheminAlbum(x.album, x.page)}
                    >
                      {album(x.album)?.code} · p. {x.page}
                    </Link>
                  ))}
                </p>
              ) : null}
            </div>
          ) : null}
          {carte ? (
            <p className="carte-jeu">
              <span className="carte-cadre" aria-hidden="true" />
              <span>
                Carte de l&apos;album : <b>{carte}</b>
              </span>
            </p>
          ) : null}
          <div className="fiche-actions">
            <Garder chemin={f.chemin} />
          </div>
        </header>

        {f.faits.length ? (
          <dl className="faits">
            {f.faits
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd dangerouslySetInnerHTML={{ __html: enLigneZh(v) }} />
                </div>
              ))}
          </dl>
        ) : null}

        <div
          className="texte"
          dangerouslySetInnerHTML={{ __html: markdown(f.corps) }}
        />

        {liens.length ? (
          <section className="plus-loin">
            <h2>Pour aller plus loin</h2>
            <ul>
              {liens.map((l) => (
                <li key={l.chemin}>
                  <Link href={l.chemin}>
                    <span className="lien-rub">
                      {rubrique(l.rubrique)?.nom}
                    </span>
                    <Zh>{l.titre}</Zh>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {f.sources.length ? (
          <section className="sources">
            <h2>Sources</h2>
            <ul>
              {f.sources.map(([t, u]) => (
                <li key={t + u}>
                  {/^https?:\/\//.test(u) ? (
                    <a href={u} rel="noopener">
                      {t}
                    </a>
                  ) : (
                    `${t} ${u}`.trim()
                  )}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {retour ? (
          <aside className="retour-album">
            <p>
              Vous lisiez {album(retour.album)?.code}, page {retour.page} ?
            </p>
            <Link
              className="bouton second"
              href={cheminAlbum(retour.album, retour.page)}
            >
              Retour à la page {retour.page}
            </Link>
          </aside>
        ) : null}
      </article>
    </>
  );
}
