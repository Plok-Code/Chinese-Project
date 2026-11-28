'use client';

// Champs des formulaires de compte : étiquette visible, aide, erreur annoncée aux lecteurs d'écran.
import { useState, type InputHTMLAttributes } from 'react';

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface PropsChamp {
  id: string;
  label: string;
  valeur: string;
  changer: (v: string) => void;
  aide?: string | undefined;
  erreur?: string | undefined;
  attributs?: InputHTMLAttributes<HTMLInputElement>;
}

function decrit(
  id: string,
  aide?: string,
  erreur?: string
): string | undefined {
  const ids = [aide ? `${id}-aide` : '', erreur ? `${id}-erreur` : '']
    .filter(Boolean)
    .join(' ');
  return ids || undefined;
}

export function Champ({
  id,
  label,
  valeur,
  changer,
  aide,
  erreur,
  attributs = {},
}: PropsChamp) {
  return (
    <div className="champ">
      <label htmlFor={id}>{label}</label>
      <input
        {...attributs}
        id={id}
        value={valeur}
        onChange={(e) => changer(e.target.value)}
        aria-invalid={erreur ? true : undefined}
        aria-describedby={decrit(id, aide, erreur)}
      />
      {aide ? (
        <span id={`${id}-aide`} className="aide">
          {aide}
        </span>
      ) : null}
      {erreur ? (
        <span id={`${id}-erreur`} className="erreur">
          {erreur}
        </span>
      ) : null}
    </div>
  );
}

export function ChampMotDePasse({
  id,
  label,
  valeur,
  changer,
  aide,
  erreur,
  nouveau,
}: Omit<PropsChamp, 'attributs'> & { nouveau: boolean }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="champ">
      <label htmlFor={id}>{label}</label>
      <div className="mot-de-passe">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          autoComplete={nouveau ? 'new-password' : 'current-password'}
          autoCapitalize="off"
          spellCheck={false}
          value={valeur}
          onChange={(e) => changer(e.target.value)}
          aria-invalid={erreur ? true : undefined}
          aria-describedby={decrit(id, aide, erreur)}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-pressed={visible}
          aria-controls={id}
        >
          {visible ? 'Masquer' : 'Afficher'}
        </button>
      </div>
      {aide ? (
        <span id={`${id}-aide`} className="aide">
          {aide}
        </span>
      ) : null}
      {erreur ? (
        <span id={`${id}-erreur`} className="erreur">
          {erreur}
        </span>
      ) : null}
    </div>
  );
}

/** Met le curseur dans le premier champ en erreur, pour qu'on voie tout de suite quoi corriger. */
export function allerAuPremier(
  erreurs: Record<string, string>,
  ids: Record<string, string>
): void {
  const premier = Object.keys(ids).find((k) => erreurs[k]);
  if (premier) document.getElementById(ids[premier] ?? '')?.focus();
}
