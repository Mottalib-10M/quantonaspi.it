/** Retribuzione media mensile → NASpI lorda del primo mese, con la regola applicata (art. 4 d.lgs. 22/2015). */
import { T, type L } from './_kit';
import { e2 } from './_qn';
import { importoMensile } from '../engine/index';
import { P } from '../engine/params';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto vale la NASpI sul tuo stipendio', 'What NASpI is worth on your pay'),
  cta: T(l, 'Il calcolo completo con durata e netto', 'The full calculation with duration and net'),
  inputs: [{ id: 'm', label: T(l, 'Retribuzione media mensile', 'Average monthly pay'), def: 1800, unit: '€' }],
  run: (v) => {
    const r = importoMensile(v.m);
    return {
      head: [T(l, 'NASpI lorda del primo mese', 'Gross NASpI, first month'), e2(r.importo, l)],
      rows: [
        [T(l, '75% fino alla soglia', '75% up to the threshold'), e2(r.base, l)],
        [T(l, '25% oltre la soglia', '25% above the threshold'), e2(r.eccedenza, l)],
        [T(l, 'Importo massimo 2026', '2026 maximum'), e2(P.naspi.importo_massimo, l)],
      ],
      note: r.regola === 'massimale' ? T(l, 'Il tetto INPS taglia il calcolo.', 'The INPS cap cuts the formula.') : undefined,
    };
  },
});
