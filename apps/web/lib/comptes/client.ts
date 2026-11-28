// Comptes Kapian : Supabase (authentification et petite base de données), appelé depuis le navigateur.
// Les deux valeurs viennent de la mise en ligne (variables du dépôt GitHub). Sans elles, le site
// fonctionne normalement et la page Compte annonce que les comptes ouvrent bientôt.
// La clé « publishable » (anciennement « anon ») est faite pour être publique : ce sont les règles de la base (RLS)
// qui protègent les données. La clé « secret » (ou « service_role ») ne doit jamais venir ici.
import type { SupabaseClient } from '@supabase/supabase-js';
import { BASE } from '@/lib/kapian/texte';

const URL_SUPABASE = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const CLE_PUBLIQUE = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';

export const COMPTES_OUVERTS = URL_SUPABASE !== '' && CLE_PUBLIQUE !== '';

let promesse: Promise<SupabaseClient> | null = null;

/** Le client Supabase, chargé à la demande (la bibliothèque ne pèse rien tant que les comptes sont fermés). */
export function clientComptes(): Promise<SupabaseClient> | null {
  if (!COMPTES_OUVERTS) return null;
  promesse ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(URL_SUPABASE, CLE_PUBLIQUE, {
      auth: {
        // Flux « implicite » : les liens reçus par e-mail (confirmation, nouveau mot de passe) marchent même
        // ouverts sur un autre appareil que celui de l'inscription, ce que le flux PKCE ne permet pas.
        flowType: 'implicit',
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: 'kapian-session',
      },
    })
  );
  return promesse;
}

/** Adresse complète d'une page du site, pour les liens envoyés par e-mail (confirmation, mot de passe). */
export function adresseAbsolue(chemin: string): string {
  return `${window.location.origin}${BASE}${chemin}`;
}

/** Messages d'erreur de Supabase, en français et avec la marche à suivre. */
export function messageErreur(
  e:
    | {
        message?: string | undefined;
        code?: string | undefined;
        status?: number | undefined;
      }
    | null
    | undefined
): string {
  const m = `${e?.code ?? ''} ${e?.message ?? ''}`.toLowerCase();
  if (m.includes('invalid login') || m.includes('invalid_credentials'))
    return 'Adresse ou mot de passe incorrect.';
  if (m.includes('email not confirmed') || m.includes('email_not_confirmed'))
    return "Votre adresse n'est pas encore confirmée : ouvrez le lien reçu par e-mail.";
  if (m.includes('already registered') || m.includes('user_already_exists'))
    return 'Un compte existe déjà avec cette adresse. Connectez-vous, ou demandez un nouveau mot de passe.';
  if (
    m.includes('rate limit') ||
    m.includes('over_email_send_rate_limit') ||
    e?.status === 429
  )
    return 'Trop de demandes en peu de temps. Réessayez dans quelques minutes.';
  if (m.includes('weak') || m.includes('password should'))
    return 'Ce mot de passe est trop simple : prenez au moins 8 caractères, avec des lettres et des chiffres.';
  if (m.includes('same_password') || m.includes('different from the old'))
    return "Le nouveau mot de passe doit être différent de l'ancien.";
  if (m.includes('invalid email') || m.includes('email_address_invalid'))
    return "Cette adresse e-mail n'est pas valide.";
  if (m.includes('signup') && m.includes('disabled'))
    return 'Les inscriptions sont fermées pour le moment.';
  if (m.includes('fetch') || m.includes('network'))
    return 'Connexion impossible pour le moment. Vérifiez votre réseau, puis réessayez.';
  return "Quelque chose n'a pas marché. Réessayez dans un instant.";
}
