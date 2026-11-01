/** NASpI lorda mensile e mesi pagati nell'anno → netto mensile stimato (IRPEF 2026, detrazione art. 13 TUIR). */
import { T, num, pct, type L } from './_kit';
import { e2 } from './_qn';
import { irpefAnno, r2 } from '../engine/index';
import { P } from '../engine/params';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Dal lordo al netto', 'From gross to net'),
  cta: T(l, 'Il netto mese per mese', 'Net month by month'),
  inputs: [
    { id: 'i', label: T(l, 'NASpI lorda mensile', 'Gross monthly NASpI'), def: 1250, unit: '€', decimals: 2, max: P.naspi.importo_massimo },
    { id: 'm', label: T(l, 'Mesi di NASpI nell’anno', 'NASpI months in the year'), def: 12, max: 12 },
  ],
  run: (v) => {
    const mesi = Math.min(Math.max(v.m, 1), 12);
    const g = Math.round((mesi * P.irpef.detrazione.giorni_anno) / 12);
    const a = irpefAnno(v.i * mesi, g);
    const mensile = r2(a.netta / mesi);
    return {
      head: [T(l, 'Netto stimato al mese', 'Estimated net a month'), e2(r2(v.i - mensile), l)],
      rows: [
        [T(l, 'IRPEF al mese', 'Tax a month'), e2(mensile, l)],
        [T(l, 'Aliquota media', 'Average rate'), pct(a.reddito > 0 ? a.netta / a.reddito : 0, l, 1)],
        [T(l, 'Bonus fiscali nell’anno', 'Tax top-ups in the year'), e2(a.integrativo + a.sommaNonImponibile, l)],
      ],
      note: T(l, `${num(mesi, l)} mesi su 12, senza addizionali né detrazioni per familiari.`, `${num(mesi, l)} months out of 12, before surcharges and family credits.`),
    };
  },
});
