'use client';

import Link from 'next/link';
import { useCompte } from '@/lib/comptes/session';

export function BoutonCompte() {
  const { utilisateur, profil } = useCompte();
  const nom = profil?.pseudo ?? '';
  if (utilisateur)
    return (
      <Link
        href="/compte/"
        className="tete-bouton compte"
        aria-label={nom ? `Mon compte (${nom})` : 'Mon compte'}
      >
        <span className="compte-initiale" aria-hidden="true">
          {(nom || utilisateur.email || '?').slice(0, 1).toUpperCase()}
        </span>
        <span className="compte-mot">Mon compte</span>
      </Link>
    );
  return (
    <Link href="/compte/" className="tete-bouton compte">
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <circle
          cx="10"
          cy="7"
          r="3.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M3.5 17c.9-3.2 3.4-4.9 6.5-4.9s5.6 1.7 6.5 4.9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <span className="compte-mot">Compte</span>
    </Link>
  );
}
