import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

/** Stesso esempio della pagina sull'anticipazione: media 2.000 euro, 104 settimane, 40 anni, attività dal quarto mese. */
const ES = { media: 2000, settimane: 104, eta: 40, dec: '2026-01-08', ricevuti: 3, inizio: '2026-04-15', reddito: 4000, alto: 9000 };
const calc = (h: Helpers) => {
  const s = h.M.simula({ media: ES.media, settimane: ES.settimane, eta: ES.eta, decorrenza: ES.dec });
  const c = h.M.cumulo('autonomo', ES.reddito, s.importo);
  const a = h.M.anticipazione(s.mesi, ES.ricevuti, ES.inizio);
  const resto = s.mesi.slice(ES.ricevuti);
  const ridotta = h.M.r2(resto.reduce((t, m) => t + Math.max(0, m.lordo - c.riduzioneMensile * (m.giorni / h.P.naspi.giorni_mese)), 0));
  return { s, c, a, ridotta, mesi: resto.length };
};

export default defineGuide({
  id: 'naspi-partita-iva',
  group: 'lavoro',
  order: 3,
  tool: 'cumulo',
  outil: { defaultTipo: 'autonomo', defaultReddito: 4000 },
  related: ['naspi-anticipata', 'naspi-e-lavoro', 'naspi-lavoro-occasionale', 'riduzione-naspi', 'naspi-netta'],
  sources: ['dlgs22', 'tuir', 'scheda', 'mess1215'],
  it: {
    slug: 'naspi-partita-iva',
    nav: 'NASpI e partita IVA',
    card: 'Aprire la partita IVA durante la NASpI: soglia di reddito, riduzione, comunicazione e confronto con l’anticipazione.',
    title: 'NASpI e partita IVA 2026: soglia, riduzione, comunicazione',
    description: 'NASpI e partita IVA nel 2026: fino a quale reddito tieni la prestazione, come si calcola la riduzione, la comunicazione entro un mese e l’anticipazione INPS.',
    h1: 'NASpI e partita IVA: quanto resta se lavori in proprio',
    intro: 'Indica il reddito annuo che prevedi dall’attività autonoma e la NASpI mensile: il calcolo applica la soglia del lavoro autonomo e mostra la riduzione mese per mese. Più in basso trovi il confronto con la NASpI anticipata, che è l’alternativa da valutare prima di aprire.',
    resume: (h) => `Chi riceve la NASpI può aprire una partita IVA o un’impresa individuale senza perdere la prestazione, se il reddito che prevede di ricavarne resta sotto il limite di reddito che conserva lo stato di disoccupazione, che per il lavoro autonomo l’INPS indica in ${h.eur(h.P.naspi.cumulo.autonomo_soglia)} all’anno. Lo stabilisce l’articolo 10 del d.lgs. n. 22 del 2015. La NASpI viene ridotta dell’${h.pct(h.P.naspi.cumulo.riduzione_quota, 0)} del reddito previsto, rapportato al periodo tra l’inizio dell’attività e la fine della prestazione o la fine dell’anno, e il conto viene rifatto d’ufficio quando presenti la dichiarazione dei redditi. Il reddito previsto va comunicato all’INPS entro un mese dall’inizio dell’attività, altrimenti la NASpI decade. Chi è esonerato dalla dichiarazione, come molti forfettari con pochi ricavi, deve mandare all’INPS un’autodichiarazione del reddito entro il 31 marzo dell’anno dopo, pena la restituzione. In alternativa si può chiedere l’intera NASpI residua in anticipo, rinunciando ai mesi successivi.`,
    faqs: (h) => [
      { q: 'Per il forfettario conta il fatturato o il reddito?', a: 'Conta il reddito, cioè quello che resta dopo le spese. Nel regime forfettario è il fatturato incassato moltiplicato per il coefficiente di redditività del tuo codice ATECO, al netto dei contributi previdenziali versati. Un consulente che incassa diecimila euro con un coefficiente basso può restare sotto la soglia, mentre un commerciante con lo stesso incasso ha un reddito diverso.' },
      { q: 'Che cosa devo scrivere nella comunicazione all’INPS?', a: 'Il reddito annuo che prevedi di ricavare dall’attività nell’anno in corso, anche se zero. Si invia con il modulo NASpI-Com sul sito INPS o tramite patronato, entro un mese dall’apertura della partita IVA o dall’iscrizione alla Camera di commercio. Se la previsione cambia, la puoi correggere; il conguaglio vero arriva con la dichiarazione dei redditi.' },
      { q: 'Se supero la soglia a metà anno perdo tutta la NASpI?', a: `Quando il reddito previsto supera ${h.eur(h.P.naspi.cumulo.autonomo_soglia)}, l’attività non è più compatibile con la NASpI e la prestazione cessa. Se lo scopri solo dopo, con la dichiarazione, l’INPS ricalcola e chiede la restituzione di quanto pagato in più. Per questo una previsione prudente è meglio di una troppo ottimista.` },
      { q: 'Aprire la partita IVA ferma i contributi figurativi?', a: 'No, durante il cumulo la NASpI ridotta continua a dare contributi figurativi, mentre l’attività versa i propri alla gestione separata o alla cassa artigiani e commercianti. È una differenza importante rispetto all’anticipazione, che chiude la NASpI e con essa i contributi figurativi dei mesi anticipati.' },
    ],
    body: (h) => {
      const { s, c, a, ridotta, mesi } = calc(h);
      const C = h.P.naspi.cumulo;
      const it = h.lang === 'it';
      return `<h2>La regola dell’articolo 10</h2>
<p>L’${h.src('dlgs22', 'articolo 10 del d.lgs. n. 22 del 2015')} riguarda chi, durante la NASpI, intraprende un’attività di lavoro autonomo o un’impresa individuale. Il criterio è il reddito che l’attività produrrà, confrontato con il limite che conserva lo stato di disoccupazione. Per il lavoro autonomo il limite coincide con la soglia sotto la quale il reddito non paga IRPEF secondo l’${h.src('tuir', 'articolo 13 del TUIR')}, e l’INPS lo indica in ${h.eur(C.autonomo_soglia)} all’anno: è più basso di quello del lavoro dipendente, perché anche la detrazione d’imposta è più bassa. Non contano il numero di clienti, le ore lavorate o il tipo di partita IVA, ordinaria o forfettaria: conta solo il reddito.</p>
<h2>Come si calcola la NASpI ridotta</h2>
<p>La NASpI scende di un importo pari all’${h.pct(C.riduzione_quota, 0)} del reddito previsto, rapportato al tempo che va dall’inizio dell’attività alla fine della NASpI o, se viene prima, alla fine dell’anno. Con una retribuzione media di ${h.eur(ES.media)} la NASpI parte da ${h.eur(s.importo, 2)}. Se prevedi un reddito di ${h.eur(ES.reddito)} all’anno, la riduzione stimata è di ${h.eur(c.riduzioneMensile, 2)} al mese e la NASpI scende a ${h.eur(c.naspiRidotta, 2)}, prima del taglio mensile spiegato nella pagina sulla ${h.a('riduzione-naspi', 'riduzione')}. Con un reddito previsto di ${h.eur(ES.alto)}, sopra la soglia, l’attività non è più compatibile e la NASpI non viene pagata. Quando presenti la dichiarazione dei redditi l’INPS rifà il conto sul reddito effettivo e ti chiede la differenza o te la riconosce.</p>
<!--mini:partitaiva-->
<h2>Comunicazione e autodichiarazione</h2>
<p>Gli obblighi sono due e hanno scadenze diverse. Il primo: entro un mese dall’inizio dell’attività devi comunicare all’INPS il reddito annuo che prevedi di ricavarne, con il modulo NASpI-Com. Se non lo fai, la legge prevede la decadenza dalla NASpI. Il secondo riguarda chi non deve presentare la dichiarazione dei redditi, situazione frequente con ricavi molto bassi: in quel caso va inviata all’INPS un’autodichiarazione del reddito ricavato dall’attività entro il 31 marzo dell’anno successivo. Chi la dimentica deve restituire la NASpI ricevuta dall’inizio dell’attività. La ${h.src('scheda', 'scheda INPS')} indica gli stessi canali per entrambe: sito, patronato e contact center.</p>
<h2>NASpI ridotta o anticipazione: il confronto</h2>
<p>Chi apre un’attività ha due strade. Può tenere la NASpI mensile ridotta, con contributi figurativi e un reddito sotto soglia, oppure chiedere l’intera NASpI che resta in anticipo, come spiega la pagina sulla ${h.a('naspi-anticipata', 'NASpI anticipata')}. Restando sull’esempio, con l’attività che parte dopo ${h.num(ES.ricevuti)} mensilità restano ${h.num(mesi)} periodi da pagare. La tabella confronta le due strade; la somma della NASpI ridotta è una stima, perché la riduzione reale dipende dal reddito effettivo e dalla fine dell’anno.</p>
${h.table(
  it ? ['Voce', 'NASpI ridotta', 'Anticipazione'] : ['Item', 'Reduced NASpI', 'Advance'],
  it
    ? [
        ['Somma nei mesi restanti', h.eur(ridotta, 2), h.eur(a.residuo, 2)],
        ['Quando arriva', 'Ogni mese', `${h.pct(h.P.naspi.anticipazione.prima_quota, 0)} subito, il resto entro il ${h.date(a.secondaEntro ?? ES.inizio)}`],
        ['Limite di reddito', h.eur(C.autonomo_soglia), 'Nessuno'],
        ['Contributi figurativi', 'Sì', 'No'],
        ['Se trovi un lavoro dipendente', 'Regole del cumulo', 'Restituzione'],
      ]
    : [
        ['Total over the remaining months', h.eur(ridotta, 2), h.eur(a.residuo, 2)],
        ['When it is paid', 'Every month', `${h.pct(h.P.naspi.anticipazione.prima_quota, 0)} now, the rest by ${h.date(a.secondaEntro ?? ES.inizio)}`],
        ['Income limit', h.eur(C.autonomo_soglia), 'None'],
        ['Notional contributions', 'Yes', 'No'],
        ['If you take an employee job', 'Combining rules', 'Repayment'],
      ],
  it ? `Reddito previsto ${h.eur(ES.reddito)}, stesso esempio della pagina sull’anticipazione` : `Expected income ${h.eur(ES.reddito)}, same example as on the advance page`,
  ['l', 'r', 'r'],
)}
<p>L’anticipazione dà più soldi e subito, senza tetto al reddito che l’attività potrà produrre, ma chiude i contributi figurativi e va restituita se torni dipendente prima della fine del periodo coperto; per le domande dal 2026 arriva inoltre in due rate, come chiarisce il ${h.src('mess1215', 'messaggio INPS n. 1215 del 2026')}. La NASpI ridotta conviene a chi parte piano e vuole tenersi aperta la strada di un contratto, come descritto nella pagina sul ${h.a('naspi-e-lavoro', 'lavoro part-time')}. Per un incarico isolato, senza partita IVA, vale invece la regola del ${h.a('naspi-lavoro-occasionale', 'lavoro occasionale')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-and-self-employment',
    nav: 'NASpI and self-employment',
    card: 'Opening a VAT number while on NASpI: income threshold, reduction, notice to INPS and how it compares with the advance.',
    title: 'NASpI and self-employment 2026: income limit and reduction',
    description: 'NASpI and a VAT number in Italy for 2026: the income limit to keep the benefit, how the cut is worked out, the one-month notice and the advance compared.',
    h1: 'NASpI and self-employment: what is left if you work for yourself',
    intro: 'Enter the yearly income you expect from self-employment and your monthly NASpI: the calculation applies the self-employment threshold and shows the monthly reduction. Further down is the comparison with the NASpI advance, the alternative worth weighing before you open a VAT number.',
    resume: (h) => `If you are on NASpI you can open a VAT number or a sole-trader business without losing the benefit, as long as the income you expect from it stays below the limit that keeps you officially unemployed, which INPS puts at ${h.eur(h.P.naspi.cumulo.autonomo_soglia)} a year for self-employment. This is set by article 10 of Legislative Decree 22 of 2015. NASpI is reduced by ${h.pct(h.P.naspi.cumulo.riduzione_quota, 0)} of the expected income, spread over the period from the start of the activity to the end of the benefit or the end of the year, and the figure is recalculated automatically when you file your tax return. You must tell INPS your expected income within one month of starting, or NASpI is lost. If you are exempt from filing a return, as many flat-rate traders with low turnover are, you must send INPS a self-declaration of income by 31 March of the following year, or repay what you received. Alternatively you can ask for all your remaining NASpI in advance and give up the later months.`,
    faqs: (h) => [
      { q: 'Under the flat-rate regime, is it turnover or income that counts?', a: 'Income, meaning what is left after costs. Under the regime forfettario it is the turnover collected times the profitability coefficient for your ATECO code, minus pension contributions paid. A consultant collecting ten thousand euros on a low coefficient can stay under the threshold, while a shopkeeper with the same takings has a different income.' },
      { q: 'What do I put in the notice to INPS?', a: 'The yearly income you expect from the activity in the current year, even if it is zero. Send it with the NASpI-Com form on the INPS website or through a patronato, within one month of opening the VAT number or registering with the chamber of commerce. You can correct the forecast if it changes; the real adjustment comes with your tax return.' },
      { q: 'If I pass the limit mid-year, do I lose all my NASpI?', a: `Once expected income goes above ${h.eur(h.P.naspi.cumulo.autonomo_soglia)}, the activity is no longer compatible with NASpI and the benefit stops. If you only find out later, from your tax return, INPS recalculates and asks for the overpayment back. That is why a cautious forecast beats an optimistic one.` },
      { q: 'Does opening a VAT number stop notional contributions?', a: 'No, while you combine the two, reduced NASpI still earns notional contributions, and the business pays its own into the separate scheme or the craft and trade fund. That is a key difference from the advance, which ends NASpI and with it the notional contributions for the months paid up front.' },
    ],
    body: (h) => {
      const { s, c, a, ridotta, mesi } = calc(h);
      const C = h.P.naspi.cumulo;
      return `<h2>The article 10 rule</h2>
<p>${h.src('dlgs22', 'Article 10 of Legislative Decree 22 of 2015')} covers anyone who, while on NASpI, takes up self-employed work or a sole-trader business. The test is the income the activity will produce, compared with the limit that keeps unemployed status. For self-employment that limit matches the level below which income pays no IRPEF under ${h.src('tuir', 'article 13 of the TUIR')}, and INPS puts it at ${h.eur(C.autonomo_soglia)} a year: lower than for employees, because the tax credit is lower too. The number of clients, hours worked and type of VAT regime, standard or flat-rate, make no difference: only income counts.</p>
<h2>How reduced NASpI is worked out</h2>
<p>NASpI goes down by ${h.pct(C.riduzione_quota, 0)} of expected income, spread over the time from the start of the activity to the end of NASpI or, if sooner, the end of the year. With average pay of ${h.eur(ES.media)}, NASpI starts at ${h.eur(s.importo, 2)}. If you expect income of ${h.eur(ES.reddito)} a year, the estimated cut is ${h.eur(c.riduzioneMensile, 2)} a month and NASpI drops to ${h.eur(c.naspiRidotta, 2)}, before the monthly cut explained on the page about the ${h.a('riduzione-naspi', 'reduction')}. With expected income of ${h.eur(ES.alto)}, above the threshold, the activity is no longer compatible and NASpI is not paid. When you file your tax return INPS redoes the sum on actual income and either asks for the difference or credits it to you.</p>
<!--mini:partitaiva-->
<h2>Notice and self-declaration</h2>
<p>There are two duties with different deadlines. First, within one month of starting you must tell INPS the yearly income you expect from the activity, using the NASpI-Com form. If you do not, the law says NASpI is lost. Second, if you do not have to file a tax return, which is common with very low turnover, you must send INPS a self-declaration of the income from the activity by 31 March of the following year. Forget it and you have to repay the NASpI received since the activity started. The ${h.src('scheda', 'INPS page')} lists the same channels for both: website, patronato and contact centre.</p>
<h2>Reduced NASpI or the advance: a comparison</h2>
<p>If you start a business you have two routes. You can keep reduced monthly NASpI, with notional contributions and income under the threshold, or ask for all remaining NASpI in advance, as the page on the ${h.a('naspi-anticipata', 'NASpI advance')} explains. Staying with the example, with the activity starting after ${h.num(ES.ricevuti)} payments, ${h.num(mesi)} monthly periods remain. The table compares the two; the reduced-NASpI total is an estimate, because the real cut depends on actual income and on when the year ends.</p>
${h.table(
  ['Item', 'Reduced NASpI', 'Advance'],
  [
    ['Total over the remaining months', h.eur(ridotta, 2), h.eur(a.residuo, 2)],
    ['When it is paid', 'Every month', `${h.pct(h.P.naspi.anticipazione.prima_quota, 0)} now, the rest by ${h.date(a.secondaEntro ?? ES.inizio)}`],
    ['Income limit', h.eur(C.autonomo_soglia), 'None'],
    ['Notional contributions', 'Yes', 'No'],
    ['If you take an employee job', 'Combining rules', 'Repayment'],
  ],
  `Expected income ${h.eur(ES.reddito)}, same example as on the advance page`,
  ['l', 'r', 'r'],
)}
<p>The advance gives more money and gives it now, with no cap on what the business may earn, but it ends notional contributions and must be repaid if you become an employee before the covered period ends; for claims from 2026 it also comes in two instalments, as ${h.src('mess1215', 'INPS message 1215 of 2026')} makes clear. Reduced NASpI suits people starting slowly who want to keep the door open to a contract, as described on the page about ${h.a('naspi-e-lavoro', 'part-time work')}. For a one-off job without a VAT number, the ${h.a('naspi-lavoro-occasionale', 'occasional work')} rule applies instead. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
