/** Settimane di contributi dei 4 anni → giorni e mesi di NASpI (art. 5 d.lgs. 22/2015). */
import { T, num, type L } from './_kit';
import { durata } from '../engine/index';
import { P } from '../engine/params';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto dura la tua NASpI', 'How long your NASpI lasts'),
  cta: T(l, 'Durata e calendario mese per mese', 'Duration and month-by-month calendar'),
  inputs: [
    { id: 's', label: T(l, 'Settimane di contributi in 4 anni', 'Weeks of contributions in 4 years'), def: 120, max: 600 },
    { id: 'g', label: T(l, 'Settimane di contributi già usate per una NASpI', 'Contribution weeks already used for NASpI'), def: 0, max: 600 },
  ],
  run: (v) => {
    const d = durata(v.s, v.g);
    return {
      head: [T(l, 'Durata', 'Duration'), T(l, `${num(d.giorni, l)} giorni`, `${num(d.giorni, l)} days`)],
      rows: [
        [T(l, 'Settimane utili', 'Weeks that count'), num(d.utili, l)],
        [T(l, 'Mesi di NASpI', 'Months of NASpI'), num(d.mesi, l, 1)],
        [T(l, 'Massimo possibile', 'Longest possible'), T(l, `${num(P.naspi.settimane_riferimento_max / 2, l)} settimane`, `${num(P.naspi.settimane_riferimento_max / 2, l)} weeks`)],
      ],
      note: v.s < P.naspi.settimane_minime ? T(l, `Sotto ${num(P.naspi.settimane_minime, l)} settimane la NASpI non spetta.`, `Under ${num(P.naspi.settimane_minime, l)} weeks there is no NASpI.`) : undefined,
    };
  },
});
