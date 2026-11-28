// Markdown réduit des fiches : titres ## et ###, paragraphes, listes, vers (>), gras, italique, liens.
// Une section « ## La fin… » se replie, pour ne pas gâcher la chute à qui veut d'abord voir l'œuvre.
import { ficheParChemin } from './donnees';
import { adresse, echapper, slug, zhSpans } from './texte';

const PAGES_DU_SITE =
  /^\/(albums|listes|apprendre|compte|a-propos|confidentialite|mentions-legales)\//;

function enLigne(t: string): string {
  let h = echapper(t);
  h = h.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_m, texte: string, cible: string) => {
      const c = cible.replace(/&amp;/g, '&');
      if (/^https?:\/\//.test(c))
        return `<a href="${echapper(c)}" rel="noopener">${texte}</a>`;
      const chemin = `/${c.replace(/^\/+|\/+$/g, '')}/`;
      if (!ficheParChemin(chemin) && !PAGES_DU_SITE.test(chemin)) return texte; // fiche pas encore écrite : texte seul
      return `<a href="${echapper(adresse(chemin))}">${texte}</a>`;
    }
  );
  h = h.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  h = h.replace(/(^|[^*\w])\*(?!\s)(.+?)(?<!\s)\*(?!\w)/g, '$1<em>$2</em>');
  return h;
}

export function enLigneZh(t: string): string {
  return zhSpans(enLigne(t));
}

export function markdown(src: string): string {
  const out: string[] = [];
  let ouvert = false;
  for (const bloc of src.trim().split(/\n\s*\n/)) {
    let lignes = bloc.replace(/^\n+|\n+$/g, '').split('\n');
    const premiere = lignes[0] ?? '';
    if (premiere.startsWith('## ')) {
      if (ouvert) {
        out.push('</div></details>');
        ouvert = false;
      }
      const titre = premiere.slice(3).trim();
      if (titre.toLowerCase().startsWith('la fin')) {
        out.push(
          `<details class="fin"><summary><span>${enLigne(titre)}</span><small>Elle n'est pas dans l'album : ouvrez quand vous voulez.</small></summary><div class="fin-corps">`
        );
        ouvert = true;
      } else {
        out.push(`<h2 id="${slug(titre)}">${enLigne(titre)}</h2>`);
      }
      lignes = lignes.slice(1);
      if (!lignes.length) continue;
    }
    if ((lignes[0] ?? '').startsWith('### ')) {
      out.push(`<h3>${enLigne((lignes[0] ?? '').slice(4))}</h3>`);
      lignes = lignes.slice(1);
      if (!lignes.length) continue;
    }
    if (lignes.every((l) => l.startsWith('>'))) {
      out.push(
        `<blockquote class="vers">${lignes.map((l) => enLigne(l.replace(/^>\s?/, '').trim())).join('<br>')}</blockquote>`
      );
    } else if (lignes.every((l) => l.startsWith('- '))) {
      out.push(
        `<ul>${lignes.map((l) => `<li>${enLigne(l.slice(2))}</li>`).join('')}</ul>`
      );
    } else if (lignes.every((l) => /^\d+\. /.test(l))) {
      out.push(
        `<ol>${lignes.map((l) => `<li>${enLigne(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`
      );
    } else {
      out.push(`<p>${enLigne(lignes.join(' '))}</p>`);
    }
  }
  if (ouvert) out.push('</div></details>');
  return zhSpans(out.join('\n'));
}
