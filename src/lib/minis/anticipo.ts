/** NASpI mensile e mesi residui → anticipazione in due rate, 70% e 30% (art. 8, comma 3-bis). */
import { T, num, type L } from './_kit';
import { e2, DEC } from './_qn';
import { calendario, meseRiduzione, anticipazione } from '../engine/index';
import { P } from '../engine/params';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto ti anticipa l’INPS', 'How much INPS advances you'),
  cta: T(l, 'Il calcolo completo dell’anticipazione', 'The full advance calculation'),
  inputs: [
    { id: 'i', label: T(l, 'NASpI del primo mese', 'First-month NASpI'), def: 1150, unit: '€', decimals: 2 },
    { id: 'n', label: T(l, 'Mesi totali di NASpI', 'Total NASpI months'), def: 18, max: 24 },
    { id: 'r', label: T(l, 'Mesi già ricevuti', 'Months already paid'), def: 3, max: 24 },
  ],
  run: (v) => {
    const mesi = calendario(v.i, Math.max(1, v.n) * P.naspi.giorni_mese, meseRiduzione(40), DEC);
    const a = anticipazione(mesi, v.r, '2026-05-01');
    return {
      head: [T(l, 'Prima rata', 'First instalment'), e2(a.prima, l)],
      rows: [
        [T(l, 'Residuo anticipato', 'Remaining amount advanced'), e2(a.residuo, l)],
        [T(l, 'Seconda rata', 'Second instalment'), e2(a.seconda, l)],
        [T(l, 'Mesi anticipati', 'Months advanced'), num(a.mesiResidui, l)],
      ],
      note: T(l, 'Con il taglio del 3% dal sesto mese, sotto i 55 anni.', 'With the 3% cut from month six, under 55.'),
    };
  },
});
