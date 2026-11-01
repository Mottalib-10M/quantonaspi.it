/**
 * Tableaux des pages « NASpI con uno stipendio di … » (groupe stipendio). Tous les montants viennent du moteur ;
 * seules les hypothèses d'exemple (date de départ, âge, semaines) sont posées ici.
 */
import type { Helpers } from './guide-types';

/** Départ d'exemple : les montants ne dépendent pas du jour, seules les années civiles comptent pour l'IRPEF. */
export const DEC = '2026-01-08';
/** Âge d'exemple, sous le seuil des 55 ans. */
export const ETA = 40;
/** Deux ans de contributions, pour comparer avec les quatre ans complets. */
export const S2 = 104;

export const sMax = (h: Helpers) => h.P.naspi.settimane_riferimento_max;
export const sim = (h: Helpers, media: number, settimane = sMax(h), eta = ETA) => h.M.completa(media, settimane, eta, DEC);
const T = (h: Helpers, it: string, en: string) => (h.lang === 'it' ? it : en);

/** NASpI mois par mois (lordo, IRPEF, netto) ; `pick` limite aux mois choisis. */
export function tabMesi(h: Helpers, media: number, settimane = sMax(h), eta = ETA, pick?: number[], caption?: string) {
  const s = sim(h, media, settimane, eta);
  const rows = s.net.mesi
    .filter((m) => !pick || pick.includes(m.k))
    .map((m) => [h.num(m.k), h.date(m.dal), h.eur(m.lordo, 2), h.eur(m.irpef, 2), h.eur(m.netto, 2)]);
  return h.table(
    [T(h, 'Mese', 'Month'), T(h, 'Dal', 'From'), T(h, 'Lordo', 'Gross'), T(h, 'IRPEF stimata', 'Estimated IRPEF'), T(h, 'Netto', 'Net')],
    rows,
    caption,
    ['l', 'l', 'r', 'r', 'r'],
  );
}

/** Une ligne par année civile : lordo, IRPEF, netto, trattamento integrativo et somma non imponibile. */
export function tabAnni(h: Helpers, media: number, settimane = sMax(h), eta = ETA, caption?: string) {
  const s = sim(h, media, settimane, eta);
  const rows = s.net.anni.map((a) => [String(a.anno), h.eur(a.reddito, 2), h.eur(a.netta, 2), h.eur(a.reddito - a.netta, 2), h.eur(a.integrativo, 2), h.eur(a.sommaNonImponibile, 2)]);
  return h.table(
    [T(h, 'Anno', 'Year'), T(h, 'NASpI lorda', 'Gross NASpI'), 'IRPEF', T(h, 'Netto', 'Net'), T(h, 'Trattamento integrativo', 'Trattamento integrativo'), T(h, 'Somma non imponibile', 'Tax-free sum')],
    rows,
    caption,
    ['l', 'r', 'r', 'r', 'r', 'r'],
  );
}

/** Primo importo mensile per più retribuzioni medie, con la differenza rispetto alla riga prima. */
export function tabMedie(h: Helpers, medie: number[], caption?: string) {
  let prev: number | null = null;
  const rows = medie.map((m) => {
    const i = h.M.importoMensile(m);
    const d = prev === null ? '' : `+${h.eur(i.importo - prev, 2)}`;
    prev = i.importo;
    return [h.eur(m, 2), h.eur(i.importo, 2), h.pct(i.importo / m, 1), d, h.eur(i.tagliato, 2)];
  });
  return h.table(
    [T(h, 'Retribuzione media', 'Average pay'), T(h, 'NASpI primo mese', 'NASpI first month'), T(h, 'Rispetto alla media', 'Share of pay'), T(h, 'Differenza', 'Difference'), T(h, 'Oltre il massimo', 'Above the cap')],
    rows,
    caption,
    ['r', 'r', 'r', 'r', 'r'],
  );
}

/** Confronto tra due storie contributive per la stessa retribuzione. */
export function tabSettimane(h: Helpers, media: number, settimane: number[], eta = ETA, caption?: string) {
  const rows = settimane.map((w) => {
    const s = sim(h, media, w, eta);
    return [h.num(w), h.num(s.durata.mesi, 1), h.eur(s.totale, 0), h.eur(s.net.totaleNetto, 0), h.eur(s.mesi.at(-1)?.mensile ?? 0, 2)];
  });
  return h.table(
    [T(h, 'Settimane in 4 anni', 'Weeks in 4 years'), T(h, 'Mesi di NASpI', 'Months of NASpI'), T(h, 'Totale lordo', 'Total gross'), T(h, 'Totale netto', 'Total net'), T(h, 'Ultimo mese', 'Last month')],
    rows,
    caption,
    ['r', 'r', 'r', 'r', 'r'],
  );
}
