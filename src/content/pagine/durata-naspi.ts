import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const SETTIMANE = [13, 26, 39, 52, 78, 104, 156, 208];
const DEC = '2026-02-02';

const tabella = (h: Helpers, it: boolean) => h.table(
  it ? ['Settimane in 4 anni', 'Giorni di NASpI', 'Mesi circa', 'Ultimo giorno se parte il ' + h.date(DEC)] : ['Weeks in 4 years', 'Days of NASpI', 'Months, roughly', 'Last day if it starts on ' + h.date(DEC)],
  SETTIMANE.map((w) => { const d = h.M.durata(w); return [h.num(w), h.num(d.giorni), h.num(d.mesi, 1), h.date(h.M.addDays(DEC, d.giorni - 1))]; }),
  it ? 'Durata senza settimane già indennizzate. Un mese di NASpI conta qui trenta giorni.' : 'Duration with no weeks already paid out. One month of NASpI counts as thirty days here.',
  ['r', 'r', 'r', 'l'],
);

export default defineGuide({
  id: 'durata-naspi',
  group: 'importo',
  order: 2,
  tool: 'sim',
  outil: { vista: 'durata' },
  related: ['requisiti-naspi', 'naspi-fine-contratto', 'pagamento-naspi', 'naspi-e-lavoro', 'contributi-figurativi-naspi'],
  sources: ['dlgs22', 'scheda', 'circ4'],
  it: {
    slug: 'durata-naspi',
    nav: 'Quanto dura la NASpI',
    card: 'Metà delle settimane di contributi degli ultimi quattro anni, meno quelle già pagate: giorni, mesi e data di fine.',
    title: 'Durata NASpI 2026: mesi e giorni in base alle settimane',
    description: 'Durata NASpI 2026: metà delle settimane di contributi degli ultimi 4 anni, meno quelle già indennizzate, fino a due anni al massimo. Calcola la data di fine.',
    h1: 'Durata NASpI: per quanti mesi la ricevi',
    intro: 'Conta le settimane di contributi degli ultimi quattro anni e quelle che hanno già dato una disoccupazione: il simulatore ricava i giorni di NASpI, i mesi e il giorno in cui finisce, partendo dalla data di fine del lavoro.',
    resume: (h) => {
      const max = h.M.durata(h.P.naspi.settimane_riferimento_max);
      const min = h.M.durata(h.P.naspi.settimane_minime);
      return `La NASpI dura per un numero di settimane pari alla metà delle settimane di contribuzione degli ultimi quattro anni, come dice l’articolo 5 del decreto legislativo n. 22 del 2015. Quattro anni contengono al massimo ${h.num(h.P.naspi.settimane_riferimento_max)} settimane, quindi la durata più lunga possibile è di ${h.num(max.settimane)} settimane, cioè ${h.num(max.giorni)} giorni, circa due anni. Con il minimo di ${h.num(h.P.naspi.settimane_minime)} settimane si ottengono ${h.num(min.giorni)} giorni, poco più di un mese e mezzo. Dal conteggio si tolgono le settimane che hanno già dato luogo a una prestazione di disoccupazione: chi ha avuto una NASpI due anni fa non può rifarsi sugli stessi contributi. L’età, il tipo di contratto e lo stipendio non cambiano la durata; cambiano solo l’importo e il mese da cui parte la riduzione. Un contratto breve e ben pagato durante la NASpI può sospenderla senza accorciarla, e allora la data di fine slitta in avanti.`;
    },
    faqs: (h) => [
      { q: 'Lavoravo part-time: la durata della NASpI è più corta?', a: 'Non per forza. La durata guarda alle settimane coperte da contributi, non alle ore lavorate: una settimana di part-time con retribuzione sufficiente a coprirla vale come una settimana a tempo pieno. Il part-time pesa invece sull’importo, perché abbassa la retribuzione media.' },
      { q: 'Ho già preso la NASpI tre anni fa: quante settimane mi restano?', a: `Si contano solo le settimane dei quattro anni che non hanno già pagato una disoccupazione. Se la vecchia NASpI si basava su contributi ancora dentro la finestra, quelle settimane vanno tolte; quelle maturate dopo la vecchia indennità contano per intero. Nel simulatore inseriscile nel campo delle settimane già indennizzate.` },
      { q: 'La durata della NASpI si può allungare?', a: `No, il tetto resta di ${h.num(h.M.durata(h.P.naspi.settimane_riferimento_max).giorni)} giorni anche con molti più anni di lavoro. Si può solo spostare in avanti la fine: con un contratto breve e pagato sopra la soglia di reddito la NASpI viene sospesa e riprende dopo, per i giorni che mancavano.` },
    ],
    body: (h) => {
      const tot = 156, gia = 40;
      const d = h.M.durata(tot), dg = h.M.durata(tot, gia);
      const sim = h.M.simula({ media: 1700, settimane: tot, eta: 38, giaIndennizzate: gia, decorrenza: DEC });
      return `<h2>La regola della metà</h2>
<p>La legge è semplice: l’${h.src('dlgs22', 'articolo 5 del d.lgs. n. 22 del 2015')} dice che la NASpI è corrisposta mensilmente per un numero di settimane pari alla metà delle settimane di contribuzione degli ultimi quattro anni. Si prende il periodo di quattro anni che finisce il giorno in cui è cessato il lavoro, si contano le settimane coperte da contributi contro la disoccupazione e si divide per due. Il risultato si trasforma in giorni moltiplicando per sette. Per leggerlo come mesi, il simulatore usa mesi di trenta giorni dal primo giorno di NASpI: è anche il ritmo con cui si conta la riduzione dopo i primi mesi.</p>
<h2>Tabella della durata</h2>
<p>La tabella mostra quanto dura la NASpI con le settimane più frequenti e la data in cui finirebbe se cominciasse il ${h.date(DEC)}. Le prime righe sono quelle di chi ha lavorato con contratti brevi o stagionali, l’ultima quella di chi ha lavorato tutti i quattro anni senza interruzioni.</p>
${tabella(h, true)}
<!--mini:durata-->
<h2>Le settimane già pagate non contano due volte</h2>
<p>La regola che sorprende di più riguarda chi ha già avuto una disoccupazione. Prendiamo ${h.num(tot)} settimane di contributi nei quattro anni, ${h.num(gia)} delle quali già usate per una NASpI precedente. Senza quella vecchia indennità la nuova durerebbe ${h.num(d.giorni)} giorni; togliendo le settimane già indennizzate ne restano ${h.num(dg.utili)} utili e la NASpI scende a ${h.num(dg.giorni)} giorni. Con una retribuzione media di ${h.eur(1700)} e un inizio il ${h.date(DEC)}, l’ultimo giorno pagato sarebbe il ${sim.fine ? h.date(sim.fine) : '–'}. Le settimane servite solo a raggiungere il requisito, senza dare un’indennità, restano invece utilizzabili. Lo chiarisce anche la ${h.src('scheda', 'scheda INPS sulla NASpI')}.</p>
<h2>Quando la NASpI si ferma prima o finisce più tardi</h2>
<p>La durata calcolata è un massimo. La NASpI finisce prima se trovi un lavoro dipendente con un reddito annuo sopra la soglia e un contratto di più di ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} mesi, se raggiungi i requisiti della pensione o se non rispetti gli impegni presi con il centro per l’impiego. Con un contratto dello stesso tipo che non supera quei ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} mesi, invece, la NASpI resta sospesa e riparte alla fine del contratto per i giorni non ancora goduti, quindi la data di fine si sposta. Le regole del lavoro durante l’indennità sono nella pagina su ${h.a('naspi-e-lavoro', 'NASpI e lavoro part-time')}, quelle sui contratti che scadono nella pagina sulla ${h.a('naspi-fine-contratto', 'fine del contratto a termine')}.</p>
<h2>Durata e pensione</h2>
<p>Per tutta la durata l’INPS accredita contributi figurativi, quindi i mesi di NASpI contano anche per la pensione. Il modo in cui i figurativi vengono calcolati è spiegato nella pagina sui ${h.a('contributi-figurativi-naspi', 'contributi figurativi')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-duration',
    nav: 'How long NASpI lasts',
    card: 'Half the weeks of contributions in the last four years, minus those already paid out: days, months and end date.',
    title: 'NASpI duration 2026: how many months you get in Italy',
    description: 'NASpI duration in Italy for 2026: half your weeks of contributions over four years, minus any weeks already paid out, up to two years. See your end date now.',
    h1: 'NASpI duration: how many months you are paid',
    intro: 'Count your weeks of contributions over the last four years and any that already gave you unemployment benefit: the simulator turns them into days and months of NASpI and the day it ends, starting from the last day of work.',
    resume: (h) => {
      const max = h.M.durata(h.P.naspi.settimane_riferimento_max);
      const min = h.M.durata(h.P.naspi.settimane_minime);
      return `NASpI, Italy’s unemployment benefit for employees, is paid for half as many weeks as you have contributions in the four years before the job ended, under article 5 of Legislative Decree 22 of 2015. Four years hold at most ${h.num(h.P.naspi.settimane_riferimento_max)} weeks, so the longest possible benefit is ${h.num(max.settimane)} weeks, which is ${h.num(max.giorni)} days or about two years. With the minimum of ${h.num(h.P.naspi.settimane_minime)} weeks you get ${h.num(min.giorni)} days, a little over six weeks. Weeks that already led to an unemployment payment are taken out of the count, so a NASpI from two years ago cannot be claimed again on the same contributions. Age, contract type and salary do not change the duration; they only change the amount and the month in which the reduction starts. A short, well-paid contract taken while on NASpI can suspend it without shortening it, in which case the end date simply moves later.`;
    },
    faqs: (h) => [
      { q: 'I worked part time: is my NASpI shorter?', a: 'Not necessarily. Duration looks at weeks covered by contributions, not at hours: a part-time week with enough pay to be fully covered counts like a full-time one. Part-time work does lower the amount, because it pulls down your average pay.' },
      { q: 'I had NASpI three years ago: how many weeks are left for me?', a: 'Only the weeks in the four-year window that have not already paid unemployment benefit count. If the old claim used contributions still inside the window, those weeks come off; weeks earned after the old benefit count in full. Enter them in the simulator as weeks already paid out.' },
      { q: 'Is there any way to extend NASpI?', a: `No, the ceiling stays at ${h.num(h.M.durata(h.P.naspi.settimane_riferimento_max).giorni)} days however long you worked. You can only push the end date back: a short contract paid above the income threshold suspends NASpI, and it resumes afterwards for the days still owed. A new job that lasts long enough can also open a fresh NASpI later.` },
    ],
    body: (h) => {
      const tot = 156, gia = 40;
      const d = h.M.durata(tot), dg = h.M.durata(tot, gia);
      const sim = h.M.simula({ media: 1700, settimane: tot, eta: 38, giaIndennizzate: gia, decorrenza: DEC });
      return `<h2>The half rule</h2>
<p>The law is short. ${h.src('dlgs22', 'Article 5 of Legislative Decree 22 of 2015')} says NASpI is paid monthly for a number of weeks equal to half the weeks of contributions in the last four years. Take the four years ending on the day your job stopped, count the weeks covered by unemployment-insurance contributions and divide by two. Multiply by seven to get days. To read the result as months, the simulator uses thirty-day months counted from your first day of NASpI, which is also the rhythm used to apply the cut after the first months.</p>
<h2>Duration table</h2>
<p>The table shows how long NASpI lasts for the most common totals, and the date it would end if it began on ${h.date(DEC)}. The top rows are typical of seasonal or short contracts; the last row is someone who worked the whole four years without a break.</p>
${tabella(h, false)}
<!--mini:durata-->
<h2>Weeks already paid do not count twice</h2>
<p>The rule that catches people out concerns anyone who has claimed before. Say you have ${h.num(tot)} weeks of contributions in the four years and ${h.num(gia)} of them were used for an earlier NASpI. Without that old claim the new benefit would run for ${h.num(d.giorni)} days; once the paid-out weeks are removed, ${h.num(dg.utili)} weeks are left and NASpI drops to ${h.num(dg.giorni)} days. On average pay of ${h.eur(1700)} and a start on ${h.date(DEC)}, the last day paid would be ${sim.fine ? h.date(sim.fine) : '–'}. Weeks that only helped you meet the entry condition, without producing a payment, stay usable. The ${h.src('scheda', 'INPS NASpI page')} says the same.</p>
<h2>When NASpI stops early or ends later</h2>
<p>The duration you see is a maximum. NASpI ends early if you take an employee job paying above the yearly income threshold on a contract of more than ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} months, if you reach pension age or contributions, or if you break the commitments made with the job centre (centro per l’impiego). A job of the same kind lasting no more than those ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} months instead suspends NASpI, which restarts when the contract ends for the days not yet used, so the end date moves. The rules on working while claiming are on the page about ${h.a('naspi-e-lavoro', 'NASpI and part-time work')}, and fixed-term contracts are covered on the page about the ${h.a('naspi-fine-contratto', 'end of a fixed-term contract')}.</p>
<h2>Duration and your pension</h2>
<p>Throughout the benefit INPS credits notional contributions, so months on NASpI count towards your pension. How those notional contributions are worked out is on the page about ${h.a('contributi-figurativi-naspi', 'pension contributions during NASpI')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
