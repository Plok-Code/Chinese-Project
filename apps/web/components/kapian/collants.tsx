'use client';

// Mesure la hauteur de l'en-tête et de la barre d'album, qui restent collés en haut de l'écran.
// Une ancre (#p67, #feuille-de-route…) s'arrête juste en dessous, au lieu de passer derrière.
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

export function MesureCollants() {
  const chemin = usePathname();

  useEffect(() => {
    const racine = document.documentElement;
    const tete = document.querySelector<HTMLElement>('.tete');
    const barre = document.querySelector<HTMLElement>('.barre-album');
    const mesurer = () => {
      if (tete)
        racine.style.setProperty('--haut-tete', `${tete.offsetHeight}px`);
      racine.style.setProperty(
        '--haut-barre',
        `${barre ? barre.offsetHeight : 0}px`
      );
    };
    mesurer();
    // Le navigateur a pu viser l'ancre avant la mesure : on la vise à nouveau.
    const ancre = window.location.hash.slice(1);
    if (ancre)
      document.getElementById(decodeURIComponent(ancre))?.scrollIntoView();
    const obs = new ResizeObserver(mesurer);
    if (tete) obs.observe(tete);
    if (barre) obs.observe(barre);
    return () => obs.disconnect();
  }, [chemin]);

  return null;
}
