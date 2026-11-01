/** Retribuzione media → retribuzione accreditata come contributo figurativo (art. 12 d.lgs. 22/2015). */
import { T, type L } from './_kit';
import { e2 } from './_qn';
import { retribuzioneFigurativa, tettoFigurativa, r2 } from '../engine/index';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'I contributi per la pensione durante la NASpI', 'Pension contributions during NASpI'),
  cta: T(l, 'Importo e durata della tua NASpI', 'Your NASpI amount and duration'),
  inputs: [{ id: 'm', label: T(l, 'Retribuzione media mensile', 'Average monthly pay'), def: 2600, unit: '€' }],
  run: (v) => {
    const f = retribuzioneFigurativa(v.m);
    return {
      head: [T(l, 'Retribuzione accreditata al mese', 'Pay credited a month'), e2(f, l)],
      rows: [
        [T(l, 'Tetto', 'Cap'), e2(tettoFigurativa(), l)],
        [T(l, 'Parte non coperta', 'Part not covered'), e2(r2(Math.max(v.m - f, 0)), l)],
      ],
    };
  },
});
