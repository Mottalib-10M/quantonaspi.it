import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const MEDIA = 2200;
const ETA = 45;
const DEC = '2026-03-02';
const MESI = [1, 5, 6, 7, 8, 10, 12, 15, 18, 21, 24];
const sim = (h: Helpers) => h.M.simula({ media: MEDIA, settimane: h.P.naspi.settimane_riferimento_max, eta: ETA, decorrenza: DEC });

const tabella = (h: Helpers, it: boolean) => {
  const s = sim(h);
  return h.table(
    it ? ['Mese di fruizione', 'Coefficiente', 'NASpI lorda del mese', 'Meno del primo mese'] : ['Benefit month', 'Factor', 'Gross NASpI that month', 'Below month one'],
    MESI.filter((k) => k <= s.mesi.length).map((k) => { const m = s.mesi[k - 1]; return [h.num(k), h.pct(m.coeff, 1), h.eur(m.mensile, 2), h.eur(s.importo - m.mensile, 2)]; }),
    it ? `Retribuzione media ${h.eur(MEDIA)}, età ${h.num(ETA)} anni alla domanda, durata massima. Importi per un mese intero.` : `Average pay ${h.eur(MEDIA)}, age ${h.num(ETA)} when applying, maximum duration. Amounts for a full month.`,
    ['r', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'riduzione-naspi',
  group: 'importo',
  order: 3,
  tool: 'sim',
  outil: { vista: 'importo', defaultEta: 45 },
  related: ['naspi-over-55', 'naspi-netta', 'durata-naspi', 'naspi-anticipata', 'massimale-naspi'],
  sources: ['dlgs22', 'l234', 'circ4', 'scheda'],
  it: {
    slug: 'riduzione-naspi-3-per-cento',
    nav: 'Riduzione del 3% al mese',
    card: 'Da quale mese parte il taglio, perché si somma mese dopo mese e quanto vale a metà e alla fine della NASpI.',
    title: 'Riduzione NASpI del 3% al mese: da quando e quanto pesa',
    description: 'Riduzione NASpI del 3% al mese: parte dal sesto mese, dall’ottavo per chi ha 55 anni alla domanda, e si somma mese dopo mese. Vedi la tua NASpI mese per mese.',
    h1: 'Riduzione NASpI: il taglio del 3% al mese',
    intro: 'La NASpI non resta uguale per tutta la durata. Indica stipendio, settimane ed età: il simulatore mostra l’importo pieno dei primi mesi e quello di ogni mese successivo, dopo la riduzione.',
    resume: (h) => {
      const s = sim(h);
      const ultimo = s.mesi[s.mesi.length - 1];
      return `L’articolo 4 del decreto legislativo n. 22 del 2015 prevede che la NASpI si riduca del ${h.pct(h.P.naspi.riduzione_mensile, 0)} ogni mese a partire dal primo giorno del ${h.num(h.P.naspi.riduzione_dal_mese)}° mese di fruizione. Per chi ha compiuto ${h.num(h.P.naspi.eta_over)} anni alla data della domanda il taglio parte dal primo giorno dell’${h.num(h.P.naspi.riduzione_dal_mese_over)}° mese. Le date contano dal primo giorno di NASpI, non dal licenziamento, e la regola vale per le disoccupazioni dal ${h.date(h.P.naspi.riduzione_regola_dal)}, dopo la legge di bilancio 2022; prima il taglio cominciava già dal quarto mese. Il ${h.pct(h.P.naspi.riduzione_mensile, 0)} si calcola sull’importo del mese precedente, quindi i tagli si accumulano: dopo un anno di riduzioni la NASpI vale circa il ${h.pct(h.M.coefficiente(12 + h.P.naspi.riduzione_dal_mese - 1, h.P.naspi.riduzione_dal_mese), 0)} dell’importo iniziale. Con una retribuzione media di ${h.eur(MEDIA)} si parte da ${h.eur(s.importo, 2)} lordi e, alla fine della durata massima, l’ultimo mese pieno vale ${h.eur(ultimo.mensile, 2)}. La riduzione si applica anche a chi riceve l’importo massimo.`;
    },
    faqs: (h) => [
      { q: 'La riduzione del 3% si applica anche alla NASpI anticipata?', a: 'L’anticipazione liquida in un’unica volta, o in due rate, l’importo che resta da percepire. Quell’importo comprende già le riduzioni dei mesi futuri, perché si somma la NASpI che avresti ricevuto mese per mese. Per questo chi chiede l’anticipazione presto incassa di più in valore assoluto.' },
      { q: 'Se trovo un lavoro breve, il conto dei mesi si ferma?', a: 'Il taglio è legato ai mesi in cui ricevi la NASpI. Il simulatore conta i mesi dal primo giorno di indennità uno dopo l’altro, senza pause: se l’indennità viene sospesa per un contratto breve, chiedi all’INPS o a un patronato come viene contato il mese di ripresa nel tuo caso.' },
      { q: 'Perché il primo pagamento ridotto sembra calare più o meno del previsto?', a: `Cala proprio del ${h.pct(h.P.naspi.riduzione_mensile, 0)} rispetto al mese prima. A volte sembra diverso perché il pagamento di quel mese copre giorni a importo pieno e giorni a importo ridotto, se il mese di calendario e il mese di fruizione non coincidono.` },
    ],
    body: (h) => {
      const s = sim(h);
      const k1 = h.P.naspi.riduzione_dal_mese;
      const prima = s.mesi.slice(0, k1 - 1).reduce((t, m) => t + m.lordo, 0);
      const senza = s.importo * s.durata.giorni / h.P.naspi.giorni_mese;
      return `<h2>Riduzione NASpI del 3% al mese: come funziona</h2>
<p>L’${h.src('dlgs22', 'articolo 4, comma 3, del d.lgs. n. 22 del 2015')} non parla di una riduzione unica ma di un taglio che si ripete ogni mese. Nei primi ${h.num(k1 - 1)} mesi di fruizione ricevi l’importo intero. Dal primo giorno del ${h.num(k1)}° mese l’importo è il ${h.pct(1 - h.P.naspi.riduzione_mensile, 0)} di quello precedente, il mese dopo il ${h.pct(1 - h.P.naspi.riduzione_mensile, 0)} di quel valore già ridotto, e così via. Il coefficiente della tabella è proprio questo: il numero per cui moltiplicare l’importo del primo mese. Il mese di fruizione si conta dal primo giorno di NASpI; il simulatore usa periodi di trenta giorni, che possono non coincidere con il mese del calendario.</p>
<h2>L’effetto su due anni di NASpI</h2>
<p>Prendiamo una retribuzione media di ${h.eur(MEDIA)} e la durata massima. L’importo iniziale è di ${h.eur(s.importo, 2)} lordi al mese. Nei primi ${h.num(k1 - 1)} mesi entrano ${h.eur(prima, 2)}. Sull’intera durata la NASpI vale ${h.eur(s.totale, 2)}; senza nessun taglio varrebbe ${h.eur(senza, 2)}, quindi la riduzione costa ${h.eur(senza - s.totale, 2)} in tutto. La tabella mostra il valore del mese in alcuni punti della durata.</p>
${tabella(h, true)}
<!--mini:riduzione-->
<h2>Le due eccezioni sul mese di partenza</h2>
<p>La prima riguarda l’età. Chi alla data della domanda ha almeno ${h.num(h.P.naspi.eta_over)} anni ha due mesi in più a importo pieno: il taglio parte dall’${h.num(h.P.naspi.riduzione_dal_mese_over)}° mese, e il calcolo è nella pagina sulla ${h.a('naspi-over-55', 'NASpI per gli over 55')}. La seconda riguarda la data della disoccupazione. La ${h.src('l234', 'legge n. 234 del 2021')} ha spostato l’inizio del taglio dal quarto al ${h.num(k1)}° mese per le disoccupazioni dal ${h.date(h.P.naspi.riduzione_regola_dal)}; chi ha perso il lavoro prima segue la vecchia regola, ma oggi quasi nessuna di quelle indennità è ancora in corso.</p>
<h2>Riduzione, netto e scelte pratiche</h2>
<p>Il taglio riguarda il lordo; il netto scende un po’ meno, perché con un lordo più basso scende anche l’IRPEF, come mostra la pagina sulla ${h.a('naspi-netta', 'NASpI netta')}. Per chi vuole aprire un’attività, il calo progressivo è uno dei motivi per valutare presto la ${h.a('naspi-anticipata', 'NASpI anticipata')}, che paga in anticipo tutto ciò che resta. Chi è al ${h.a('massimale-naspi', 'massimale')} subisce lo stesso taglio: la riduzione si applica sull’importo già limitato. La ${h.src('scheda', 'scheda INPS')} riporta la regola con le stesse parole della legge. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-monthly-reduction',
    nav: 'The 3% monthly cut',
    card: 'Which month the cut starts, why it compounds and what it is worth halfway through and at the end of NASpI.',
    title: 'NASpI monthly reduction: the 3% cut, from when and how much',
    description: 'NASpI monthly reduction in Italy: 3% a month from the sixth month, or the eighth if you are 55 when you apply, compounding as it goes. See each month of yours.',
    h1: 'NASpI monthly reduction: the 3% cut explained',
    intro: 'NASpI does not stay the same for the whole claim. Enter your pay, weeks and age: the simulator shows the full amount of the first months and what each later month is worth once the cut applies.',
    resume: (h) => {
      const s = sim(h);
      const ultimo = s.mesi[s.mesi.length - 1];
      return `Article 4 of Legislative Decree 22 of 2015 makes NASpI, Italy’s unemployment benefit, fall by ${h.pct(h.P.naspi.riduzione_mensile, 0)} every month from the first day of the ${h.num(h.P.naspi.riduzione_dal_mese)}th month of payment. If you were ${h.num(h.P.naspi.eta_over)} or older on the day you applied, the cut starts on the first day of month ${h.num(h.P.naspi.riduzione_dal_mese_over)} instead. Months are counted from your first day of NASpI, not from the dismissal, and this version of the rule covers unemployment starting on or after ${h.date(h.P.naspi.riduzione_regola_dal)}, following the 2022 budget law; before that the cut began in the fourth month. The ${h.pct(h.P.naspi.riduzione_mensile, 0)} is taken from the previous month’s amount, so the cuts pile up: after twelve reduced months NASpI is worth about ${h.pct(h.M.coefficiente(12 + h.P.naspi.riduzione_dal_mese - 1, h.P.naspi.riduzione_dal_mese), 0)} of where it started. On average pay of ${h.eur(MEDIA)} you begin at ${h.eur(s.importo, 2)} gross, and by the end of the maximum duration the last full month is worth ${h.eur(ultimo.mensile, 2)}. The cut also applies to people on the maximum amount.`;
    },
    faqs: (h) => [
      { q: 'Is the lump-sum NASpI also hit by the monthly cut?', a: 'The lump sum, called anticipazione, pays out in one go, or in two instalments, the benefit you still had to receive. That figure already includes the cuts of the coming months, because it adds up what you would have been paid month by month. That is why asking for it early gets you more in absolute terms.' },
      { q: 'If I take a short job, does the month count pause?', a: 'The cut is tied to the months in which you receive NASpI. The simulator counts months from the first day of benefit one after another, without pauses: if your benefit is suspended for a short contract, ask INPS or a patronato, a free advice office, how the month you restart is counted in your case.' },
      { q: 'Why does the first reduced payment seem to drop by the wrong amount?', a: `It is exactly ${h.pct(h.P.naspi.riduzione_mensile, 0)} lower than the month before. It can look different because that payment covers some days at the full rate and some at the reduced rate, when the calendar month and the benefit month do not line up.` },
    ],
    body: (h) => {
      const s = sim(h);
      const k1 = h.P.naspi.riduzione_dal_mese;
      const prima = s.mesi.slice(0, k1 - 1).reduce((t, m) => t + m.lordo, 0);
      const senza = s.importo * s.durata.giorni / h.P.naspi.giorni_mese;
      return `<h2>The NASpI monthly reduction: how it works</h2>
<p>${h.src('dlgs22', 'Article 4(3) of Legislative Decree 22 of 2015')} does not describe a one-off reduction but a cut repeated every month. For the first ${h.num(k1 - 1)} months of payment you get the full amount. From the first day of month ${h.num(k1)} you get ${h.pct(1 - h.P.naspi.riduzione_mensile, 0)} of the previous month, the month after ${h.pct(1 - h.P.naspi.riduzione_mensile, 0)} of that already reduced figure, and so on. The factor in the table is exactly that: the number you multiply the first month’s amount by. Benefit months run from your first day of NASpI; the simulator uses thirty-day periods, which may not match calendar months.</p>
<h2>What the cut costs over two years</h2>
<p>Take average pay of ${h.eur(MEDIA)} and the maximum duration. The opening amount is ${h.eur(s.importo, 2)} gross a month. The first ${h.num(k1 - 1)} months bring in ${h.eur(prima, 2)}. Over the whole claim NASpI is worth ${h.eur(s.totale, 2)}; with no cut at all it would be ${h.eur(senza, 2)}, so the reduction takes ${h.eur(senza - s.totale, 2)} off in total. The table gives the monthly value at several points along the way.</p>
${tabella(h, false)}
<!--mini:riduzione-->
<h2>Two exceptions to the starting month</h2>
<p>The first is age. If you are at least ${h.num(h.P.naspi.eta_over)} on the day you apply, you get two extra months at the full rate, with the cut starting in month ${h.num(h.P.naspi.riduzione_dal_mese_over)}; the sums are on the page about ${h.a('naspi-over-55', 'NASpI over 55')}. The second is the date you became unemployed. ${h.src('l234', 'Law 234 of 2021')} moved the start of the cut from the fourth month to month ${h.num(k1)} for unemployment from ${h.date(h.P.naspi.riduzione_regola_dal)}; anyone who lost their job earlier follows the old rule, though hardly any of those claims are still running.</p>
<h2>The cut, your net pay and practical choices</h2>
<p>The cut hits the gross figure; the net falls a little less, because a lower gross also means less IRPEF, as the page on ${h.a('naspi-netta', 'net NASpI')} shows. If you plan to start a business, the steady decline is one reason to look early at the ${h.a('naspi-anticipata', 'lump-sum NASpI')}, which pays everything still due up front. People on the ${h.a('massimale-naspi', 'maximum amount')} take the same cut, applied to the capped figure. The ${h.src('scheda', 'INPS NASpI page')} states the rule in the same words as the law. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
