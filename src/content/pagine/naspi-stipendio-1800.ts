import { defineGuide } from '../../lib/guide-types';
import { sim, tabAnni, tabSettimane, DEC, S2, sMax } from '../../lib/stipendio';

/** Retribuzione media mensile della pagina. */
const R = 1800;
/** Storie contributive confrontate in tabella (settimane nei 4 anni). */
const STORIE = [26, 52, S2, 156];

export default defineGuide({
  id: 'naspi-stipendio-1800',
  group: 'stipendio',
  order: 3,
  tool: 'sim',
  outil: { vista: 'importo', defaultUnita: 'mese', defaultImporto: R },
  related: ['naspi-stipendio-1400', 'naspi-stipendio-2200', 'naspi-fine-contratto', 'naspi-netta', 'durata-naspi'],
  sources: ['dlgs22', 'circ4', 'tuir', 'l199', 'mess2829'],
  it: {
    slug: 'naspi-con-stipendio-di-1800-euro',
    nav: 'NASpI con 1.800 €',
    card: 'Operai e impiegati: la prima quota al 25%, l’IRPEF anno per anno e la differenza tra due e quattro anni di contributi.',
    title: 'NASpI con 1.800 euro di stipendio: importo e netto 2026',
    description: 'NASpI con 1.800 euro di retribuzione media: importo lordo con la quota al 25%, IRPEF e netto per anno, e durata con un contratto a termine di 2 o 4 anni.',
    h1: 'NASpI con uno stipendio di 1.800 euro al mese',
    intro: 'Milleottocento euro lordi di media sono uno stipendio comune per operai e impiegati con qualche anno di esperienza. Qui vedi come si compone la NASpI, quanto resta dopo l’IRPEF in ciascun anno e quanto pesa la lunghezza del contratto.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return `Con una retribuzione media mensile di ${h.eur(R)} la NASpI del primo mese è di ${h.eur(s.importo, 2)} lordi. Il conto ha due pezzi: il ${h.pct(N.quota_base, 0)} della soglia di ${h.eur(N.retribuzione_riferimento, 2)}, cioè ${h.eur(s.base, 2)}, più il ${h.pct(N.quota_eccedenza, 0)} dei ${h.eur(R - N.retribuzione_riferimento, 2)} che la superano, cioè ${h.eur(s.eccedenza, 2)}. In rapporto alla media fa il ${h.pct(s.importo / R, 1)}, già meno dei tre quarti. Con quattro anni pieni di contributi la NASpI dura ${h.num(s.durata.mesi, 1)} mesi e vale ${h.eur(s.totale)} lordi, con il taglio del ${h.pct(N.riduzione_mensile, 0)} al mese dal ${h.num(s.meseRiduzione)}° mese. Per un’indennità partita l’${h.date(DEC)} l’IRPEF stimata è di ${h.eur(s.net.anni[0].netta)} nel ${s.net.anni[0].anno} e di ${h.eur(s.net.anni[1].netta)} nel ${s.net.anni[1].anno}, per un netto totale di ${h.eur(s.net.totaleNetto)}. Chi ha lavorato con un contratto a termine di due anni ha lo stesso importo mensile ma metà della durata: ${h.num(sim(h, R, S2).durata.mesi, 1)} mesi.`;
    },
    faqs: (h) => {
      const s = sim(h, R);
      return [
        { q: 'Con 1.800 euro di media la NASpI conta gli straordinari?', a: `Sì, se sono stati pagati in busta e assoggettati a contributi. La media comprende tutto l’imponibile previdenziale: straordinari, tredicesima, quattordicesima, premi e indennità. Per questo la tua media può essere più alta dello stipendio base che leggi sul contratto. Non entrano invece il TFR e le somme esenti da contributi, come alcuni rimborsi spese. Su ${h.eur(R)} di media il primo mese vale ${h.eur(s.importo, 2)}.` },
        { q: 'Perché nel secondo anno l’IRPEF sulla NASpI scende così tanto?', a: `Perché l’imposta si calcola sull’anno solare. Nel primo anno cadono i mesi a importo pieno e il reddito è più alto; nel secondo l’indennità è già ridotta mese dopo mese, il reddito dell’anno scende mentre la detrazione per lavoro dipendente resta la stessa e copre quasi tutta l’imposta. La tabella per anno mostra le cifre: ${h.eur(s.net.anni[0].netta)} contro ${h.eur(s.net.anni[1].netta)}.` },
        { q: 'Se il contratto a termine viene rinnovato, le settimane si sommano?', a: `Sì. Per la NASpI contano tutte le settimane di contributi dei quattro anni prima della disoccupazione, anche di contratti diversi e di datori diversi, purché non abbiano già dato una disoccupazione. Più rinnovi significano più settimane e quindi una durata più lunga, fino al limite di ${h.num(sMax(h))} settimane.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, a = s.net.anni;
      return `<h2>NASpI con 1.800 euro di stipendio: come si compone l’importo</h2>
<p>Con ${h.eur(R)} di media passi la soglia di ${h.eur(N.retribuzione_riferimento, 2)} fissata dalla ${h.src('circ4', 'circolare INPS n. 4 del 2026')}, e la NASpI comincia a usare la seconda tariffa prevista dall’${h.src('dlgs22', 'articolo 4 del d.lgs. n. 22 del 2015')}. I primi ${h.eur(N.retribuzione_riferimento, 2)} valgono il ${h.pct(N.quota_base, 0)}, cioè ${h.eur(s.base, 2)}; i ${h.eur(R - N.retribuzione_riferimento, 2)} che restano valgono il ${h.pct(N.quota_eccedenza, 0)}, cioè ${h.eur(s.eccedenza, 2)}. Il totale, ${h.eur(s.importo, 2)}, è ancora lontano dall’importo massimo di ${h.eur(N.importo_massimo, 2)}. Per capire il peso della seconda tariffa basta un confronto: se tutta la media fosse pagata al ${h.pct(N.quota_base, 0)} la NASpI sarebbe di ${h.eur(R * N.quota_base, 2)}; la regola ne toglie ${h.eur(R * N.quota_base - s.importo, 2)} al mese.</p>
<h2>IRPEF e netto anno per anno</h2>
<p>La NASpI è tassata come uno stipendio, ma per anno solare. Se l’indennità parte l’${h.date(DEC)}, il ${a[0].anno} raccoglie quasi un anno di pagamenti, compresi tutti i mesi a importo pieno, e il ${a[1].anno} i mesi già ridotti. Su ogni anno si applicano gli scaglioni IRPEF, con l’aliquota del secondo scaglione portata dalla ${h.src('l199', 'legge di bilancio 2026')}, e la detrazione per lavoro dipendente del ${h.src('tuir', 'TUIR')} rapportata ai giorni. Il ${h.src('mess2829', 'messaggio INPS n. 2829 del 2026')} conferma che anche sulle prestazioni come la NASpI valgono le misure del cuneo fiscale. Il risultato è una tassazione bassa: nel ${a[0].anno} l’IRPEF stimata è il ${h.pct(a[0].netta / a[0].reddito, 1)} dell’indennità, nel ${a[1].anno} il ${h.pct(a[1].netta / a[1].reddito, 1)}. Trattamento integrativo e somma non imponibile sono indicati a parte, perché non fanno parte della rata mensile; il dettaglio è nella pagina sul ${h.a('naspi-netta', 'netto della NASpI')}. Le addizionali regionali e comunali non sono comprese.</p>
${tabAnni(h, R, undefined, undefined, 'NASpI con ' + h.eur(R) + ' di media: IRPEF e netto per anno solare')}
<h2>Contratto a termine: due anni contro quattro</h2>
<p>Lo stesso stipendio non dà la stessa NASpI a chi ha una storia contributiva diversa. L’importo mensile dipende dalla media e resta ${h.eur(s.importo, 2)}; la durata invece è la metà delle settimane di contributi dei quattro anni. Con quattro anni pieni arrivi a ${h.num(s.durata.mesi, 1)} mesi, con un contratto a termine di due anni ti fermi a ${h.num(sim(h, R, S2).durata.mesi, 1)} mesi e con sei mesi di lavoro a ${h.num(sim(h, R, 26).durata.mesi, 1)}. Chi esce da un contratto breve prende quindi solo i mesi a importo pieno, prima che scatti la riduzione. La tabella mette a confronto le storie più comuni; la pagina sulla ${h.a('naspi-fine-contratto', 'NASpI a fine contratto')} spiega i casi della scadenza e del mancato rinnovo, quella sulla ${h.a('durata-naspi', 'durata')} come si contano le settimane.</p>
${tabSettimane(h, R, [...STORIE, sMax(h)], undefined, 'Durata e totale della NASpI con ' + h.eur(R) + ' di media, per settimane di contributi')}
<h2>Rispetto alle altre medie</h2>
<p>Con ${h.eur(1400)} di media saresti ancora interamente al ${h.pct(N.quota_base, 0)}, come mostra la pagina sulla ${h.a('naspi-stipendio-1400', 'NASpI con 1.400 euro')}; con ${h.eur(2200)} la quota al ${h.pct(N.quota_eccedenza, 0)} pesa di più e la distanza dallo stipendio si allarga, come si vede nella pagina sulla ${h.a('naspi-stipendio-2200', 'NASpI con 2.200 euro')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-on-1800-euro-monthly-pay',
    nav: 'NASpI on €1,800',
    card: 'Factory and office workers: the first slice at 25%, IRPEF year by year and two versus four years of contributions.',
    title: 'NASpI on €1,800 monthly pay: gross and net amount 2026',
    description: 'NASpI on an average pay of €1,800: gross amount with the 25% slice, IRPEF and net pay by year, and the duration after a fixed-term contract of 2 or 4 years.',
    h1: 'NASpI on a pay of €1,800 a month',
    intro: 'An average of €1,800 gross is a common wage for factory and office workers with some years behind them. Here you can see how NASpI is built, what is left after IRPEF in each year and how much the length of the contract matters.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return `With an average monthly pay of ${h.eur(R)}, the first month of NASpI is ${h.eur(s.importo, 2)} gross. The sum has two parts: ${h.pct(N.quota_base, 0)} of the ${h.eur(N.retribuzione_riferimento, 2)} threshold, which is ${h.eur(s.base, 2)}, plus ${h.pct(N.quota_eccedenza, 0)} of the ${h.eur(R - N.retribuzione_riferimento, 2)} above it, which is ${h.eur(s.eccedenza, 2)}. As a share of the average that is ${h.pct(s.importo / R, 1)}, already below three quarters. With four full years of contributions NASpI lasts ${h.num(s.durata.mesi, 1)} months and adds up to ${h.eur(s.totale)} gross, with a cut of ${h.pct(N.riduzione_mensile, 0)} a month from month ${h.num(s.meseRiduzione)}. For a benefit starting on ${h.date(DEC)}, estimated IRPEF is ${h.eur(s.net.anni[0].netta)} in ${s.net.anni[0].anno} and ${h.eur(s.net.anni[1].netta)} in ${s.net.anni[1].anno}, for a total net of ${h.eur(s.net.totaleNetto)}. Someone coming off a two-year fixed-term contract gets the same monthly amount but only half the duration: ${h.num(sim(h, R, S2).durata.mesi, 1)} months.`;
    },
    faqs: (h) => {
      const s = sim(h, R);
      return [
        { q: 'On a €1,800 average, does NASpI count overtime?', a: `Yes, if it was paid through the payslip and subject to contributions. The average includes all pensionable pay: overtime, thirteenth and fourteenth month, bonuses and allowances. That is why your average can be higher than the basic wage in your contract. Severance pay (TFR) and sums exempt from contributions, such as some expense refunds, are left out. On an average of ${h.eur(R)} the first month is ${h.eur(s.importo, 2)}.` },
        { q: 'Why does IRPEF on NASpI fall so much in the second year?', a: `Because tax is worked out on the calendar year. The first year holds the months at the full amount and the income is higher; in the second the benefit is already lower month after month, the income for the year drops while the employment tax credit stays the same and covers almost all the tax. The table by year gives the figures: ${h.eur(s.net.anni[0].netta)} against ${h.eur(s.net.anni[1].netta)}.` },
        { q: 'If my fixed-term contract is renewed, do the weeks add up?', a: `Yes. NASpI counts every week of contributions in the four years before unemployment, from different contracts and different employers too, as long as they have not already paid an unemployment benefit. More renewals mean more weeks and so a longer duration, up to the limit of ${h.num(sMax(h))} weeks.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, a = s.net.anni;
      return `<h2>NASpI on €1,800 monthly pay: how the amount is built</h2>
<p>On an average of ${h.eur(R)} you pass the ${h.eur(N.retribuzione_riferimento, 2)} threshold set by ${h.src('circ4', 'INPS circular 4 of 2026')}, and NASpI starts using the second rate laid down in ${h.src('dlgs22', 'article 4 of Legislative Decree 22 of 2015')}. The first ${h.eur(N.retribuzione_riferimento, 2)} are worth ${h.pct(N.quota_base, 0)}, which is ${h.eur(s.base, 2)}; the remaining ${h.eur(R - N.retribuzione_riferimento, 2)} are worth ${h.pct(N.quota_eccedenza, 0)}, which is ${h.eur(s.eccedenza, 2)}. The total, ${h.eur(s.importo, 2)}, is still well below the ${h.eur(N.importo_massimo, 2)} maximum. A quick comparison shows what the second rate does: if the whole average were paid at ${h.pct(N.quota_base, 0)}, NASpI would be ${h.eur(R * N.quota_base, 2)}; the rule takes away ${h.eur(R * N.quota_base - s.importo, 2)} a month.</p>
<h2>IRPEF and net pay year by year</h2>
<p>NASpI is taxed like a salary, but by calendar year. If the benefit starts on ${h.date(DEC)}, ${a[0].anno} holds almost a year of payments, all the months at the full amount included, and ${a[1].anno} the months already reduced. Each year gets the IRPEF bands, with the second-band rate set by the ${h.src('l199', '2026 budget law')}, and the employment tax credit of the ${h.src('tuir', 'TUIR')} scaled to the days. ${h.src('mess2829', 'INPS message 2829 of 2026')} confirms that the tax-wedge measures apply to benefits such as NASpI too. The result is light taxation: in ${a[0].anno} estimated IRPEF is ${h.pct(a[0].netta / a[0].reddito, 1)} of the benefit, in ${a[1].anno} ${h.pct(a[1].netta / a[1].reddito, 1)}. The trattamento integrativo and the tax-free sum are shown separately, because they are not part of the monthly payment; the details are on the page about ${h.a('naspi-netta', 'net NASpI')}. Regional and municipal surcharges are not included.</p>
${tabAnni(h, R, undefined, undefined, 'NASpI on an average of ' + h.eur(R) + ': IRPEF and net pay by calendar year')}
<h2>Fixed-term contract: two years against four</h2>
<p>The same wage does not give the same NASpI to people with different contribution records. The monthly amount depends on the average and stays at ${h.eur(s.importo, 2)}; the duration is half the weeks of contributions in the four years. Four full years take you to ${h.num(s.durata.mesi, 1)} months, a two-year fixed-term contract stops at ${h.num(sim(h, R, S2).durata.mesi, 1)} months and six months of work at ${h.num(sim(h, R, 26).durata.mesi, 1)}. Someone leaving a short contract therefore gets only the months at the full amount, before the reduction starts. The table compares the most common records; the page on ${h.a('naspi-fine-contratto', 'NASpI at the end of a contract')} covers expiry and non-renewal, and the one on ${h.a('durata-naspi', 'duration')} how the weeks are counted.</p>
${tabSettimane(h, R, [...STORIE, sMax(h)], undefined, 'Duration and total NASpI on an average of ' + h.eur(R) + ', by weeks of contributions')}
<h2>Compared with other averages</h2>
<p>On an average of ${h.eur(1400)} you would still be paid entirely at ${h.pct(N.quota_base, 0)}, as the page on ${h.a('naspi-stipendio-1400', 'NASpI on €1,400')} shows; on ${h.eur(2200)} the ${h.pct(N.quota_eccedenza, 0)} slice weighs more and the gap with your pay widens, as you can see on the page about ${h.a('naspi-stipendio-2200', 'NASpI on €2,200')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
