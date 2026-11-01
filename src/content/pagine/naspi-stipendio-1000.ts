import { defineGuide } from '../../lib/guide-types';
import { sim, tabMesi, tabAnni, DEC, S2 } from '../../lib/stipendio';

/** Retribuzione media mensile della pagina. */
const R = 1000;

export default defineGuide({
  id: 'naspi-stipendio-1000',
  group: 'stipendio',
  order: 1,
  tool: 'sim',
  outil: { vista: 'importo', defaultUnita: 'mese', defaultImporto: R },
  related: ['naspi-stipendio-1400', 'naspi-netta', 'naspi-e-lavoro', 'durata-naspi', 'riduzione-naspi'],
  sources: ['dlgs22', 'circ4', 'tuir', 'dl3', 'l207'],
  it: {
    slug: 'naspi-con-stipendio-di-1000-euro',
    nav: 'NASpI con 1.000 €',
    card: 'Part-time e stipendi bassi: il 75% pieno, il calendario mese per mese e perché l’IRPEF quasi non si paga.',
    title: 'NASpI con 1.000 euro di stipendio: importo e netto 2026',
    description: 'NASpI con 1.000 euro di retribuzione media: importo lordo al 75%, netto quasi uguale, trattamento integrativo e calendario dei mesi per il 2026 intero.',
    h1: 'NASpI con uno stipendio di 1.000 euro al mese',
    intro: 'Mille euro di retribuzione media sono la realtà di molti part-time, dei contratti stagionali e dei primi impieghi. Qui trovi quanto vale la NASpI su questa base, mese per mese, e perché su un’indennità così l’IRPEF è quasi assente.',
    resume: (h) => {
      const s = sim(h, R), a = s.net.anni[0];
      return `Con una retribuzione media mensile di ${h.eur(R)} la NASpI del primo mese è di ${h.eur(s.importo, 2)} lordi, cioè il ${h.pct(h.P.naspi.quota_base, 0)} della media, perché resti sotto la soglia di ${h.eur(h.P.naspi.retribuzione_riferimento, 2)} oltre la quale la legge riconosce solo il ${h.pct(h.P.naspi.quota_eccedenza, 0)}. La media non coincide con la busta paga: è l’imponibile previdenziale degli ultimi quattro anni diviso per le settimane di contributi e moltiplicato per ${h.num(h.P.naspi.moltiplicatore_settimane, 2)}, quindi comprende tredicesima e ratei. Con quattro anni pieni di contributi l’indennità dura ${h.num(s.durata.mesi, 1)} mesi e vale in tutto ${h.eur(s.totale)} lordi, con il taglio del ${h.pct(h.P.naspi.riduzione_mensile, 0)} al mese dal ${h.num(s.meseRiduzione)}° mese. A questo livello l’IRPEF è quasi nulla: per una NASpI partita l’${h.date(DEC)} la stima è di ${h.eur(s.net.totaleIrpef, 2)} sull’intero periodo, perché la detrazione per lavoro dipendente assorbe quasi tutta l’imposta. Nel ${a.anno} spettano in più trattamento integrativo e somma non imponibile del cuneo fiscale, per ${h.eur(a.integrativo + a.sommaNonImponibile)}.`;
    },
    faqs: (h) => {
      const s = sim(h, R);
      return [
        { q: 'Con 1.000 euro di media in part-time la NASpI guarda le ore lavorate?', a: `No, guarda i soldi. La media nasce dall’imponibile effettivo, quindi un part-time con paga bassa dà un’indennità bassa, qui ${h.eur(s.importo, 2)} al mese. Le ore contano solo in modo indiretto, perché con un orario molto ridotto alcune settimane possono non raggiungere il minimale contributivo e allora valgono meno per la durata. L’estratto conto contributivo sul sito INPS mostra le settimane riconosciute.` },
        { q: 'Con una NASpI da 1.000 euro di media devo fare la dichiarazione dei redditi?', a: 'Di solito no, se nell’anno la NASpI è l’unico reddito: l’INPS fa da sostituto d’imposta e rilascia la Certificazione Unica. Conviene farla quando nello stesso anno hai avuto anche lo stipendio da un altro datore, perché l’imposta va ricalcolata sul totale e le detrazioni si applicano una volta sola. Con redditi così bassi spesso ne risulta un credito, non un debito.' },
        { q: 'Su 1.000 euro di media posso accettare qualche ora di lavoro senza perdere tutto?', a: `Sì. Con un lavoro dipendente che rende fino a ${h.eur(h.P.naspi.cumulo.subordinato_soglia)} l’anno la NASpI continua, ridotta dell’${h.pct(h.P.naspi.cumulo.riduzione_quota, 0)} del reddito previsto, purché lo comunichi all’INPS entro ${h.num(h.P.naspi.cumulo.comunicazione_giorni)} giorni. Il calcolo esatto è nella pagina su ${h.a('naspi-e-lavoro', 'NASpI e part-time')}, con il simulatore del cumulo.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), s2 = sim(h, R, S2), a = s.net.anni, ti = h.P.irpef.trattamento_integrativo;
      return `<h2>Da dove arriva una media di ${h.eur(R)}</h2>
<p>La NASpI non si calcola sull’ultima busta paga ma su una media lunga. Si sommano le retribuzioni imponibili ai fini previdenziali degli ultimi quattro anni, si dividono per le settimane di contributi e si moltiplica il risultato per ${h.num(h.P.naspi.moltiplicatore_settimane, 2)}, come prevede l’${h.src('dlgs22', 'articolo 4 del d.lgs. n. 22 del 2015')}. Chi ha lavorato tutto l’anno arriva a ${h.eur(R)} di media con una retribuzione annua lorda di circa ${h.eur((R * 52) / h.P.naspi.moltiplicatore_settimane)}, tredicesima compresa. È il caso tipico di un part-time a metà orario nel commercio o nelle pulizie. Per chi fa la stagione il conto è diverso: le settimane senza lavoro non abbassano la media, perché non entrano nel divisore, ma accorciano la durata. Per questo due stagionali con la stessa paga mensile possono avere la stessa NASpI al mese e durate molto diverse, come spiega la pagina sulla ${h.a('durata-naspi', 'durata')}.</p>
<h2>Il ${h.pct(h.P.naspi.quota_base, 0)} pieno e il calendario</h2>
<p>Sotto la soglia di ${h.eur(h.P.naspi.retribuzione_riferimento, 2)}, fissata per il 2026 dalla ${h.src('circ4', 'circolare INPS n. 4 del 2026')}, ogni euro di media vale tre quarti di euro di NASpI. Su ${h.eur(R)} il primo mese è quindi di ${h.eur(s.importo, 2)}. L’importo resta fermo per ${h.num(s.ultimoPieno)} mesi, poi scende del ${h.pct(h.P.naspi.riduzione_mensile, 0)} ogni mese sul valore del mese prima: al ${h.num(s.meseRiduzione)}° mese diventa ${h.eur(s.mesi[s.meseRiduzione - 1].mensile, 2)} e nell’ultimo mese pieno è ${h.eur(s.mesi[s.mesi.length - 2].mensile, 2)}. Con quattro anni di contributi si arriva a ${h.num(s.mesi.length)} periodi di trenta giorni, l’ultimo pagato in proporzione ai giorni. La tabella usa l’${h.date(DEC)} come primo giorno di NASpI e un’età sotto i ${h.num(h.P.naspi.eta_over)} anni; la pagina sulla ${h.a('riduzione-naspi', 'riduzione mensile')} mostra cosa cambia dopo quell’età.</p>
${tabMesi(h, R, undefined, undefined, undefined, 'NASpI mese per mese con ' + h.eur(R) + ' di media e quattro anni di contributi')}
<h2>Perché l’IRPEF quasi non si paga</h2>
<p>La NASpI è reddito di lavoro dipendente per il ${h.src('tuir', 'TUIR')}, quindi ha diritto alla stessa detrazione di uno stipendio. Sotto i ${h.eur(h.P.irpef.detrazione.soglia1)} annui la detrazione è di ${h.eur(h.P.irpef.detrazione.importo1)}, rapportata ai giorni di indennità, e copre quasi tutta l’imposta lorda: nel ${a[0].anno} l’IRPEF stimata è di ${h.eur(a[0].netta, 2)} su ${h.eur(a[0].reddito, 2)} di NASpI. Nello stesso anno spetta il ${h.src('dl3', 'trattamento integrativo')}, perché l’imposta lorda supera la detrazione diminuita di ${h.eur(ti.riduzione_capienza)}: vale ${h.eur(a[0].integrativo, 2)}. Si aggiunge la somma non imponibile della ${h.src('l207', 'legge di bilancio 2025')}, qui ${h.eur(a[0].sommaNonImponibile, 2)}. Nel ${a[1].anno} l’indennità scende e l’imposta lorda resta sotto la detrazione: il reddito è incapiente, l’IRPEF è zero e il trattamento integrativo non spetta più. Il nostro netto non somma questi importi, che indichiamo a parte come conguaglio; la pagina sul ${h.a('naspi-netta', 'netto della NASpI')} spiega il motivo.</p>
${tabAnni(h, R, undefined, undefined, 'IRPEF e importi in più per anno civile, ' + h.eur(R) + ' di media')}
<h2>Con meno di quattro anni di contributi</h2>
<p>Molti part-time arrivano alla NASpI con una storia più corta. Con due anni di contributi, cioè ${h.num(S2)} settimane, l’importo mensile non cambia, perché dipende solo dalla media, ma la durata si dimezza a ${h.num(s2.durata.mesi, 1)} mesi e il totale lordo scende a ${h.eur(s2.totale)}. Il minimo per avere diritto resta di ${h.num(h.P.naspi.settimane_minime)} settimane nei quattro anni, come spiega la pagina sui ${h.a('requisiti-naspi', 'requisiti')}. Se la tua media è un po’ più alta, la pagina sulla ${h.a('naspi-stipendio-1400', 'NASpI con 1.400 euro')} mostra l’ultimo gradino interamente al ${h.pct(h.P.naspi.quota_base, 0)}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-on-1000-euro-monthly-pay',
    nav: 'NASpI on €1,000',
    card: 'Part-time and low pay: the full 75%, the month-by-month calendar and why almost no IRPEF is due.',
    title: 'NASpI on €1,000 monthly pay: gross and net amount 2026',
    description: 'NASpI on an average pay of €1,000 a month: gross amount at 75%, net almost the same, the trattamento integrativo and the monthly calendar for 2026 claims.',
    h1: 'NASpI on a pay of €1,000 a month',
    intro: 'An average of a thousand euros a month is what many part-time, seasonal and first jobs pay. Here is what NASpI is worth on that basis, month by month, and why almost no IRPEF is taken from a benefit this size.',
    resume: (h) => {
      const s = sim(h, R), a = s.net.anni[0];
      return `With an average monthly pay of ${h.eur(R)}, the first month of NASpI is ${h.eur(s.importo, 2)} gross, which is ${h.pct(h.P.naspi.quota_base, 0)} of the average, because you stay below the ${h.eur(h.P.naspi.retribuzione_riferimento, 2)} threshold above which the law pays only ${h.pct(h.P.naspi.quota_eccedenza, 0)}. The average is not your payslip: it is the pensionable pay of the last four years divided by the weeks of contributions and multiplied by ${h.num(h.P.naspi.moltiplicatore_settimane, 2)}, so the thirteenth month and accruals are in it. With four full years of contributions the benefit lasts ${h.num(s.durata.mesi, 1)} months and adds up to ${h.eur(s.totale)} gross, with a cut of ${h.pct(h.P.naspi.riduzione_mensile, 0)} a month from month ${h.num(s.meseRiduzione)}. At this level IRPEF is close to nothing: for NASpI starting on ${h.date(DEC)} the estimate is ${h.eur(s.net.totaleIrpef, 2)} over the whole period, because the employment tax credit absorbs almost all the tax. In ${a.anno} you are also due the trattamento integrativo and the tax-free sum of the tax-wedge cut, worth ${h.eur(a.integrativo + a.sommaNonImponibile)}.`;
    },
    faqs: (h) => {
      const s = sim(h, R);
      return [
        { q: 'On a €1,000 part-time average, does NASpI look at the hours I worked?', a: `No, it looks at the money. The average comes from actual pensionable pay, so a low part-time wage gives a low benefit, here ${h.eur(s.importo, 2)} a month. Hours matter only indirectly: with very short hours some weeks may not reach the weekly contribution minimum and then count for less towards the duration. Your contribution statement on the INPS website shows the weeks recognised.` },
        { q: 'With NASpI based on €1,000 a month, do I have to file a tax return?', a: 'Usually not, if NASpI is your only income in the year: INPS withholds tax as an employer would and issues the Certificazione Unica. Filing makes sense when you also had wages from another employer in the same year, because tax is then worked out on the total and the credits apply only once. At incomes this low the result is often a refund rather than a bill.' },
        { q: 'On a €1,000 average, can I take a few hours of work without losing everything?', a: `Yes. With employment paying up to ${h.eur(h.P.naspi.cumulo.subordinato_soglia)} a year, NASpI carries on, cut by ${h.pct(h.P.naspi.cumulo.riduzione_quota, 0)} of the expected income, provided you tell INPS within ${h.num(h.P.naspi.cumulo.comunicazione_giorni)} days. The exact sum is on the page about ${h.a('naspi-e-lavoro', 'NASpI and part-time work')}, with its own simulator.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), s2 = sim(h, R, S2), a = s.net.anni, ti = h.P.irpef.trattamento_integrativo;
      return `<h2>Where an average of ${h.eur(R)} comes from</h2>
<p>NASpI is not worked out on your last payslip but on a long average. INPS adds up the pensionable pay of the last four years, divides it by the weeks of contributions and multiplies the result by ${h.num(h.P.naspi.moltiplicatore_settimane, 2)}, as ${h.src('dlgs22', 'article 4 of Legislative Decree 22 of 2015')} sets out. Someone who worked the whole year reaches an average of ${h.eur(R)} with gross annual pay of about ${h.eur((R * 52) / h.P.naspi.moltiplicatore_settimane)}, thirteenth month included. That is the typical half-time job in a shop or in cleaning. For seasonal workers the sum works differently: weeks without work do not lower the average, because they are not in the divisor, but they shorten the duration. That is why two seasonal workers on the same monthly wage can get the same NASpI each month and very different durations, as the page on ${h.a('durata-naspi', 'duration')} explains.</p>
<h2>The full ${h.pct(h.P.naspi.quota_base, 0)} and the calendar</h2>
<p>Below the ${h.eur(h.P.naspi.retribuzione_riferimento, 2)} threshold, set for 2026 by ${h.src('circ4', 'INPS circular 4 of 2026')}, every euro of average pay is worth three quarters of a euro of NASpI. On ${h.eur(R)} the first month is therefore ${h.eur(s.importo, 2)}. The amount stays flat for ${h.num(s.ultimoPieno)} months, then drops by ${h.pct(h.P.naspi.riduzione_mensile, 0)} every month on the previous month’s figure: in month ${h.num(s.meseRiduzione)} it becomes ${h.eur(s.mesi[s.meseRiduzione - 1].mensile, 2)} and in the last full month it is ${h.eur(s.mesi[s.mesi.length - 2].mensile, 2)}. Four years of contributions give ${h.num(s.mesi.length)} periods of thirty days, the last one paid in proportion to its days. The table takes ${h.date(DEC)} as the first day of NASpI and an age under ${h.num(h.P.naspi.eta_over)}; the page on the ${h.a('riduzione-naspi', 'monthly reduction')} shows what changes after that age.</p>
${tabMesi(h, R, undefined, undefined, undefined, 'NASpI month by month on an average of ' + h.eur(R) + ' with four years of contributions')}
<h2>Why almost no IRPEF is due</h2>
<p>Under the ${h.src('tuir', 'TUIR')}, NASpI is employment income, so it gets the same tax credit as a salary. Below ${h.eur(h.P.irpef.detrazione.soglia1)} a year the credit is ${h.eur(h.P.irpef.detrazione.importo1)}, scaled to the days of benefit, and it covers nearly all the gross tax: in ${a[0].anno} the estimated IRPEF is ${h.eur(a[0].netta, 2)} on ${h.eur(a[0].reddito, 2)} of NASpI. In the same year you are due the ${h.src('dl3', 'trattamento integrativo')}, because the gross tax is higher than the credit minus ${h.eur(ti.riduzione_capienza)}: it is worth ${h.eur(a[0].integrativo, 2)}. On top comes the tax-free sum of the ${h.src('l207', '2025 budget law')}, here ${h.eur(a[0].sommaNonImponibile, 2)}. In ${a[1].anno} the benefit is lower and the gross tax stays below the credit: there is no tax to absorb it, IRPEF is zero and the trattamento integrativo is no longer due. Our net figure does not add these sums, which we show separately as an adjustment; the page on ${h.a('naspi-netta', 'net NASpI')} explains why.</p>
${tabAnni(h, R, undefined, undefined, 'IRPEF and extra sums by calendar year, average of ' + h.eur(R))}
<h2>With less than four years of contributions</h2>
<p>Many part-time workers reach NASpI with a shorter record. With two years of contributions, ${h.num(S2)} weeks, the monthly amount does not change, because it depends only on the average, but the duration halves to ${h.num(s2.durata.mesi, 1)} months and the gross total falls to ${h.eur(s2.totale)}. The minimum to qualify is still ${h.num(h.P.naspi.settimane_minime)} weeks in four years, as the page on ${h.a('requisiti-naspi', 'eligibility')} explains. If your average is a little higher, the page on ${h.a('naspi-stipendio-1400', 'NASpI on €1,400')} shows the last step paid entirely at ${h.pct(h.P.naspi.quota_base, 0)}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
