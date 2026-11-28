# Importe dans content/kapian/donnees/ ce que le site affiche, à partir du dossier de travail des albums
# (qui n'est pas dans ce dépôt) :
#   inventaire.json      tout l'inventaire, chaque élément rangé dans sa rubrique (noms seulement)
#   albums/<n>.json      chaque album publié, page par page (titre, cartes, éléments, renvois imprimés)
#   listes/<id>.json     les listes Kapian, nettoyées de ce qui visait les anciennes plateformes
# Seuls les noms (chinois, pinyin, français), la rubrique, la couverture et la carte sortent de
# l'inventaire : ses notes de travail restent hors du site tant qu'une fiche ne les a pas relues.
#
#   python -I scripts/kapian/importer.py --source "chemin/vers/travail"
# (ou la variable d'environnement KAPIAN_SOURCE). Python 3.9 ou plus, aucune dépendance.
import argparse, glob, json, os, re, sys

sys.stdout.reconfigure(encoding='utf-8')
ICI = os.path.dirname(os.path.abspath(__file__))
DEPOT = os.path.dirname(os.path.dirname(ICI))
KAPIAN = os.path.join(DEPOT, 'content', 'kapian')

ap = argparse.ArgumentParser(description="Importe l'inventaire, les albums et les listes dans content/kapian/donnees/")
ap.add_argument('--source', default=os.environ.get('KAPIAN_SOURCE', ''), help='dossier « travail » du projet des albums')
args = ap.parse_args()
if not args.source or not os.path.isdir(args.source):
    sys.exit('Donnez le dossier de travail des albums : --source "…/travail" (ou KAPIAN_SOURCE).')
TRAVAIL = os.path.abspath(args.source)

cfg = json.load(open(os.path.join(KAPIAN, 'site.json'), encoding='utf-8'))
SORTIE = os.path.join(KAPIAN, 'donnees')


def ecrire(chemin, obj):
    chemin = os.path.join(SORTIE, chemin)
    os.makedirs(os.path.dirname(chemin), exist_ok=True)
    with open(chemin, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')


# 1. Inventaire : [uid, rubrique, chinois, pinyin, français, connu de, carte, socle]
inv = json.load(open(os.path.join(TRAVAIL, 'refonte/1_inventaire/propre/inventaire_chine.json'), encoding='utf-8'))
fusion = inv['fusion']


def rubrique(e):
    for r in cfg['repartition']:
        if 'si_dom' in r and e.get('dom') not in r['si_dom']: continue
        if 'si_type' in r and e.get('type') not in r['si_type']: continue
        if 'si_cl' in r and e.get('cl') not in r['si_cl']: continue
        return r['rubrique']


SOCLE = ('universel', 'regional_connu_partout')
elements = []
for e in inv['elements']:
    cov = e.get('cov') or ''
    connu = ('tous' if cov in SOCLE else 'plupart' if cov == 'majorite'
             else cov.split(':', 1)[1].replace(',', ', ') if cov.startswith('generation:') else '')
    elements.append([e['uid'], rubrique(e), e.get('zh') or '', e.get('py') or '', e.get('fr') or '', connu,
                     e.get('carte') or '', 1 if (cov in SOCLE or e.get('carte')) else 0])
ecrire('inventaire.json', elements)
par_r = {}
for e in elements: par_r[e[1]] = par_r.get(e[1], 0) + 1
print('inventaire', len(elements), 'éléments :', ', '.join(f'{k} {v}' for k, v in sorted(par_r.items(), key=lambda x: -x[1])))

# 2. Albums publiés, avec les renvois « ▸ La suite : menu Rubrique > Titre » imprimés dans leurs textes
DOSSIERS = {1: 'refonte/5_ecriture/album01/album.json'}
RENVOI = re.compile(r'▸ La suite : menu (.+?) > (.+)$', re.M)
for n in cfg['albums_publies']:
    a = json.load(open(os.path.join(TRAVAIL, DOSSIERS[n]), encoding='utf-8'))
    pages = []
    for p in a['pages']:
        renvois = [[r.strip(), t.strip()] for x in p.get('textes', []) for r, t in RENVOI.findall(x)]
        pages.append({'n': p['n'], 'titre': p['titre'],
                      'cartes': [c if isinstance(c, str) else c.get('titre', '') for c in p.get('cartes', [])],
                      'elements': [fusion.get(u, u) for u in p.get('elements', [])],
                      'renvois': renvois})
    intro = a['pages'][0]['textes'][0].split('\n')[0]
    ecrire(f'albums/{n}.json', {'n': n, 'intro': intro, 'pages': pages})
    print('album', n, len(pages), 'pages,', sum(len(p['renvois']) for p in pages), 'renvois imprimés')

# 3. Listes Kapian
noms = json.load(open(os.path.join(TRAVAIL, 'serie/noms_listes_kapian.json'), encoding='utf-8'))
PLATEFORMES = re.compile(r'Spotify|SensCritique|Letterboxd|Quizlet|My Maps|Babelio|linktr|WikiPick|Wiki-Pick|playlist|Cartes? liées?|album', re.I)


def nettoyer(note):
    phrases = re.split(r'(?<=[.!?])\s+', note.strip())
    gardees = [p for p in phrases if not PLATEFORMES.search(p)]
    return ' '.join(gardees), len(phrases) - len(gardees)


def famille(i):
    for f in cfg['listes_familles']:
        if any(i.startswith(p) for p in f['prefixes']): return f['nom']
    return 'Divers'


retirees, index = 0, []
for f in sorted(glob.glob(os.path.join(TRAVAIL, 'serie/listes/*.json'))):
    d = json.load(open(f, encoding='utf-8'))
    nom = (noms.get(d['id'], {}).get('nom') or d['titre']).replace('Kapian · ', '')
    els = []
    for e in d['elements']:
        note, r = nettoyer(e.get('note', '')); retirees += r
        ou = e.get('ou', '') or ''
        if PLATEFORMES.search(ou) and not re.search(r'YouTube|Bilibili|Netflix|Prime|arte|Arte|MUBI|DVD|Blu-ray|librairie|bibliothèque', ou):
            ou = ''
        lien = e.get('preuve', '') if str(e.get('preuve', '')).startswith('http') else ''
        els.append({'titre': e['titre'], 'original': e.get('original', ''), 'createur': e.get('createur', ''),
                    'annee': e.get('annee', ''), 'note': note, 'ou': ou, 'lien': lien})
    ecrire(f"listes/{d['id']}.json", {'id': d['id'], 'nom': nom, 'famille': famille(d['id']), 'elements': els})
    index.append({'id': d['id'], 'nom': nom, 'famille': famille(d['id']), 'n': len(els)})
ecrire('listes/_index.json', index)
print('listes', len(index), '| phrases retirées des notes (plateformes, anciens albums) :', retirees)
