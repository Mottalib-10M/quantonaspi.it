/** Reddito annuo previsto da partita IVA → NASpI ridotta o persa (art. 10 d.lgs. 22/2015). */
import { T, type L } from './_kit';
import { e2 } from './_qn';
import { cumulo } from '../engine/index';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'NASpI e partita IVA', 'NASpI and self-employment'),
  cta: T(l, 'Il calcolo con tutti i tipi di lavoro', 'The calculation for every kind of work'),
  inputs: [
    { id: 'r', label: T(l, 'Reddito annuo previsto', 'Expected yearly income'), def: 4000, unit: '€' },
    { id: 'n', label: T(l, 'NASpI mensile', 'Monthly NASpI'), def: 1000, unit: '€', decimals: 2 },
  ],
  run: (v) => {
    const c = cumulo('autonomo', v.r, v.n);
    return {
      head: [T(l, 'NASpI che resta', 'NASpI left'), e2(c.esito === 'ridotta' ? c.naspiRidotta : 0, l)],
      rows: [
        [T(l, 'Riduzione al mese', 'Monthly cut'), e2(c.esito === 'ridotta' ? c.riduzioneMensile : v.n, l)],
        [T(l, 'Soglia annua', 'Yearly threshold'), e2(c.soglia, l)],
      ],
      note: c.esito === 'ridotta' ? undefined : T(l, 'Oltre la soglia la NASpI non è compatibile con l’attività.', 'Above the threshold NASpI cannot be combined with the business.'),
    };
  },
});
