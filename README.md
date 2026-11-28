# Kapian 卡片

Kapian veut dire carte en chinois. C'est le site compagnon des albums CHINE, des albums de cartes Wiki-Pick qui racontent la Chine à travers une famille chinoise. Quand un album croise une légende, un film, une chanson ou un épisode d'histoire, il en raconte le début et envoie le lecteur ici pour la suite :

```
▸ La suite : menu Légendes > Cháng'é
```

Le site est en construction, et il le dit. Il veut à terme tout apprendre de la Chine : la langue, l'histoire, la culture, et ce qu'il faut savoir pour y vivre.

## Ce qui existe aujourd'hui

- **La suite des albums** : les fiches annoncées par les albums, rangées dans 14 rubriques (Légendes, Histoire, Écrans, Musique, Mots…), avec tout l'inventaire de ce que les Chinois connaissent.
- **Les albums page par page** : on tape le numéro de la page qu'on lit, on voit ses cartes et les fiches qui la prolongent.
- **83 listes** : films, chansons, poèmes, séries, plats.
- **Une recherche** qui comprend le pinyin sans accents, les caractères chinois et le français : `chang e`, `Cháng'é` et `嫦娥` mènent au même endroit.
- **Apprendre le mandarin** : trois outils pour les tons, la prononciation et le pinyin, en attendant les cours.
- **Les comptes** : gratuits, pour garder ses fiches et être prévenu quand un album sort.

## Organisation du dépôt

| Chemin | Rôle |
|---|---|
| `apps/web/` | Le site : Next.js 14, entièrement statique (`output: 'export'`) |
| `content/kapian/` | Tout le texte : fiches, pages, réglages, données importées |
| `scripts/kapian/importer.py` | Importe l'inventaire, les albums et les listes dans `content/kapian/donnees/` |
| `supabase/comptes.sql` | Les tables et les règles des comptes, à lancer une fois dans Supabase |
| `docs/` | Les modes d'emploi |
| `.github/workflows/` | Mise en ligne sur GitHub Pages, et vérification des pull requests |

Il n'y a pas de serveur : le site est un dossier de fichiers. Les comptes passent par Supabase, appelé directement depuis le navigateur. Les règles de la base (Row Level Security) font que chacun ne voit que son propre compte.

## Commandes

Node 22 ou plus (les bibliothèques de Supabase l'exigent).

```powershell
npm install
```

```powershell
npm run dev --workspace @mandarin-trainer/web
```

Le site s'ouvre sur http://localhost:3000.

```powershell
npm run build --workspace @mandarin-trainer/web
```

Construit le site dans `apps/web/out/`. La construction échoue si un album imprime un renvoi qui ne mène à aucune fiche publiée.

## Modes d'emploi

- [Mettre le site en ligne, avec les comptes](docs/mise-en-ligne.md) : GitHub Pages, Supabase, les e-mails.
- [Écrire les fiches et ajouter un album](docs/contenu.md).

## Contribuer

Les messages de commit suivent les [Conventional Commits](https://www.conventionalcommits.org/fr/) (`feat:`, `fix:`, `docs:`…). Avant chaque commit, le lint, Prettier et la vérification des types tournent sur les fichiers modifiés.
