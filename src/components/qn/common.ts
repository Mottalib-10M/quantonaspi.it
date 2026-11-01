/** Petits outils communs aux simulateurs NASpI : libellés, formats, date de Rome lue après hydratation. */
import { formatMoney, formatNumber, formatPercent, displayDate } from '../../lib/format';
import type { Motivo } from '../../lib/engine/index';
export type L = 'it' | 'en';
export const T = <A,>(l: L, it: A, en: A) => (l === 'en' ? en : it);
export const eur = (x: number, l: L, d = 2) => formatMoney(x, d, l);
export const eur0 = (x: number, l: L) => formatMoney(x, 0, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const pct = (x: number, l: L, d = 1) => formatPercent(x, d, l);
export const dt = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-GB' : 'it-IT');
/** Date courte : 08/04/2026 (it), 8 Apr 2026 (en). */
export const dts = (iso: string, l: L) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(l === 'en' ? 'en-GB' : 'it-IT', { day: '2-digit', month: l === 'en' ? 'short' : '2-digit', year: 'numeric', timeZone: 'UTC' });
/** Aujourd'hui à Rome, lu dans le navigateur après le premier rendu (RECETTE §17.5). */
export function oggiRoma(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
export const isIso = (s: string | null): s is string => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s);
export const MOTIVO_LABEL: Record<Motivo, { it: string; en: string }> = {
  licenziamento: { it: 'Licenziamento (economico o disciplinare)', en: 'Dismissal (economic or disciplinary)' },
  licenziamento_giusta_causa: { it: 'Licenziamento per giusta causa', en: 'Summary dismissal (giusta causa)' },
  fine_termine: { it: 'Fine del contratto a termine', en: 'End of a fixed-term contract' },
  giusta_causa: { it: 'Dimissioni per giusta causa', en: 'Resignation for just cause' },
  consensuale_conciliazione: { it: 'Risoluzione consensuale in conciliazione (art. 7 L. 604/1966)', en: 'Mutual termination in conciliation (art. 7, Law 604/1966)' },
  dimissioni_tutela: { it: 'Dimissioni nel periodo tutelato di maternità o paternità', en: 'Resignation in the protected maternity or paternity period' },
  dimissioni: { it: 'Dimissioni volontarie', en: 'Voluntary resignation' },
  consensuale: { it: 'Risoluzione consensuale ordinaria', en: 'Ordinary mutual termination' },
};
export const btn = 'inline-flex h-11 items-center gap-2 rounded-lg border border-navy-300 bg-white px-4 text-sm font-semibold text-navy-800 hover:bg-navy-50';
