import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const RAL = [30000, 36000, 42000, 48000, 60000, 80000];
const ralSoglia = (h: Helpers) => (h.M.mediaAlMassimale() * 52) / h.P.naspi.moltiplicatore_settimane;

const tabella = (h: Helpers, it: boolean) => h.table(
  it ? ['RAL', 'Retribuzione media', 'Importo calcolato', 'NASpI del primo mese', 'Parte tagliata', 'Quota dello stipendio'] : ['Gross yearly pay', 'Average monthly pay', 'Formula result', 'NASpI month one', 'Amount cut off', 'Share of pay'],
  RAL.map((r) => { const m = h.M.mediaDaRal(r); const i = h.M.importoMensile(m); return [h.eur(r), h.eur(m, 2), h.eur(i.base + i.eccedenza, 2), h.eur(i.importo, 2), h.eur(i.tagliato, 2), h.pct(i.importo / m, 0)]; }),
  it ? 'Chi ha lavorato tutte le settimane dei quattro anni con la stessa RAL. Importi lordi.' : 'Someone who worked every week of the four years on the same gross pay. Gross amounts.',
  ['l', 'r', 'r', 'r', 'r', 'r'],
);

export default defineGuide({
  id: 'massimale-naspi',
  group: 'importo',
  order: 6,
  tool: 'sim',
  outil: { vista: 'importo', defaultImporto: 48000 },
  related: ['naspi-netta', 'contributi-figurativi-naspi', 'riduzione-naspi', 'naspi-stipendio-3500', 'naspi-2026'],
  sources: ['circ4', 'circ4pdf', 'dlgs22', 'scheda'],
  it: {
    slug: 'massimale-naspi-2026',
    nav: 'Massimale NASpI 2026',
    card: 'L’importo massimo del 2026, lo stipendio oltre il quale non sale più e quanto perde in proporzione chi guadagnava di più.',
    title: 'Massimale NASpI 2026: importo massimo e da che stipendio',
    description: 'Massimale NASpI 2026: importo massimo mensile della circolare INPS n. 4, stipendio medio da cui si raggiunge e quanto resta dopo il 3% al mese. Calcola il tuo.',
    h1: 'Massimale NASpI 2026: l’importo che non si supera',
    intro: 'La NASpI cresce con lo stipendio solo fino a un certo punto. Inserisci la RAL o la retribuzione media: il simulatore mostra se arrivi al massimale, quanto della formula viene tagliato e come scende l’importo nei mesi successivi.',
    resume: (h) => `Nel 2026 la NASpI non può superare ${h.eur(h.P.naspi.importo_massimo, 2)} lordi al mese. Il valore è fissato dalla circolare INPS n. 4 del 28 gennaio 2026, che aggiorna ogni anno l’importo massimo e la soglia di ${h.eur(h.P.naspi.retribuzione_riferimento, 2)} tra la parte pagata al ${h.pct(h.P.naspi.quota_base, 0)} e quella pagata al ${h.pct(h.P.naspi.quota_eccedenza, 0)}, in base all’inflazione misurata dall’ISTAT. Con la formula dell’articolo 4 del decreto legislativo n. 22 del 2015 il massimale si raggiunge con una retribuzione media mensile di ${h.eur(h.M.mediaAlMassimale(), 2)}, che per chi ha lavorato tutti i quattro anni corrisponde a una RAL di circa ${h.eur(ralSoglia(h))}. Sopra quel livello ogni euro di stipendio in più non cambia la NASpI. Il massimale vale per l’importo del primo mese: dal ${h.num(h.P.naspi.riduzione_dal_mese)}° mese, o dall’${h.num(h.P.naspi.riduzione_dal_mese_over)}° per chi ha almeno ${h.num(h.P.naspi.eta_over)} anni alla domanda, anche l’importo massimo scende del ${h.pct(h.P.naspi.riduzione_mensile, 0)} al mese. Per chi guadagnava molto, quindi, la NASpI copre una quota dello stipendio molto più bassa di quella di chi guadagnava poco.`,
    faqs: (h) => [
      { q: 'Il massimale si riferisce al lordo o al netto?', a: `Al lordo. Su ${h.eur(h.P.naspi.importo_massimo, 2)} l’INPS trattiene ancora l’IRPEF, quindi l’accredito mensile è più basso; quanto più basso dipende da quanti mesi di NASpI cadono nello stesso anno e dagli altri redditi. Il netto stimato è nella pagina sulla NASpI netta.` },
      { q: 'Con due lavori part-time il massimale si raddoppia?', a: 'No. La NASpI è una sola anche se nei quattro anni hai avuto più rapporti: la retribuzione media somma tutti gli imponibili e il massimale si applica una volta. Se perdi solo uno dei due lavori, la questione diventa quella del cumulo con il lavoro che resta.' },
      { q: 'Tredicesima e premi aiutano ad arrivare al massimale?', a: 'Sì. La retribuzione media si calcola sulla retribuzione imponibile ai fini previdenziali dei quattro anni, che comprende tredicesima, eventuale quattordicesima e premi soggetti a contributi. Per questo chi ha uno stipendio mensile appena sotto la soglia può comunque raggiungere il massimale.' },
    ],
    body: (h) => {
      const r = 48000, m = h.M.mediaDaRal(r), i = h.M.importoMensile(m);
      const s = h.M.simula({ media: m, settimane: h.P.naspi.settimane_riferimento_max, eta: 45, decorrenza: '2026-02-02' });
      const ultimo = s.mesi[s.mesi.length - 1];
      return `<h2>Massimale NASpI: da dove viene la cifra del 2026</h2>
<p>L’${h.src('dlgs22', 'articolo 4 del d.lgs. n. 22 del 2015')} fissa la formula e dice che l’importo massimo e la soglia vengono rivalutati ogni anno con l’indice ISTAT dei prezzi al consumo. L’INPS pubblica i valori aggiornati a inizio anno: per il 2026 lo ha fatto con la ${h.src('circ4', 'circolare n. 4 del 28 gennaio 2026')}, al paragrafo sulle prestazioni di disoccupazione, dove l’importo massimo è indicato in ${h.eur(h.P.naspi.importo_massimo, 2)} e la retribuzione di riferimento in ${h.eur(h.P.naspi.retribuzione_riferimento, 2)}. I valori si leggono anche nel ${h.src('circ4pdf', 'testo della circolare in PDF')}. Gli stessi numeri sono quelli che usa il nostro simulatore.</p>
<h2>Lo stipendio oltre il quale non si sale</h2>
<p>La formula paga il ${h.pct(h.P.naspi.quota_base, 0)} della retribuzione media fino alla soglia, cioè ${h.eur(h.P.naspi.quota_base * h.P.naspi.retribuzione_riferimento, 2)}, e il ${h.pct(h.P.naspi.quota_eccedenza, 0)} di quello che la supera. Per arrivare al massimale servono quindi ${h.eur(h.P.naspi.importo_massimo - h.P.naspi.quota_base * h.P.naspi.retribuzione_riferimento, 2)} di quota aggiuntiva, che si ottengono con ${h.eur(h.M.mediaAlMassimale() - h.P.naspi.retribuzione_riferimento, 2)} di retribuzione sopra la soglia. Ne risulta una retribuzione media di ${h.eur(h.M.mediaAlMassimale(), 2)}. Attenzione: è una media su tutte le settimane con contributi dei quattro anni, tredicesima e premi compresi, e non lo stipendio netto in busta paga.</p>
<p><a data-lien-outil href="/it/naspi-2026/">Tutti gli importi e le novità del 2026</a></p>
<h2>Un esempio con ${h.eur(r)} di RAL</h2>
<p>Chi ha guadagnato ${h.eur(r)} lordi l’anno per quattro anni ha una retribuzione media di ${h.eur(m, 2)}. La formula darebbe ${h.eur(i.base + i.eccedenza, 2)}, ma il massimale ne taglia ${h.eur(i.tagliato, 2)} e la NASpI del primo mese è di ${h.eur(i.importo, 2)}, il ${h.pct(i.importo / m, 0)} della retribuzione media. Con la durata massima l’ultimo mese pieno vale ${h.eur(ultimo.mensile, 2)} lordi e l’intera NASpI ${h.eur(s.totale)}. La tabella mostra come cambia il rapporto tra NASpI e stipendio salendo di RAL.</p>
${tabella(h, true)}
<h2>Il tetto dei contributi figurativi</h2>
<p>Il massimale riguarda ciò che ricevi, non ciò che viene accreditato per la pensione. Per i contributi figurativi la legge usa un tetto diverso, pari a ${h.num(h.P.naspi.figurativa_moltiplicatore, 1)} volte l’importo massimo, cioè ${h.eur(h.M.tettoFigurativa(), 2)} di retribuzione mensile: è spiegato nella pagina sui ${h.a('contributi-figurativi-naspi', 'contributi figurativi')}. Per vedere quanto resta dopo le tasse a questo livello vai alla pagina sulla ${h.a('naspi-netta', 'NASpI netta')}; per un caso vicino alla soglia, quello della ${h.a('naspi-stipendio-3500', 'NASpI con uno stipendio di 3.500 euro')}. La ${h.src('scheda', 'scheda INPS')} riporta gli stessi valori. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-maximum-2026',
    nav: 'NASpI maximum 2026',
    card: 'The 2026 maximum amount, the pay level above which it stops rising and how much higher earners lose in proportion.',
    title: 'NASpI maximum 2026: the cap and the pay that reaches it',
    description: 'NASpI maximum for 2026 in Italy: the monthly cap in INPS circular 4, the average pay that reaches it and what is left after the 3% monthly cut. Check your case.',
    h1: 'NASpI maximum 2026: the amount you cannot exceed',
    intro: 'NASpI grows with your pay only up to a point. Enter your gross yearly pay or your average monthly pay: the simulator shows whether you hit the cap, how much of the formula is cut off and how the amount falls in later months.',
    resume: (h) => `In 2026 NASpI, Italy’s unemployment benefit, cannot exceed ${h.eur(h.P.naspi.importo_massimo, 2)} gross a month. The figure comes from INPS circular 4 of 28 January 2026, which each year updates both the maximum and the ${h.eur(h.P.naspi.retribuzione_riferimento, 2)} threshold separating the part paid at ${h.pct(h.P.naspi.quota_base, 0)} from the part paid at ${h.pct(h.P.naspi.quota_eccedenza, 0)}, in line with inflation as measured by ISTAT, the national statistics office. Under the formula in article 4 of Legislative Decree 22 of 2015 the cap is reached at average monthly pay of ${h.eur(h.M.mediaAlMassimale(), 2)}, which for someone who worked the whole four years means gross yearly pay (RAL) of about ${h.eur(ralSoglia(h))}. Above that, an extra euro of salary no longer changes NASpI. The cap applies to the first month’s amount: from month ${h.num(h.P.naspi.riduzione_dal_mese)}, or month ${h.num(h.P.naspi.riduzione_dal_mese_over)} if you were ${h.num(h.P.naspi.eta_over)} or over when you applied, the maximum also falls by ${h.pct(h.P.naspi.riduzione_mensile, 0)} a month. Higher earners therefore see NASpI cover a much smaller share of their pay than lower earners do.`,
    faqs: (h) => [
      { q: 'Is the NASpI maximum gross or net?', a: `Gross. INPS still deducts IRPEF from ${h.eur(h.P.naspi.importo_massimo, 2)}, so the monthly credit is lower; how much lower depends on how many months of NASpI fall in the same year and on your other income. The estimated net is on the page about net NASpI.` },
      { q: 'With two part-time jobs, is the cap doubled?', a: 'No. There is a single NASpI even if you had several jobs in the four years: average pay adds up all the earnings and the cap applies once. If you lose only one of the two jobs, the question becomes how NASpI combines with the job you keep.' },
      { q: 'Do the thirteenth month and bonuses help me reach the cap?', a: 'Yes. Average pay is worked out on the pay subject to social security contributions over the four years, which includes the thirteenth month (tredicesima), any fourteenth and bonuses on which contributions were paid. That is why a monthly salary just under the threshold can still reach the maximum.' },
    ],
    body: (h) => {
      const r = 48000, m = h.M.mediaDaRal(r), i = h.M.importoMensile(m);
      const s = h.M.simula({ media: m, settimane: h.P.naspi.settimane_riferimento_max, eta: 45, decorrenza: '2026-02-02' });
      const ultimo = s.mesi[s.mesi.length - 1];
      return `<h2>NASpI maximum: where the 2026 figure comes from</h2>
<p>${h.src('dlgs22', 'Article 4 of Legislative Decree 22 of 2015')} sets the formula and says the maximum and the threshold are uprated every year by the ISTAT consumer price index. INPS publishes the new values early in the year: for 2026 it did so in ${h.src('circ4', 'circular 4 of 28 January 2026')}, in the section on unemployment benefits, which gives the maximum as ${h.eur(h.P.naspi.importo_massimo, 2)} and the reference pay as ${h.eur(h.P.naspi.retribuzione_riferimento, 2)}. You can read them in the ${h.src('circ4pdf', 'PDF of the circular')} too. These are the numbers our simulator uses.</p>
<h2>The pay level where it stops rising</h2>
<p>The formula pays ${h.pct(h.P.naspi.quota_base, 0)} of average pay up to the threshold, which is ${h.eur(h.P.naspi.quota_base * h.P.naspi.retribuzione_riferimento, 2)}, and ${h.pct(h.P.naspi.quota_eccedenza, 0)} of anything above it. Reaching the cap therefore takes another ${h.eur(h.P.naspi.importo_massimo - h.P.naspi.quota_base * h.P.naspi.retribuzione_riferimento, 2)} on top, which you get with ${h.eur(h.M.mediaAlMassimale() - h.P.naspi.retribuzione_riferimento, 2)} of pay above the threshold. That puts the turning point at average pay of ${h.eur(h.M.mediaAlMassimale(), 2)}. Note that this is an average over every week with contributions in the four years, including the thirteenth month and bonuses, not your net take-home pay.</p>
<p><a data-lien-outil href="/en/naspi-2026-changes/">All the 2026 amounts and changes</a></p>
<h2>An example on ${h.eur(r)} a year</h2>
<p>Someone who earned ${h.eur(r)} gross a year for four years has average pay of ${h.eur(m, 2)}. The formula would give ${h.eur(i.base + i.eccedenza, 2)}, but the cap removes ${h.eur(i.tagliato, 2)}, so month one of NASpI is ${h.eur(i.importo, 2)}, which is ${h.pct(i.importo / m, 0)} of average pay. Over the maximum duration the last full month is worth ${h.eur(ultimo.mensile, 2)} gross and the whole benefit ${h.eur(s.totale)}. The table shows how the ratio between NASpI and pay changes as salary rises.</p>
${tabella(h, false)}
<h2>The ceiling on pension contributions</h2>
<p>The cap concerns what you receive, not what is credited to your pension record. For notional contributions the law uses a different ceiling, ${h.num(h.P.naspi.figurativa_moltiplicatore, 1)} times the maximum, so ${h.eur(h.M.tettoFigurativa(), 2)} of monthly pay: see the page on ${h.a('contributi-figurativi-naspi', 'pension contributions during NASpI')}. To see what is left after tax at this level, go to ${h.a('naspi-netta', 'net NASpI')}; for a case near the threshold, see ${h.a('naspi-stipendio-3500', 'NASpI on 3,500 euros of pay')}. The ${h.src('scheda', 'INPS NASpI page')} gives the same values. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
