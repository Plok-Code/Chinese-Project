'use client';

// État du compte, partagé par l'en-tête, la page Compte et le bouton « Garder ».
import type { SupabaseClient, User } from '@supabase/supabase-js';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { clientComptes, COMPTES_OUVERTS } from './client';

export interface Profil {
  numero: number;
  pseudo: string;
  nouvelles: boolean;
  cree_le: string;
}

export interface EtatCompte {
  /** false tant qu'on ne sait pas encore si quelqu'un est connecté */
  pret: boolean;
  ouverts: boolean;
  sb: SupabaseClient | null;
  utilisateur: User | null;
  profil: Profil | null;
  /** vrai quand on arrive par le lien « nouveau mot de passe » reçu par e-mail */
  recuperation: boolean;
  rafraichirProfil: () => Promise<void>;
}

const Contexte = createContext<EtatCompte>({
  pret: true,
  ouverts: false,
  sb: null,
  utilisateur: null,
  profil: null,
  recuperation: false,
  rafraichirProfil: async () => undefined,
});

export function useCompte(): EtatCompte {
  return useContext(Contexte);
}

export function SessionComptes({ children }: { children: ReactNode }) {
  const [pret, setPret] = useState(!COMPTES_OUVERTS);
  const [sb, setSb] = useState<SupabaseClient | null>(null);
  const [utilisateur, setUtilisateur] = useState<User | null>(null);
  const [profil, setProfil] = useState<Profil | null>(null);
  const [recuperation, setRecuperation] = useState(false);

  useEffect(() => {
    const p = clientComptes();
    if (!p) return;
    let vivant = true;
    let desabonner: (() => void) | null = null;
    p.then(async (client) => {
      if (!vivant) return;
      setSb(client);
      const { data: abo } = client.auth.onAuthStateChange(
        (evenement, session) => {
          if (evenement === 'PASSWORD_RECOVERY') setRecuperation(true);
          setUtilisateur(session?.user ?? null);
          setPret(true);
        }
      );
      desabonner = () => abo.subscription.unsubscribe();
      const { data } = await client.auth.getSession();
      if (!vivant) return;
      setUtilisateur(data.session?.user ?? null);
      setPret(true);
    }).catch(() => setPret(true));
    return () => {
      vivant = false;
      desabonner?.();
    };
  }, []);

  const rafraichirProfil = useCallback(async () => {
    if (!sb || !utilisateur) {
      setProfil(null);
      return;
    }
    const { data } = await sb
      .from('profils')
      .select('numero, pseudo, nouvelles, cree_le')
      .eq('id', utilisateur.id)
      .maybeSingle<Profil>();
    setProfil(data ?? null);
  }, [sb, utilisateur]);

  useEffect(() => {
    void rafraichirProfil();
  }, [rafraichirProfil]);

  const valeur = useMemo<EtatCompte>(
    () => ({
      pret,
      ouverts: COMPTES_OUVERTS,
      sb,
      utilisateur,
      profil,
      recuperation,
      rafraichirProfil,
    }),
    [pret, sb, utilisateur, profil, recuperation, rafraichirProfil]
  );
  return <Contexte.Provider value={valeur}>{children}</Contexte.Provider>;
}
