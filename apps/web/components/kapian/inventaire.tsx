'use client';

// L'inventaire complet d'une rubrique : chargé seulement quand on le demande, filtrable, 300 lignes à la fois.
// Une adresse en ?q=… (venue de la recherche) l'ouvre directement, filtré.
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { BASE, nombre, plier } from '@/lib/kapian/texte';

type Ligne = [string, string, string, string, string];
const PAS = 300;

export function Inventaire({
  rubrique,
  nom,
  total,
}: {
  rubrique: string;
  nom: string;
  total: number;
}) {
  const [lignes, setLignes] = useState<Ligne[] | null>(null);
  const [ouvert, setOuvert] = useState(false);
  const [erreur, setErreur] = useState(false);
  const [filtre, setFiltre] = useState('');
  const [montrees, setMontrees] = useState(PAS);

  function ouvrir() {
    setOuvert(true);
    if (lignes) return;
    fetch(`${BASE}/donnees/inventaire/${rubrique}.json`)
      .then((r) => r.json() as Promise<Ligne[]>)
      .then(setLignes)
      .catch(() => setErreur(true));
  }

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q');
    if (q) {
      setFiltre(q);
      ouvrir();
      document.getElementById('inventaire')?.scrollIntoView({ block: 'start' });
    }
    // une seule fois, à l'arrivée sur la page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cles = useMemo(
    () =>
      lignes?.map((l) => ` ${plier(l[0])} ${plier(l[1])} ${plier(l[2])}`) ?? [],
    [lignes]
  );
  const vues = useMemo(() => {
    if (!lignes) return [];
    const k = plier(filtre);
    return k ? lignes.filter((_, i) => cles[i]?.includes(k)) : lignes;
  }, [lignes, cles, filtre]);

  return (
    <section className="inventaire" id="inventaire">
      <h2>Tout ce qu&apos;on connaît en Chine, rubrique {nom}</h2>
      <p>
        L&apos;inventaire complet, du plus connu au moins connu. Les noms
        soulignés ont déjà leur fiche ; les autres l&apos;auront quand un album
        en parlera.
      </p>
      {!ouvert ? (
        <button type="button" className="bouton" onClick={ouvrir}>
          Afficher les {nombre(total)} éléments
        </button>
      ) : (
        <div className="inventaire-zone">
          <label className="vh" htmlFor={`filtre-${rubrique}`}>
            Filtrer l&apos;inventaire
          </label>
          <input
            className="filtre"
            id={`filtre-${rubrique}`}
            type="search"
            value={filtre}
            placeholder="Filtrer : chinois, pinyin ou français"
            onChange={(ev) => {
              setFiltre(ev.target.value);
              setMontrees(PAS);
            }}
          />
          <p className="inventaire-compte" aria-live="polite">
            {erreur
              ? "L'inventaire n'a pas pu se charger. Vérifiez la connexion, puis réessayez."
              : !lignes
                ? 'Chargement…'
                : filtre.trim()
                  ? `${nombre(vues.length)} élément${vues.length > 1 ? 's' : ''} sur ${nombre(lignes.length)}`
                  : `${nombre(lignes.length)} éléments`}
          </p>
          {lignes ? (
            <div className="table-defile">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Chinois</th>
                    <th scope="col">Pinyin</th>
                    <th scope="col">En français</th>
                    <th scope="col">Connu de</th>
                  </tr>
                </thead>
                <tbody>
                  {vues.slice(0, montrees).map((l, i) => (
                    <tr key={`${l[0]}${l[2]}${i}`}>
                      <td lang="zh-Hans">{l[0]}</td>
                      <td>{l[1]}</td>
                      <td>{l[4] ? <Link href={l[4]}>{l[2]}</Link> : l[2]}</td>
                      <td
                        className={
                          l[3] === 'tout le monde' ? 'tous' : undefined
                        }
                      >
                        {l[3]}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          {vues.length > montrees ? (
            <button
              type="button"
              className="bouton second plus"
              onClick={() => setMontrees((m) => m + PAS)}
            >
              Afficher {nombre(Math.min(PAS, vues.length - montrees))} de plus
            </button>
          ) : null}
        </div>
      )}
    </section>
  );
}
