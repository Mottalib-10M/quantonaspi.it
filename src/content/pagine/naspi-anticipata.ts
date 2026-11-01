import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

/** Esempio comune alle due lingue: media di 2.000 euro, 104 settimane, 40 anni, attività avviata dopo 3 mesi di NASpI. */
const ESEMPIO = { media: 2000, settimane: 104, eta: 40, dec: '2026-01-08', ricevuti: 3, inizio: '2026-04-15' };
const calc = (h: Helpers) => {
  const s = h.M.simula({ media: ESEMPIO.media, settimane: ESEMPIO.settimane, eta: ESEMPIO.eta, decorrenza: ESEMPIO.dec });
  const a = h.M.anticipazione(s.mesi, ESEMPIO.ricevuti, ESEMPIO.inizio);
  return { s, a };
};

export default defineGuide({
  id: 'naspi-anticipata',
  group: 'lavoro',
  order: 1,
  tool: 'anticipo',
  outil: {},
  related: ['naspi-partita-iva', 'naspi-e-lavoro', 'durata-naspi', 'riduzione-naspi', 'domanda-naspi'],
  sources: ['dlgs22', 'l199', 'mess1215', 'newsAnticipo', 'scheda'],
  it: {
    slug: 'naspi-anticipata',
    nav: 'NASpI anticipata',
    card: 'Chi apre un’attività può farsi pagare la NASpI residua: dal 2026 in due rate. Quanto ricevi e quando.',
    title: 'NASpI anticipata 2026: calcolo delle due rate e requisiti',
    description: 'NASpI anticipata 2026 per aprire partita IVA, impresa o entrare in cooperativa: quanto ricevi, le due rate, la domanda entro 30 giorni e quando si restituisce.',
    h1: 'NASpI anticipata: quanto ti paga l’INPS se apri un’attività',
    intro: 'Indica la retribuzione, le settimane di contributi, l’età e quanti mesi di NASpI hai già incassato: il calcolo ricostruisce le mensilità che ti restano, con il taglio mensile, e le divide nelle due rate previste per le domande dal 2026.',
    resume: (h) => `La NASpI anticipata, chiamata dalla legge liquidazione anticipata o incentivo all’autoimprenditorialità, è il pagamento in un’unica operazione della NASpI che ti spetta e che non hai ancora ricevuto, a chi avvia un’attività di lavoro autonomo, un’impresa individuale o sottoscrive una quota di una cooperativa in cui lavora come socio. La domanda va presentata all’INPS entro ${h.num(h.P.naspi.anticipazione.domanda_giorni)} giorni dall’inizio dell’attività. Per le domande dal ${h.date(h.P.naspi.anticipazione.due_rate_dal)} la somma non arriva più tutta insieme: il ${h.pct(h.P.naspi.anticipazione.prima_quota, 0)} viene pagato subito, il restante ${h.pct(h.P.naspi.anticipazione.seconda_quota, 0)} alla fine del periodo di NASpI che ti sarebbe spettato e comunque non oltre ${h.num(h.P.naspi.anticipazione.seconda_entro_mesi)} mesi dalla domanda, se nel frattempo non hai preso un lavoro dipendente né una pensione diretta. L’importo comprende già le riduzioni mensili che sarebbero scattate. Chi viene assunto prima della fine del periodo coperto deve restituire l’anticipazione, che non dà contributi figurativi ed è tassata separatamente.`,
    faqs: (h) => [
      { q: 'Posso chiedere la NASpI anticipata se ho già la partita IVA?', a: 'La legge lega l’anticipazione all’avvio di un’attività durante la disoccupazione. Se la partita IVA era già aperta mentre lavoravi come dipendente, il caso segue indicazioni INPS specifiche e la risposta dipende da come e quando l’attività è proseguita. Prima di fare domanda conviene verificare con il patronato o con la sede INPS la data di inizio che risulta all’Agenzia delle Entrate e alla Camera di commercio.' },
      { q: 'La seconda rata dell’anticipazione arriva in automatico?', a: `L’INPS la paga dopo aver controllato che tu non abbia un nuovo lavoro dipendente e non sia titolare di una pensione diretta, con la sola eccezione dell’assegno ordinario di invalidità. Il pagamento arriva alla fine del periodo di NASpI che ti sarebbe spettato, oppure entro ${h.num(h.P.naspi.anticipazione.seconda_entro_mesi)} mesi dalla domanda se questa data viene prima: il calcolo qui sopra mostra le due date a confronto.` },
      { q: 'Se l’attività va male devo restituire l’anticipo?', a: 'Chiudere l’attività non obbliga di per sé a restituire nulla. L’obbligo nasce se, prima della fine del periodo coperto dall’anticipazione, inizi un lavoro come dipendente, salvo che sia con la cooperativa di cui hai comprato la quota. La Corte costituzionale, con la sentenza n. 90 del 2024, ha limitato la restituzione ai casi in cui l’attività non poteva proseguire per una causa sopravvenuta e non imputabile al lavoratore.' },
      { q: 'Meglio l’anticipazione o la NASpI mensile con la partita IVA?', a: 'Dipende dal reddito che prevedi e da quanto ti serve il capitale all’inizio. L’anticipazione dà una somma subito, senza contributi figurativi; la NASpI mensile ridotta continua i contributi ma si perde se il reddito supera la soglia del lavoro autonomo. Il confronto in numeri è nella pagina sulla NASpI con partita IVA.' },
    ],
    body: (h) => {
      const { s, a } = calc(h);
      const AN = h.P.naspi.anticipazione;
      return `<h2>A chi spetta e per quale attività</h2>
<p>L’${h.src('dlgs22', 'articolo 8 del d.lgs. n. 22 del 2015')} permette a chi riceve la NASpI di trasformare le mensilità future in un capitale di partenza. Le attività ammesse sono tre: un lavoro autonomo, con o senza partita IVA professionale; un’impresa individuale, come un negozio, un laboratorio artigiano o un’attività di consegne; la sottoscrizione di una quota di capitale di una cooperativa nella quale il rapporto con i soci consiste nel lavorare per la cooperativa stessa. Non serve un piano d’impresa né un controllo sull’idea: l’INPS verifica che l’attività sia davvero iniziata, che la domanda sia arrivata in tempo e che tu fossi in NASpI quando hai cominciato. Prima viene la domanda di NASpI ordinaria, come spiega la pagina sulla ${h.a('domanda-naspi', 'domanda')}; l’anticipazione si chiede dopo, sul sito INPS o tramite patronato, con un modulo separato.</p>
<h2>Quanto ricevi: il residuo con le riduzioni</h2>
<p>La somma anticipata è l’importo complessivo che ti spetta e che non ti è stato ancora pagato. Non è la prima mensilità moltiplicata per i mesi rimasti: la NASpI scende ogni mese a partire dal ${h.num(h.P.naspi.riduzione_dal_mese)}° mese, o dal ${h.num(h.P.naspi.riduzione_dal_mese_over)}° se hai almeno ${h.num(h.P.naspi.eta_over)} anni alla domanda, e il residuo comprende già quei tagli, spiegati nella pagina sulla ${h.a('riduzione-naspi', 'riduzione mensile')}. Prendiamo una retribuzione media di ${h.eur(ESEMPIO.media)}, ${h.num(ESEMPIO.settimane)} settimane di contributi e ${h.num(ESEMPIO.eta)} anni. La NASpI parte da ${h.eur(s.importo, 2)} al mese e dura ${h.num(s.durata.giorni)} giorni, per un totale di ${h.eur(s.totale, 2)}. Se dopo ${h.num(ESEMPIO.ricevuti)} mensilità avvii l’attività il ${h.date(ESEMPIO.inizio)}, restano ${h.num(a.mesiResidui)} periodi mensili da pagare, per un residuo di ${h.eur(a.residuo, 2)}.</p>
<!--mini:anticipo-->
<h2>Le due rate per le domande dal 2026</h2>
<p>Fino al 2025 l’anticipazione arrivava in un unico bonifico. La ${h.src('l199', 'legge di bilancio 2026')} ha aggiunto all’articolo 8 un comma 3-bis che la divide in due, e il ${h.src('mess1215', 'messaggio INPS n. 1215 del 2026')} lo applica alle domande presentate dal ${h.date(AN.due_rate_dal)}. Nell’esempio la prima rata, il ${h.pct(AN.prima_quota, 0)} del residuo, vale ${h.eur(a.prima, 2)} e arriva dopo l’accoglimento della domanda. La seconda, di ${h.eur(a.seconda, 2)}, è dovuta alla fine del periodo che la NASpI avrebbe coperto e comunque entro ${h.num(AN.seconda_entro_mesi)} mesi dalla domanda: qui la data più vicina è il ${h.date(a.secondaEntro ?? ESEMPIO.inizio)}. Come riassume la ${h.src('newsAnticipo', 'notizia INPS sulle nuove regole')}, la seconda rata è pagata solo se nel frattempo non hai iniziato un lavoro dipendente e non sei diventato titolare di una pensione diretta; l’assegno ordinario di invalidità non la blocca.</p>
${h.table(
  [h.lang === 'it' ? 'Voce' : 'Item', h.lang === 'it' ? 'Esempio' : 'Example'],
  [
    ['Prima mensilità di NASpI', h.eur(s.importo, 2)],
    ['Mensilità già incassate', h.num(ESEMPIO.ricevuti)],
    ['Residuo anticipato', h.eur(a.residuo, 2)],
    [`Prima rata (${h.pct(AN.prima_quota, 0)})`, h.eur(a.prima, 2)],
    [`Seconda rata (${h.pct(AN.seconda_quota, 0)})`, h.eur(a.seconda, 2)],
    ['Termine per la domanda', h.date(a.scadenzaDomanda)],
  ],
  'Anticipazione NASpI, esempio calcolato con il motore del sito',
  ['l', 'r'],
)}
<h2>Il termine dei ${h.num(AN.domanda_giorni)} giorni</h2>
<p>La domanda di anticipazione va presentata entro ${h.num(AN.domanda_giorni)} giorni dall’inizio dell’attività autonoma o d’impresa, oppure dalla sottoscrizione della quota di cooperativa. Nell’esempio l’attività parte il ${h.date(ESEMPIO.inizio)} e la scadenza cade il ${h.date(a.scadenzaDomanda)}. Il termine è stretto e l’INPS lo applica con rigore: una domanda tardiva non viene accolta e resta solo la strada della NASpI mensile ridotta, con la comunicazione del reddito previsto descritta nella pagina sulla ${h.a('naspi-partita-iva', 'NASpI con partita IVA')}. La data di inizio che conta è quella che risulta dagli atti: apertura della partita IVA, iscrizione alla Camera di commercio o delibera della cooperativa.</p>
<h2>Che cosa perdi e quando si restituisce</h2>
<p>L’anticipazione chiude la NASpI: da quel momento non maturano più contributi figurativi per la pensione sui mesi anticipati. La somma è soggetta a tassazione separata, quindi non si somma agli altri redditi dell’anno nella dichiarazione. L’obbligo più pesante è la restituzione: se prima della fine del periodo coperto dall’anticipazione inizi un rapporto di lavoro dipendente, devi rendere tutto quello che hai ricevuto, a meno che il datore sia la cooperativa di cui hai sottoscritto la quota. La Corte costituzionale, con la sentenza n. 90 del 2024, ha attenuato questa regola quando l’attività non può proseguire per una causa sopravvenuta che non dipende dal lavoratore. Se il tuo progetto ha bisogno di un periodo di prova, valuta prima un ${h.a('naspi-e-lavoro', 'lavoro part-time con la NASpI')} o la ${h.a('durata-naspi', 'durata')} che ti resta. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-lump-sum-advance',
    nav: 'NASpI lump-sum advance',
    card: 'If you start a business you can have your remaining NASpI paid up front: in two instalments since 2026. How much and when.',
    title: 'NASpI lump-sum advance 2026: the two instalments explained',
    description: 'NASpI advance in Italy for 2026 to go self-employed, open a business or join a cooperative: how much you get, the two instalments, the deadline and repayment.',
    h1: 'NASpI lump-sum advance: what INPS pays if you start a business',
    intro: 'Enter your pay, weeks of contributions, age and how many months of NASpI you have already received: the calculation rebuilds the payments you still have, with the monthly cut, and splits them into the two instalments that apply to claims made from 2026.',
    resume: (h) => `The NASpI advance, called anticipazione or self-employment incentive, pays out in one go the NASpI you are entitled to and have not yet received, if you start self-employed work, open a sole-trader business or buy a share in a worker cooperative where you will work as a member. You must apply to INPS within ${h.num(h.P.naspi.anticipazione.domanda_giorni)} days of starting the activity. For claims made from ${h.date(h.P.naspi.anticipazione.due_rate_dal)} the money no longer comes all at once: ${h.pct(h.P.naspi.anticipazione.prima_quota, 0)} is paid straight away and the other ${h.pct(h.P.naspi.anticipazione.seconda_quota, 0)} at the end of the period NASpI would have covered, and no later than ${h.num(h.P.naspi.anticipazione.seconda_entro_mesi)} months after the claim, provided you have not taken a job as an employee or started drawing a direct pension in the meantime. The amount already includes the monthly reductions that would have applied. If you are hired before the covered period ends you must pay the advance back. It earns no notional pension contributions and is taxed separately.`,
    faqs: (h) => [
      { q: 'Can I get the NASpI advance if I already had a VAT number?', a: 'The law ties the advance to starting an activity while unemployed. If your VAT number was already open while you were an employee, specific INPS guidance applies and the answer depends on how and when the activity carried on. Before applying, check with a patronato or the INPS office which start date the tax agency and the chamber of commerce have on record.' },
      { q: 'Is the second instalment paid automatically?', a: `INPS pays it after checking that you have no new employee job and no direct pension, the ordinary disability allowance being the only exception. It arrives at the end of the period NASpI would have covered, or within ${h.num(h.P.naspi.anticipazione.seconda_entro_mesi)} months of the claim if that comes first: the calculation above shows both dates side by side.` },
      { q: 'If the business fails, do I have to repay the advance?', a: 'Closing the business does not by itself mean repaying anything. The obligation arises if, before the covered period ends, you start work as an employee, unless it is for the cooperative whose share you bought. In ruling 90 of 2024 the Constitutional Court limited repayment where the activity could not continue for a later cause the worker was not responsible for.' },
      { q: 'Is the advance better than monthly NASpI alongside self-employment?', a: 'It depends on the income you expect and how much you need capital at the start. The advance gives you a sum now, without notional contributions; reduced monthly NASpI keeps contributions running but is lost if income passes the self-employment threshold. The comparison in figures is on the page about NASpI and self-employment.' },
    ],
    body: (h) => {
      const { s, a } = calc(h);
      const AN = h.P.naspi.anticipazione;
      return `<h2>Who can claim it, and for what</h2>
<p>${h.src('dlgs22', 'Article 8 of Legislative Decree 22 of 2015')} lets someone on NASpI turn future payments into start-up capital. Three kinds of activity qualify: self-employed work, whether or not as a registered professional; a sole-trader business, such as a shop, a craft workshop or a delivery service; and buying a share in a cooperative where membership means working for the cooperative itself. There is no business plan to submit and no one judges the idea: INPS checks that the activity has actually started, that the claim arrived in time and that you were on NASpI when you began. The ordinary NASpI claim comes first, as the page on the ${h.a('domanda-naspi', 'claim')} explains; the advance is requested afterwards, on the INPS website or through a patronato, with a separate form.</p>
<h2>How much you get: what is left, with the cuts</h2>
<p>The advance is the total amount still due to you and not yet paid. It is not the first payment times the months left: NASpI falls each month from month ${h.num(h.P.naspi.riduzione_dal_mese)}, or from month ${h.num(h.P.naspi.riduzione_dal_mese_over)} if you are ${h.num(h.P.naspi.eta_over)} or older when you apply, and the remaining amount already includes those cuts, explained on the page about the ${h.a('riduzione-naspi', 'monthly reduction')}. Take average pay of ${h.eur(ESEMPIO.media)}, ${h.num(ESEMPIO.settimane)} weeks of contributions and age ${h.num(ESEMPIO.eta)}. NASpI starts at ${h.eur(s.importo, 2)} a month and lasts ${h.num(s.durata.giorni)} days, ${h.eur(s.totale, 2)} in all. If after ${h.num(ESEMPIO.ricevuti)} payments you start the business on ${h.date(ESEMPIO.inizio)}, ${h.num(a.mesiResidui)} monthly periods remain, worth ${h.eur(a.residuo, 2)}.</p>
<!--mini:anticipo-->
<h2>Two instalments for claims from 2026</h2>
<p>Until 2025 the advance came in a single transfer. The ${h.src('l199', '2026 budget law')} added paragraph 3-bis to article 8 to split it in two, and ${h.src('mess1215', 'INPS message 1215 of 2026')} applies it to claims made from ${h.date(AN.due_rate_dal)}. In the example the first instalment, ${h.pct(AN.prima_quota, 0)} of the remainder, is ${h.eur(a.prima, 2)} and is paid once the claim is accepted. The second, ${h.eur(a.seconda, 2)}, is due at the end of the period NASpI would have covered and in any case within ${h.num(AN.seconda_entro_mesi)} months of the claim: here the earlier date is ${h.date(a.secondaEntro ?? ESEMPIO.inizio)}. As the ${h.src('newsAnticipo', 'INPS news item on the new rules')} sums up, the second instalment is paid only if you have not started employee work and have not begun drawing a direct pension in the meantime; the ordinary disability allowance does not stop it.</p>
${h.table(
  ['Item', 'Example'],
  [
    ['First NASpI payment', h.eur(s.importo, 2)],
    ['Payments already received', h.num(ESEMPIO.ricevuti)],
    ['Amount advanced', h.eur(a.residuo, 2)],
    [`First instalment (${h.pct(AN.prima_quota, 0)})`, h.eur(a.prima, 2)],
    [`Second instalment (${h.pct(AN.seconda_quota, 0)})`, h.eur(a.seconda, 2)],
    ['Claim deadline', h.date(a.scadenzaDomanda)],
  ],
  'NASpI advance, example worked out with the site’s engine',
  ['l', 'r'],
)}
<h2>The ${h.num(AN.domanda_giorni)}-day deadline</h2>
<p>The advance must be claimed within ${h.num(AN.domanda_giorni)} days of starting the self-employed work or business, or of signing up for the cooperative share. In the example the activity starts on ${h.date(ESEMPIO.inizio)} and the deadline falls on ${h.date(a.scadenzaDomanda)}. The window is short and INPS enforces it strictly: a late claim is turned down, leaving only reduced monthly NASpI, with the expected-income notice described on the page about ${h.a('naspi-partita-iva', 'NASpI and self-employment')}. The start date that counts is the one on record: opening the VAT number, registering with the chamber of commerce, or the cooperative’s resolution admitting you.</p>
<h2>What you give up, and when you repay</h2>
<p>The advance ends your NASpI: from then on no notional pension contributions build up for the months paid in advance. The sum is taxed separately, so it is not added to your other income for the year in your tax return. The heaviest condition is repayment: if before the end of the period covered by the advance you start a job as an employee, you must return everything you received, unless the employer is the cooperative whose share you bought. In ruling 90 of 2024 the Constitutional Court softened this rule where the activity cannot continue because of a later cause the worker is not responsible for. If your project needs a trial period, first look at ${h.a('naspi-e-lavoro', 'part-time work while on NASpI')} or at the ${h.a('durata-naspi', 'duration')} you have left. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
