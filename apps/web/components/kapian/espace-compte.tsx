'use client';

// La page Compte : créer un compte, se connecter, puis tout ce qu'un membre peut faire de son compte.
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import type { EntreeRecherche } from '@/lib/kapian/recherche';
import { adresseAbsolue, messageErreur } from '@/lib/comptes/client';
import { useCompte } from '@/lib/comptes/session';
import { BASE, nombre } from '@/lib/kapian/texte';
import { allerAuPremier, Champ, ChampMotDePasse, EMAIL } from './champs';

type Onglet = 'creer' | 'entrer';

/** Seule une adresse de ce site est acceptée comme retour après connexion. */
function suiteSure(v: string | null): string | null {
  if (!v) return null;
  return /^\/(?!\/)[a-z0-9\-./]*$/i.test(v) ? v : null;
}

function retourApresEmail(suite: string | null): string {
  return adresseAbsolue(
    suite ? `/compte/?suite=${encodeURIComponent(suite)}` : '/compte/'
  );
}

export function EspaceCompte() {
  const { ouverts, pret, utilisateur } = useCompte();
  const router = useRouter();
  const [suite, setSuite] = useState<string | null>(null);
  const [lienExpire, setLienExpire] = useState(false);
  const [annonce, setAnnonce] = useState<string | null>(null);

  // Lu avant que la bibliothèque des comptes ne nettoie l'adresse.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const h = new URLSearchParams(window.location.hash.slice(1));
    setSuite(suiteSure(q.get('suite')));
    if (h.get('error') || q.get('error')) setLienExpire(true);
  }, []);

  useEffect(() => {
    if (utilisateur && suite) router.replace(suite);
  }, [utilisateur, suite, router]);

  if (!ouverts) return <ComptesBientot />;
  if (!pret)
    return (
      <p className="petit-texte" role="status">
        Chargement de votre compte.
      </p>
    );
  if (utilisateur) return <MonCompte annoncer={setAnnonce} />;
  return <Accueil suite={suite} lienExpire={lienExpire} annonce={annonce} />;
}

function ComptesBientot() {
  return (
    <>
      <div className="message">
        <p>
          <b>Les comptes ouvrent très bientôt.</b> Tout le site se lit déjà sans
          compte.
        </p>
      </div>
      <p>
        Avec un compte, vous pourrez garder les fiches qui vous plaisent et, si
        vous le voulez, recevoir un e-mail quand un album sort. Ce qu&apos;il
        enregistrera est décrit dans la page{' '}
        <Link href="/confidentialite/">Confidentialité</Link>.
      </p>
    </>
  );
}

// Visiteur pas connecté ------------------------------------------------------------------------

function Accueil({
  suite,
  lienExpire,
  annonce,
}: {
  suite: string | null;
  lienExpire: boolean;
  annonce: string | null;
}) {
  const [onglet, setOnglet] = useState<Onglet>('creer');
  const [email, setEmail] = useState('');

  const touches = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const autre: Onglet = onglet === 'creer' ? 'entrer' : 'creer';
    setOnglet(autre);
    document.getElementById(`onglet-${autre}`)?.focus();
  };

  return (
    <>
      {annonce ? (
        <div className="message ok" role="status">
          <p>{annonce}</p>
        </div>
      ) : null}
      {lienExpire ? (
        <div className="message ko" role="alert">
          <p>
            Ce lien a expiré ou a déjà servi. Connectez-vous ci-dessous, ou
            créez votre compte à nouveau pour recevoir un nouveau lien.
          </p>
        </div>
      ) : null}
      {suite ? (
        <p className="message">
          Créez votre compte ou connectez-vous : vous reviendrez ensuite à la
          fiche que vous lisiez.
        </p>
      ) : (
        <p className="chapo">
          Gratuit. Il garde les fiches qui vous plaisent et, si vous le voulez,
          vous prévient quand un album sort.
        </p>
      )}

      <div className="onglets" role="tablist" aria-label="Votre compte">
        {(['creer', 'entrer'] as const).map((o) => (
          <button
            key={o}
            type="button"
            role="tab"
            id={`onglet-${o}`}
            aria-selected={onglet === o}
            aria-controls={`panneau-${o}`}
            tabIndex={onglet === o ? 0 : -1}
            onClick={() => setOnglet(o)}
            onKeyDown={touches}
          >
            {o === 'creer' ? 'Créer un compte' : 'Se connecter'}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panneau-${onglet}`}
        aria-labelledby={`onglet-${onglet}`}
      >
        {onglet === 'creer' ? (
          <Creer
            email={email}
            setEmail={setEmail}
            suite={suite}
            versEntrer={() => setOnglet('entrer')}
          />
        ) : (
          <Entrer email={email} setEmail={setEmail} suite={suite} />
        )}
      </div>
    </>
  );
}

function Creer({
  email,
  setEmail,
  suite,
  versEntrer,
}: {
  email: string;
  setEmail: (v: string) => void;
  suite: string | null;
  versEntrer: () => void;
}) {
  const { sb } = useCompte();
  const [pseudo, setPseudo] = useState('');
  const [mdp, setMdp] = useState('');
  const [nouvelles, setNouvelles] = useState(false);
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [envoi, setEnvoi] = useState(false);
  const [echec, setEchec] = useState('');
  const [existeDeja, setExisteDeja] = useState(false);
  const [attente, setAttente] = useState<string | null>(null);

  async function envoyer(e: FormEvent) {
    e.preventDefault();
    const p = pseudo.trim();
    const adresse = email.trim();
    const err: Record<string, string> = {};
    if (p.length < 2 || p.length > 30) err.pseudo = 'Entre 2 et 30 caractères.';
    if (!EMAIL.test(adresse))
      err.email =
        'Cette adresse semble incomplète. Elle ressemble à nom@exemple.fr.';
    if (mdp.length < 8)
      err.mdp = `Trop court : ${mdp.length} caractère${mdp.length > 1 ? 's' : ''} sur 8 au minimum.`;
    setErreurs(err);
    if (Object.keys(err).length) {
      allerAuPremier(err, {
        pseudo: 'creer-pseudo',
        email: 'creer-email',
        mdp: 'creer-mdp',
      });
      return;
    }
    if (!sb) return;
    setEnvoi(true);
    setEchec('');
    setExisteDeja(false);
    const { data, error } = await sb.auth.signUp({
      email: adresse,
      password: mdp,
      options: {
        data: { pseudo: p, nouvelles },
        emailRedirectTo: retourApresEmail(suite),
      },
    });
    setEnvoi(false);
    if (error) {
      const m = messageErreur(error);
      setEchec(m);
      setExisteDeja(m.startsWith('Un compte existe'));
      return;
    }
    if (data.session) return; // connecté tout de suite : la page passe d'elle-même à « Mon compte »
    if (data.user?.identities && data.user.identities.length === 0) {
      setEchec('Un compte existe déjà avec cette adresse.');
      setExisteDeja(true);
      return;
    }
    setAttente(adresse);
  }

  if (attente)
    return (
      <EnAttente
        adresse={attente}
        suite={suite}
        recommencer={() => setAttente(null)}
      />
    );

  return (
    <form className="formulaire" onSubmit={envoyer} noValidate>
      <Champ
        id="creer-pseudo"
        label="Pseudo"
        valeur={pseudo}
        changer={setPseudo}
        aide="Le nom qui s'affiche sur votre compte. Vous pourrez le changer."
        erreur={erreurs.pseudo}
        attributs={{ autoComplete: 'nickname', maxLength: 30 }}
      />
      <Champ
        id="creer-email"
        label="Adresse e-mail"
        valeur={email}
        changer={setEmail}
        erreur={erreurs.email}
        attributs={{
          type: 'email',
          autoComplete: 'email',
          inputMode: 'email',
          autoCapitalize: 'off',
          spellCheck: false,
        }}
      />
      <ChampMotDePasse
        id="creer-mdp"
        label="Mot de passe"
        valeur={mdp}
        changer={setMdp}
        aide="Au moins 8 caractères."
        erreur={erreurs.mdp}
        nouveau
      />
      <label className="case">
        <input
          type="checkbox"
          checked={nouvelles}
          onChange={(e) => setNouvelles(e.target.checked)}
        />
        <span>
          Recevoir un e-mail quand un nouvel album sort. Rien d&apos;autre, et
          vous pourrez changer d&apos;avis.
        </span>
      </label>
      {echec ? (
        <div className="message ko" role="alert">
          <p>{echec}</p>
          {existeDeja ? (
            <p>
              <button
                type="button"
                className="bouton discret"
                onClick={versEntrer}
              >
                Se connecter avec cette adresse
              </button>
              <Link href="/compte/mot-de-passe/">Mot de passe oublié</Link>
            </p>
          ) : null}
        </div>
      ) : null}
      <div className="rangee">
        <button className="bouton" type="submit" disabled={envoi}>
          {envoi ? 'Création en cours' : 'Créer mon compte'}
        </button>
      </div>
      <p className="petit-texte">
        Votre adresse ne sert qu&apos;à vous connecter, et aux e-mails
        d&apos;album si vous les demandez. Elle n&apos;est ni vendue ni prêtée.{' '}
        <Link href="/confidentialite/">Ce que le compte enregistre</Link>
      </p>
    </form>
  );
}

function EnAttente({
  adresse,
  suite,
  recommencer,
}: {
  adresse: string;
  suite: string | null;
  recommencer: () => void;
}) {
  const { sb } = useCompte();
  const [etat, setEtat] = useState<'' | 'envoi' | 'ok' | string>('');

  async function renvoyer() {
    if (!sb) return;
    setEtat('envoi');
    const { error } = await sb.auth.resend({
      type: 'signup',
      email: adresse,
      options: { emailRedirectTo: retourApresEmail(suite) },
    });
    setEtat(error ? messageErreur(error) : 'ok');
  }

  return (
    <div className="message ok" role="status">
      <p>
        <b>Presque fini.</b> Un lien vient de partir vers <b>{adresse}</b>.
        Ouvrez-le pour activer votre compte : vous serez connecté directement,
        sur cet appareil ou sur un autre.
      </p>
      <p>
        Rien reçu d&apos;ici quelques minutes ? Regardez dans les courriers
        indésirables, ou renvoyez le lien.
      </p>
      <div className="rangee">
        <button
          type="button"
          className="bouton second"
          onClick={renvoyer}
          disabled={etat === 'envoi'}
        >
          Renvoyer le lien
        </button>
        <button type="button" className="bouton discret" onClick={recommencer}>
          Changer d&apos;adresse
        </button>
      </div>
      {etat === 'ok' ? <p className="petit-texte">Lien renvoyé.</p> : null}
      {etat && etat !== 'ok' && etat !== 'envoi' ? (
        <p className="petit-texte">{etat}</p>
      ) : null}
    </div>
  );
}

function Entrer({
  email,
  setEmail,
  suite,
}: {
  email: string;
  setEmail: (v: string) => void;
  suite: string | null;
}) {
  const { sb } = useCompte();
  const [mdp, setMdp] = useState('');
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [envoi, setEnvoi] = useState(false);
  const [echec, setEchec] = useState('');
  const [nonConfirme, setNonConfirme] = useState(false);
  const [renvoi, setRenvoi] = useState('');

  async function envoyer(e: FormEvent) {
    e.preventDefault();
    const adresse = email.trim();
    const err: Record<string, string> = {};
    if (!EMAIL.test(adresse))
      err.email =
        'Cette adresse semble incomplète. Elle ressemble à nom@exemple.fr.';
    if (!mdp) err.mdp = 'Tapez votre mot de passe.';
    setErreurs(err);
    if (Object.keys(err).length) {
      allerAuPremier(err, { email: 'entrer-email', mdp: 'entrer-mdp' });
      return;
    }
    if (!sb) return;
    setEnvoi(true);
    setEchec('');
    setNonConfirme(false);
    const { error } = await sb.auth.signInWithPassword({
      email: adresse,
      password: mdp,
    });
    setEnvoi(false);
    if (error) {
      const m = messageErreur(error);
      setEchec(m);
      setNonConfirme(m.includes('pas encore confirmée'));
    }
  }

  async function renvoyer() {
    if (!sb) return;
    setRenvoi('envoi');
    const { error } = await sb.auth.resend({
      type: 'signup',
      email: email.trim(),
      options: { emailRedirectTo: retourApresEmail(suite) },
    });
    setRenvoi(
      error
        ? messageErreur(error)
        : 'Lien renvoyé. Ouvrez-le, puis revenez vous connecter.'
    );
  }

  return (
    <form className="formulaire" onSubmit={envoyer} noValidate>
      <Champ
        id="entrer-email"
        label="Adresse e-mail"
        valeur={email}
        changer={setEmail}
        erreur={erreurs.email}
        attributs={{
          type: 'email',
          autoComplete: 'email',
          inputMode: 'email',
          autoCapitalize: 'off',
          spellCheck: false,
        }}
      />
      <ChampMotDePasse
        id="entrer-mdp"
        label="Mot de passe"
        valeur={mdp}
        changer={setMdp}
        erreur={erreurs.mdp}
        nouveau={false}
      />
      {echec ? (
        <div className="message ko" role="alert">
          <p>{echec}</p>
          {nonConfirme ? (
            <p>
              <button
                type="button"
                className="bouton discret"
                onClick={renvoyer}
                disabled={renvoi === 'envoi'}
              >
                Renvoyer le lien de confirmation
              </button>
            </p>
          ) : null}
          {renvoi && renvoi !== 'envoi' ? <p>{renvoi}</p> : null}
        </div>
      ) : null}
      <div className="rangee">
        <button className="bouton" type="submit" disabled={envoi}>
          {envoi ? 'Connexion en cours' : 'Se connecter'}
        </button>
        <Link href="/compte/mot-de-passe/">Mot de passe oublié</Link>
      </div>
    </form>
  );
}

// Membre connecté ------------------------------------------------------------------------------

function MonCompte({ annoncer }: { annoncer: (m: string | null) => void }) {
  const { sb, utilisateur, profil } = useCompte();
  const [sortie, setSortie] = useState(false);

  if (!utilisateur) return null;
  const date = profil
    ? new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long' }).format(
        new Date(profil.cree_le)
      )
    : '';

  return (
    <>
      <section className="carte-membre" aria-labelledby="titre-membre">
        <p className="numero">
          {profil ? `Membre n° ${nombre(profil.numero)}` : 'Membre'}
        </p>
        <h2 id="titre-membre">{profil?.pseudo ?? utilisateur.email}</h2>
        <p className="petit-texte">
          {utilisateur.email}
          {date ? ` · inscrit le ${date}` : ''}
        </p>
      </section>
      <p className="petit-texte">
        Les premiers inscrits forment le noyau des lecteurs de Kapian. Merci
        d&apos;en être.
      </p>

      <FichesGardees />
      <Nouvelles />
      <Pseudo />

      <section className="section-compte" aria-labelledby="titre-securite">
        <h2 id="titre-securite">Connexion</h2>
        <div className="rangee">
          <Link className="bouton second" href="/compte/mot-de-passe/">
            Changer de mot de passe
          </Link>
          <button
            type="button"
            className="bouton second"
            disabled={sortie}
            onClick={async () => {
              if (!sb) return;
              setSortie(true);
              await sb.auth.signOut();
              annoncer(
                'Vous êtes déconnecté. Vos fiches gardées vous attendent à la prochaine connexion.'
              );
            }}
          >
            Se déconnecter
          </button>
        </div>
      </section>

      <Supprimer annoncer={annoncer} />
    </>
  );
}

interface FicheGardee {
  fiche: string;
  garde_le: string;
}

function FichesGardees() {
  const { sb } = useCompte();
  const [liste, setListe] = useState<FicheGardee[] | null>(null);
  const [panne, setPanne] = useState(false);
  const [titres, setTitres] = useState<
    Record<string, { t: string; r: string }>
  >({});

  useEffect(() => {
    if (!sb) return;
    let vivant = true;
    void sb
      .from('fiches_gardees')
      .select('fiche, garde_le')
      .order('garde_le', { ascending: false })
      .then(({ data, error }) => {
        if (!vivant) return;
        setPanne(Boolean(error));
        setListe((data as FicheGardee[] | null) ?? []);
      });
    return () => {
      vivant = false;
    };
  }, [sb]);

  useEffect(() => {
    if (!liste?.length) return;
    let vivant = true;
    fetch(`${BASE}/donnees/recherche.json`)
      .then((r) => r.json() as Promise<EntreeRecherche[]>)
      .then((idx) => {
        if (!vivant) return;
        const t: Record<string, { t: string; r: string }> = {};
        for (const e of idx) t[e.u] = { t: e.t, r: e.r };
        setTitres(t);
      })
      .catch(() => undefined);
    return () => {
      vivant = false;
    };
  }, [liste]);

  const retirer = useCallback(
    async (fiche: string) => {
      if (!sb) return;
      const { error } = await sb
        .from('fiches_gardees')
        .delete()
        .eq('fiche', fiche);
      if (!error) setListe((l) => (l ? l.filter((x) => x.fiche !== fiche) : l));
    },
    [sb]
  );

  return (
    <section className="section-compte" aria-labelledby="titre-gardees">
      <h2 id="titre-gardees">Mes fiches gardées</h2>
      {liste === null ? (
        <p className="petit-texte" role="status">
          Chargement.
        </p>
      ) : panne ? (
        <p className="petit-texte">
          Vos fiches ne s&apos;affichent pas pour le moment. Rechargez la page
          dans un instant.
        </p>
      ) : liste.length === 0 ? (
        <p className="petit-texte">
          Aucune pour l&apos;instant. Sur chaque fiche, le bouton Garder cette
          fiche la range ici.
        </p>
      ) : (
        <ul className="gardees">
          {liste.map((f) => {
            const info = titres[f.fiche];
            return (
              <li key={f.fiche}>
                <Link href={f.fiche}>
                  <span>{info?.t ?? f.fiche}</span>
                  {info ? <small>{info.r}</small> : null}
                </Link>
                <button
                  type="button"
                  className="bouton discret"
                  onClick={() => void retirer(f.fiche)}
                  aria-label={`Retirer ${info?.t ?? 'cette fiche'}`}
                >
                  Retirer
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function Nouvelles() {
  const { sb, utilisateur, profil, rafraichirProfil } = useCompte();
  const [coche, setCoche] = useState(profil?.nouvelles ?? false);
  const [etat, setEtat] = useState('');

  useEffect(() => {
    if (profil) setCoche(profil.nouvelles);
  }, [profil]);

  if (!profil || !utilisateur) return null;
  return (
    <section className="section-compte" aria-labelledby="titre-nouvelles">
      <h2 id="titre-nouvelles">E-mails</h2>
      <label className="case">
        <input
          type="checkbox"
          checked={coche}
          onChange={async (e) => {
            if (!sb) return;
            const v = e.target.checked;
            setCoche(v);
            setEtat('');
            const { error } = await sb
              .from('profils')
              .update({ nouvelles: v })
              .eq('id', utilisateur.id);
            if (error) {
              setCoche(!v);
              setEtat('Pas pu enregistrer. Réessayez.');
            } else {
              setEtat('Enregistré.');
              void rafraichirProfil();
            }
          }}
        />
        <span>Recevoir un e-mail quand un nouvel album sort.</span>
      </label>
      <p className="petit-texte" role="status">
        {etat}
      </p>
    </section>
  );
}

function Pseudo() {
  const { sb, utilisateur, profil, rafraichirProfil } = useCompte();
  const [pseudo, setPseudo] = useState(profil?.pseudo ?? '');
  const [erreur, setErreur] = useState<string | undefined>(undefined);
  const [etat, setEtat] = useState('');

  useEffect(() => {
    if (profil) setPseudo(profil.pseudo);
  }, [profil]);

  if (!profil || !utilisateur) return null;
  return (
    <section className="section-compte" aria-labelledby="titre-pseudo">
      <h2 id="titre-pseudo">Pseudo</h2>
      <form
        className="formulaire"
        noValidate
        onSubmit={async (e) => {
          e.preventDefault();
          const p = pseudo.trim();
          if (p.length < 2 || p.length > 30) {
            setErreur('Entre 2 et 30 caractères.');
            document.getElementById('pseudo-nouveau')?.focus();
            return;
          }
          setErreur(undefined);
          if (!sb) return;
          const { error } = await sb
            .from('profils')
            .update({ pseudo: p })
            .eq('id', utilisateur.id);
          setEtat(error ? 'Pas pu enregistrer. Réessayez.' : 'Enregistré.');
          if (!error) void rafraichirProfil();
        }}
      >
        <Champ
          id="pseudo-nouveau"
          label="Votre pseudo"
          valeur={pseudo}
          changer={(v) => {
            setPseudo(v);
            setEtat('');
          }}
          erreur={erreur}
          attributs={{ autoComplete: 'nickname', maxLength: 30 }}
        />
        <div className="rangee">
          <button
            className="bouton second"
            type="submit"
            disabled={pseudo.trim() === profil.pseudo}
          >
            Enregistrer
          </button>
          <span className="petit-texte" role="status">
            {etat}
          </span>
        </div>
      </form>
    </section>
  );
}

function Supprimer({ annoncer }: { annoncer: (m: string | null) => void }) {
  const { sb } = useCompte();
  const [confirmer, setConfirmer] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [echec, setEchec] = useState('');

  return (
    <section className="section-compte" aria-labelledby="titre-supprimer">
      <h2 id="titre-supprimer">Supprimer mon compte</h2>
      {!confirmer ? (
        <>
          <p className="petit-texte">
            Votre pseudo, votre adresse et vos fiches gardées seront effacés.
          </p>
          <button
            type="button"
            className="bouton second"
            onClick={() => setConfirmer(true)}
          >
            Supprimer mon compte
          </button>
        </>
      ) : (
        <div className="message ko" role="alert">
          <p>
            <b>Vraiment ?</b> Tout sera effacé tout de suite, et on ne pourra
            pas le récupérer.
          </p>
          <div className="rangee">
            <button
              type="button"
              className="bouton danger"
              disabled={envoi}
              onClick={async () => {
                if (!sb) return;
                setEnvoi(true);
                setEchec('');
                const { error } = await sb.rpc('supprimer_mon_compte');
                if (error) {
                  setEnvoi(false);
                  setEchec(
                    "La suppression n'a pas marché. Réessayez dans un instant."
                  );
                  return;
                }
                await sb.auth.signOut({ scope: 'local' });
                annoncer(
                  'Votre compte est supprimé, avec tout ce qu’il contenait. Le site reste ouvert, sans compte.'
                );
              }}
            >
              Oui, supprimer définitivement
            </button>
            <button
              type="button"
              className="bouton discret"
              onClick={() => setConfirmer(false)}
              disabled={envoi}
            >
              Annuler
            </button>
          </div>
          {echec ? <p>{echec}</p> : null}
        </div>
      )}
    </section>
  );
}
