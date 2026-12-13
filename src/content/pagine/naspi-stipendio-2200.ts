import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import { sim, DEC, S2 } from '../../lib/stipendio';

/** Retribuzione media mensile della pagina. */
const R = 2200;
/** Mesi mostrati nella tabella del tasso di sostituzione. */
const PICK = [1, 5, 6, 8, 10, 12, 15, 18, 21, 24];

/** Quanto vale la NASpI in rapporto alla retribuzione media, mese per mese. */
function tabSostituzione(h: Helpers) {
  const s = sim(h, R), it = h.lang === 'it';
  const rows = s.mesi.filter((m) => PICK.includes(m.k)).map((m) => [h.num(m.k), h.eur(m.mensile, 2), h.pct(m.mensile / R, 1), h.eur(R - m.mensile, 2)]);
  return h.table(
    [it ? 'Mese' : 'Month', it ? 'NASpI mensile lorda' : 'Gross monthly NASpI', it ? 'Rispetto alla media' : 'Share of average pay', it ? 'Differenza con la media' : 'Gap with average pay'],
    rows,
    it ? `Tasso di sostituzione della NASpI con ${h.eur(R)} di media` : `NASpI replacement rate on an average of ${h.eur(R)}`,
    ['l', 'r', 'r', 'r'],
  );
}

export default defineGuide({
  id: 'naspi-stipendio-2200',
  group: 'stipendio',
  order: 4,
  tool: 'sim',
  outil: { vista: 'importo', defaultUnita: 'mese', defaultImporto: R },
  related: ['naspi-stipendio-1800', 'naspi-stipendio-2800', 'riduzione-naspi', 'naspi-anticipata', 'pagamento-naspi'],
  sources: ['dlgs22', 'circ4', 'scheda'],
  it: {
    slug: 'naspi-con-stipendio-di-2200-euro',
    nav: 'NASpI con 2.200 €',
    card: 'Impiegati qualificati: quanto della retribuzione sostituisce la NASpI, come si allarga la distanza in 24 mesi e il totale.',
    title: 'NASpI con 2.200 euro di stipendio: quanto si perde nel 2026',
    description: 'NASpI con 2.200 euro di retribuzione media: tasso di sostituzione mese per mese, calo in 24 mesi con la riduzione del 3% e totale sulla durata massima 2026.',
    h1: 'NASpI con uno stipendio di 2.200 euro al mese',
    intro: 'Con 2.200 euro di media, il livello di molti impiegati qualificati e tecnici, la NASpI copre una parte dello stipendio che si restringe mese dopo mese. Qui misuriamo quella distanza e quanto vale l’indennità sull’intero periodo.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi, u = s.mesi[s.mesi.length - 2];
      return `Con una retribuzione media mensile di ${h.eur(R)} la NASpI del primo mese è di ${h.eur(s.importo, 2)} lordi, il ${h.pct(s.importo / R, 1)} della media: ${h.eur(s.base, 2)} vengono dalla quota del ${h.pct(N.quota_base, 0)} sulla soglia di ${h.eur(N.retribuzione_riferimento, 2)} e ${h.eur(s.eccedenza, 2)} dal ${h.pct(N.quota_eccedenza, 0)} sulla parte che la supera. Il rapporto peggiora con il tempo, perché dal ${h.num(s.meseRiduzione)}° mese l’importo cala del ${h.pct(N.riduzione_mensile, 0)} al mese: al ${h.num(12)}° mese la NASpI vale ${h.eur(s.mesi[11].mensile, 2)}, il ${h.pct(s.mesi[11].mensile / R, 1)} della media, e al ${h.num(u.k)}° mese ${h.eur(u.mensile, 2)}, appena il ${h.pct(u.mensile / R, 1)}. Con quattro anni di contributi la durata è di ${h.num(s.durata.mesi, 1)} mesi e il totale lordo arriva a ${h.eur(s.totale)}, cioè il ${h.pct(s.totale / (R * s.durata.mesi), 1)} di quello che avresti guadagnato con la stessa media nello stesso periodo. Sulla NASpI non si pagano contributi a proprio carico, quindi il confronto in netto è un po’ meno severo di quello in lordo.`;
    },
    faqs: (h) => {
      const s = sim(h, R);
      return [
        { q: 'Con 2.200 euro di media conviene chiedere la NASpI anticipata?', a: `Solo se hai un progetto di lavoro autonomo o d’impresa solido. L’anticipazione paga in un’unica soluzione, in due rate per le domande dal ${h.P.naspi.anticipazione.due_rate_dal.slice(0, 4)}, quello che resta della NASpI, già calcolato con le riduzioni che sarebbero scattate. Su ${h.eur(R)} di media e quattro anni di contributi l’intera indennità vale ${h.eur(s.totale)} lordi. Il calcolo è nella pagina sulla ${h.a('naspi-anticipata', 'NASpI anticipata')}.` },
        { q: 'Su 2.200 euro di media, la NASpI scende anche quando trovo un lavoro breve?', a: `Un contratto di lavoro dipendente fino a ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} mesi, con un reddito sopra la soglia del cumulo, sospende la NASpI, che riprende alla fine dal punto in cui si era fermata. Le settimane non pagate durante la sospensione non vanno perse: restano da godere alla ripresa. Regole e termini per comunicare il lavoro all’INPS sono nella pagina su ${h.a('naspi-e-lavoro', 'NASpI e lavoro')}.` },
        { q: `Perché la mia NASpI di 2.200 euro di media è più bassa del ${h.pct(s.importo / R, 0)} che mi aspettavo?`, a: `Di solito per due motivi: la media degli ultimi quattro anni è più bassa dell’ultimo stipendio, perché comprende anni con paga minore, periodi part-time o assenze retribuite meno; oppure hai superato il ${h.num(s.ultimoPieno)}° mese e la riduzione è già scattata. L’importo del primo mese su ${h.eur(R)} è ${h.eur(s.importo, 2)}: se la lettera INPS dice meno, controlla nell’estratto conto le retribuzioni degli anni più lontani.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, s2 = sim(h, R, S2), u = s.mesi[s.mesi.length - 2];
      const primoAnno = s.mesi.slice(0, 12).reduce((t, m) => t + m.lordo, 0);
      const secondoAnno = s.mesi.slice(12).reduce((t, m) => t + m.lordo, 0);
      return `<h2>NASpI con 2.200 euro di stipendio: quanto copre il primo mese</h2>
<p>Il tasso di sostituzione è la parte di reddito che un’indennità rimpiazza. Per la NASpI non è fisso: dipende dalla media, perché l’${h.src('dlgs22', 'articolo 4 del d.lgs. n. 22 del 2015')} paga il ${h.pct(N.quota_base, 0)} fino alla soglia e solo il ${h.pct(N.quota_eccedenza, 0)} oltre. Con ${h.eur(R)} di media la soglia del 2026, ${h.eur(N.retribuzione_riferimento, 2)} secondo la ${h.src('circ4', 'circolare INPS n. 4 del 2026')}, copre il ${h.pct(N.retribuzione_riferimento / R, 0)} della retribuzione, e il resto rende poco. Il primo mese di NASpI, ${h.eur(s.importo, 2)}, sostituisce il ${h.pct(s.importo / R, 1)} della media lorda. In valore assoluto mancano ${h.eur(R - s.importo, 2)} al mese. È uno dei livelli in cui la perdita si sente di più: troppo alto per il ${h.pct(N.quota_base, 0)} pieno, troppo basso perché l’importo massimo faccia da tetto.</p>
<h2>Come si allarga la distanza in ventiquattro mesi</h2>
<p>La riduzione del ${h.pct(N.riduzione_mensile, 0)} al mese, dal ${h.num(s.meseRiduzione)}° mese per chi ha meno di ${h.num(N.eta_over)} anni alla domanda, si applica sul valore del mese precedente. Sembra poco, ma dopo ${h.num(u.k - s.meseRiduzione + 1)} tagli successivi l’importo ha perso il ${h.pct(1 - u.mensile / s.importo, 0)} del suo valore iniziale. La tabella segue la NASpI dal primo all’ultimo mese pieno: la colonna centrale mostra il tasso di sostituzione, l’ultima quanto manca rispetto alla media. Si vede bene che il primo anno conta molto più del secondo: nei primi dodici mesi ricevi ${h.eur(primoAnno)} lordi, nei mesi successivi ${h.eur(secondoAnno)}. Per chi cerca lavoro questo dà un’indicazione pratica: i primi mesi sono quelli in cui la NASpI protegge davvero. La pagina sulla ${h.a('riduzione-naspi', 'riduzione mensile')} spiega il calcolo e l’eccezione per chi ha più di ${h.num(N.eta_over)} anni.</p>
${tabSostituzione(h)}
<h2>Il totale sulla durata massima</h2>
<p>Con quattro anni pieni di contributi la NASpI arriva alla durata massima, ${h.num(s.durata.mesi, 1)} mesi, e vale in tutto ${h.eur(s.totale)} lordi, ${h.eur(s.net.totaleNetto)} dopo l’IRPEF stimata. Con due anni di contributi la durata scende a ${h.num(s2.durata.mesi, 1)} mesi e il totale a ${h.eur(s2.totale)}, ma il tasso di sostituzione medio migliora, perché mancano proprio i mesi più ridotti. Rispetto a quello che avresti guadagnato nello stesso periodo con la stessa media, il totale della NASpI sulla durata massima ne rappresenta il ${h.pct(s.totale / (R * s.durata.mesi), 1)}. Il confronto in netto è più favorevole: dalla busta paga si tolgono i contributi a carico del lavoratore, dalla NASpI no, e l’INPS accredita comunque i contributi figurativi per la pensione. I pagamenti arrivano ogni mese, come spiega la pagina sui ${h.a('pagamento-naspi', 'pagamenti della NASpI')}, e la ${h.src('scheda', 'scheda INPS')} riassume gli obblighi da rispettare per non perderli.</p>
<h2>Le medie vicine</h2>
<p>Con ${h.eur(1800)} di media la quota al ${h.pct(N.quota_eccedenza, 0)} pesa meno, come mostra la pagina sulla ${h.a('naspi-stipendio-1800', 'NASpI con 1.800 euro')}; con ${h.eur(2800)} ci si avvicina all’importo massimo e i contributi figurativi incontrano il loro tetto, come spiega la pagina sulla ${h.a('naspi-stipendio-2800', 'NASpI con 2.800 euro')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-on-2200-euro-monthly-pay',
    nav: 'NASpI on €2,200',
    card: 'Skilled employees: how much of your pay NASpI replaces, how the gap widens over 24 months and the total.',
    title: 'NASpI on €2,200 monthly pay: what you lose in 2026',
    description: 'NASpI on an average pay of €2,200: replacement rate month by month, the fall over 24 months with the 3% monthly cut and the total over the full 2026 duration.',
    h1: 'NASpI on a pay of €2,200 a month',
    intro: 'On an average of €2,200, the level of many skilled clerks and technicians, NASpI covers a share of your pay that shrinks month after month. Here we measure that gap and what the benefit is worth over the whole period.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi, u = s.mesi[s.mesi.length - 2];
      return `With an average monthly pay of ${h.eur(R)}, the first month of NASpI is ${h.eur(s.importo, 2)} gross, ${h.pct(s.importo / R, 1)} of the average: ${h.eur(s.base, 2)} comes from the ${h.pct(N.quota_base, 0)} rate on the ${h.eur(N.retribuzione_riferimento, 2)} threshold and ${h.eur(s.eccedenza, 2)} from ${h.pct(N.quota_eccedenza, 0)} on the part above it. The ratio gets worse over time, because from month ${h.num(s.meseRiduzione)} the amount drops by ${h.pct(N.riduzione_mensile, 0)} a month: in month ${h.num(12)} NASpI is worth ${h.eur(s.mesi[11].mensile, 2)}, ${h.pct(s.mesi[11].mensile / R, 1)} of the average, and in month ${h.num(u.k)} ${h.eur(u.mensile, 2)}, only ${h.pct(u.mensile / R, 1)}. With four years of contributions the duration is ${h.num(s.durata.mesi, 1)} months and the gross total reaches ${h.eur(s.totale)}, which is ${h.pct(s.totale / (R * s.durata.mesi), 1)} of what you would have earned on the same average over the same period. No employee contributions are taken from NASpI, so the comparison in net terms is a little less harsh than in gross terms.`;
    },
    faqs: (h) => {
      const s = sim(h, R);
      return [
        { q: 'On a €2,200 average, is it worth asking for NASpI as a lump sum?', a: `Only if you have a solid plan for self-employment or a business. The lump sum pays what is left of NASpI in one go, in two instalments for claims from ${h.P.naspi.anticipazione.due_rate_dal.slice(0, 4)}, already worked out with the reductions that would have applied. On an average of ${h.eur(R)} and four years of contributions the whole benefit is worth ${h.eur(s.totale)} gross. The sum is on the page about ${h.a('naspi-anticipata', 'NASpI as a lump sum')}.` },
        { q: 'On a €2,200 average, does NASpI also drop when I take a short job?', a: `An employment contract of up to ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} months, paying above the threshold for combining, suspends NASpI, which starts again at the end from where it stopped. The weeks not paid during the suspension are not lost: they are still owed when it resumes. Rules and deadlines for telling INPS about the job are on the page about ${h.a('naspi-e-lavoro', 'NASpI and work')}.` },
        { q: `Why is my NASpI on a €2,200 average lower than the ${h.pct(s.importo / R, 0)} I expected?`, a: `Usually for one of two reasons: the four-year average is lower than your last wage, because it includes years of lower pay, part-time spells or absences paid at a reduced rate; or you are past month ${h.num(s.ultimoPieno)} and the reduction has already started. The first month on ${h.eur(R)} is ${h.eur(s.importo, 2)}: if the INPS letter says less, check the pay recorded for the earlier years in your contribution statement.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, s2 = sim(h, R, S2), u = s.mesi[s.mesi.length - 2];
      const primoAnno = s.mesi.slice(0, 12).reduce((t, m) => t + m.lordo, 0);
      const secondoAnno = s.mesi.slice(12).reduce((t, m) => t + m.lordo, 0);
      return `<h2>NASpI on €2,200 monthly pay: how much the first month covers</h2>
<p>The replacement rate is the share of income a benefit replaces. For NASpI it is not fixed: it depends on the average, because ${h.src('dlgs22', 'article 4 of Legislative Decree 22 of 2015')} pays ${h.pct(N.quota_base, 0)} up to the threshold and only ${h.pct(N.quota_eccedenza, 0)} above it. On an average of ${h.eur(R)}, the 2026 threshold of ${h.eur(N.retribuzione_riferimento, 2)}, set by ${h.src('circ4', 'INPS circular 4 of 2026')}, covers ${h.pct(N.retribuzione_riferimento / R, 0)} of your pay, and the rest yields little. The first month of NASpI, ${h.eur(s.importo, 2)}, replaces ${h.pct(s.importo / R, 1)} of gross average pay. In plain money you are ${h.eur(R - s.importo, 2)} a month short. This is one of the levels where the loss is felt most: too high for the full ${h.pct(N.quota_base, 0)}, too low for the maximum to act as a ceiling.</p>
<h2>How the gap widens over twenty-four months</h2>
<p>The ${h.pct(N.riduzione_mensile, 0)} monthly cut, from month ${h.num(s.meseRiduzione)} for anyone under ${h.num(N.eta_over)} when applying, is applied to the previous month’s figure. It looks small, but after ${h.num(u.k - s.meseRiduzione + 1)} successive cuts the amount has lost ${h.pct(1 - u.mensile / s.importo, 0)} of its starting value. The table follows NASpI from the first to the last full month: the middle column shows the replacement rate, the last one how far you are from your average pay. It makes clear that the first year counts far more than the second: in the first twelve months you receive ${h.eur(primoAnno)} gross, in the months after that ${h.eur(secondoAnno)}. For a job seeker that is a practical pointer: the early months are the ones in which NASpI really protects you. The page on the ${h.a('riduzione-naspi', 'monthly reduction')} explains the sum and the exception for people over ${h.num(N.eta_over)}.</p>
${tabSostituzione(h)}
<h2>The total over the maximum duration</h2>
<p>With four full years of contributions NASpI reaches its maximum duration, ${h.num(s.durata.mesi, 1)} months, and adds up to ${h.eur(s.totale)} gross, ${h.eur(s.net.totaleNetto)} after estimated IRPEF. With two years of contributions the duration falls to ${h.num(s2.durata.mesi, 1)} months and the total to ${h.eur(s2.totale)}, but the average replacement rate improves, because the most reduced months are exactly the ones missing. Against what you would have earned over the same period on the same average, total NASpI over the maximum duration comes to ${h.pct(s.totale / (R * s.durata.mesi), 1)}. The net comparison is kinder: employee contributions come off a payslip but not off NASpI, and INPS still credits notional pension contributions. Payments arrive every month, as the page on ${h.a('pagamento-naspi', 'NASpI payments')} explains, and the ${h.src('scheda', 'INPS page')} sums up the obligations you must meet to keep them.</p>
<h2>Nearby averages</h2>
<p>On an average of ${h.eur(1800)} the ${h.pct(N.quota_eccedenza, 0)} slice weighs less, as the page on ${h.a('naspi-stipendio-1800', 'NASpI on €1,800')} shows; on ${h.eur(2800)} you get close to the maximum and notional contributions hit their own ceiling, as the page on ${h.a('naspi-stipendio-2800', 'NASpI on €2,800')} explains. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
