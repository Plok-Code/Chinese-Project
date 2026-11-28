'use client';

// « Aller à une page de l'album » : le lecteur tape le numéro de la page qu'il a sous les yeux.
import { usePathname, useRouter } from 'next/navigation';
import { useId, useState } from 'react';

export interface AlbumCourt {
  n: number;
  code: string;
  slug: string;
  pages: number;
}

export function AllerPage({
  albums,
  album,
}: {
  albums: AlbumCourt[];
  album?: number;
}) {
  const id = useId();
  const router = useRouter();
  const chemin = usePathname();
  const [choisi, setChoisi] = useState(
    album ?? albums[albums.length - 1]?.n ?? 1
  );
  const [page, setPage] = useState('');
  const [erreur, setErreur] = useState('');
  const a = albums.find((x) => x.n === choisi) ?? albums[0];
  if (!a) return null;

  return (
    <form
      className="aller-page"
      onSubmit={(ev) => {
        ev.preventDefault();
        const n = Number.parseInt(page, 10);
        if (!Number.isFinite(n) || n < 1 || n > a.pages) {
          setErreur(
            `${a.code} a ${a.pages} pages : tapez un numéro entre 1 et ${a.pages}.`
          );
          return;
        }
        setErreur('');
        const cible = `/albums/${a.slug}/`;
        if (chemin === cible) {
          window.location.hash = `p${n}`;
          document.getElementById(`p${n}`)?.scrollIntoView({ block: 'start' });
        } else router.push(`${cible}#p${n}`);
      }}
    >
      {albums.length > 1 || album === undefined ? (
        <label htmlFor={`${id}-a`}>
          Album
          <select
            id={`${id}-a`}
            value={choisi}
            onChange={(ev) => setChoisi(Number(ev.target.value))}
          >
            {albums.map((x) => (
              <option key={x.n} value={x.n}>
                {x.code}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label htmlFor={`${id}-p`}>
        Page
        <input
          id={`${id}-p`}
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          placeholder="67"
          value={page}
          aria-invalid={erreur ? true : undefined}
          aria-describedby={erreur ? `${id}-e` : undefined}
          onChange={(ev) =>
            setPage(ev.target.value.replace(/\D/g, '').slice(0, 3))
          }
        />
      </label>
      <button type="submit" className="bouton">
        Voir la page
      </button>
      {erreur ? (
        <p id={`${id}-e`} className="aller-erreur" role="alert">
          {erreur}
        </p>
      ) : null}
    </form>
  );
}
