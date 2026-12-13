import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const DEC = '2026-04-01';
const MEDIE = [1400, 1900, 2500, 3200];
const due = (h: Helpers, media: number) => {
  const w = h.P.naspi.settimane_riferimento_max;
  const sotto = h.M.simula({ media, settimane: w, eta: h.P.naspi.eta_over - 1, decorrenza: DEC });
  const sopra = h.M.simula({ media, settimane: w, eta: h.P.naspi.eta_over, decorrenza: DEC });
  return { sotto, sopra, diff: sopra.totale - sotto.totale };
};

const tabella = (h: Helpers, it: boolean) => h.table(
  it ? ['Retribuzione media', `Totale a ${h.num(h.P.naspi.eta_over - 1)} anni`, `Totale a ${h.num(h.P.naspi.eta_over)} anni`, 'Differenza'] : ['Average pay', `Total at ${h.num(h.P.naspi.eta_over - 1)}`, `Total at ${h.num(h.P.naspi.eta_over)}`, 'Difference'],
  MEDIE.map((m) => { const d = due(h, m); return [h.eur(m), h.eur(d.sotto.totale), h.eur(d.sopra.totale), h.eur(d.diff)]; }),
  it ? 'NASpI lorda sull’intera durata massima, età alla data della domanda.' : 'Gross NASpI over the full maximum duration, age on the day you apply.',
  ['l', 'r', 'r', 'r'],
);

export default defineGuide({
  id: 'naspi-over-55',
  group: 'importo',
  order: 4,
  tool: 'sim',
  outil: { vista: 'calendario', defaultEta: 57 },
  related: ['riduzione-naspi', 'domanda-naspi', 'contributi-figurativi-naspi', 'durata-naspi', 'naspi-licenziamento'],
  sources: ['dlgs22', 'l234', 'scheda', 'circ4'],
  it: {
    slug: 'naspi-over-55',
    nav: 'NASpI over 55',
    card: 'Il taglio che parte dall’ottavo mese, l’età che conta è quella della domanda, e quando la NASpI cede il passo alla pensione.',
    title: 'NASpI over 55: la riduzione parte dall’ottavo mese, calcolo',
    description: 'NASpI over 55 nel 2026: chi ha 55 anni alla domanda ha il taglio del 3% dall’ottavo mese invece che dal sesto. Calcola quanto vale e quando arriva la pensione.',
    h1: 'NASpI over 55: importo pieno per 7 mesi invece di 5',
    intro: 'Per gli over 55 la NASpI dura come per tutti, ma cala più tardi. Inserisci età, stipendio e settimane: il calendario mostra l’importo di ogni mese, con il taglio che parte dall’ottavo.',
    resume: (h) => {
      const d = due(h, 1900);
      return `Per chi ha compiuto ${h.num(h.P.naspi.eta_over)} anni alla data di presentazione della domanda, l’articolo 4 del decreto legislativo n. 22 del 2015 sposta la riduzione mensile del ${h.pct(h.P.naspi.riduzione_mensile, 0)} dal primo giorno del ${h.num(h.P.naspi.riduzione_dal_mese)}° al primo giorno dell’${h.num(h.P.naspi.riduzione_dal_mese_over)}° mese di fruizione. È la sola differenza legata all’età: importo iniziale, durata e requisiti sono gli stessi degli altri disoccupati. L’età che conta è quella del giorno della domanda, non quella del licenziamento né quella del primo giorno di NASpI. Il vantaggio cresce con lo stipendio e con la durata: con una retribuzione media di ${h.eur(1900)} e la durata massima, chi ha ${h.num(h.P.naspi.eta_over)} anni riceve in tutto ${h.eur(d.diff)} lordi in più di chi ne ha uno in meno. La NASpI però finisce quando si raggiungono i requisiti per la pensione di vecchiaia o anticipata: per chi è vicino al traguardo la durata reale può essere più corta di quella calcolata sulle settimane di contributi.`;
    },
    faqs: (h) => [
      { q: `Compio ${h.num(h.P.naspi.eta_over)} anni poco dopo il licenziamento: conviene aspettare a fare domanda?`, a: `Può convenire, ma va fatto il conto. Se la domanda arriva dopo il compleanno, il taglio parte due mesi più tardi; in cambio la NASpI decorre dal giorno dopo la domanda e per i giorni di attesa non ricevi nulla. La domanda va comunque presentata entro ${h.num(h.P.naspi.domanda_giorni)} giorni dalla fine del lavoro. Confronta il guadagno con il simulatore prima di decidere.` },
      { q: 'Con la NASpI posso arrivare alla pensione?', a: 'La NASpI si ferma il giorno in cui maturi i requisiti per la pensione di vecchiaia o anticipata, anche se restavano settimane da pagare. Nel frattempo i contributi figurativi accreditati possono servire proprio a raggiungere quei requisiti. Per l’Ape sociale, la NASpI esaurita è una delle condizioni previste per i disoccupati.' },
      { q: 'Se ho diritto all’assegno ordinario di invalidità posso avere la NASpI?', a: 'Con l’assegno ordinario di invalidità la legge prevede che la NASpI decada, salvo il diritto di scegliere la NASpI al posto dell’assegno. Scegli la prestazione più conveniente per il periodo: il simulatore ti dà l’importo della NASpI da confrontare con l’assegno.' },
    ],
    body: (h) => {
      const d = due(h, 2500);
      const k = h.P.naspi.riduzione_dal_mese, ko = h.P.naspi.riduzione_dal_mese_over;
      const righe = Array.from({ length: ko - k + 3 }, (_, i) => k - 1 + i).map((n) => [h.num(n), h.eur(d.sotto.mesi[n - 1].mensile, 2), h.eur(d.sopra.mesi[n - 1].mensile, 2)]);
      return `<h2>NASpI over 55: conta l’età alla domanda</h2>
<p>L’${h.src('dlgs22', 'articolo 4, comma 3, del d.lgs. n. 22 del 2015')}, nel testo modificato dalla ${h.src('l234', 'legge di bilancio 2022')}, fissa la riduzione dal ${h.num(k)}° mese per tutti e dall’${h.num(ko)}° mese per i beneficiari che abbiano compiuto ${h.num(h.P.naspi.eta_over)} anni alla data di presentazione della domanda. Il riferimento è preciso: si guarda al giorno in cui la domanda arriva all’INPS. Chi viene licenziato a ${h.num(h.P.naspi.eta_over - 1)} anni e compie gli anni prima di presentarla rientra nella regola più favorevole; chi li compie il giorno dopo la domanda no. Per tutto il resto la NASpI di un cinquantacinquenne è identica a quella di un trentenne.</p>
<h2>Mese per mese: dove si vede la differenza</h2>
<p>Con una retribuzione media di ${h.eur(2500)} il primo mese vale ${h.eur(d.sopra.importo, 2)} lordi a qualunque età. La differenza compare dal ${h.num(k)}° mese: sotto i ${h.num(h.P.naspi.eta_over)} anni l’importo comincia a scendere, sopra resta pieno fino al ${h.num(ko - 1)}° mese. Da lì in poi le due curve scendono allo stesso ritmo, ma quella degli over ${h.num(h.P.naspi.eta_over)} resta sempre più alta di due tagli.</p>
${h.table(['Mese di fruizione', `Sotto i ${h.num(h.P.naspi.eta_over)} anni`, `Da ${h.num(h.P.naspi.eta_over)} anni`], righe, `Retribuzione media ${h.eur(2500)}, importi lordi per un mese intero.`, ['r', 'r', 'r'])}
<p><a data-lien-outil href="/it/riduzione-naspi-3-per-cento/">Calcola l’importo di un mese preciso</a></p>
<h2>Quanto vale in tutto</h2>
<p>Sommando tutti i mesi della durata massima, il vantaggio va da ${h.eur(due(h, MEDIE[0]).diff)} a ${h.eur(due(h, MEDIE[MEDIE.length - 1]).diff)} lordi negli esempi della tabella, secondo lo stipendio. Con ${h.eur(2500)} di retribuzione media la NASpI complessiva sale da ${h.eur(d.sotto.totale)} a ${h.eur(d.sopra.totale)}. Chi ha meno settimane ha meno mesi dopo il taglio e guadagna meno; con una NASpI di ${h.num(k - 1)} mesi o meno la regola non cambia nulla, perché la riduzione non arriva mai.</p>
${tabella(h, true)}
<h2>La pensione chiude la NASpI</h2>
<p>Dopo i ${h.num(h.P.naspi.eta_over)} anni il punto da tenere d’occhio non è il taglio ma la fine. La legge fa decadere la NASpI quando si raggiungono i requisiti per la pensione di vecchiaia o per quella anticipata: da quel giorno l’indennità non è più dovuta, anche se il calendario prevedeva altri mesi. I mesi di NASpI, intanto, portano contributi figurativi che contano per la pensione, come spiega la pagina sui ${h.a('contributi-figurativi-naspi', 'contributi figurativi')}. Prima di chiedere l’indennità conviene quindi farsi calcolare la data di pensione, per esempio con un patronato, e confrontarla con la fine indicata dal simulatore. Per i tempi della domanda vedi la pagina sulla ${h.a('domanda-naspi', 'domanda NASpI')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-over-55',
    nav: 'NASpI over 55',
    card: 'The cut starts in month eight, the age that counts is your age when you apply, and when your pension takes over.',
    title: 'NASpI over 55 in Italy: the cut starts in month eight',
    description: 'NASpI over 55 in Italy for 2026: if you are 55 when you apply, the 3% monthly cut starts in the eighth month instead of the sixth. See what it is worth for you.',
    h1: 'NASpI over 55: full amount for 7 months instead of 5',
    intro: 'Over 55 in Italy, NASpI lasts as long as for anyone else but starts falling later. Enter your age, pay and weeks: the calendar shows each month’s amount, with the cut from month eight.',
    resume: (h) => {
      const d = due(h, 1900);
      return `If you had turned ${h.num(h.P.naspi.eta_over)} by the day you submit your claim, article 4 of Legislative Decree 22 of 2015 moves the ${h.pct(h.P.naspi.riduzione_mensile, 0)} monthly reduction of NASpI, Italy’s unemployment benefit, from the first day of month ${h.num(h.P.naspi.riduzione_dal_mese)} to the first day of month ${h.num(h.P.naspi.riduzione_dal_mese_over)}. That is the only difference age makes: the starting amount, the duration and the conditions are the same as for everyone. What matters is your age on the day you apply, not on the day you were dismissed or the first day of benefit. The gain grows with pay and with duration: on average pay of ${h.eur(1900)} and the maximum duration, a claimant aged ${h.num(h.P.naspi.eta_over)} receives ${h.eur(d.diff)} more in gross terms than one a year younger. NASpI does stop, though, when you meet the conditions for an old-age or early pension, so for people close to retirement the real duration can be shorter than the one worked out from contributions.`;
    },
    faqs: (h) => [
      { q: `I turn ${h.num(h.P.naspi.eta_over)} shortly after losing my job: should I wait before applying?`, a: `It can pay off, but do the sums. If you apply after your birthday the cut starts two months later; on the other hand NASpI starts the day after you apply, so the waiting days bring in nothing. The claim must still be made within ${h.num(h.P.naspi.domanda_giorni)} days of the job ending. Compare the two cases in the simulator before you decide.` },
      { q: 'Can NASpI carry me through to my pension?', a: 'NASpI stops on the day you meet the conditions for an old-age or early pension, even if weeks of benefit were left. Meanwhile the notional contributions it credits can help you reach those conditions. For Ape sociale, a state bridge to retirement, having used up NASpI is one of the conditions set for unemployed people.' },
      { q: 'I am entitled to a disability allowance: can I still get NASpI?', a: 'With the ordinary disability allowance (assegno ordinario di invalidità) the law says NASpI lapses, unless you choose NASpI instead of the allowance. Pick whichever pays more for the period: the simulator gives you the NASpI figure to set against the allowance.' },
    ],
    body: (h) => {
      const d = due(h, 2500);
      const k = h.P.naspi.riduzione_dal_mese, ko = h.P.naspi.riduzione_dal_mese_over;
      const righe = Array.from({ length: ko - k + 3 }, (_, i) => k - 1 + i).map((n) => [h.num(n), h.eur(d.sotto.mesi[n - 1].mensile, 2), h.eur(d.sopra.mesi[n - 1].mensile, 2)]);
      return `<h2>NASpI over 55 in Italy: your age when you apply counts</h2>
<p>${h.src('dlgs22', 'Article 4(3) of Legislative Decree 22 of 2015')}, as amended by the ${h.src('l234', '2022 budget law')}, sets the reduction from month ${h.num(k)} for everyone and from month ${h.num(ko)} for claimants who had turned ${h.num(h.P.naspi.eta_over)} on the date the claim was submitted. The reference point is exact: it is the day your claim reaches INPS. Someone dismissed at ${h.num(h.P.naspi.eta_over - 1)} who has a birthday before applying gets the better rule; someone whose birthday falls the day after applying does not. In every other respect the NASpI of a 55-year-old is the same as a 30-year-old’s.</p>
<h2>Month by month: where the difference shows</h2>
<p>On average pay of ${h.eur(2500)}, month one is worth ${h.eur(d.sopra.importo, 2)} gross at any age. The gap opens in month ${h.num(k)}: under ${h.num(h.P.naspi.eta_over)} the amount starts to fall, over it stays whole until month ${h.num(ko - 1)}. After that both lines fall at the same pace, but the over-${h.num(h.P.naspi.eta_over)} line stays two cuts higher all the way.</p>
${h.table(['Benefit month', `Under ${h.num(h.P.naspi.eta_over)}`, `${h.num(h.P.naspi.eta_over)} and over`], righe, `Average pay ${h.eur(2500)}, gross amounts for a full month.`, ['r', 'r', 'r'])}
<p><a data-lien-outil href="/en/naspi-monthly-reduction/">Work out the amount for a given month</a></p>
<h2>What it adds up to</h2>
<p>Added over the full maximum duration, the gain runs from ${h.eur(due(h, MEDIE[0]).diff)} to ${h.eur(due(h, MEDIE[MEDIE.length - 1]).diff)} gross in the table examples, depending on pay. With average pay of ${h.eur(2500)} total NASpI rises from ${h.eur(d.sotto.totale)} to ${h.eur(d.sopra.totale)}. With fewer weeks there are fewer months after the cut and the gain is smaller; with a claim of ${h.num(k - 1)} months or less the rule changes nothing, because the cut never arrives.</p>
${tabella(h, false)}
<h2>Your pension ends NASpI</h2>
<p>After ${h.num(h.P.naspi.eta_over)}, the thing to watch is not the cut but the end. The law makes NASpI lapse once you meet the conditions for an old-age or early pension: from that day the benefit is no longer due, even if the calendar showed more months. Meanwhile, months on NASpI bring notional contributions that count towards that pension, as the page on ${h.a('contributi-figurativi-naspi', 'pension contributions during NASpI')} explains. Before claiming, it is worth having your pension date worked out, for instance at a patronato, and comparing it with the end date in the simulator. For timing the claim itself, see the page on the ${h.a('domanda-naspi', 'NASpI application')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
