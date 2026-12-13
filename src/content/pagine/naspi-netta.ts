import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

/** NASpI che inizia il 1° gennaio e dura 52 settimane: tutta nello stesso anno solare, IRPEF di un solo anno. */
const DEC = '2026-01-01';
const SETT = 104;
const MEDIE = [1100, 1500, 1800, 2200, 2800, 3500];
const caso = (h: Helpers, media: number) => h.M.completa(media, SETT, 40, DEC);

const tabella = (h: Helpers, it: boolean) => h.table(
  it ? ['Retribuzione media', 'Lordo primo mese', 'IRPEF primo mese', 'Netto primo mese', 'Netto in un anno'] : ['Average pay', 'Gross month one', 'IRPEF month one', 'Net month one', 'Net over a year'],
  MEDIE.map((m) => { const s = caso(h, m); const n = s.net.mesi[0]; return [h.eur(m), h.eur(n.lordo, 2), h.eur(n.irpef, 2), h.eur(n.netto, 2), h.eur(s.net.totaleNetto)]; }),
  it ? `NASpI dal ${h.date(DEC)} per ${h.num(SETT)} settimane di contributi, età 40 anni, nessun altro reddito nell’anno. Addizionali escluse.` : `NASpI from ${h.date(DEC)} with ${h.num(SETT)} weeks of contributions, age 40, no other income in the year. Local surtaxes excluded.`,
  ['l', 'r', 'r', 'r', 'r'],
);

export default defineGuide({
  id: 'naspi-netta',
  group: 'importo',
  order: 1,
  tool: 'sim',
  outil: { vista: 'netto' },
  related: ['massimale-naspi', 'pagamento-naspi', 'riduzione-naspi', 'naspi-2026', 'naspi-e-lavoro'],
  sources: ['tuir', 'l199', 'l207', 'mess2829', 'mess3649', 'dl3', 'circ4'],
  it: {
    slug: 'naspi-netta',
    nav: 'NASpI netta',
    card: 'Dal lordo al netto: IRPEF 2026, detrazione per lavoro dipendente e taglio del cuneo applicati mese per mese.',
    title: 'NASpI netta 2026: dal lordo al netto con IRPEF e detrazioni',
    description: 'NASpI netta nel 2026: IRPEF a scaglioni, detrazione per lavoro dipendente e taglio del cuneo applicati all’indennità mese per mese. Calcola il tuo netto ora.',
    h1: 'NASpI netta: quanto resta in tasca dopo l’IRPEF',
    intro: 'L’importo che l’INPS comunica è lordo. Inserisci lo stipendio e le settimane di contributi: il simulatore calcola la NASpI di ogni mese e toglie l’IRPEF 2026 anno per anno, con le detrazioni che la legge riconosce a chi riceve un’indennità al posto dello stipendio.',
    resume: (h) => `La NASpI è un reddito tassato come quello di lavoro dipendente, perché sostituisce lo stipendio perduto: lo stabilisce l’articolo 6 del testo unico delle imposte sui redditi. L’INPS fa da sostituto d’imposta e trattiene ogni mese l’IRPEF con gli scaglioni del 2026, cioè ${h.pct(h.P.irpef.scaglioni[0].aliquota, 0)} fino a ${h.eur(h.P.irpef.scaglioni[0].fino_a ?? 0)}, ${h.pct(h.P.irpef.scaglioni[1].aliquota, 0)} fino a ${h.eur(h.P.irpef.scaglioni[1].fino_a ?? 0)} e ${h.pct(h.P.irpef.scaglioni[2].aliquota, 0)} oltre. Sull’imposta si applica la detrazione per lavoro dipendente, rapportata ai giorni di indennità nell’anno, e un messaggio dell’INPS di settembre 2026 ha chiarito che anche il taglio del cuneo fiscale vale per le prestazioni che sostituiscono la retribuzione. Non ci sono contributi a carico del disoccupato: quelli per la pensione sono figurativi e li accredita l’INPS. Con un’indennità bassa e pochi mesi nell’anno l’IRPEF può essere quasi nulla; con un’indennità vicina al massimo il prelievo resta comunque contenuto, perché il reddito annuo della sola NASpI difficilmente supera il primo scaglione. Le addizionali regionale e comunale non sono incluse nella stima.`,
    faqs: (h) => [
      { q: 'Perché la mia NASpI netta cambia da un mese all’altro?', a: `Per due motivi. Dal ${h.num(h.P.naspi.riduzione_dal_mese)}° mese il lordo scende del ${h.pct(h.P.naspi.riduzione_mensile, 0)} ogni mese, e con lui la trattenuta. Inoltre l’INPS ricalcola le detrazioni sul reddito dell’anno: a gennaio riparte da zero, e un mese con più giorni o con arretrati può avere una ritenuta diversa dagli altri.` },
      { q: 'Devo fare il 730 se ho preso la NASpI?', a: 'Se nell’anno hai avuto solo la NASpI, di norma no: l’INPS ha già applicato l’imposta e ti rilascia la Certificazione Unica. Se hai avuto anche uno stipendio, le detrazioni sono state contate due volte o gli scaglioni non sono stati sommati, e con la dichiarazione dei redditi può esserci un conguaglio a debito o a credito.' },
      { q: 'Le detrazioni per i familiari a carico si applicano sulla NASpI?', a: 'Sì, se le chiedi. Nella domanda di NASpI c’è la sezione delle detrazioni: si indicano il diritto alla detrazione per lavoro dipendente e gli eventuali familiari a carico. Il nostro calcolo considera solo la detrazione per lavoro, quindi chi ha familiari a carico avrà un netto un po’ più alto.' },
      { q: 'Il trattamento integrativo arriva anche a chi prende la NASpI?', a: `Spetta se il reddito dell’anno non supera ${h.eur(h.P.irpef.trattamento_integrativo.soglia_piena)} e l’imposta lorda supera la detrazione, nella misura dei giorni coperti. Il simulatore lo mostra a parte, insieme alla somma non imponibile del cuneo, perché il modo e il mese in cui l’INPS li paga possono variare: considerali una stima, non un importo garantito.` },
    ],
    body: (h) => {
      const s = caso(h, 1800);
      const a = s.net.anni[0];
      const m1 = s.net.mesi[0];
      return `<h2>Il percorso dal lordo al netto</h2>
<p>Il calcolo parte dall’importo lordo del primo mese, che dipende dalla retribuzione media degli ultimi quattro anni: ${h.pct(h.P.naspi.quota_base, 0)} fino a ${h.eur(h.P.naspi.retribuzione_riferimento, 2)}, più ${h.pct(h.P.naspi.quota_eccedenza, 0)} della parte che supera quella soglia, senza andare oltre ${h.eur(h.P.naspi.importo_massimo, 2)}, come fissa la ${h.src('circ4', 'circolare INPS n. 4 del 2026')}. Su quel lordo non si pagano contributi. Si somma invece il lordo di tutti i mesi che cadono nello stesso anno solare, si applica l’imposta a scaglioni e si tolgono le detrazioni. L’imposta che resta viene ripartita sui mesi in proporzione al lordo di ciascuno. Se la NASpI scavalca il 31 dicembre, il calcolo si fa due volte, una per anno, perché ogni anno ha le sue detrazioni.</p>
<h2>Un esempio con ${h.eur(1800)} di stipendio medio</h2>
<p>Chi aveva una retribuzione media di ${h.eur(1800)} al mese e ${h.num(SETT)} settimane di contributi riceve ${h.eur(s.importo, 2)} lordi il primo mese. Se la NASpI comincia il ${h.date(DEC)}, l’anno porta ${h.eur(a.reddito, 2)} di indennità per ${h.num(a.giorni)} giorni. L’imposta lorda è di ${h.eur(a.lorda, 2)}, la detrazione per lavoro dipendente ne toglie ${h.eur(a.detrazione, 2)} e restano ${h.eur(a.netta, 2)} di IRPEF sull’intero periodo. Il primo mese l’INPS trattiene così ${h.eur(m1.irpef, 2)} e accredita ${h.eur(m1.netto, 2)}. A parte, con queste cifre, maturano ${h.eur(a.integrativo, 2)} di trattamento integrativo e ${h.eur(a.sommaNonImponibile, 2)} di somma non imponibile del cuneo, che non abbiamo aggiunto al netto mensile.</p>
<!--mini:netto-->
<h2>Il netto per livelli di stipendio</h2>
<p>La tabella ripete il calcolo per stipendi diversi, con la stessa durata e una NASpI che resta tutta nello stesso anno. Si vede che il prelievo cresce più in fretta del lordo: tra i livelli più bassi la detrazione assorbe quasi tutta l’imposta, mentre vicino al massimo la detrazione si riduce e la ritenuta pesa di più. Oltre la soglia del massimale il lordo non sale più, e con lui si ferma anche il netto: lo spieghiamo nella pagina sul ${h.a('massimale-naspi', 'massimale NASpI')}.</p>
${tabella(h, true)}
<h2>Cuneo fiscale e trattamento integrativo</h2>
<p>La ${h.src('l207', 'legge di bilancio 2025')} ha sostituito il vecchio esonero contributivo con due misure fiscali: una somma che non entra nel reddito per chi resta sotto ${h.eur(h.P.irpef.cuneo.somma_soglia)} l’anno e un’ulteriore detrazione di ${h.eur(h.P.irpef.cuneo.detrazione_importo)} per i redditi tra ${h.eur(h.P.irpef.cuneo.detrazione_da)} e ${h.eur(h.P.irpef.cuneo.detrazione_fino)}, che si riduce verso il limite alto. Il ${h.src('mess2829', 'messaggio INPS n. 2829 del 2026')} conferma che valgono anche per le indennità che sostituiscono lo stipendio, come la NASpI. La somma arriva in automatico, con un accredito separato: da novembre 2026 con gli arretrati dell’anno, poi in undici rate da febbraio (${h.src('mess3649', 'messaggio n. 3649 del 2026')}). Il trattamento integrativo del ${h.src('dl3', 'decreto-legge n. 3 del 2020')} si aggiunge per i redditi più bassi. Per la ${h.src('l199', 'legge di bilancio 2026')}, che ha abbassato l’aliquota del secondo scaglione, la NASpI cambia poco: pochi disoccupati superano quella soglia con la sola indennità.</p>
<h2>Che cosa resta fuori dalla stima</h2>
<p>Restano fuori le addizionali regionale e comunale, che dipendono da dove abiti, le detrazioni per familiari a carico e gli altri redditi dell’anno. Se nello stesso anno hai lavorato, lo stipendio e la NASpI si sommano nella dichiarazione e il conguaglio può cambiare il conto. Per sapere quanto e quando arriva ogni accredito vedi la pagina sul ${h.a('pagamento-naspi', 'pagamento della NASpI')}; per capire perché il lordo scende dopo i primi mesi, quella sulla ${h.a('riduzione-naspi', 'riduzione mensile')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'net-naspi',
    nav: 'Net NASpI',
    card: 'From gross to net: 2026 IRPEF, the employment tax credit and the tax-wedge cut, month by month.',
    title: 'Net NASpI 2026: take-home unemployment pay in Italy',
    description: 'Net NASpI in Italy for 2026: IRPEF bands, the employment tax credit and the tax-wedge cut applied to the benefit month by month. Work out your take-home figure.',
    h1: 'Net NASpI: what you actually receive after tax',
    intro: 'The figure INPS quotes is gross. Enter your pay and your weeks of contributions: the simulator works out every month of NASpI and takes off 2026 income tax year by year, with the credits the law gives to people paid a benefit in place of wages.',
    resume: (h) => `In Italy NASpI is taxed like employment income, because it replaces the wages you lost; article 6 of the income tax code (TUIR) says so. INPS, the national social security institute, acts as withholding agent and deducts IRPEF, the national income tax, every month using the 2026 bands: ${h.pct(h.P.irpef.scaglioni[0].aliquota, 0)} up to ${h.eur(h.P.irpef.scaglioni[0].fino_a ?? 0)}, ${h.pct(h.P.irpef.scaglioni[1].aliquota, 0)} up to ${h.eur(h.P.irpef.scaglioni[1].fino_a ?? 0)} and ${h.pct(h.P.irpef.scaglioni[2].aliquota, 0)} above. The employment tax credit is then subtracted, scaled to the days of benefit in the year, and an INPS notice of September 2026 confirmed that the tax-wedge cut also covers benefits paid instead of wages. You pay no social security contributions on NASpI: pension contributions are notional and credited by INPS itself. With a small benefit and few months in the year the tax can be close to zero; even near the maximum it stays modest, because a year of NASpI alone rarely goes beyond the first band. Regional and municipal surtaxes are not included in the estimate.`,
    faqs: (h) => [
      { q: 'Why does my net NASpI change from one payment to the next?', a: `Two reasons. From month ${h.num(h.P.naspi.riduzione_dal_mese)} the gross amount falls by ${h.pct(h.P.naspi.riduzione_mensile, 0)} a month, and the tax with it. INPS also recalculates the credits on the income of the year: in January it starts again from zero, and a payment covering more days or including arrears can carry a different deduction.` },
      { q: 'Do I need to file a tax return after a year on NASpI?', a: 'If NASpI was your only income, usually not: INPS has already applied the tax and sends you the Certificazione Unica, the annual income statement. If you also had wages, credits may have been counted twice or the bands not combined, and the 730 return can produce a balance to pay or a refund.' },
      { q: 'Can I get credits for a dependent spouse or children on NASpI?', a: 'Yes, if you ask for them. The NASpI application has a section on tax credits where you state your right to the employment credit and list any dependants. Our figures only include the employment credit, so with dependants your net amount will be slightly higher.' },
      { q: 'Is the trattamento integrativo top-up paid on NASpI as well?', a: `The top-up, called trattamento integrativo, is due if income for the year is no more than ${h.eur(h.P.irpef.trattamento_integrativo.soglia_piena)} and the gross tax exceeds the credit, in proportion to the days covered. The simulator shows it apart, together with the tax-free tax-wedge amount, because how and when INPS pays them can vary: treat both as an estimate, not a promise.` },
    ],
    body: (h) => {
      const s = caso(h, 1800);
      const a = s.net.anni[0];
      const m1 = s.net.mesi[0];
      return `<h2>From gross to net, step by step</h2>
<p>The starting point is the gross amount for the first month, set by your average pay over the last four years: ${h.pct(h.P.naspi.quota_base, 0)} up to ${h.eur(h.P.naspi.retribuzione_riferimento, 2)}, plus ${h.pct(h.P.naspi.quota_eccedenza, 0)} of anything above that threshold, never more than ${h.eur(h.P.naspi.importo_massimo, 2)}, the figure published in ${h.src('circ4', 'INPS circular 4 of 2026')}. No contributions come off that gross amount. Instead, the gross pay of every month falling in the same calendar year is added up, the banded tax is applied and the credits are subtracted. Whatever tax is left is spread across the months in proportion to each month’s gross. If your NASpI runs past 31 December, this is done twice, one year at a time, because each year has its own credits.</p>
<h2>A worked case: average pay of ${h.eur(1800)}</h2>
<p>Someone whose average pay was ${h.eur(1800)} a month, with ${h.num(SETT)} weeks of contributions, gets ${h.eur(s.importo, 2)} gross in month one. Starting on ${h.date(DEC)}, the year brings ${h.eur(a.reddito, 2)} of benefit over ${h.num(a.giorni)} days. Gross tax comes to ${h.eur(a.lorda, 2)}, the employment credit removes ${h.eur(a.detrazione, 2)}, and ${h.eur(a.netta, 2)} of IRPEF is left for the whole period. So in the first month INPS keeps ${h.eur(m1.irpef, 2)} and pays ${h.eur(m1.netto, 2)} into your account. On top of that, with these figures, ${h.eur(a.integrativo, 2)} of top-up and ${h.eur(a.sommaNonImponibile, 2)} of tax-free tax-wedge amount build up; we have left both out of the monthly net.</p>
<!--mini:netto-->
<h2>Net amounts at different pay levels</h2>
<p>The table repeats the sum for several pay levels, same duration, with the whole benefit inside one calendar year. Tax grows faster than the gross: at the lower levels the credit wipes out nearly all of it, while near the cap the credit shrinks and the deduction bites harder. Past the cap, gross NASpI stops rising and so does the net; the page on the ${h.a('massimale-naspi', 'NASpI maximum')} explains why.</p>
${tabella(h, false)}
<h2>The tax-wedge cut and the top-up</h2>
<p>The ${h.src('l207', '2025 budget law')} replaced the old cut in employee contributions with two tax measures: an amount left out of taxable income for people under ${h.eur(h.P.irpef.cuneo.somma_soglia)} a year, and an extra credit of ${h.eur(h.P.irpef.cuneo.detrazione_importo)} for incomes between ${h.eur(h.P.irpef.cuneo.detrazione_da)} and ${h.eur(h.P.irpef.cuneo.detrazione_fino)}, tapering towards the upper end. ${h.src('mess2829', 'INPS notice 2829 of 2026')} confirms that both apply to benefits replacing wages, NASpI included. The sum is paid automatically, separately from NASpI: from November 2026 with arrears for the year, then in eleven instalments from February (${h.src('mess3649', 'message 3649 of 2026')}). The top-up created by ${h.src('dl3', 'Decree-Law 3 of 2020')} comes on top for the lowest incomes. The ${h.src('l199', '2026 budget law')}, which lowered the rate of the second band, changes little here: few people go past that threshold on the benefit alone.</p>
<h2>What the estimate leaves out</h2>
<p>We leave out regional and municipal surtaxes, which depend on where you live, credits for dependants and any other income in the year. If you also worked that year, wages and NASpI are added together in the return and the final balance may differ. To see how much arrives and when, read the page on ${h.a('pagamento-naspi', 'NASpI payments')}; to see why the gross falls after the first months, the one on the ${h.a('riduzione-naspi', 'monthly reduction')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
