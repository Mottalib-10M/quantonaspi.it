import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import { sim, tabMedie, tabMesi, DEC } from '../../lib/stipendio';

/** Retribuzione media mensile della pagina. */
const R = 3500;
/** Mesi di NASpI già ricevuti nell’esempio di anticipazione. */
const RICEVUTI = 2;
/** Reddito annuo d’esempio di un lavoro dipendente part-time compatibile con la NASpI. */
const PART_TIME = 6000;
/** Mesi mostrati nel calendario ridotto. */
const PICK = [1, 5, 6, 9, 12, 18, 24];

/** Esempio di anticipazione dopo `RICEVUTI` mesi, con domanda il giorno d’inizio dell’attività. */
const anticipo = (h: Helpers) => {
  const s = sim(h, R);
  const inizio = s.mesi[RICEVUTI].dal;
  return h.M.anticipazione(s.mesi, RICEVUTI, inizio, inizio);
};

export default defineGuide({
  id: 'naspi-stipendio-3500',
  group: 'stipendio',
  order: 6,
  tool: 'sim',
  outil: { vista: 'importo', defaultUnita: 'mese', defaultImporto: R },
  related: ['naspi-stipendio-2800', 'massimale-naspi', 'naspi-anticipata', 'naspi-e-lavoro', 'naspi-partita-iva'],
  sources: ['dlgs22', 'circ4', 'mess1215', 'newsAnticipo'],
  it: {
    slug: 'naspi-con-stipendio-di-3500-euro',
    nav: 'NASpI con 3.500 €',
    card: 'Oltre il massimale: l’importo fermo al tetto 2026, quanto dello stipendio resta fuori e quando servono anticipazione o cumulo.',
    title: 'NASpI con 3.500 euro di stipendio: importo massimo 2026',
    description: 'NASpI con 3.500 euro di retribuzione media: importo fermo al massimo 2026, quota di stipendio persa, durata e quando servono anticipazione o lavoro in cumulo.',
    h1: 'NASpI con uno stipendio di 3.500 euro al mese',
    intro: 'Con 3.500 euro di media, livello di quadri e professionisti dipendenti, la NASpI ha già toccato il suo tetto: ogni euro in più di stipendio non conta. Qui vedi l’importo, quanto resta fuori e quali strumenti hanno senso a questo livello.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return `Con una retribuzione media mensile di ${h.eur(R)} la NASpI del primo mese è di ${h.eur(s.importo, 2)} lordi, l’importo massimo del 2026, cioè il ${h.pct(s.importo / R, 1)} della media. Il massimo si raggiunge già con una media di ${h.eur(h.M.mediaAlMassimale(), 2)}: oltre quella cifra la formula del ${h.pct(N.quota_base, 0)} fino alla soglia e del ${h.pct(N.quota_eccedenza, 0)} sulla parte eccedente darebbe di più, nel tuo caso ${h.eur(s.base + s.eccedenza, 2)}, ma la legge taglia ${h.eur(s.tagliato, 2)} al mese. Rispetto alla media lorda mancano ${h.eur(R - s.importo, 2)} al mese. Anche il massimo scende del ${h.pct(N.riduzione_mensile, 0)} al mese dal ${h.num(s.meseRiduzione)}° mese, quindi con quattro anni di contributi la NASpI dura ${h.num(s.durata.mesi, 1)} mesi e vale ${h.eur(s.totale)} lordi, ${h.eur(s.net.totaleNetto)} dopo l’IRPEF stimata per un’indennità partita l’${h.date(DEC)}. Con un’indennità così lontana dallo stipendio, chi apre un’attività può valutare l’anticipazione, e chi trova un lavoro con reddito basso può tenerla in parte con il cumulo.`;
    },
    faqs: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return [
        { q: 'Con 3.500 euro di media la NASpI è uguale a quella di chi guadagna 6.000 euro?', a: `Sì. Oltre una media di ${h.eur(h.M.mediaAlMassimale(), 2)} tutti ricevono lo stesso importo, ${h.eur(N.importo_massimo, 2)} lordi al mese nel 2026, con la stessa riduzione mensile. La durata invece resta personale, perché dipende dalle settimane di contributi. Anche i contributi figurativi hanno un tetto, ${h.eur(h.M.tettoFigurativa(), 2)} al mese, quindi la differenza di stipendio non si riflette nemmeno sulla pensione maturata durante la NASpI.` },
        { q: 'Con 3.500 euro di media più anni di contributi alzano la NASpI?', a: `No, l’importo resta al massimo di ${h.eur(N.importo_massimo, 2)} qualunque sia la tua storia contributiva. Gli anni contano per la durata, che è la metà delle settimane di contributi degli ultimi quattro anni, quindi al massimo ${h.num(s.durata.mesi, 1)} mesi. Le settimane più vecchie di quattro anni non entrano nel calcolo, nemmeno se hai lavorato trent’anni senza interruzioni.` },
        { q: 'Con 3.500 euro di media la NASpI anticipata va restituita se torno dipendente?', a: `Sì, se prima della fine del periodo che l’anticipazione copre ti fai assumere come lavoratore dipendente, l’INPS chiede indietro tutta la somma. Fa eccezione l’assunzione nella cooperativa di cui hai sottoscritto una quota di capitale per lavorarci come socio. Per questo l’anticipazione ha senso solo con un progetto autonomo: nell’esempio della pagina vale ${h.eur(anticipo(h).residuo)} lordi.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, top = h.M.mediaAlMassimale(), an = anticipo(h);
      const cu = h.M.cumulo('subordinato', PART_TIME, s.importo);
      return `<h2>NASpI con 3.500 euro di stipendio: l’importo è fermo al massimo</h2>
<p>L’${h.src('dlgs22', 'articolo 4 del d.lgs. n. 22 del 2015')} calcola la NASpI in due quote e la chiude con un tetto. Nel 2026 il tetto è di ${h.eur(N.importo_massimo, 2)} al mese, secondo la ${h.src('circ4', 'circolare INPS n. 4 del 2026')}, e scatta con una media di ${h.eur(top, 2)}. Con ${h.eur(R)} sei oltre di ${h.eur(R - top, 2)}: il conto teorico sarebbe ${h.eur(s.base, 2)} più ${h.eur(s.eccedenza, 2)}, cioè ${h.eur(s.base + s.eccedenza, 2)}, e il tetto ne toglie ${h.eur(s.tagliato, 2)}. Sembra poco, ma è l’effetto più visibile di una regola più ampia: al tuo livello la NASpI non dipende più dallo stipendio. Chi guadagna il doppio prende la stessa cifra. Nella tabella l’ultima colonna mostra quanto la regola taglia al crescere della media; la pagina sul ${h.a('massimale-naspi', 'massimale della NASpI')} spiega come cambia il tetto ogni anno.</p>
${tabMedie(h, [3000, top, R, 4000, 5000, 6000], 'Primo mese di NASpI per retribuzione media, oltre il massimo 2026')}
<h2>Quanto dello stipendio resta fuori</h2>
<p>Il confronto vero è con la retribuzione. Il primo mese la NASpI copre il ${h.pct(s.importo / R, 1)} della media lorda; al ${h.num(12)}° mese, con la riduzione del ${h.pct(N.riduzione_mensile, 0)} al mese già applicata più volte, scende a ${h.eur(s.mesi[11].mensile, 2)}, il ${h.pct(s.mesi[11].mensile / R, 1)}. Sull’intera durata di ${h.num(s.durata.mesi, 1)} mesi l’indennità lorda vale ${h.eur(s.totale)}, contro ${h.eur(R * s.durata.mesi)} di retribuzione media nello stesso periodo. Chi ha una media così alta ha di solito anche spese fisse più alte, per questo conviene guardare il calendario prima di decidere tempi e condizioni di uscita. Il netto mensile del primo mese è stimato in ${h.eur(s.net.mesi[0].netto, 2)}, addizionali escluse.</p>
${tabMesi(h, R, undefined, undefined, PICK, 'Mesi chiave della NASpI all’importo massimo')}
<h2>Quando l’anticipazione ha senso</h2>
<p>Chi apre una partita IVA, avvia un’impresa o entra in una cooperativa può chiedere tutta la NASpI che resta in anticipo, entro ${h.num(N.anticipazione.domanda_giorni)} giorni dall’inizio dell’attività. Per le domande presentate dal ${N.anticipazione.due_rate_dal.slice(0, 4)} in poi l’INPS paga il ${h.pct(N.anticipazione.prima_quota, 0)} subito e il ${h.pct(N.anticipazione.seconda_quota, 0)} più tardi, come spiega il ${h.src('mess1215', 'messaggio INPS n. 1215 del 2026')}. Nell’esempio, dopo ${h.num(RICEVUTI)} mesi di NASpI restano ${h.eur(an.residuo)} lordi: ${h.eur(an.prima)} con la prima rata e ${h.eur(an.seconda)} con la seconda, entro il ${an.secondaEntro ? h.date(an.secondaEntro) : ''}. Al massimo dell’importo la somma è la più alta possibile, ma si restituisce se torni dipendente prima della fine del periodo coperto. Il calcolo completo è nella pagina sulla ${h.a('naspi-anticipata', 'NASpI anticipata')}.</p>
<h2>Lavorare un po’ senza perdere la NASpI</h2>
<p>Con un lavoro dipendente che rende fino a ${h.eur(N.cumulo.subordinato_soglia)} l’anno la NASpI resta, ridotta dell’${h.pct(N.cumulo.riduzione_quota, 0)} del reddito previsto. Con un part-time da ${h.eur(PART_TIME)} l’anno il taglio è di ${h.eur(cu.riduzioneMensile, 2)} al mese e la NASpI scende a ${h.eur(cu.naspiRidotta, 2)}, mentre il lavoro porta ${h.eur(cu.mensileLavoro, 2)} al mese. Lo stesso vale per il lavoro autonomo fino a ${h.eur(N.cumulo.autonomo_soglia)}. I dettagli sono nelle pagine su ${h.a('naspi-e-lavoro', 'NASpI e part-time')} e sulla ${h.a('naspi-partita-iva', 'NASpI con partita IVA')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-on-3500-euro-monthly-pay',
    nav: 'NASpI on €3,500',
    card: 'Above the cap: the amount stuck at the 2026 maximum, how much of your pay is left out and when a lump sum or combining with work helps.',
    title: 'NASpI on €3,500 monthly pay: the 2026 maximum amount',
    description: 'NASpI on an average pay of €3,500: amount stuck at the 2026 maximum, the share of pay lost, the duration and when a lump sum or combining with work makes sense.',
    h1: 'NASpI on a pay of €3,500 a month',
    intro: 'On an average of €3,500, the level of managers and salaried professionals, NASpI has already hit its ceiling: every extra euro of pay makes no difference. Here is the amount, how much is left out and which tools make sense at this level.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return `With an average monthly pay of ${h.eur(R)}, the first month of NASpI is ${h.eur(s.importo, 2)} gross, the 2026 maximum, which is ${h.pct(s.importo / R, 1)} of the average. The maximum is reached on an average of ${h.eur(h.M.mediaAlMassimale(), 2)}: above that the formula of ${h.pct(N.quota_base, 0)} up to the threshold and ${h.pct(N.quota_eccedenza, 0)} on the part above would give more, in your case ${h.eur(s.base + s.eccedenza, 2)}, but the law cuts ${h.eur(s.tagliato, 2)} a month. Against gross average pay you are ${h.eur(R - s.importo, 2)} a month short. The maximum also drops by ${h.pct(N.riduzione_mensile, 0)} a month from month ${h.num(s.meseRiduzione)}, so with four years of contributions NASpI lasts ${h.num(s.durata.mesi, 1)} months and adds up to ${h.eur(s.totale)} gross, ${h.eur(s.net.totaleNetto)} after estimated IRPEF for a benefit starting on ${h.date(DEC)}. With a benefit this far below your pay, anyone starting a business can weigh the lump sum, and anyone finding low-paid work can keep part of it by combining the two.`;
    },
    faqs: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return [
        { q: 'On a €3,500 average, is my NASpI the same as for someone earning €6,000?', a: `Yes. Above an average of ${h.eur(h.M.mediaAlMassimale(), 2)} everyone gets the same amount, ${h.eur(N.importo_massimo, 2)} gross a month in 2026, with the same monthly reduction. The duration stays personal, because it depends on weeks of contributions. Notional contributions are capped too, at ${h.eur(h.M.tettoFigurativa(), 2)} a month, so the pay difference does not show up in the pension built up during NASpI either.` },
        { q: 'On a €3,500 average, do more years of contributions raise NASpI?', a: `No, the amount stays at the ${h.eur(N.importo_massimo, 2)} maximum whatever your contribution record. Years count for the duration, which is half the weeks of contributions in the last four years, so ${h.num(s.durata.mesi, 1)} months at most. Weeks older than four years are left out of the sum, even if you have worked thirty years without a break.` },
        { q: 'On a €3,500 average, must I repay the NASpI lump sum if I go back to being an employee?', a: `Yes: if you take a job as an employee before the end of the period the lump sum covers, INPS asks for the whole sum back. The exception is being hired by the cooperative in which you bought a share of capital in order to work there as a member. That is why the lump sum makes sense only with a self-employed plan: in the example on this page it is worth ${h.eur(anticipo(h).residuo)} gross.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, top = h.M.mediaAlMassimale(), an = anticipo(h);
      const cu = h.M.cumulo('subordinato', PART_TIME, s.importo);
      return `<h2>NASpI on €3,500 monthly pay: the amount is stuck at the cap</h2>
<p>${h.src('dlgs22', 'Article 4 of Legislative Decree 22 of 2015')} works NASpI out in two slices and closes it with a cap. In 2026 the cap is ${h.eur(N.importo_massimo, 2)} a month, under ${h.src('circ4', 'INPS circular 4 of 2026')}, and it kicks in on an average of ${h.eur(top, 2)}. On ${h.eur(R)} you are ${h.eur(R - top, 2)} past it: the theoretical sum would be ${h.eur(s.base, 2)} plus ${h.eur(s.eccedenza, 2)}, so ${h.eur(s.base + s.eccedenza, 2)}, and the cap removes ${h.eur(s.tagliato, 2)}. It looks small, but it is the most visible effect of a wider rule: at your level NASpI no longer depends on pay. Someone earning twice as much gets the same figure. In the table the last column shows how much the rule cuts as the average rises; the page on the ${h.a('massimale-naspi', 'NASpI maximum')} explains how the cap changes each year.</p>
${tabMedie(h, [3000, top, R, 4000, 5000, 6000], 'First month of NASpI by average pay, above the 2026 maximum')}
<h2>How much of your pay is left out</h2>
<p>The real comparison is with your pay. In the first month NASpI covers ${h.pct(s.importo / R, 1)} of gross average pay; by month ${h.num(12)}, with the ${h.pct(N.riduzione_mensile, 0)} monthly cut already applied several times, it is down to ${h.eur(s.mesi[11].mensile, 2)}, ${h.pct(s.mesi[11].mensile / R, 1)}. Over the full ${h.num(s.durata.mesi, 1)} months the gross benefit is worth ${h.eur(s.totale)}, against ${h.eur(R * s.durata.mesi)} of average pay over the same period. People on an average this high usually have higher fixed costs too, so it pays to look at the calendar before settling the timing and terms of leaving. The first month’s net pay is estimated at ${h.eur(s.net.mesi[0].netto, 2)}, local surcharges excluded.</p>
${tabMesi(h, R, undefined, undefined, PICK, 'Key months of NASpI at the maximum amount')}
<h2>When the lump sum makes sense</h2>
<p>Anyone who opens a partita IVA, starts a business or joins a cooperative can ask for all the remaining NASpI up front, within ${h.num(N.anticipazione.domanda_giorni)} days of starting the activity. For claims made from ${N.anticipazione.due_rate_dal.slice(0, 4)} onwards INPS pays ${h.pct(N.anticipazione.prima_quota, 0)} at once and ${h.pct(N.anticipazione.seconda_quota, 0)} later, as ${h.src('mess1215', 'INPS message 1215 of 2026')} explains. In the example, after ${h.num(RICEVUTI)} months of NASpI there is ${h.eur(an.residuo)} gross left: ${h.eur(an.prima)} in the first instalment and ${h.eur(an.seconda)} in the second, by ${an.secondaEntro ? h.date(an.secondaEntro) : ''}. At the maximum amount the sum is as high as it gets, but it must be repaid if you become an employee again before the end of the period covered. The full sum is on the page about ${h.a('naspi-anticipata', 'NASpI as a lump sum')}.</p>
<h2>Working a little without losing NASpI</h2>
<p>With employment paying up to ${h.eur(N.cumulo.subordinato_soglia)} a year NASpI continues, cut by ${h.pct(N.cumulo.riduzione_quota, 0)} of the expected income. With a part-time job worth ${h.eur(PART_TIME)} a year the cut is ${h.eur(cu.riduzioneMensile, 2)} a month and NASpI falls to ${h.eur(cu.naspiRidotta, 2)}, while the job brings in ${h.eur(cu.mensileLavoro, 2)} a month. The same applies to self-employment up to ${h.eur(N.cumulo.autonomo_soglia)}. The details are on the pages about ${h.a('naspi-e-lavoro', 'NASpI and part-time work')} and ${h.a('naspi-partita-iva', 'NASpI with a partita IVA')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
