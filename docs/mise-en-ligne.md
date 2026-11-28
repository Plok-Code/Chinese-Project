# Mettre Kapian en ligne, avec les comptes

Tout est gratuit. Les comptes se créent à votre nom, chez GitHub et chez Supabase : personne d'autre ne doit le faire à votre place. Comptez une demi-heure la première fois.

Il y a trois étapes, dans cet ordre :

1. Allumer GitHub Pages : le site est en ligne, sans les comptes.
2. Créer la base des comptes chez Supabase, et brancher l'envoi des e-mails.
3. Donner au dépôt l'adresse et la clé publique de Supabase : les comptes ouvrent.

Tant que l'étape 3 n'est pas faite, le site marche normalement et la page Compte annonce « Les comptes ouvrent très bientôt ».

## 1. GitHub Pages

1. Sur GitHub, ouvrez le dépôt, puis **Settings > Pages**.
2. Dans **Build and deployment > Source**, choisissez **GitHub Actions**.
3. C'est tout. À chaque modification de la branche `main`, le site se reconstruit et se met en ligne tout seul (onglet **Actions**, programme « Site Kapian », 2 à 3 minutes).

Le site est alors à l'adresse `https://plok-code.github.io/Chinese-Project/`.

Pour relancer une mise en ligne sans rien modifier : **Actions > Site Kapian > Run workflow**.

## 2. Supabase

Supabase garde les comptes : l'adresse e-mail, le mot de passe chiffré, le pseudo, les fiches gardées. Rien d'autre (la liste exacte est dans `content/kapian/pages/confidentialite.md`).

### 2.1 Créer le projet

1. Créez un compte sur supabase.com, puis **New project**.
2. **Region** : choisissez l'Europe, Paris (`eu-west-3`) ou Francfort (`eu-central-1`). Les données des lecteurs restent ainsi dans l'Union européenne.
3. Notez la région choisie : elle s'affiche dans la page Confidentialité du site. Mettez-la dans `content/kapian/site.json`, champ `region_donnees`, par exemple `"Union européenne (Paris)"`.

### 2.2 Créer les tables

1. Dans le projet, ouvrez **SQL Editor > New query**.
2. Collez tout le contenu du fichier `supabase/comptes.sql` du dépôt.
3. Cliquez **Run**. Le message attendu est « Success. No rows returned ».

Le script crée les deux tables, les règles qui empêchent quiconque de lire le compte d'un autre, le profil automatique de chaque nouvel inscrit, et la suppression de compte. On peut le relancer sans danger.

### 2.3 Les adresses du site

Ouvrez **Authentication > URL Configuration**.

- **Site URL** : `https://plok-code.github.io/Chinese-Project/compte/`
- **Redirect URLs**, ajoutez ces deux lignes :
  - `https://plok-code.github.io/Chinese-Project/**`
  - `http://localhost:3000/**`

Sans elles, les liens envoyés par e-mail (confirmation de l'adresse, nouveau mot de passe) ramèneraient les lecteurs au mauvais endroit. La seconde ligne sert seulement à tester le site sur votre ordinateur.

### 2.4 Les e-mails : indispensable

L'envoi d'e-mails fourni par Supabase sert seulement aux essais : il n'écrit qu'aux membres de votre équipe Supabase, et deux e-mails par heure au plus. Un lecteur qui s'inscrit ne recevrait jamais son lien de confirmation. Il faut donc brancher un service d'envoi.

Le plus simple est Brevo, qui a une offre gratuite (300 e-mails par jour au moment où ces lignes sont écrites) :

1. Créez un compte sur brevo.com, puis ajoutez et vérifiez l'adresse d'expédition (par exemple une adresse à vous dédiée au site).
2. Dans Brevo, ouvrez **SMTP & API > SMTP** : vous y trouvez le serveur, le port, l'identifiant et une clé SMTP.
3. Dans Supabase, ouvrez **Authentication > Emails > SMTP Settings**, activez **Enable custom SMTP**, et recopiez ces valeurs. Nom d'expéditeur : `Kapian`.
4. Dans Supabase, **Authentication > Rate Limits** : avec un SMTP à vous, la limite de départ est de 30 e-mails par heure. Montez-la si beaucoup de lecteurs arrivent en même temps, par exemple le jour de la sortie d'un album.

Autre solution, à éviter sauf pour tester : couper la confirmation des adresses (**Authentication > Sign In / Providers > Email**, décocher **Confirm email**). Les comptes marchent alors tout de suite, mais personne ne vérifie que l'adresse existe, et le mot de passe oublié a toujours besoin des e-mails.

### 2.5 Les e-mails en français

Par défaut, les e-mails de Supabase sont en anglais. Dans **Authentication > Emails > Templates**, remplacez les deux modèles utilisés par le site.

**Confirm signup**

- Subject : `Activez votre compte Kapian`
- Message :

```html
<p>Bonjour,</p>
<p>Pour activer votre compte Kapian, ouvrez ce lien :</p>
<p><a href="{{ .ConfirmationURL }}">Activer mon compte</a></p>
<p>Si vous n'avez pas créé de compte, ignorez cet e-mail : rien ne sera fait.</p>
```

**Reset password**

- Subject : `Votre nouveau mot de passe Kapian`
- Message :

```html
<p>Bonjour,</p>
<p>Pour choisir un nouveau mot de passe, ouvrez ce lien. Il ne sert qu'une fois.</p>
<p><a href="{{ .ConfirmationURL }}">Choisir un nouveau mot de passe</a></p>
<p>Si vous n'avez rien demandé, ignorez cet e-mail : votre mot de passe ne change pas.</p>
```

### 2.6 Relever l'adresse et la clé publique

Ouvrez **Project Settings > API Keys** (ou **Data API** pour l'adresse) et notez :

- la **Project URL**, de la forme `https://xxxxxxxx.supabase.co` ;
- la **publishable key**, qui commence par `sb_publishable_`. Sur un projet ancien, c'est la clé **anon public**.

Cette clé est faite pour être publique : elle sera visible dans le site, et c'est normal. Ce sont les règles créées à l'étape 2.2 qui protègent les comptes.

**Ne copiez jamais la clé `secret` ni la clé `service_role`** : elles ouvrent toute la base, sans aucune règle.

## 3. Brancher les comptes sur le site

1. Sur GitHub, dans le dépôt : **Settings > Secrets and variables > Actions**, onglet **Variables** (pas Secrets).
2. **New repository variable**, deux fois :
   - nom `NEXT_PUBLIC_SUPABASE_URL`, valeur : la Project URL ;
   - nom `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, valeur : la publishable key.
3. Relancez la mise en ligne : **Actions > Site Kapian > Run workflow**.

## 4. Vérifier

1. Sur le site, ouvrez **Compte**, créez un compte avec votre propre adresse. Le premier compte porte le numéro 1 : créez le vôtre en premier si vous tenez à ce numéro.
2. Ouvrez l'e-mail reçu, cliquez le lien : vous arrivez connecté sur la page Compte, avec votre numéro de membre.
3. Ouvrez une fiche (par exemple Légendes > Cháng'é) et cliquez **Garder cette fiche**. Elle apparaît dans votre compte.
4. Dans Supabase, **Table Editor > profils** : votre ligne est là.

## Avant d'annoncer le site

- Remplissez la section « Éditeur du site » de `content/kapian/pages/mentions-legales.md`. La loi l'exige pour tout site publié depuis la France.
- Vérifiez `region_donnees` dans `content/kapian/site.json`.

## Pour la suite

Nombre de membres, et adresses de ceux qui veulent être prévenus d'un nouvel album : les deux requêtes sont à la fin de `supabase/comptes.sql`, à lancer dans le SQL Editor. Gardez cette liste pour vous, et n'écrivez qu'à ceux qui ont coché la case.

Avec un nom de domaine à vous, plus tard : réglez-le dans **Settings > Pages > Custom domain**. Le site s'adapte tout seul à la nouvelle adresse. Pensez seulement à mettre à jour l'étape 2.3 chez Supabase.
