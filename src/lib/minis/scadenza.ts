/** Giorni trascorsi dalla fine del lavoro → giorni rimasti per la domanda e giorni di ritardo della decorrenza (art. 6). */
import { T, num, type L } from './_kit';
import { P } from '../engine/params';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Sei ancora in tempo?', 'Are you still in time?'),
  cta: T(l, 'Le date esatte della tua domanda', 'The exact dates of your claim'),
  inputs: [{ id: 'g', label: T(l, 'Giorni dalla fine del lavoro', 'Days since the job ended'), def: 20, max: 400 }],
  run: (v) => {
    const N = P.naspi;
    const resto = N.domanda_giorni - v.g;
    const persi = Math.max(0, v.g - N.decorrenza_giorno);
    return {
      head: [T(l, 'Giorni per fare domanda', 'Days left to apply'), resto >= 0 ? num(resto, l) : T(l, 'Termine scaduto', 'Deadline passed')],
      rows: [
        [T(l, 'Termine', 'Deadline'), T(l, `${num(N.domanda_giorni, l)} giorni`, `${num(N.domanda_giorni, l)} days`)],
        [T(l, 'Giorni di ritardo della NASpI se fai domanda oggi', 'Days NASpI starts late if you apply today'), resto >= 0 ? num(persi, l) : '–'],
      ],
    };
  },
});
