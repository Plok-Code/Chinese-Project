import { indexRecherche } from '@/lib/kapian/recherche';

export const dynamic = 'force-static';

export function GET() {
  return Response.json(indexRecherche());
}
