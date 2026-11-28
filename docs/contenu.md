# Le contenu de Kapian : fiches, albums, listes

Tout le texte du site vit dans `content/kapian/`. Le code (`apps/web/`) ne contient aucun texte de fiche : pour écrire, on ne touche qu'à ce dossier.

| Chemin | Rôle |
|---|---|
| `site.json` | Nom du site, albums publiés, les 14 rubriques et leurs groupes, région des données |
| `fiches/<rubrique>/<slug>.md` | Une fiche par fichier |
| `pages/` | Les pages fixes : À propos, Confidentialité, Mentions légales |
| `donnees/` | Inventaire, pages des albums, listes. **Généré** par `scripts/kapian/importer.py` : ne pas modifier à la main |

## Voir le site sur son ordinateur

```powershell
npm install
```

```powershell
npm run dev --workspace @mandarin-trainer/web
```

puis ouvrir http://localhost:3000. Les fiches en brouillon s'y affichent, avec un bandeau. Elles n'apparaissent pas sur le site en ligne.

Pour construire le site exactement comme en ligne (dans `apps/web/out/`) :

```powershell
npm run build --workspace @mandarin-trainer/web
```

La construction **échoue** si une fiche est mal formée, ou si un album imprime un renvoi qui ne mène à aucune fiche publiée. C'est voulu : rien de cassé ne part en ligne.

## Écrire une fiche

Une fiche est un fichier texte dans `fiches/<rubrique>/`. Le nom du fichier est le titre sans accents ni majuscules, avec des tirets : « Gâteau de lune » donne `gateau-de-lune.md`, et la page `/cuisine/gateau-de-lune/`.

Le fichier commence par un en-tête entre deux lignes `---`, une information par ligne :

```
---
titre: Gâteau de lune
zh: 月饼
py: yuèbing
aussi: mooncake, yuebing, gâteau de la mi-automne
type: Gâteau de fête
resume: Une ou deux phrases qui donnent envie d'ouvrir la fiche.
uids: ce43942095b
renvois: 1:67
carte: Gâteau de lune
liens: legendes/chang-e
fait: Fête | La mi-automne, le 15 du 8e mois lunaire
source: Gâteau de lune, Wikipédia | https://fr.wikipedia.org/wiki/Gâteau_de_lune
statut: publie
---
```

| Champ | À quoi il sert |
|---|---|
| `titre` | Le nom affiché. **C'est aussi ce que l'album imprime** après « menu Rubrique > » |
| `zh`, `py` | Caractères et pinyin avec tons |
| `aussi` | Autres noms et orthographes, séparés par des virgules. La recherche les trouve tous |
| `type` | Petite étiquette au-dessus du titre (Légende, Chengyu, Série télévisée, 1986…) |
| `resume` | Le chapeau, repris sur l'accueil et dans la recherche |
| `uids` | Les éléments de l'inventaire dont parle la fiche. Le site en déduit « Aussi dans CHINE 1 · p. 101 » |
| `renvois` | `album:page` où l'album envoie le lecteur ici, affiché « ▸ La suite de CHINE 1 · p. 67 » |
| `carte` | Le titre de la carte Wiki-Pick liée, s'il y en a une |
| `liens` | D'autres fiches, `rubrique/slug`, pour « Pour aller plus loin » |
| `fait` | Une ligne de l'encadré, `Étiquette \| valeur`. Répéter la ligne pour en mettre plusieurs |
| `source` | `Titre \| adresse`. Répéter la ligne pour plusieurs sources |
| `statut` | `publie` pour mettre en ligne, `brouillon` pour garder la fiche hors du site public |

Après l'en-tête vient le texte, en Markdown simple :

- `## Titre de section` et `### Sous-titre` ;
- un paragraphe par bloc de lignes, séparé par une ligne vide ;
- `**gras**` et `*italique*` ;
- `- ` pour une liste, `1. ` pour une liste numérotée ;
- `> ` en début de ligne pour un poème : chaque ligne reste à sa place ;
- `[texte](rubrique/slug)` pour un lien vers une autre fiche, `[texte](https://…)` pour un lien extérieur. Un lien vers une fiche pas encore écrite s'affiche en texte simple, sans casser la page.

Une section titrée `## La fin` se replie : le lecteur clique pour la lire, pour ne pas gâcher la chute à qui veut d'abord voir l'œuvre.

Les caractères chinois sont repérés tout seuls et affichés avec la bonne police.

## Le lien entre l'album et le site

Dans un album, une référence se termine par une ligne de ce genre :

```
▸ La suite : menu Légendes > Cháng'é
```

`Légendes` est le nom d'une rubrique de `site.json`, `Cháng'é` le `titre` d'une fiche. Le bouton **Menu** en haut à droite du site mène exactement là : Menu, Légendes, Cháng'é. La recherche aussi, avec ou sans accents.

**Règle à ne jamais oublier.** Une fois un album en jeu, le nom des rubriques qu'il cite et le titre des fiches qu'il cite ne changent plus : les lecteurs les ont sous les yeux. On peut tout réécrire dans une fiche, sauf son titre et sa rubrique.

## Ajouter un album

1. Dans `scripts/kapian/importer.py`, ajouter le chemin de son `album.json` à `DOSSIERS`.
2. Dans `content/kapian/site.json`, ajouter son numéro à `albums_publies` et sa ligne dans `albums` (code, titre, couleur du cuir).
3. Relancer l'import depuis la racine du dépôt :

```powershell
python -I scripts/kapian/importer.py --source "C:\chemin\vers\travail"
```

4. Écrire les fiches que ses renvois annoncent, puis construire le site. La construction refuse tant qu'un renvoi ne mène nulle part.

## Ce que le site ne fait jamais

- Reproduire des paroles de chansons : il donne le titre, l'interprète et un lien vers une écoute officielle.
- Mesurer l'audience ou afficher de la publicité.
- Demander un compte pour lire.
