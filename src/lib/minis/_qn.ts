/** Outils propres aux mini-simulateurs NASpI (préfixe « _ » : ignoré par le registre). */
import { formatMoney } from '../format';
import type { L } from './_kit';
export const e2 = (n: number, l: L) => formatMoney(n, 2, l);
/** Date de référence fixe pour les minis : les montants ne dépendent pas du jour, seules les années civiles comptent. */
export const DEC = '2026-01-08';
