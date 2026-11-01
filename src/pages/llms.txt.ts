import type { APIRoute } from 'astro';
import { PAGES } from '../lib/guides';
import { route } from '../i18n/routes';
import { SITE_URL, SITE_NAMES, AUTHOR_NAME } from '../data/site-config';
import { P } from '../lib/engine/params';

/** llms.txt (RECETTE §21) : le site, ses données et ses pages, généré au build depuis le registre des pages. */
export const GET: APIRoute = () => {
  const u = (p: string) => SITE_URL + p;
  const lines = [
    `# ${SITE_NAMES.it}`,
    '',
    `> Simulatori indipendenti della NASpI, l’indennità di disoccupazione italiana, pubblicati da ${AUTHOR_NAME}: importo lordo e netto stimato (IRPEF 2026), durata, riduzione del 3% al mese dal sesto mese (dall’ottavo da 55 anni), calendario mese per mese, termine di 68 giorni e decorrenza, requisiti (13 settimane, dimissioni dal 2025), anticipazione in due rate dal 2026, cumulo con lavoro dipendente, partita IVA e lavoro occasionale. Calcolo nel browser. Sito non ufficiale, non è l’INPS. Italiano e inglese.`,
    '',
    '## Fonti',
    '',
    `- D.lgs. 4 marzo 2015, n. 22 (artt. 3-12); circolare INPS n. 4 del 28/01/2026 (importi 2026); circolare INPS n. 98/2025; messaggio INPS n. 1215/2026; legge 207/2024; legge 199/2025; TUIR artt. 11 e 13. Testi riletti il ${P.retrieved_at}.`,
    `- Metodo e fonti: ${u(route('method', 'it'))}`,
    '',
    '## Pagine (italiano)',
    '',
    `- [${SITE_NAMES.it}](${u(route('home', 'it'))})`,
    ...PAGES.map((p) => `- [${p.it.h1}](${u(route(p.id, 'it'))}): ${p.it.description}`),
    '',
    '## Pages (English)',
    '',
    `- [Home](${u(route('home', 'en'))})`,
    ...PAGES.map((p) => `- [${p.en.h1}](${u(route(p.id, 'en'))}): ${p.en.description}`),
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
