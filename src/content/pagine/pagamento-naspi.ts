import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const FINE = '2026-03-13';
const DOMANDA = '2026-03-17';
const TARDI = '2026-04-10';
const MEDIA = 1800;
const SETT = 60;

const caso = (h: Helpers, dom = DOMANDA) => {
  const d = h.M.decorrenza(FINE, dom, 'licenziamento');
  const s = h.M.simula({ media: MEDIA, settimane: SETT, eta: 35, decorrenza: d.decorrenza ?? FINE });
  return { d, s, n: h.M.netto(s.mesi) };
};

const tabella = (h: Helpers, it: boolean) => {
  const { s, n } = caso(h);
  return h.table(
    it ? ['Mese', 'Dal', 'Al', 'Giorni', 'Lordo', 'Netto stimato'] : ['Month', 'From', 'To', 'Days', 'Gross', 'Estimated net'],
    n.mesi.map((m) => [h.num(m.k), h.date(m.dal), h.date(m.al), h.num(m.giorni), h.eur(m.lordo, 2), h.eur(m.netto, 2)]),
    it ? `Licenziamento con ultimo giorno il ${h.date(FINE)}, domanda il ${h.date(DOMANDA)}, retribuzione media ${h.eur(MEDIA)}, ${h.num(SETT)} settimane di contributi. Periodi di trenta giorni dalla decorrenza.` : `Dismissal with last day on ${h.date(FINE)}, claim on ${h.date(DOMANDA)}, average pay ${h.eur(MEDIA)}, ${h.num(SETT)} weeks of contributions. Thirty-day periods from the start date.`,
    ['r', 'l', 'l', 'r', 'r', 'r'],
  );
};

export default defineGuide({
  id: 'pagamento-naspi',
  group: 'importo',
  order: 5,
  tool: 'sim',
  outil: { vista: 'calendario' },
  related: ['domanda-naspi', 'naspi-netta', 'durata-naspi', 'riduzione-naspi', 'naspi-licenziamento'],
  sources: ['dlgs22', 'scheda', 'circ4'],
  it: {
    slug: 'pagamento-naspi',
    nav: 'Pagamento della NASpI',
    card: 'Da che giorno si conta, quando arriva il primo accredito, come si leggono i mesi a cavallo e che cosa può bloccare i pagamenti.',
    title: 'Pagamento NASpI 2026: calendario degli accrediti e importi',
    description: 'Pagamento NASpI nel 2026: da che giorno decorre, perché il primo accredito arriva dopo l’accoglimento della domanda e quanto vale ogni mese. Vedi il calendario.',
    h1: 'Pagamento NASpI: quando arriva e quanto vale ogni mese',
    intro: 'Inserisci l’ultimo giorno di lavoro, lo stipendio e le settimane: il calendario divide la NASpI in mesi dalla decorrenza e mostra per ognuno il lordo e il netto stimato, fino all’ultimo giorno pagato.',
    resume: (h) => {
      const { d, s } = caso(h);
      return `La NASpI è pagata dall’INPS una volta al mese, come stabilisce l’articolo 5 del decreto legislativo n. 22 del 2015. Il diritto decorre dall’${h.num(h.P.naspi.decorrenza_giorno)}° giorno dopo la fine del rapporto se la domanda è presentata entro quel giorno, altrimenti dal giorno successivo alla domanda; il termine ultimo per chiederla è di ${h.num(h.P.naspi.domanda_giorni)} giorni. Il primo accredito non arriva alla decorrenza ma dopo che l’INPS ha esaminato e accolto la domanda, e comprende tutti i giorni maturati da allora. In seguito i pagamenti seguono il ritmo mensile fino all’ultimo giorno di durata. Chi ha lavorato fino al ${h.date(FINE)} e presenta domanda il ${h.date(DOMANDA)} ha diritto alla NASpI dal ${d.decorrenza ? h.date(d.decorrenza) : '–'}; con una retribuzione media di ${h.eur(MEDIA)} e ${h.num(SETT)} settimane l’ultimo giorno pagato è il ${s.fine ? h.date(s.fine) : '–'}. I soldi arrivano sul conto, sul libretto o sulla carta con IBAN indicati nella domanda, intestati o cointestati a chi riceve l’indennità. Il primo e l’ultimo accredito possono coprire meno giorni degli altri.`;
    },
    faqs: (h) => [
      { q: 'La domanda è accolta ma non vedo ancora soldi: è normale?', a: 'Tra l’accoglimento e l’accredito passa di solito qualche giorno, il tempo che l’INPS disponga il pagamento e che la banca lo registri. Lo stato della pratica e i pagamenti disposti si vedono nell’area riservata MyINPS. Se dopo settimane non compare nulla, controlla l’IBAN e il patto di servizio, poi rivolgiti alla sede o a un patronato.' },
      { q: 'Posso cambiare l’IBAN su cui ricevo la NASpI?', a: 'Sì, con il servizio online dell’INPS per la variazione delle modalità di pagamento, oppure tramite patronato. Il conto deve essere intestato o cointestato a te. Il cambio vale dai pagamenti successivi alla variazione, non per quelli già disposti: conviene farlo prima della fine del mese.' },
      { q: 'Se faccio domanda tardi perdo dei soldi?', a: `Se la presenti dopo l’${h.num(h.P.naspi.decorrenza_giorno)}° giorno ma entro ${h.num(h.P.naspi.domanda_giorni)}, la NASpI parte dal giorno dopo la domanda: per i giorni tra l’${h.num(h.P.naspi.decorrenza_giorno)}° e la domanda non ricevi indennità. Oltre i ${h.num(h.P.naspi.domanda_giorni)} giorni la domanda è respinta e il diritto si perde.` },
    ],
    body: (h) => {
      const { d, s } = caso(h);
      const late = caso(h, TARDI);
      return `<h2>Da quale giorno si conta la NASpI</h2>
<p>Il calendario dei pagamenti parte dalla decorrenza, fissata dall’${h.src('dlgs22', 'articolo 6 del d.lgs. n. 22 del 2015')}. Se la domanda arriva entro l’${h.num(h.P.naspi.decorrenza_giorno)}° giorno dalla fine del lavoro, la NASpI decorre da quell’${h.num(h.P.naspi.decorrenza_giorno)}° giorno. Se arriva dopo, decorre dal giorno successivo alla domanda. Nel nostro esempio l’ultimo giorno di lavoro è il ${h.date(FINE)} e la domanda è del ${h.date(DOMANDA)}: la decorrenza è il ${d.decorrenza ? h.date(d.decorrenza) : '–'}. Con la stessa fine del lavoro e una domanda il ${h.date(TARDI)}, la NASpI partirebbe il ${late.d.decorrenza ? h.date(late.d.decorrenza) : '–'}. Per il licenziamento per giusta causa la ${h.src('scheda', 'scheda INPS')} indica il ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)}° giorno: le date sono nella pagina sulla ${h.a('domanda-naspi', 'domanda NASpI')}.</p>
<h2>Il primo accredito</h2>
<p>La decorrenza non è il giorno in cui arrivano i soldi. L’INPS deve prima verificare i requisiti, i contributi e lo stato di disoccupazione, e i tempi di questa istruttoria variano da sede a sede. Quando la domanda è accolta, il primo pagamento comprende tutti i giorni dalla decorrenza: per questo il primo accredito è spesso più alto dei successivi. In seguito l’INPS paga ogni mese i giorni maturati. Non esiste una data fissa valida per tutti, e conviene diffidare di chi promette un giorno preciso: la data esatta si legge solo nella propria area MyINPS.</p>
<h2>Il calendario mese per mese</h2>
<p>La tabella divide la NASpI dell’esempio in periodi di trenta giorni dalla decorrenza, lo stesso ritmo con cui la legge conta i mesi di fruizione e la riduzione. I pagamenti dell’INPS seguono invece il mese del calendario, per cui un accredito può comprendere giorni di due periodi diversi, a volte uno pieno e uno già ridotto. L’ultimo periodo è più breve: copre solo i giorni rimasti fino al ${s.fine ? h.date(s.fine) : '–'}.</p>
${tabella(h, true)}
<p><a data-lien-outil href="/it/domanda-naspi/">Calcola il primo giorno di NASpI dalle tue date</a></p>
<h2>Netto e trattenute</h2>
<p>Ogni pagamento è già al netto dell’IRPEF, perché l’INPS fa da sostituto d’imposta. L’imposta si calcola sull’anno solare: i mesi che cadono a gennaio ripartono con detrazioni nuove, e il netto può cambiare anche se il lordo è lo stesso. Il dettaglio del calcolo è nella pagina sulla ${h.a('naspi-netta', 'NASpI netta')}; il calo del lordo dopo i primi mesi in quella sulla ${h.a('riduzione-naspi', `riduzione del ${h.pct(h.P.naspi.riduzione_mensile, 0)}`)}.</p>
<h2>Che cosa può bloccare i pagamenti</h2>
<p>I pagamenti si fermano o si sospendono se l’IBAN non è valido o non è intestato a chi riceve la NASpI, se si inizia un lavoro senza comunicarlo o se l’INPS chiede un documento che manca. Anche il patto di servizio va preso sul serio: va confermato con il centro per l’impiego entro ${h.num(h.P.naspi.patto_servizio_giorni)} giorni dalla domanda, e chi poi salta gli appuntamenti rischia riduzioni dell’indennità e, nei casi più gravi, la decadenza. Un contratto di lavoro dipendente può sospendere l’indennità: alla fine del contratto i pagamenti riprendono per i giorni rimasti, come spiega la pagina sulla ${h.a('durata-naspi', 'durata NASpI')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-payments',
    nav: 'NASpI payments',
    card: 'The day your benefit counts from, when the first payment lands, how split months work and what can hold payments up.',
    title: 'NASpI payments 2026: when it is paid and how much in Italy',
    description: 'NASpI payments in Italy for 2026: the day your benefit starts, why the first credit only comes once the claim is approved, and each month’s amount. See yours.',
    h1: 'NASpI payments: when the money arrives and how much',
    intro: 'Enter your last day of work, your pay and your weeks: the calendar splits NASpI into months from the start date and shows each one’s gross and estimated net, up to the last day paid.',
    resume: (h) => {
      const { d, s } = caso(h);
      return `INPS, Italy’s social security institute, pays NASpI once a month, as article 5 of Legislative Decree 22 of 2015 provides. The benefit runs from day ${h.num(h.P.naspi.decorrenza_giorno)} after the job ends if you apply by then, otherwise from the day after your claim; the final deadline to apply is ${h.num(h.P.naspi.domanda_giorni)} days. The first payment does not land on the start date but once INPS has checked and approved the claim, and it covers every day owed since then. After that, payments follow a monthly rhythm until the last day of the benefit. Someone who worked until ${h.date(FINE)} and applies on ${h.date(DOMANDA)} is entitled from ${d.decorrenza ? h.date(d.decorrenza) : '–'}; with average pay of ${h.eur(MEDIA)} and ${h.num(SETT)} weeks the last paid day is ${s.fine ? h.date(s.fine) : '–'}. The money goes to the bank account, postal savings book or IBAN card given in the claim, which must be in the claimant’s name, alone or jointly. The first and last payments can cover fewer days than the rest.`;
    },
    faqs: (h) => [
      { q: 'My claim was approved but no money has arrived: is that normal?', a: 'A few days usually pass between approval and the credit, while INPS issues the payment and the bank books it. You can follow the claim and every payment issued in your MyINPS personal area. If nothing shows after several weeks, check your IBAN and your service agreement, then contact the INPS office or a patronato, a free advice centre.' },
      { q: 'Can I change the account my NASpI is paid into?', a: 'Yes, through the INPS online service for changing payment details, or through a patronato. The account must be in your name, alone or jointly. The change applies from the payments issued after it, not to those already on their way.' },
      { q: 'Do I lose money if I apply late?', a: `If you apply after day ${h.num(h.P.naspi.decorrenza_giorno)} but within ${h.num(h.P.naspi.domanda_giorni)} days, NASpI starts the day after your claim: you receive nothing for the days between day ${h.num(h.P.naspi.decorrenza_giorno)} and your claim. Beyond ${h.num(h.P.naspi.domanda_giorni)} days the claim is rejected and the right is lost.` },
    ],
    body: (h) => {
      const { d, s } = caso(h);
      const late = caso(h, TARDI);
      return `<h2>The day NASpI counts from</h2>
<p>The payment calendar starts from the start date (decorrenza) set by ${h.src('dlgs22', 'article 6 of Legislative Decree 22 of 2015')}. If the claim is in by day ${h.num(h.P.naspi.decorrenza_giorno)} after the job ends, NASpI runs from that day. If it comes later, it runs from the day after the claim. In our example the last day of work is ${h.date(FINE)} and the claim goes in on ${h.date(DOMANDA)}: the start date is ${d.decorrenza ? h.date(d.decorrenza) : '–'}. With the same job end and a claim on ${h.date(TARDI)}, NASpI would begin on ${late.d.decorrenza ? h.date(late.d.decorrenza) : '–'}. For dismissal for just cause the ${h.src('scheda', 'INPS page')} gives day ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)}; the dates are on the page about the ${h.a('domanda-naspi', 'NASpI application')}.</p>
<h2>The first payment</h2>
<p>The start date is not the day the money arrives. INPS first has to check your conditions, your contributions and your unemployed status, and how long that takes varies between offices. Once the claim is approved, the first payment covers every day since the start date, which is why it is often larger than the ones that follow. After that, INPS pays the days owed each month. There is no fixed date that applies to everybody, so be wary of anyone promising a precise day: the actual date only shows in your own MyINPS area.</p>
<h2>The calendar, month by month</h2>
<p>The table splits the example claim into thirty-day periods from the start date, the same rhythm the law uses to count benefit months and the cut. INPS payments follow calendar months instead, so one payment can include days from two periods, sometimes one at the full rate and one already reduced. The last period is shorter: it only covers the days left until ${s.fine ? h.date(s.fine) : '–'}.</p>
${tabella(h, false)}
<p><a data-lien-outil href="/en/naspi-claim/">Work out the first day of NASpI from your dates</a></p>
<h2>Net pay and deductions</h2>
<p>Each payment already has IRPEF, the national income tax, taken off, because INPS acts as withholding agent. Tax is worked out on the calendar year: months falling in January start again with fresh credits, so the net can change even when the gross does not. The full sum is on the page about ${h.a('naspi-netta', 'net NASpI')}; the drop in gross after the first months on the one about the ${h.a('riduzione-naspi', `${h.pct(h.P.naspi.riduzione_mensile, 0)} monthly reduction`)}.</p>
<h2>What can hold payments up</h2>
<p>Payments stop or are put on hold if the IBAN is invalid or not in the claimant’s name, if you start work without reporting it, or if INPS asks for a missing document. Take the service agreement (patto di servizio) seriously too: it must be confirmed with the job centre within ${h.num(h.P.naspi.patto_servizio_giorni)} days of the claim, and missing appointments later can lead to cuts in the benefit and, in the worst cases, to losing it. An employee contract can suspend the benefit: when it ends, payments resume for the days left, as the page on ${h.a('durata-naspi', 'NASpI duration')} explains. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
