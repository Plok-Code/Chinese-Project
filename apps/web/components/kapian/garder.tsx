'use client';

// « Garder cette fiche » : la fiche rejoint la liste du compte. Rien ne s'affiche tant que les comptes sont fermés.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useCompte } from '@/lib/comptes/session';

export function Garder({ chemin }: { chemin: string }) {
  const { ouverts, pret, sb, utilisateur } = useCompte();
  const [gardee, setGardee] = useState(false);
  const [occupe, setOccupe] = useState(false);
  const [erreur, setErreur] = useState(false);

  useEffect(() => {
    if (!sb || !utilisateur) return;
    let vivant = true;
    void sb
      .from('fiches_gardees')
      .select('fiche')
      .eq('fiche', chemin)
      .maybeSingle()
      .then(({ data }) => {
        if (vivant) setGardee(Boolean(data));
      });
    return () => {
      vivant = false;
    };
  }, [sb, utilisateur, chemin]);

  if (!ouverts || !pret) return null;

  const icone = (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M5 2.8h10v14.6l-5-3.6-5 3.6z"
        fill={gardee ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (!utilisateur)
    return (
      <Link
        className="garder"
        href={`/compte/?suite=${encodeURIComponent(chemin)}`}
      >
        {icone}
        Garder cette fiche
      </Link>
    );

  return (
    <>
      <button
        type="button"
        className="garder"
        aria-pressed={gardee}
        disabled={occupe}
        onClick={async () => {
          if (!sb) return;
          setOccupe(true);
          setErreur(false);
          const { error } = gardee
            ? await sb.from('fiches_gardees').delete().eq('fiche', chemin)
            : await sb.from('fiches_gardees').insert({ fiche: chemin });
          if (error) setErreur(true);
          else setGardee(!gardee);
          setOccupe(false);
        }}
      >
        {icone}
        {gardee ? 'Gardée dans mon compte' : 'Garder cette fiche'}
      </button>
      {erreur ? (
        <span className="petit-texte" role="alert">
          Pas pu enregistrer. Réessayez.
        </span>
      ) : null}
    </>
  );
}
