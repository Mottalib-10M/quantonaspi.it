/** Settimane di contributi dopo dimissioni volontarie → requisito della lettera c-bis rispettato o no (dal 2025). */
import { T, num, type L } from './_kit';
import { P } from '../engine/params';
import type { MiniSpec } from '../mini-types';
export default (l: L): MiniSpec => ({
  title: T(l, 'Dopo le dimissioni: hai le 13 settimane?', 'After resigning: do you have the 13 weeks?'),
  cta: T(l, 'Verifica tutti i requisiti', 'Check every requirement'),
  inputs: [{ id: 's', label: T(l, 'Settimane nel nuovo lavoro', 'Weeks in the new job'), def: 9, max: 600 }],
  run: (v) => {
    const D = P.naspi.dimissioni;
    const ok = v.s >= D.settimane_minime;
    return {
      head: [T(l, 'Requisito', 'Requirement'), ok ? T(l, 'Rispettato', 'Met') : T(l, `Mancano ${num(D.settimane_minime - v.s, l)} settimane`, `${num(D.settimane_minime - v.s, l)} weeks short`)],
      rows: [
        [T(l, 'Settimane richieste', 'Weeks required'), num(D.settimane_minime, l)],
        [T(l, 'Finestra', 'Window'), T(l, `dimissioni nei ${num(D.finestra_mesi, l)} mesi prima`, `resignation in the ${num(D.finestra_mesi, l)} months before`)],
      ],
    };
  },
});
