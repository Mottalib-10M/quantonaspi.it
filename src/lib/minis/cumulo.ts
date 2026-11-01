/** Reddito annuo previsto da un contratto da dipendente → NASpI ridotta (art. 9 d.lgs. 22/2015). */
import { T, type L } from './_kit';
import { e2 } from './_qn';
import { cumulo } from '../engine/index';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'NASpI con un lavoro part-time', 'NASpI with a part-time job'),
  cta: T(l, 'Tutti i casi: contratto, partita IVA, occasionale', 'Every case: contract, self-employed, occasional'),
  inputs: [
    { id: 'r', label: T(l, 'Reddito annuo del contratto', 'Yearly pay from the contract'), def: 7000, unit: '€' },
    { id: 'n', label: T(l, 'NASpI mensile', 'Monthly NASpI'), def: 1100, unit: '€', decimals: 2 },
  ],
  run: (v) => {
    const c = cumulo('subordinato', v.r, v.n, 12);
    return {
      head: [T(l, 'NASpI che resta', 'NASpI left'), e2(c.esito === 'ridotta' ? c.naspiRidotta : 0, l)],
      rows: [
        [T(l, 'Riduzione al mese', 'Monthly cut'), e2(c.esito === 'ridotta' ? c.riduzioneMensile : v.n, l)],
        [T(l, 'Stipendio al mese', 'Monthly pay'), e2(c.mensileLavoro, l)],
        [T(l, 'Soglia annua', 'Yearly threshold'), e2(c.soglia, l)],
      ],
      note: c.esito === 'ridotta' ? undefined : T(l, 'Oltre la soglia, con un contratto di un anno, la NASpI si perde.', 'Above the threshold, on a one-year contract, NASpI is lost.'),
    };
  },
});
