'use client';

// Mot de passe oublié (demande d'un lien) et choix d'un nouveau mot de passe (en arrivant par ce lien,
// ou depuis son compte).
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { adresseAbsolue, messageErreur } from '@/lib/comptes/client';
import { useCompte } from '@/lib/comptes/session';
import { Champ, ChampMotDePasse, EMAIL } from './champs';

export function MotDePasse() {
  const { ouverts, pret, utilisateur, recuperation } = useCompte();
  const [lienExpire, setLienExpire] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const h = new URLSearchParams(window.location.hash.slice(1));
    if (h.get('error') || q.get('error')) setLienExpire(true);
  }, []);

  if (!ouverts)
    return (
      <div className="message">
        <p>
          <b>Les comptes ouvrent très bientôt.</b>{' '}
          <Link href="/">Revenir à l&apos;accueil</Link>
        </p>
      </div>
    );
  if (!pret)
    return (
      <p className="petit-texte" role="status">
        Chargement.
      </p>
    );
  if (utilisateur) return <Nouveau recuperation={recuperation} />;
  return <Demande lienExpire={lienExpire} />;
}

function Demande({ lienExpire }: { lienExpire: boolean }) {
  const { sb } = useCompte();
  const [email, setEmail] = useState('');
  const [erreur, setErreur] = useState<string | undefined>(undefined);
  const [envoi, setEnvoi] = useState(false);
  const [envoye, setEnvoye] = useState<string | null>(null);
  const [echec, setEchec] = useState('');

  async function envoyer(e: FormEvent) {
    e.preventDefault();
    const adresse = email.trim();
    if (!EMAIL.test(adresse)) {
      setErreur(
        'Cette adresse semble incomplète. Elle ressemble à nom@exemple.fr.'
      );
      document.getElementById('oubli-email')?.focus();
      return;
    }
    setErreur(undefined);
    if (!sb) return;
    setEnvoi(true);
    setEchec('');
    const { error } = await sb.auth.resetPasswordForEmail(adresse, {
      redirectTo: adresseAbsolue('/compte/mot-de-passe/'),
    });
    setEnvoi(false);
    if (error) setEchec(messageErreur(error));
    else setEnvoye(adresse);
  }

  if (envoye)
    return (
      <div className="message ok" role="status">
        <p>
          Si un compte existe avec l&apos;adresse <b>{envoye}</b>, un lien vient
          de partir. Ouvrez-le pour choisir un nouveau mot de passe. Il ne sert
          qu&apos;une fois.
        </p>
        <p>
          Rien reçu d&apos;ici quelques minutes ? Regardez dans les courriers
          indésirables.
        </p>
      </div>
    );

  return (
    <>
      {lienExpire ? (
        <div className="message ko" role="alert">
          <p>
            Ce lien a expiré ou a déjà servi. Demandez-en un nouveau ci-dessous.
          </p>
        </div>
      ) : null}
      <p className="chapo">
        Tapez l&apos;adresse de votre compte : vous recevrez un lien pour
        choisir un nouveau mot de passe.
      </p>
      <form className="formulaire" onSubmit={envoyer} noValidate>
        <Champ
          id="oubli-email"
          label="Adresse e-mail"
          valeur={email}
          changer={setEmail}
          erreur={erreur}
          attributs={{
            type: 'email',
            autoComplete: 'email',
            inputMode: 'email',
            autoCapitalize: 'off',
            spellCheck: false,
          }}
        />
        {echec ? (
          <div className="message ko" role="alert">
            <p>{echec}</p>
          </div>
        ) : null}
        <div className="rangee">
          <button className="bouton" type="submit" disabled={envoi}>
            {envoi ? 'Envoi en cours' : 'Recevoir le lien'}
          </button>
          <Link href="/compte/">Revenir à la connexion</Link>
        </div>
      </form>
    </>
  );
}

function Nouveau({ recuperation }: { recuperation: boolean }) {
  const { sb } = useCompte();
  const [mdp, setMdp] = useState('');
  const [erreur, setErreur] = useState<string | undefined>(undefined);
  const [envoi, setEnvoi] = useState(false);
  const [fait, setFait] = useState(false);
  const [echec, setEchec] = useState('');

  async function envoyer(e: FormEvent) {
    e.preventDefault();
    if (mdp.length < 8) {
      setErreur(
        `Trop court : ${mdp.length} caractère${mdp.length > 1 ? 's' : ''} sur 8 au minimum.`
      );
      document.getElementById('nouveau-mdp')?.focus();
      return;
    }
    setErreur(undefined);
    if (!sb) return;
    setEnvoi(true);
    setEchec('');
    const { error } = await sb.auth.updateUser({ password: mdp });
    setEnvoi(false);
    if (error) setEchec(messageErreur(error));
    else setFait(true);
  }

  if (fait)
    return (
      <div className="message ok" role="status">
        <p>
          <b>C&apos;est fait.</b> Votre mot de passe est changé, et vous êtes
          connecté.
        </p>
        <p>
          <Link href="/compte/">Aller à mon compte</Link>
        </p>
      </div>
    );

  return (
    <>
      <p className="chapo">
        {recuperation
          ? 'Choisissez votre nouveau mot de passe.'
          : 'Choisissez un nouveau mot de passe pour votre compte.'}
      </p>
      <form className="formulaire" onSubmit={envoyer} noValidate>
        <ChampMotDePasse
          id="nouveau-mdp"
          label="Nouveau mot de passe"
          valeur={mdp}
          changer={setMdp}
          aide="Au moins 8 caractères."
          erreur={erreur}
          nouveau
        />
        {echec ? (
          <div className="message ko" role="alert">
            <p>{echec}</p>
          </div>
        ) : null}
        <div className="rangee">
          <button className="bouton" type="submit" disabled={envoi}>
            {envoi ? 'Enregistrement' : 'Enregistrer'}
          </button>
          <Link href="/compte/">Annuler</Link>
        </div>
      </form>
    </>
  );
}
