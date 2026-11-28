import type { Metadata, Viewport } from 'next';
import { Noto_Serif } from 'next/font/google';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';
import './kapian.css';
import { BoutonCompte } from '@/components/kapian/bouton-compte';
import { Menu, type GroupeMenu } from '@/components/kapian/menu';
import { Recherche } from '@/components/kapian/recherche';
import { SessionComptes } from '@/lib/comptes/session';
import { MesureCollants } from '@/components/kapian/collants';
import { reglages, rubriques, site } from '@/lib/kapian/donnees';

// Servie par le site lui-même au moment de la construction : aucun appel à Google chez le lecteur.
const serif = Noto_Serif({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  ...(site.adresse ? { metadataBase: new URL(site.adresse) } : {}),
  title: {
    default: `${site.nom} · ${site.sous_titre}`,
    template: `%s · ${site.nom}`,
  },
  description: site.accroche,
  openGraph: { type: 'website', locale: 'fr_FR', siteName: site.nom },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F6F1E7' },
    { media: '(prefers-color-scheme: dark)', color: '#16110E' },
  ],
};

const groupes: GroupeMenu[] = [
  {
    nom: 'Les albums',
    liens: [
      { href: '/albums/', nom: 'Albums' },
      { href: '/listes/', nom: 'Listes' },
    ],
  },
  ...reglages.groupes.map((g) => ({
    nom: g,
    liens: [
      ...rubriques
        .filter((r) => r.groupe === g)
        .map((r) => ({ href: `/${r.id}/`, nom: r.nom })),
      ...(g === 'Langue'
        ? [{ href: '/apprendre/', nom: 'Apprendre le mandarin' }]
        : []),
    ],
  })),
  {
    nom: 'Kapian',
    liens: [
      { href: '/compte/', nom: 'Mon compte' },
      { href: '/a-propos/', nom: 'À propos' },
    ],
  },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className={serif.variable}>
      <body>
        <SessionComptes>
          <MesureCollants />
          <a className="vh vh-focus" href="#contenu">
            Aller au contenu
          </a>
          <header className="tete">
            <div className="tete-in">
              <Link className="marque" href="/">
                <span className="sceau" aria-hidden="true">
                  <span>卡</span>
                  <span>片</span>
                </span>
                <span className="marque-nom">
                  {site.nom}
                  <small>{site.sous_titre}</small>
                </span>
              </Link>
              <Recherche />
              <BoutonCompte />
              <Menu groupes={groupes} />
            </div>
          </header>
          <main id="contenu" className="page k">
            {children}
          </main>
          <footer className="pied">
            <div className="pied-in">
              <p>
                <span className="sceau petit" aria-hidden="true">
                  <span>卡</span>
                  <span>片</span>
                </span>{' '}
                {site.nom}, la Chine album après album. Site en construction.
              </p>
              <nav aria-label="Pied de page">
                <ul>
                  <li>
                    <Link href="/a-propos/">À propos</Link>
                  </li>
                  <li>
                    <Link href="/apprendre/">Apprendre le mandarin</Link>
                  </li>
                  <li>
                    <Link href="/confidentialite/">Confidentialité</Link>
                  </li>
                  <li>
                    <Link href="/mentions-legales/">Mentions légales</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </footer>
        </SessionComptes>
      </body>
    </html>
  );
}
