'use client';

// Le bouton « Menu » : c'est le mot que les albums impriment (▸ La suite : menu Légendes > Cháng'é),
// il doit donc se voir tout de suite, en haut à droite, sur téléphone comme sur ordinateur.
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export interface GroupeMenu {
  nom: string;
  liens: { href: string; nom: string }[];
}

export function Menu({ groupes }: { groupes: GroupeMenu[] }) {
  const [ouvert, setOuvert] = useState(false);
  const chemin = usePathname();
  const bouton = useRef<HTMLButtonElement>(null);
  const panneau = useRef<HTMLElement>(null);

  useEffect(() => setOuvert(false), [chemin]);
  useEffect(() => {
    if (!ouvert) return;
    const clic = (ev: MouseEvent) => {
      const t = ev.target as Node;
      if (!panneau.current?.contains(t) && !bouton.current?.contains(t))
        setOuvert(false);
    };
    const touche = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setOuvert(false);
        bouton.current?.focus();
      }
    };
    document.addEventListener('click', clic);
    document.addEventListener('keydown', touche);
    panneau.current?.querySelector('a')?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('click', clic);
      document.removeEventListener('keydown', touche);
    };
  }, [ouvert]);

  return (
    <>
      <button
        ref={bouton}
        type="button"
        className="tete-bouton"
        aria-expanded={ouvert}
        aria-controls="menu-panneau"
        onClick={() => setOuvert((o) => !o)}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          {ouvert ? (
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M3 5.5h14M3 10h14M3 14.5h14"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          )}
        </svg>
        Menu
      </button>
      <nav
        ref={panneau}
        id="menu-panneau"
        className="menu-panneau"
        aria-label="Menu"
        hidden={!ouvert}
      >
        {groupes.map((g) => (
          <div className="menu-groupe" key={g.nom}>
            <p>{g.nom}</p>
            <ul>
              {g.liens.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={chemin === l.href ? 'page' : undefined}
                  >
                    {l.nom}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}
