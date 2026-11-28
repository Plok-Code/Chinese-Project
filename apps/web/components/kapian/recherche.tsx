'use client';

// Recherche du site : se charge au premier usage, accepte caractères, pinyin avec ou sans tons, français.
// Quand l'index principal trouve peu, un second index (tout l'inventaire) mène au moins à la bonne rubrique.
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { BASE, plier } from '@/lib/kapian/texte';

interface Entree {
  t: string;
  z: string;
  r: string;
  u: string;
  k: string;
  p?: string;
}
interface Trouve {
  t: string;
  z: string;
  r: string;
  u: string;
  inv?: boolean;
}

let index: Entree[] | null = null;
let chargement: Promise<Entree[]> | null = null;
function charger(): Promise<Entree[]> {
  if (index) return Promise.resolve(index);
  chargement ??= fetch(`${BASE}/donnees/recherche.json`)
    .then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<Entree[]>;
    })
    .then((d) => {
      d.forEach((x) => (x.p = plier(x.t)));
      index = d;
      return d;
    })
    .catch((e: unknown) => {
      chargement = null;
      throw e;
    });
  return chargement;
}

type Ligne = [string, string, string, string];
let inv: { l: Ligne; k: string }[] | null = null;
let nomsRub: Record<string, string> = {};
let chargementInv: Promise<{ l: Ligne; k: string }[]> | null = null;
function chargerInventaire() {
  if (inv) return Promise.resolve(inv);
  chargementInv ??= fetch(`${BASE}/donnees/recherche-inventaire.json`)
    .then((r) => r.json() as Promise<{ r: Record<string, string>; l: Ligne[] }>)
    .then((d) => {
      nomsRub = d.r;
      inv = d.l.map((l) => ({
        l,
        k: ` ${plier(l[0])} ${plier(l[1])} ${plier(l[2])}`,
      }));
      return inv;
    })
    .catch((e: unknown) => {
      chargementInv = null;
      throw e;
    });
  return chargementInv;
}

function chercher(q: string): Trouve[] {
  const k = plier(q);
  if (!k || !index) return [];
  const out: [number, Entree][] = [];
  for (const x of index) {
    const p = x.p ?? '';
    let s = -1;
    if (p === k) s = 0;
    else if (p.startsWith(k)) s = 1;
    else if (x.k.startsWith(k) || x.k.includes(` ${k}`)) s = 2;
    else if (p.includes(k) || x.k.includes(k)) s = 3;
    if (s >= 0)
      out.push([
        s +
          (x.r.startsWith('Liste ') ? 0.5 : 0) +
          (x.r === "Page d'album" ? 0.4 : 0),
        x,
      ]);
  }
  out.sort((a, b) => a[0] - b[0] || a[1].t.length - b[1].t.length);
  return out.slice(0, 12).map(([, x]) => x);
}

function chercherInventaire(q: string, deja: Set<string>): Trouve[] {
  const k = plier(q);
  if (k.length < 2 || !inv) return [];
  const out: [number, Ligne][] = [];
  for (const x of inv) {
    const i = x.k.indexOf(k);
    if (i < 0) continue;
    out.push([x.k[i - 1] === ' ' ? 0 : 1, x.l]);
    if (out.length > 400) break;
  }
  out.sort((a, b) => a[0] - b[0] || a[1][2].length - b[1][2].length);
  return out
    .map(([, l]) => l)
    .filter((l) => !deja.has(plier(l[2])))
    .slice(0, 6)
    .map((l) => ({
      t: l[2] || l[1] || l[0],
      z: l[0],
      r: `${nomsRub[l[3]] ?? l[3]} · pas encore de fiche`,
      u: `/${l[3]}/?q=${encodeURIComponent(l[0] || l[2])}`,
      inv: true,
    }));
}

export function Recherche({ grand = false }: { grand?: boolean }) {
  const id = useId();
  const router = useRouter();
  const [q, setQ] = useState('');
  const [res, setRes] = useState<Trouve[]>([]);
  const [ouvert, setOuvert] = useState(false);
  const [actif, setActif] = useState(-1);
  const [erreur, setErreur] = useState(false);
  const forme = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const t = q.trim();
    if (!t) {
      setRes([]);
      setOuvert(false);
      return;
    }
    let vivant = true;
    charger()
      .then(() => {
        if (!vivant) return;
        const r = chercher(t);
        setRes(r);
        setActif(-1);
        setErreur(false);
        setOuvert(true);
        if (r.length < 4 && plier(t).length >= 2)
          chargerInventaire()
            .then(() => {
              if (!vivant) return;
              const deja = new Set(r.map((x) => plier(x.t)));
              setRes([...r, ...chercherInventaire(t, deja)]);
            })
            .catch(() => undefined);
      })
      .catch(() => {
        if (!vivant) return;
        setErreur(true);
        setOuvert(true);
      });
    return () => {
      vivant = false;
    };
  }, [q]);

  useEffect(() => {
    const fermer = (ev: MouseEvent) => {
      if (forme.current && !forme.current.contains(ev.target as Node))
        setOuvert(false);
    };
    document.addEventListener('click', fermer);
    return () => document.removeEventListener('click', fermer);
  }, []);

  function aller(u: string) {
    setOuvert(false);
    setQ('');
    router.push(u);
  }

  const idListe = `${id}-res`;
  return (
    <form
      ref={forme}
      className={grand ? 'cherche cherche-grand' : 'cherche'}
      role="search"
      onSubmit={(ev) => {
        ev.preventDefault();
        const cible = res[Math.max(actif, 0)];
        if (cible) aller(cible.u);
      }}
    >
      <label className={grand ? 'recherche-etiquette' : 'vh'} htmlFor={id}>
        {grand
          ? "Tapez le nom lu dans l'album, avec ou sans accents"
          : 'Chercher dans le site'}
      </label>
      <input
        id={id}
        type="search"
        value={q}
        placeholder={grand ? 'Cháng’é, 嫦娥, chang e…' : 'Chercher'}
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="go"
        role="combobox"
        aria-autocomplete="list"
        aria-controls={idListe}
        aria-expanded={ouvert}
        onFocus={() => {
          charger().catch(() => undefined);
          if (q.trim()) setOuvert(true);
        }}
        onChange={(ev) => setQ(ev.target.value)}
        onKeyDown={(ev) => {
          if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
            if (!res.length) return;
            ev.preventDefault();
            setActif(
              (a) =>
                (a + (ev.key === 'ArrowDown' ? 1 : -1) + res.length) %
                res.length
            );
          } else if (ev.key === 'Escape') setOuvert(false);
        }}
      />
      <ol id={idListe} className="resultats" hidden={!ouvert}>
        {erreur ? (
          <li className="r-vide">
            La recherche n&apos;a pas pu se charger. Vérifiez la connexion, puis
            réessayez.
          </li>
        ) : res.length ? (
          res.map((x, i) => (
            <li key={x.u + i}>
              <Link
                href={x.u}
                className={i === actif ? 'actif' : undefined}
                onClick={(ev) => {
                  ev.preventDefault();
                  aller(x.u);
                }}
              >
                <span className="r-rub">{x.r}</span>
                {x.t}
                {x.z && x.z !== x.t ? (
                  <>
                    {' '}
                    <span lang="zh-Hans">{x.z}</span>
                  </>
                ) : null}
              </Link>
            </li>
          ))
        ) : (
          <li className="r-vide">
            Rien encore pour « {q.trim()} ». Essayez sans accents, en pinyin
            (chang e) ou en caractères chinois.
          </li>
        )}
      </ol>
    </form>
  );
}
