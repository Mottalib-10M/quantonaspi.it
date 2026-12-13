import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

/** NASpI di partenza: media di 2.000 euro. Tre contratti: part-time sotto soglia, tempo pieno breve, tempo pieno lungo. */
const MEDIA = 2000;
const PT = 6000, FT = 18000, BREVE = 4, LUNGO = 9;
const calc = (h: Helpers) => {
  const n = h.M.importoMensile(MEDIA).importo;
  return { n, pt: h.M.cumulo('subordinato', PT, n, 12), breve: h.M.cumulo('subordinato', FT, n, BREVE), lungo: h.M.cumulo('subordinato', FT, n, LUNGO) };
};

export default defineGuide({
  id: 'naspi-e-lavoro',
  group: 'lavoro',
  order: 2,
  tool: 'cumulo',
  outil: { defaultTipo: 'subordinato' },
  related: ['naspi-partita-iva', 'naspi-lavoro-occasionale', 'naspi-anticipata', 'naspi-netta', 'contributi-figurativi-naspi'],
  sources: ['dlgs22', 'tuir', 'scheda', 'discoll', 'dossier'],
  it: {
    slug: 'naspi-e-lavoro-part-time',
    nav: 'NASpI e lavoro part-time',
    card: 'Un contratto da dipendente durante la NASpI: quando si riduce, quando si sospende e quando si perde.',
    title: 'NASpI e lavoro part-time 2026: riduzione, sospensione',
    description: 'NASpI e lavoro dipendente nel 2026: soglia di reddito annuo, riduzione dell’80%, sospensione per i contratti brevi, comunicazione all’INPS e quando si perde.',
    h1: 'NASpI e lavoro part-time: quanto resta se trovi un contratto',
    intro: 'Con la NASpI puoi fare un lavoro part-time, se il reddito resta sotto una soglia. Indica il reddito annuo del nuovo contratto, la NASpI mensile e la durata: il calcolo dice se la NASpI continua ridotta, si sospende o si perde.',
    resume: (h) => `Trovare un lavoro da dipendente durante la NASpI non fa sempre perdere la prestazione. L’articolo 9 del decreto NASpI guarda al reddito annuo che il nuovo contratto ti darà. Se resta entro il reddito minimo escluso da imposizione, oggi ${h.eur(h.P.naspi.cumulo.subordinato_soglia)}, la NASpI continua, ridotta dell’${h.pct(h.P.naspi.cumulo.riduzione_quota, 0)} del reddito previsto, a condizione di comunicarlo all’INPS entro ${h.num(h.P.naspi.cumulo.comunicazione_giorni)} giorni dall’inizio e che il datore di lavoro non sia quello di prima né un’azienda collegata. Se il reddito supera la soglia, conta la durata: un contratto fino a ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} mesi sospende la NASpI, che riprende alla fine per i giorni che restavano; un contratto più lungo la fa decadere. Chi aveva due part-time e ne perde uno può ottenere la NASpI ridotta mantenendo l’altro, se il reddito che resta è sotto la stessa soglia.`,
    faqs: (h) => [
      { q: 'Il part-time riduce anche la durata della NASpI?', a: 'No. Durante il cumulo la NASpI continua a scorrere con il suo calendario, solo con un importo più basso; i mesi coperti restano gli stessi. Diverso è il caso della sospensione: lì i pagamenti si fermano e riprendono alla fine del contratto, quindi la data di fine della NASpI si sposta in avanti di quanto è durato il lavoro.' },
      { q: 'Posso tornare a lavorare per l’azienda che mi ha licenziato?', a: 'Sì, ma con quel datore di lavoro non c’è cumulo con la NASpI ridotta: la legge chiede che il nuovo datore sia diverso da quello precedente e non collegato a lui per controllo o proprietà. Un nuovo contratto con la stessa azienda va trattato come una rioccupazione piena, con sospensione o decadenza secondo la durata.' },
      { q: 'Che cosa succede se il reddito supera la soglia a fine anno?', a: `La comunicazione all’INPS è una previsione. Se poi il reddito effettivo dell’anno supera ${h.eur(h.P.naspi.cumulo.subordinato_soglia)} e il contratto è durato più di ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} mesi, l’INPS può chiedere indietro le somme pagate dopo l’inizio del lavoro. Conviene aggiornare la previsione appena cambiano orario o paga, con il servizio NASpI-Com.` },
      { q: 'Lo stipendio part-time e la NASpI si sommano per le tasse?', a: 'Sì. Entrambi sono redditi di lavoro dipendente o assimilati e vanno nella stessa dichiarazione: a fine anno l’imposta si calcola sulla somma, con una sola detrazione per lavoro dipendente. Chi ha più sostituti d’imposta spesso trova un conguaglio a debito, che conviene stimare in anticipo.' },
    ],
    body: (h) => {
      const { n, pt, breve, lungo } = calc(h);
      const C = h.P.naspi.cumulo;
      const it = h.lang === 'it';
      return `<h2>NASpI e lavoro part-time: la soglia che decide tutto</h2>
<p>L’${h.src('dlgs22', 'articolo 9 del d.lgs. n. 22 del 2015')} non parla di ore né di tipo di contratto: parla di reddito annuo. Il limite è il reddito minimo escluso da imposizione fiscale, cioè la cifra sotto la quale un lavoratore dipendente non paga IRPEF grazie alla detrazione dell’${h.src('tuir', 'articolo 13 del TUIR')}. Con le detrazioni in vigore il limite è di ${h.eur(C.subordinato_soglia)} all’anno, la cifra che l’INPS indica nella ${h.src('discoll', 'scheda DIS-COLL')}. Attenzione: la ${h.src('scheda', 'scheda NASpI')} riporta ancora ${h.eur(C.subordinato_soglia_scheda)}. Se il tuo reddito cade tra le due cifre, chiedi conferma all’INPS prima di firmare. Sotto la soglia sei ancora considerato disoccupato e la NASpI continua, ridotta; sopra la soglia sei rioccupato e la prestazione si ferma, in via temporanea o definitiva. Il reddito che conta è quello del nuovo rapporto, non quello che hai già incassato con la NASpI: lo indichi tu, in base allo stipendio lordo previsto per l’anno.</p>
<h2>Sotto la soglia: la NASpI ridotta</h2>
<p>La riduzione è pari all’${h.pct(C.riduzione_quota, 0)} del reddito previsto, distribuita sul periodo che va dall’inizio del lavoro alla fine della NASpI o, se arriva prima, alla fine dell’anno. In pratica ogni mese perdi circa quattro quinti dello stipendio che guadagni. Con una retribuzione media di ${h.eur(MEDIA)} la NASpI parte da ${h.eur(n, 2)}. Un part-time da ${h.eur(PT)} all’anno porta ${h.eur(pt.mensileLavoro, 2)} al mese e taglia la NASpI di ${h.eur(pt.riduzioneMensile, 2)}: ne restano ${h.eur(pt.naspiRidotta, 2)}. Il reddito totale del mese sale comunque, perché lavorando tieni il quinto dello stipendio in più, e la contribuzione del lavoro si aggiunge a quella figurativa, come spiega la pagina sui ${h.a('contributi-figurativi-naspi', 'contributi figurativi')}.</p>
<!--mini:cumulo-->
<h2>Sopra la soglia: sospensione o decadenza</h2>
<p>Se il nuovo stipendio supera la soglia su base annua, la regola dipende dalla durata. Un contratto fino a ${h.num(C.sospensione_max_mesi)} mesi sospende la NASpI d’ufficio: per tutta la durata non ricevi nulla, poi i pagamenti ripartono per i giorni che restavano. Un contratto più lungo, a termine o a tempo indeterminato, fa decadere la prestazione: se poi perdi anche il nuovo lavoro, si fa una nuova domanda e si ricalcolano importo e durata. La tabella mette a confronto i tre casi con la stessa NASpI di partenza.</p>
${h.table(
  it ? ['Nuovo contratto', 'Reddito annuo', 'Esito', 'NASpI al mese'] : ['New contract', 'Yearly pay', 'Outcome', 'NASpI a month'],
  [
    [it ? 'Part-time, 12 mesi' : 'Part-time, 12 months', h.eur(PT), it ? 'Ridotta' : 'Reduced', h.eur(pt.naspiRidotta, 2)],
    [it ? `Tempo pieno, ${BREVE} mesi` : `Full-time, ${BREVE} months`, h.eur(FT), it ? 'Sospesa' : 'Suspended', h.eur(breve.naspiRidotta, 2)],
    [it ? `Tempo pieno, ${LUNGO} mesi` : `Full-time, ${LUNGO} months`, h.eur(FT), it ? 'Decade' : 'Lost', h.eur(lungo.naspiRidotta, 2)],
  ],
  it ? 'Stessa NASpI di partenza, tre contratti diversi' : 'Same starting NASpI, three different contracts',
  ['l', 'r', 'l', 'r'],
)}
<h2>La comunicazione entro ${h.num(C.comunicazione_giorni)} giorni</h2>
<p>Per conservare la NASpI ridotta devi comunicare all’INPS il reddito annuo previsto entro ${h.num(C.comunicazione_giorni)} giorni dall’inizio del rapporto, con il modulo NASpI-Com sul sito, tramite patronato o contact center. La comunicazione obbligatoria che il datore manda al centro per l’impiego non basta: serve la tua dichiarazione di reddito. Se la ometti, la NASpI decade. Lo stesso modulo serve per segnalare un aumento di orario o la fine anticipata del contratto, e la ${h.src('scheda', 'scheda INPS')} lo indica per tutti i casi di variazione.</p>
<h2>Il datore deve essere un altro</h2>
<p>Il cumulo vale solo se il nuovo datore di lavoro, o l’utilizzatore in caso di somministrazione, è diverso da quello del rapporto che ti ha dato la NASpI e non è collegato a lui per controllo o proprietà sostanzialmente uguale. La regola evita che un’azienda licenzi e riassuma a orario ridotto facendo pagare la differenza all’INPS. Lo stesso ${h.src('dlgs22', 'articolo 9')} prevede poi un caso particolare: chi aveva due rapporti part-time e perde uno dei due per licenziamento, giusta causa o risoluzione in conciliazione può chiedere la NASpI ridotta tenendo l’altro, se il reddito di quello che resta è sotto la soglia e lo comunica entro ${h.num(C.comunicazione_giorni)} giorni dalla domanda.</p>
<h2>Prima di firmare</h2>
<p>Un contratto breve sopra soglia può convenire più di un part-time lungo sotto soglia, perché la NASpI sospesa non si consuma e riparte dopo. Un lavoro lungo e ben pagato chiude invece la prestazione, ma ti fa maturare nuove settimane per una NASpI futura. Per stimare il netto del mese con stipendio e NASpI insieme parti dalla pagina sulla ${h.a('naspi-netta', 'NASpI netta')}; se il lavoro è autonomo, la regola è nella pagina sulla ${h.a('naspi-partita-iva', 'partita IVA')}, e per i piccoli incarichi saltuari in quella sul ${h.a('naspi-lavoro-occasionale', 'lavoro occasionale')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-and-part-time-work',
    nav: 'NASpI and part-time work',
    card: 'An employee contract while on NASpI: when the benefit is reduced, suspended or lost.',
    title: 'NASpI and part-time work 2026: reduced or suspended pay',
    description: 'NASpI and employee work in Italy for 2026: the yearly income threshold, the 80% reduction, suspension for short contracts, notifying INPS and when you lose it.',
    h1: 'NASpI and part-time work: what is left when you find a job',
    intro: 'You can do part-time work on NASpI if the pay stays under a threshold. Enter the yearly pay of the new contract, your monthly NASpI and how long the job lasts: you see whether NASpI is reduced, suspended or lost.',
    resume: (h) => `Taking a job as an employee while on NASpI does not always end the benefit. Article 9 of the NASpI decree looks at the yearly income the new contract will pay. If it stays within the minimum income exempt from tax, now ${h.eur(h.P.naspi.cumulo.subordinato_soglia)}, NASpI carries on, reduced by ${h.pct(h.P.naspi.cumulo.riduzione_quota, 0)} of the expected income, provided you tell INPS within ${h.num(h.P.naspi.cumulo.comunicazione_giorni)} days of starting and the employer is neither your previous one nor a linked company. If income goes above the threshold, duration decides: a contract of up to ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} months suspends NASpI, which restarts afterwards for the days you had left; a longer contract ends it. If you had two part-time jobs and lose one, you can get reduced NASpI while keeping the other, as long as the remaining income is under the same threshold.`,
    faqs: (h) => [
      { q: 'Does a part-time job shorten NASpI?', a: 'No. While you combine the two, NASpI keeps running on its own calendar, just at a lower amount; the months covered stay the same. Suspension is different: payments stop and resume when the contract ends, so the NASpI end date moves forward by however long the job lasted.' },
      { q: 'Can I go back to work for the company that dismissed me?', a: 'Yes, but with that employer there is no combining with reduced NASpI: the law requires the new employer to be different from the previous one and not linked to it by control or ownership. A new contract with the same company counts as full re-employment, with suspension or loss depending on its length.' },
      { q: 'What if my income ends up above the threshold?', a: `What you tell INPS is a forecast. If your actual income for the year then exceeds ${h.eur(h.P.naspi.cumulo.subordinato_soglia)} and the contract lasted more than ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} months, INPS can reclaim what it paid after the job started. Update the forecast as soon as your hours or pay change, through the NASpI-Com service.` },
      { q: 'Are part-time pay and NASpI added together for tax?', a: 'Yes. Both count as employment or similar income and go in the same tax return: at year end tax is worked out on the total, with a single employment credit. People with more than one withholding agent often end up owing a balance, which is worth estimating in advance.' },
    ],
    body: (h) => {
      const { n, pt, breve, lungo } = calc(h);
      const C = h.P.naspi.cumulo;
      return `<h2>NASpI and part-time work: the threshold that decides</h2>
<p>${h.src('dlgs22', 'Article 9 of Legislative Decree 22 of 2015')} says nothing about hours or contract type: it is about yearly income. The limit is the minimum income exempt from tax, the amount below which an employee pays no IRPEF thanks to the credit in ${h.src('tuir', 'article 13 of the TUIR')}. With the credits in force the limit is ${h.eur(C.subordinato_soglia)} a year, the figure INPS gives on its ${h.src('discoll', 'DIS-COLL page')}. Note that the ${h.src('scheda', 'INPS page on NASpI')} still shows ${h.eur(C.subordinato_soglia_scheda)}. If your income falls between the two, ask INPS to confirm before you sign. Below it you still count as unemployed and NASpI continues, reduced; above it you are re-employed and the benefit stops, for a while or for good. The income that counts is from the new job, not the NASpI you have already received: you state it yourself, based on the gross pay expected for the year.</p>
<h2>Below the threshold: reduced NASpI</h2>
<p>The reduction equals ${h.pct(C.riduzione_quota, 0)} of the expected income, spread over the period from the start of the job to the end of NASpI or, if sooner, the end of the year. In practice each month you lose about four fifths of what you earn. With average pay of ${h.eur(MEDIA)}, NASpI starts at ${h.eur(n, 2)}. A part-time job paying ${h.eur(PT)} a year brings in ${h.eur(pt.mensileLavoro, 2)} a month and cuts NASpI by ${h.eur(pt.riduzioneMensile, 2)}, leaving ${h.eur(pt.naspiRidotta, 2)}. Your total monthly income still goes up, because working lets you keep the extra fifth of the pay, and the job’s contributions are added to the notional ones, as the page on ${h.a('contributi-figurativi-naspi', 'pension contributions')} explains.</p>
<!--mini:cumulo-->
<h2>Above the threshold: suspension or loss</h2>
<p>If the new pay is above the threshold on a yearly basis, the rule depends on duration. A contract of up to ${h.num(C.sospensione_max_mesi)} months suspends NASpI automatically: you get nothing while it lasts, then payments resume for the days you had left. A longer contract, fixed-term or permanent, ends the benefit: if you then lose the new job too, you make a fresh claim and amount and duration are recalculated. The table compares the three cases from the same starting NASpI.</p>
${h.table(
  ['New contract', 'Yearly pay', 'Outcome', 'NASpI a month'],
  [
    ['Part-time, 12 months', h.eur(PT), 'Reduced', h.eur(pt.naspiRidotta, 2)],
    [`Full-time, ${BREVE} months`, h.eur(FT), 'Suspended', h.eur(breve.naspiRidotta, 2)],
    [`Full-time, ${LUNGO} months`, h.eur(FT), 'Lost', h.eur(lungo.naspiRidotta, 2)],
  ],
  'Same starting NASpI, three different contracts',
  ['l', 'r', 'l', 'r'],
)}
<h2>Notice within ${h.num(C.comunicazione_giorni)} days</h2>
<p>To keep reduced NASpI you must tell INPS your expected yearly income within ${h.num(C.comunicazione_giorni)} days of the job starting, using the NASpI-Com form online, through a patronato or the contact centre. The mandatory notice the employer sends to the job centre is not enough: INPS needs your own income statement. If you skip it, NASpI is lost. The same form is used to report longer hours or a contract ending early, and the ${h.src('scheda', 'INPS page')} points to it for every change.</p>
<h2>It must be a different employer</h2>
<p>Combining only works if the new employer, or the user company in agency work, is different from the one whose job gave you NASpI and is not linked to it by control or substantially the same ownership. The rule stops a company from dismissing someone and rehiring them on fewer hours with INPS paying the difference. The same ${h.src('dlgs22', 'article 9')} also covers a special case: if you had two part-time jobs and lose one through dismissal, just cause or a conciliated termination, you can claim reduced NASpI while keeping the other, provided its income is under the threshold and you report it within ${h.num(C.comunicazione_giorni)} days of the claim.</p>
<h2>Before you sign</h2>
<p>A short contract above the threshold can be better than a long part-time job below it, because suspended NASpI is not used up and restarts afterwards. A long, well-paid job ends the benefit instead, but builds new weeks for a future NASpI. To estimate take-home pay with wages and NASpI together, start from the page on ${h.a('naspi-netta', 'net NASpI')}; if the work is self-employed the rule is on the page about ${h.a('naspi-partita-iva', 'self-employment')}, and for small one-off jobs on the one about ${h.a('naspi-lavoro-occasionale', 'occasional work')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
