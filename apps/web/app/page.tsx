import Link from 'next/link';
import { AllerPage } from '@/components/kapian/aller-page';
import {
  Couverture,
  CouvertureAVenir,
  Vignette,
} from '@/components/kapian/elements';
import { Recherche } from '@/components/kapian/recherche';
import {
  albums,
  compteRubrique,
  fiches,
  inventaire,
  listes,
  reglages,
  rubriques,
} from '@/lib/kapian/donnees';
import { OUTILS } from '@/lib/kapian/recherche';
import { nombre, pluriel } from '@/lib/kapian/texte';

export default function Accueil() {
  const lesAlbums = albums();
  const courts = lesAlbums.map((a) => ({
    n: a.n,
    code: a.code,
    slug: a.slug,
    pages: a.pages.length,
  }));
  const toutes = fiches();
  const premiere =
    toutes.find((f) => f.chemin === '/legendes/chang-e/') ?? toutes[0];
  const total = inventaire().length;
  const socle = inventaire().reduce((s, e) => s + (e[7] ? 1 : 0), 0);
  const lesListes = listes();
  const outils = OUTILS.filter((o) => o.u !== '/apprendre/');

  return (
    <>
      <p className="chantier">
        <span className="pastille" aria-hidden="true" />
        <b>Site en construction.</b> Déjà là : la suite des albums,{' '}
        {rubriques.length} rubriques, {lesListes.length} listes et trois outils
        pour le mandarin.{' '}
        <Link href="/a-propos/#feuille-de-route">Ce qui arrive</Link>
      </p>

      <section className="une">
        <div className="une-texte">
          <p className="sur-titre">La Chine en cartes</p>
          <h1>
            Vous venez d&apos;un album CHINE&nbsp;? Vous êtes au bon endroit.
          </h1>
          <p className="chapo">
            Les albums citent en passant une légende, un film, une chanson, un
            moment d&apos;histoire. Ici, on vous en raconte la suite. Et le site
            grandit : il servira bientôt à apprendre le mandarin, à comprendre
            la Chine et à y vivre.
          </p>
          <Recherche grand />
        </div>
        <div className="une-sceau" aria-hidden="true">
          <span>卡</span>
          <span>片</span>
        </div>
      </section>

      <ul className="chemins">
        <li className="chemin">
          <span className="num-chemin">Une page vous envoie ici</span>
          <h2>Suivre un renvoi</h2>
          <p className="facsimile">
            ▸ La suite : menu Légendes &gt; Cháng&apos;é
          </p>
          <p>
            Ouvrez le Menu en haut à droite, choisissez la rubrique, puis le
            titre.
          </p>
          <ol className="etapes" aria-label="Le chemin">
            <li>
              <span>Menu</span>
            </li>
            <li>
              <span>Légendes</span>
            </li>
            <li>
              <span>Cháng&apos;é</span>
            </li>
          </ol>
          {premiere ? (
            <Link className="bouton second" href={premiere.chemin}>
              Essayer avec {premiere.titre}
            </Link>
          ) : null}
        </li>
        <li className="chemin">
          <span className="num-chemin">Vous lisez une page</span>
          <h2>Ce qui prolonge une page</h2>
          <p>
            Tapez le numéro de la page : vous verrez ses cartes et les fiches
            qui la prolongent.
          </p>
          <AllerPage albums={courts} />
        </li>
        <li className="chemin">
          <span className="num-chemin">Les premiers lecteurs</span>
          <h2>Créer votre compte</h2>
          <p>
            Gardez les fiches qui vous plaisent, et recevez si vous le voulez un
            e-mail quand un album sort.
          </p>
          <Link className="bouton" href="/compte/">
            Créer mon compte
          </Link>
        </li>
      </ul>

      <section className="bloc">
        <div className="bloc-tete">
          <h2>Les albums</h2>
          <Link href="/albums/">Tous les albums</Link>
        </div>
        <ul className="couvs">
          {lesAlbums.map((a) => (
            <li key={a.n}>
              <Couverture album={a} />
            </li>
          ))}
          <li>
            <CouvertureAVenir />
          </li>
        </ul>
      </section>

      {toutes.length ? (
        <section className="bloc">
          <h2>Fiches à lire</h2>
          <ul className="grille-fiches">
            {toutes.slice(0, 8).map((f) => (
              <Vignette key={f.chemin} fiche={f} />
            ))}
          </ul>
        </section>
      ) : null}

      <section className="bloc">
        <h2>Les rubriques</h2>
        <p className="chapo">
          {nombre(total)} choses que les Chinois connaissent, dont{' '}
          {nombre(socle)} que tout le monde connaît, rangées en{' '}
          {rubriques.length} rubriques. Chacune reçoit ses fiches au fil des
          albums.
        </p>
        {reglages.groupes.map((g) => (
          <div key={g}>
            <h3 className="groupe">{g}</h3>
            <ul className="grille-rubriques">
              {rubriques
                .filter((r) => r.groupe === g)
                .map((r) => {
                  const c = compteRubrique(r.id);
                  return (
                    <li key={r.id}>
                      <Link href={`/${r.id}/`}>
                        <span className="rub-nom">{r.nom}</span>
                        <span className="rub-desc">{r.desc}</span>
                        <span className="rub-compte">
                          {c.fiches
                            ? `${pluriel(c.fiches, 'fiche', 'fiches')} · `
                            : ''}
                          {nombre(c.elements)} recensés
                        </span>
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </section>

      <section className="bloc">
        <div className="bloc-tete">
          <h2>Apprendre le mandarin</h2>
          <Link href="/apprendre/">Tout voir</Link>
        </div>
        <p className="chapo">
          Trois outils pour l&apos;oreille et la bouche, en attendant les cours.
        </p>
        <ul className="outils">
          {outils.map((o, i) => (
            <li key={o.u}>
              <Link className="outil-carte" href={o.u}>
                <span className="outil-zh" lang="zh-Hans" aria-hidden="true">
                  {['读', '听', '写'][i]}
                </span>
                <span className="outil-nom">{o.t}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bloc">
        <div className="bloc-tete">
          <h2>Les listes</h2>
          <Link href="/listes/">Les {lesListes.length} listes</Link>
        </div>
        <p className="chapo">
          Les chansons, films, séries, livres et lieux que tout Chinois connaît,
          avec où les trouver depuis la France.
        </p>
        <ul className="grille-listes">
          {lesListes
            .filter((l) =>
              [
                'Radio 90',
                'Films que tout Chinois a vus',
                'Poésie',
                'Gala du Nouvel An',
                'Séries cultes',
                'Tour de Chine des saveurs',
              ].includes(l.nom)
            )
            .map((l) => (
              <li key={l.id}>
                <Link href={`/listes/${l.slug}/`}>
                  <span>{l.nom}</span>
                  <small>{l.n} titres</small>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section className="rejoindre">
        <div>
          <h2>Kapian se construit avec ses lecteurs</h2>
          <p>
            Le site s&apos;enrichit à chaque album. Créez votre compte : vous
            gardez vos fiches, et vous faites partie des premiers.
          </p>
        </div>
        <Link className="bouton" href="/compte/">
          Créer mon compte
        </Link>
      </section>
    </>
  );
}
