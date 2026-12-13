import { defineGuide } from '../../lib/guide-types';
import { sim, tabMedie, tabMesi, DEC } from '../../lib/stipendio';

/** Retribuzione media mensile della pagina. */
const R = 1400;
/** Medie mostrate in tabella, intorno alla soglia (la soglia stessa è aggiunta dai parametri). */
const MEDIE = [1200, 1300, 1400, 1500, 1600, 1700];
/** Mesi mostrati nel calendario ridotto. */
const PICK = [1, 5, 6, 7, 12, 18, 24, 25];

export default defineGuide({
  id: 'naspi-stipendio-1400',
  group: 'stipendio',
  order: 2,
  tool: 'sim',
  outil: { vista: 'importo', defaultUnita: 'mese', defaultImporto: R },
  related: ['naspi-stipendio-1000', 'naspi-stipendio-1800', 'naspi-2026', 'naspi-netta', 'riduzione-naspi'],
  sources: ['dlgs22', 'circ4', 'tuir', 'dl3'],
  it: {
    slug: 'naspi-con-stipendio-di-1400-euro',
    nav: 'NASpI con 1.400 €',
    card: 'Appena sotto la soglia del 2026: l’ultimo gradino pagato tutto al 75% e quanto rende ogni 100 euro in più.',
    title: 'NASpI con 1.400 euro di stipendio: importo e soglia 2026',
    description: 'NASpI con 1.400 euro di retribuzione media: importo lordo e netto, soglia 2026 tra il 75% e il 25% e quanto rendono 100 euro di media in più o in meno.',
    h1: 'NASpI con uno stipendio di 1.400 euro al mese',
    intro: 'Con 1.400 euro di media sei a pochi passi dalla soglia che divide la NASpI in due tariffe. Questa pagina mostra l’importo, il netto e soprattutto quanto conta ogni euro di media prima e dopo quella soglia.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return `Con una retribuzione media mensile di ${h.eur(R)} la NASpI del primo mese è di ${h.eur(s.importo, 2)} lordi, il ${h.pct(N.quota_base, 0)} pieno della media. Sei infatti sotto la soglia del 2026, ${h.eur(N.retribuzione_riferimento, 2)}, per appena ${h.eur(N.retribuzione_riferimento - R, 2)}. È una differenza che conta: sotto la soglia ogni ${h.eur(100)} di media in più valgono ${h.eur(100 * N.quota_base)} di NASpI al mese, sopra ne valgono solo ${h.eur(100 * N.quota_eccedenza)}. Chi arriva esattamente alla soglia prende ${h.eur(h.M.importoMensile(N.retribuzione_riferimento).importo, 2)}, ed è il massimo che si ottiene con la sola tariffa del ${h.pct(N.quota_base, 0)}. Con quattro anni di contributi la NASpI dura ${h.num(s.durata.mesi, 1)} mesi, scende del ${h.pct(N.riduzione_mensile, 0)} al mese dal ${h.num(s.meseRiduzione)}° mese e vale ${h.eur(s.totale)} lordi in tutto. Il primo mese netto è stimato in ${h.eur(s.net.mesi[0].netto, 2)}; nell’intero periodo l’IRPEF stimata è di ${h.eur(s.net.totaleIrpef)}, contro ${h.eur(s.net.bonus)} di trattamento integrativo e somma non imponibile che spettano in più.`;
    },
    faqs: (h) => {
      const N = h.P.naspi;
      return [
        { q: `La soglia di ${h.eur(N.retribuzione_riferimento, 2)} cambia ogni anno?`, a: `Sì. La soglia e l’importo massimo si rivalutano ogni anno con l’indice ISTAT dei prezzi al consumo, come prevede l’articolo 4 del decreto NASpI, e l’INPS li pubblica a inizio anno. Per il 2026 la soglia è ${h.eur(N.retribuzione_riferimento, 2)} e il massimo ${h.eur(N.importo_massimo, 2)}, secondo la circolare n. 4 del 2026. Conta il valore dell’anno in cui inizia la NASpI.` },
        { q: 'Con 1.400 euro di media mi conviene un aumento prima del licenziamento?', a: `Un aumento negli ultimi mesi pesa poco, perché la media si calcola su quattro anni di retribuzioni. Se anche portasse la media sopra la soglia, la parte eccedente renderebbe solo il ${h.pct(N.quota_eccedenza, 0)}. Per l’importo della NASpI conta molto di più la storia degli ultimi anni che l’ultima busta paga.` },
        { q: 'Una media di 1.400 euro dà diritto all’assegno di inclusione insieme alla NASpI?', a: 'Dipende dall’ISEE del nucleo, non dalla NASpI da sola. La NASpI entra nel reddito familiare considerato per l’assegno di inclusione e per altre prestazioni legate all’ISEE, quindi con un’indennità di questa misura il diritto va verificato caso per caso con l’INPS o con un patronato.' },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, soglia = N.retribuzione_riferimento;
      const i15 = h.M.importoMensile(1500), i13 = h.M.importoMensile(1300);
      return `<h2>NASpI con 1.400 euro di stipendio: tutta al ${h.pct(N.quota_base, 0)}</h2>
<p>La regola dell’${h.src('dlgs22', 'articolo 4 del d.lgs. n. 22 del 2015')} ha due tariffe. Sulla parte di retribuzione media fino alla soglia la NASpI vale il ${h.pct(N.quota_base, 0)}; sulla parte che la supera vale il ${h.pct(N.quota_eccedenza, 0)}; il totale non può andare oltre l’importo massimo. La ${h.src('circ4', 'circolare INPS n. 4 del 2026')} fissa la soglia a ${h.eur(soglia, 2)}. Con ${h.eur(R)} di media resti interamente nella prima tariffa: il conto è una sola moltiplicazione e dà ${h.eur(s.importo, 2)} al mese. Ti mancano ${h.eur(soglia - R, 2)} per arrivare alla soglia, quindi la tua NASpI è vicinissima al valore più alto che si può ottenere al ${h.pct(N.quota_base, 0)}, cioè ${h.eur(h.M.importoMensile(soglia).importo, 2)}.</p>
<h2>Quanto vale ogni 100 euro di media</h2>
<p>La soglia crea un gomito. Scendendo da ${h.eur(R)} a ${h.eur(1300)} perdi ${h.eur(s.importo - i13.importo, 2)} al mese, tre quarti della differenza. Salendo a ${h.eur(1500)} guadagni invece solo ${h.eur(i15.importo - s.importo, 2)}: i primi ${h.eur(soglia - R, 2)} sono ancora pagati al ${h.pct(N.quota_base, 0)}, il resto al ${h.pct(N.quota_eccedenza, 0)}. Per questo il rapporto tra NASpI e retribuzione media resta fermo al ${h.pct(N.quota_base, 0)} fino alla soglia e poi comincia a calare. La tabella lo mostra riga per riga, con la soglia del 2026 inserita tra le medie.</p>
${tabMedie(h, [...MEDIE.slice(0, 3), soglia, ...MEDIE.slice(3)], 'Primo mese di NASpI per retribuzione media, intorno alla soglia 2026')}
<h2>Il netto e il calendario</h2>
<p>Su questa indennità l’IRPEF c’è ma è leggera. La NASpI è reddito di lavoro dipendente per il ${h.src('tuir', 'TUIR')} e ha la stessa detrazione di uno stipendio, rapportata ai giorni. Nel ${s.net.anni[0].anno}, con l’indennità partita l’${h.date(DEC)}, l’IRPEF stimata è di ${h.eur(s.net.anni[0].netta, 2)}, mentre il ${h.src('dl3', 'trattamento integrativo')} vale ${h.eur(s.net.anni[0].integrativo, 2)}. Nel ${s.net.anni[1].anno} l’indennità copre tutto l’anno, l’imposta lorda supera di poco la detrazione e il trattamento integrativo arriva a ${h.eur(s.net.anni[1].integrativo, 2)}. Sono cifre che il nostro netto mensile non include, perché si pagano a parte: la pagina sul ${h.a('naspi-netta', 'netto della NASpI')} spiega quando arrivano. Il calendario qui sotto mostra i mesi chiave: l’ultimo mese pieno, il primo con la ${h.a('riduzione-naspi', 'riduzione')} e la fine del secondo anno.</p>
${tabMesi(h, R, undefined, undefined, PICK, 'Mesi chiave della NASpI con ' + h.eur(R) + ' di media')}
<h2>Se la tua media è più alta</h2>
<p>Superata la soglia la NASpI cresce lentamente. La pagina sulla ${h.a('naspi-stipendio-1800', 'NASpI con 1.800 euro')} mostra come si somma la seconda tariffa, mentre quella sulla ${h.a('naspi-stipendio-1000', 'NASpI con 1.000 euro')} descrive i redditi in cui l’IRPEF sparisce. Il riepilogo di tutte le cifre dell’anno è nella pagina ${h.a('naspi-2026', 'NASpI 2026')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-on-1400-euro-monthly-pay',
    nav: 'NASpI on €1,400',
    card: 'Just below the 2026 threshold: the last step paid entirely at 75% and what each extra €100 is worth.',
    title: 'NASpI on €1,400 monthly pay: amount and 2026 threshold',
    description: 'NASpI on an average pay of €1,400: gross and net amount, the 2026 threshold between 75% and 25%, and what €100 more or less of average pay is worth each month.',
    h1: 'NASpI on a pay of €1,400 a month',
    intro: 'With an average of €1,400 you are a short step from the threshold that splits NASpI into two rates. This page shows the amount, the net figure and above all how much each euro of average pay counts below and above that line.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return `With an average monthly pay of ${h.eur(R)}, the first month of NASpI is ${h.eur(s.importo, 2)} gross, the full ${h.pct(N.quota_base, 0)} of the average. You are below the 2026 threshold of ${h.eur(N.retribuzione_riferimento, 2)} by only ${h.eur(N.retribuzione_riferimento - R, 2)}. The gap matters: below the threshold every extra ${h.eur(100)} of average pay is worth ${h.eur(100 * N.quota_base)} of NASpI a month, above it only ${h.eur(100 * N.quota_eccedenza)}. Someone exactly at the threshold gets ${h.eur(h.M.importoMensile(N.retribuzione_riferimento).importo, 2)}, the most the ${h.pct(N.quota_base, 0)} rate alone can give. With four years of contributions NASpI lasts ${h.num(s.durata.mesi, 1)} months, drops by ${h.pct(N.riduzione_mensile, 0)} a month from month ${h.num(s.meseRiduzione)} and adds up to ${h.eur(s.totale)} gross. The first net month is estimated at ${h.eur(s.net.mesi[0].netto, 2)}; over the whole period estimated IRPEF is ${h.eur(s.net.totaleIrpef)}, against ${h.eur(s.net.bonus)} of trattamento integrativo and tax-free sum due on top.`;
    },
    faqs: (h) => {
      const N = h.P.naspi;
      return [
        { q: `Does the ${h.eur(N.retribuzione_riferimento, 2)} threshold change every year?`, a: `Yes. The threshold and the maximum are uprated every year with the ISTAT consumer price index, as article 4 of the NASpI decree requires, and INPS publishes them at the start of the year. For 2026 the threshold is ${h.eur(N.retribuzione_riferimento, 2)} and the maximum ${h.eur(N.importo_massimo, 2)}, under circular 4 of 2026. The value that counts is the one for the year your NASpI starts.` },
        { q: 'On a €1,400 average, is a pay rise before dismissal worth having for NASpI?', a: `A rise in the last few months weighs little, because the average is taken over four years of pay. Even if it lifted the average above the threshold, the extra part would be paid at only ${h.pct(N.quota_eccedenza, 0)}. For the NASpI amount the record of the last few years matters far more than the last payslip.` },
        { q: 'With a €1,400 average, can I get the assegno di inclusione as well as NASpI?', a: 'That depends on the household ISEE, not on NASpI alone. NASpI is counted in the family income used for the assegno di inclusione and other ISEE-based benefits, so with a benefit of this size the right has to be checked case by case with INPS or a patronato.' },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, soglia = N.retribuzione_riferimento;
      const i15 = h.M.importoMensile(1500), i13 = h.M.importoMensile(1300);
      return `<h2>NASpI on €1,400 monthly pay: all at ${h.pct(N.quota_base, 0)}</h2>
<p>The rule in ${h.src('dlgs22', 'article 4 of Legislative Decree 22 of 2015')} has two rates. On the part of average pay up to the threshold NASpI is worth ${h.pct(N.quota_base, 0)}; on the part above it, ${h.pct(N.quota_eccedenza, 0)}; and the total cannot exceed the maximum. ${h.src('circ4', 'INPS circular 4 of 2026')} sets the threshold at ${h.eur(soglia, 2)}. On an average of ${h.eur(R)} you stay entirely within the first rate: the sum is a single multiplication and gives ${h.eur(s.importo, 2)} a month. You are ${h.eur(soglia - R, 2)} short of the threshold, so your NASpI is very close to the highest figure the ${h.pct(N.quota_base, 0)} rate can produce, ${h.eur(h.M.importoMensile(soglia).importo, 2)}.</p>
<h2>What each €100 of average pay is worth</h2>
<p>The threshold puts a bend in the line. Going down from ${h.eur(R)} to ${h.eur(1300)} you lose ${h.eur(s.importo - i13.importo, 2)} a month, three quarters of the difference. Going up to ${h.eur(1500)} you gain only ${h.eur(i15.importo - s.importo, 2)}: the first ${h.eur(soglia - R, 2)} are still paid at ${h.pct(N.quota_base, 0)}, the rest at ${h.pct(N.quota_eccedenza, 0)}. That is why the ratio between NASpI and average pay stays at ${h.pct(N.quota_base, 0)} up to the threshold and then starts to fall. The table shows it line by line, with the 2026 threshold placed among the averages.</p>
${tabMedie(h, [...MEDIE.slice(0, 3), soglia, ...MEDIE.slice(3)], 'First month of NASpI by average pay, around the 2026 threshold')}
<h2>Net pay and the calendar</h2>
<p>There is some IRPEF on this benefit, but not much. Under the ${h.src('tuir', 'TUIR')} NASpI is employment income and gets the same tax credit as a salary, scaled to the days. In ${s.net.anni[0].anno}, with the benefit starting on ${h.date(DEC)}, estimated IRPEF is ${h.eur(s.net.anni[0].netta, 2)}, while the ${h.src('dl3', 'trattamento integrativo')} is worth ${h.eur(s.net.anni[0].integrativo, 2)}. In ${s.net.anni[1].anno} the benefit covers the whole year, the gross tax is just above the credit and the trattamento integrativo reaches ${h.eur(s.net.anni[1].integrativo, 2)}. Our monthly net figure leaves these sums out, because they are paid separately: the page on ${h.a('naspi-netta', 'net NASpI')} explains when they arrive. The calendar below shows the key months: the last full one, the first with the ${h.a('riduzione-naspi', 'reduction')} and the end of the second year.</p>
${tabMesi(h, R, undefined, undefined, PICK, 'Key months of NASpI on an average of ' + h.eur(R))}
<h2>If your average is higher</h2>
<p>Past the threshold NASpI grows slowly. The page on ${h.a('naspi-stipendio-1800', 'NASpI on €1,800')} shows how the second rate adds up, while the one on ${h.a('naspi-stipendio-1000', 'NASpI on €1,000')} covers incomes where IRPEF disappears. All the figures for the year are summed up on the ${h.a('naspi-2026', 'NASpI 2026')} page. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
