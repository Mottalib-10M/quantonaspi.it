/** Importo iniziale, mese di fruizione, età → importo di quel mese dopo la riduzione del 3% (art. 4, c. 3). */
import { T, num, pct, type L } from './_kit';
import { e2 } from './_qn';
import { meseRiduzione, coefficiente, r2 } from '../engine/index';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto prendi in un certo mese', 'What you get in a given month'),
  cta: T(l, 'Tutti i mesi, uno per uno', 'Every month, one by one'),
  inputs: [
    { id: 'i', label: T(l, 'NASpI del primo mese', 'First-month NASpI'), def: 1200, unit: '€', decimals: 2 },
    { id: 'k', label: T(l, 'Mese di fruizione', 'Benefit month'), def: 10, max: 25 },
    { id: 'e', label: T(l, 'Età alla domanda', 'Age when applying'), def: 45, unit: T(l, 'anni', 'years'), max: 120 },
  ],
  run: (v) => {
    const dal = meseRiduzione(v.e);
    const c = coefficiente(Math.max(1, v.k), dal);
    return {
      head: [T(l, `NASpI del ${num(v.k, l)}° mese`, `NASpI in month ${num(v.k, l)}`), e2(r2(v.i * c), l)],
      rows: [
        [T(l, 'Taglio dal mese', 'Cut from month'), num(dal, l)],
        [T(l, 'Coefficiente', 'Factor'), pct(c, l, 1)],
        [T(l, 'Perdita rispetto al primo mese', 'Loss against month one'), e2(r2(v.i - v.i * c), l)],
      ],
    };
  },
});
