import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';
import { sim, tabMedie, tabAnni, DEC } from '../../lib/stipendio';

/** Retribuzione media mensile della pagina. */
const R = 2800;
/** Medie confrontate nella tabella dei contributi figurativi. */
const MEDIE_FIG = [2000, 2400, 2800, 3200, 3600];

/** Retribuzione su cui si accreditano i contributi figurativi, per più medie. */
function tabFigurativa(h: Helpers) {
  const it = h.lang === 'it';
  const rows = MEDIE_FIG.map((m) => {
    const f = h.M.retribuzioneFigurativa(m);
    return [h.eur(m, 2), h.eur(h.M.importoMensile(m).importo, 2), h.eur(f, 2), h.eur(m - f, 2)];
  });
  return h.table(
    [it ? 'Retribuzione media' : 'Average pay', it ? 'NASpI primo mese' : 'NASpI first month', it ? 'Retribuzione figurativa' : 'Notional pensionable pay', it ? 'Parte non coperta' : 'Part not covered'],
    rows,
    it ? `Contributi figurativi: tetto di ${h.eur(h.M.tettoFigurativa(), 2)} al mese nel 2026` : `Notional contributions: ceiling of ${h.eur(h.M.tettoFigurativa(), 2)} a month in 2026`,
    ['r', 'r', 'r', 'r'],
  );
}

export default defineGuide({
  id: 'naspi-stipendio-2800',
  group: 'stipendio',
  order: 5,
  tool: 'sim',
  outil: { vista: 'importo', defaultUnita: 'mese', defaultImporto: R },
  related: ['naspi-stipendio-2200', 'naspi-stipendio-3500', 'massimale-naspi', 'contributi-figurativi-naspi', 'naspi-netta'],
  sources: ['dlgs22', 'circ4', 'tuir', 'dl3'],
  it: {
    slug: 'naspi-con-stipendio-di-2800-euro',
    nav: 'NASpI con 2.800 €',
    card: 'Quadri e tecnici esperti: quanto manca all’importo massimo, il tetto dei contributi figurativi e la distanza dallo stipendio.',
    title: 'NASpI con 2.800 euro di stipendio: importo e tetto 2026',
    description: 'NASpI con 2.800 euro di retribuzione media: importo lordo vicino al massimo 2026, contributi figurativi oltre il tetto, IRPEF e distanza dallo stipendio pieno.',
    h1: 'NASpI con uno stipendio di 2.800 euro al mese',
    intro: 'Con 2.800 euro di media, livello di quadri, tecnici esperti e impiegati con anzianità, la NASpI si avvicina all’importo massimo e smette di seguire lo stipendio. Ecco l’importo, il tetto della pensione figurativa e cosa cambia nel netto.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi, f = h.M.retribuzioneFigurativa(R);
      return `Con una retribuzione media mensile di ${h.eur(R)} la NASpI del primo mese è di ${h.eur(s.importo, 2)} lordi, appena il ${h.pct(s.importo / R, 1)} della media. Dei ${h.eur(R - N.retribuzione_riferimento, 2)} che superano la soglia di ${h.eur(N.retribuzione_riferimento, 2)} la legge riconosce solo il ${h.pct(N.quota_eccedenza, 0)}, e mancano ${h.eur(N.importo_massimo - s.importo, 2)} all’importo massimo del 2026, ${h.eur(N.importo_massimo, 2)}, che si raggiunge con una media di ${h.eur(h.M.mediaAlMassimale(), 2)}. A questo livello c’è un secondo tetto meno noto: i contributi figurativi per la pensione si accreditano su una retribuzione di al massimo ${h.eur(h.M.tettoFigurativa(), 2)} al mese, pari a ${h.num(N.figurativa_moltiplicatore, 1)} volte l’importo massimo. Sulla tua media restano scoperti ${h.eur(R - f, 2)} al mese. Con quattro anni di contributi la NASpI dura ${h.num(s.durata.mesi, 1)} mesi e vale ${h.eur(s.totale)} lordi; per un’indennità partita l’${h.date(DEC)} l’IRPEF stimata è di ${h.eur(s.net.totaleIrpef)} sull’intero periodo e il netto di ${h.eur(s.net.totaleNetto)}.`;
    },
    faqs: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return [
        { q: 'Con 2.800 euro di media la NASpI fa perdere anni di pensione?', a: `No, gli anni non si perdono: tutte le settimane di NASpI sono coperte da contributi figurativi e contano per la pensione. Si perde invece una parte di importo, perché la retribuzione figurativa è ${h.eur(h.M.retribuzioneFigurativa(R), 2)} invece di ${h.eur(R)}. Nel sistema contributivo questo riduce il montante accumulato in quei mesi. La pagina sui ${h.a('contributi-figurativi-naspi', 'contributi figurativi')} spiega il calcolo.` },
        { q: 'Su 2.800 euro di media posso integrare la NASpI con una collaborazione?', a: `Sì, con un reddito da lavoro autonomo fino a ${h.eur(N.cumulo.autonomo_soglia)} l’anno la NASpI resta, ridotta dell’${h.pct(N.cumulo.riduzione_quota, 0)} del reddito previsto. Su un’indennità di ${h.eur(s.importo, 2)} al mese conviene fare bene i conti, perché la riduzione si applica a ogni mese restante; la pagina sulla ${h.a('naspi-partita-iva', 'NASpI con partita IVA')} li fa per te.` },
        { q: 'Con 2.800 euro di media il primo anno di NASpI è meno tassato del secondo?', a: `In questo caso sì, ed è un effetto della detrazione per lavoro dipendente. Nel ${s.net.anni[0].anno} la NASpI supera di poco i ${h.eur(h.P.irpef.detrazione.soglia1)}, la fascia in cui la detrazione è più alta, e l’IRPEF stimata è di ${h.eur(s.net.anni[0].netta)}. Nel ${s.net.anni[1].anno} il reddito scende sotto quella soglia: la detrazione è più bassa, ma torna il trattamento integrativo, di ${h.eur(s.net.anni[1].integrativo)}.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, a = s.net.anni, top = h.M.mediaAlMassimale();
      return `<h2>NASpI con 2.800 euro di stipendio: quanto manca al massimo</h2>
<p>L’${h.src('dlgs22', 'articolo 4 del d.lgs. n. 22 del 2015')} mette un tetto all’indennità: nel 2026 l’importo mensile non può superare ${h.eur(N.importo_massimo, 2)}, valore fissato dalla ${h.src('circ4', 'circolare INPS n. 4 del 2026')}. Con ${h.eur(R)} di media non ci sei ancora: il primo mese vale ${h.eur(s.importo, 2)}, cioè ${h.eur(s.base, 2)} dalla quota del ${h.pct(N.quota_base, 0)} e ${h.eur(s.eccedenza, 2)} dalla quota del ${h.pct(N.quota_eccedenza, 0)}. Per toccare il tetto servirebbe una media di ${h.eur(top, 2)}, cioè ${h.eur(top - R, 2)} in più, che però porterebbero solo ${h.eur(N.importo_massimo - s.importo, 2)} di NASpI al mese. Qui la NASpI ha già smesso di seguire lo stipendio: ogni ${h.eur(100)} di media vale ${h.eur(100 * N.quota_eccedenza)} di indennità. La tabella mostra quanto vale l’ultimo tratto prima del massimo e quanto se ne perde oltre.</p>
${tabMedie(h, [2400, 2600, R, 3000, 3200, top], 'Primo mese di NASpI per retribuzione media, fino al massimo 2026')}
<h2>Il tetto dei contributi figurativi</h2>
<p>Durante la NASpI l’INPS accredita contributi figurativi, cioè contributi che non paga nessuno ma che valgono per la pensione. L’articolo 12 dello stesso decreto li calcola sulla retribuzione media che ha dato origine all’indennità, ma con un limite: ${h.num(N.figurativa_moltiplicatore, 1)} volte l’importo massimo, cioè ${h.eur(h.M.tettoFigurativa(), 2)} al mese nel 2026. Chi ha una media più bassa non si accorge del limite. Con ${h.eur(R)} invece la retribuzione figurativa si ferma a ${h.eur(h.M.retribuzioneFigurativa(R), 2)} e ${h.eur(R - h.M.retribuzioneFigurativa(R), 2)} al mese restano senza copertura. Gli anni di contributi ci sono tutti, ma il montante della pensione cresce meno che se avessi lavorato. Per una NASpI lunga quanto la tua la differenza è contenuta, perché riguarda solo i mesi di indennità; la pagina sui ${h.a('contributi-figurativi-naspi', 'contributi figurativi')} spiega come si calcolano.</p>
${tabFigurativa(h)}
<h2>IRPEF: la soglia dei ${h.eur(h.P.irpef.detrazione.soglia1)}</h2>
<p>La NASpI è reddito di lavoro dipendente per il ${h.src('tuir', 'TUIR')}, tassato per anno solare. Con ${h.eur(R)} di media e partenza l’${h.date(DEC)}, il ${a[0].anno} raccoglie ${h.eur(a[0].reddito)} di indennità: poco sopra i ${h.eur(h.P.irpef.detrazione.soglia1)}, dove la detrazione per lavoro dipendente sale di colpo con la formula del secondo scaglione. Per questo l’IRPEF stimata dell’anno è di ${h.eur(a[0].netta, 2)}, meno di quanto pagherebbe chi ha una media più bassa. Il rovescio è che sopra quella soglia il ${h.src('dl3', 'trattamento integrativo')} spetta solo in casi particolari e qui non c’è. Nel ${a[1].anno} l’indennità ridotta scende sotto la soglia, la detrazione torna fissa e il trattamento integrativo riappare. La pagina sul ${h.a('naspi-netta', 'netto della NASpI')} spiega queste soglie in dettaglio.</p>
${tabAnni(h, R, undefined, undefined, 'IRPEF e netto per anno solare con ' + h.eur(R) + ' di media')}
<h2>Le medie vicine</h2>
<p>Con ${h.eur(2200)} la distanza dallo stipendio è più contenuta, come mostra la pagina sulla ${h.a('naspi-stipendio-2200', 'NASpI con 2.200 euro')}; con ${h.eur(3500)} si supera il massimo e l’indennità non cresce più, come spiega la pagina sulla ${h.a('naspi-stipendio-3500', 'NASpI con 3.500 euro')}. Il dettaglio del tetto è nella pagina sul ${h.a('massimale-naspi', 'massimale della NASpI')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-on-2800-euro-monthly-pay',
    nav: 'NASpI on €2,800',
    card: 'Middle managers and senior technicians: how far you are from the maximum, the ceiling on notional contributions and the gap with your pay.',
    title: 'NASpI on €2,800 monthly pay: amount and 2026 ceiling',
    description: 'NASpI on an average pay of €2,800: gross amount close to the 2026 maximum, notional pension contributions above their ceiling, IRPEF and the gap with full pay.',
    h1: 'NASpI on a pay of €2,800 a month',
    intro: 'On an average of €2,800, the level of middle managers, senior technicians and long-serving staff, NASpI comes close to its maximum and stops following your pay. Here is the amount, the ceiling on notional pension contributions and what changes in net terms.',
    resume: (h) => {
      const s = sim(h, R), N = h.P.naspi, f = h.M.retribuzioneFigurativa(R);
      return `With an average monthly pay of ${h.eur(R)}, the first month of NASpI is ${h.eur(s.importo, 2)} gross, only ${h.pct(s.importo / R, 1)} of the average. Of the ${h.eur(R - N.retribuzione_riferimento, 2)} above the ${h.eur(N.retribuzione_riferimento, 2)} threshold the law pays only ${h.pct(N.quota_eccedenza, 0)}, and you are ${h.eur(N.importo_massimo - s.importo, 2)} short of the 2026 maximum of ${h.eur(N.importo_massimo, 2)}, reached on an average of ${h.eur(h.M.mediaAlMassimale(), 2)}. At this level a second, less known ceiling applies: notional pension contributions are credited on pay of at most ${h.eur(h.M.tettoFigurativa(), 2)} a month, ${h.num(N.figurativa_moltiplicatore, 1)} times the maximum benefit. On your average ${h.eur(R - f, 2)} a month is left uncovered. With four years of contributions NASpI lasts ${h.num(s.durata.mesi, 1)} months and adds up to ${h.eur(s.totale)} gross; for a benefit starting on ${h.date(DEC)}, estimated IRPEF is ${h.eur(s.net.totaleIrpef)} over the whole period and the net total ${h.eur(s.net.totaleNetto)}.`;
    },
    faqs: (h) => {
      const s = sim(h, R), N = h.P.naspi;
      return [
        { q: 'On a €2,800 average, does NASpI cost me years of pension?', a: `No, no years are lost: every week of NASpI is covered by notional contributions and counts towards your pension. What you lose is part of the amount, because the notional pay is ${h.eur(h.M.retribuzioneFigurativa(R), 2)} instead of ${h.eur(R)}. Under the contribution-based system this lowers the pot built up in those months. The page on ${h.a('contributi-figurativi-naspi', 'notional contributions')} explains the sum.` },
        { q: 'On a €2,800 average, can I top up NASpI with freelance work?', a: `Yes, with self-employed income up to ${h.eur(N.cumulo.autonomo_soglia)} a year NASpI continues, cut by ${h.pct(N.cumulo.riduzione_quota, 0)} of the expected income. On a benefit of ${h.eur(s.importo, 2)} a month it pays to do the sums carefully, because the cut applies to every remaining month; the page on ${h.a('naspi-partita-iva', 'NASpI with a partita IVA')} does them for you.` },
        { q: 'On a €2,800 average, is the first year of NASpI taxed less than the second?', a: `In this case yes, and it comes from the employment tax credit. In ${s.net.anni[0].anno} NASpI is just above ${h.eur(h.P.irpef.detrazione.soglia1)}, the band where the credit is highest, and estimated IRPEF is ${h.eur(s.net.anni[0].netta)}. In ${s.net.anni[1].anno} income falls below that line: the credit is lower, but the trattamento integrativo comes back, worth ${h.eur(s.net.anni[1].integrativo)}.` },
      ];
    },
    body: (h) => {
      const s = sim(h, R), N = h.P.naspi, a = s.net.anni, top = h.M.mediaAlMassimale();
      return `<h2>NASpI on €2,800 monthly pay: how far from the maximum</h2>
<p>${h.src('dlgs22', 'Article 4 of Legislative Decree 22 of 2015')} caps the benefit: in 2026 the monthly amount cannot exceed ${h.eur(N.importo_massimo, 2)}, the figure set by ${h.src('circ4', 'INPS circular 4 of 2026')}. On an average of ${h.eur(R)} you are not there yet: the first month is ${h.eur(s.importo, 2)}, made of ${h.eur(s.base, 2)} from the ${h.pct(N.quota_base, 0)} rate and ${h.eur(s.eccedenza, 2)} from the ${h.pct(N.quota_eccedenza, 0)} rate. Reaching the cap would take an average of ${h.eur(top, 2)}, another ${h.eur(top - R, 2)}, which would bring only ${h.eur(N.importo_massimo - s.importo, 2)} more NASpI a month. NASpI has already stopped tracking your pay here: every ${h.eur(100)} of average is worth ${h.eur(100 * N.quota_eccedenza)} of benefit. The table shows what the last stretch before the maximum is worth and how much is lost beyond it.</p>
${tabMedie(h, [2400, 2600, R, 3000, 3200, top], 'First month of NASpI by average pay, up to the 2026 maximum')}
<h2>The ceiling on notional contributions</h2>
<p>While you are on NASpI, INPS credits notional contributions: nobody pays them, but they count towards your pension. Article 12 of the same decree works them out on the average pay behind the benefit, with a limit: ${h.num(N.figurativa_moltiplicatore, 1)} times the maximum benefit, which is ${h.eur(h.M.tettoFigurativa(), 2)} a month in 2026. People on a lower average never notice it. On ${h.eur(R)}, though, the notional pay stops at ${h.eur(h.M.retribuzioneFigurativa(R), 2)} and ${h.eur(R - h.M.retribuzioneFigurativa(R), 2)} a month is left uncovered. All the years of contributions are there, but the pension pot grows more slowly than if you had been working. For a NASpI as long as yours the difference is modest, since it only concerns the months of benefit; the page on ${h.a('contributi-figurativi-naspi', 'notional contributions')} explains how they are worked out.</p>
${tabFigurativa(h)}
<h2>IRPEF: the ${h.eur(h.P.irpef.detrazione.soglia1)} line</h2>
<p>Under the ${h.src('tuir', 'TUIR')} NASpI is employment income, taxed by calendar year. On an average of ${h.eur(R)} and a start on ${h.date(DEC)}, ${a[0].anno} holds ${h.eur(a[0].reddito)} of benefit: just above ${h.eur(h.P.irpef.detrazione.soglia1)}, where the employment tax credit jumps up under the second-band formula. That is why estimated IRPEF for the year is ${h.eur(a[0].netta, 2)}, less than someone on a lower average would pay. The flip side is that above that line the ${h.src('dl3', 'trattamento integrativo')} is due only in special cases, and not here. In ${a[1].anno} the reduced benefit drops below the line, the credit becomes fixed again and the trattamento integrativo returns. The page on ${h.a('naspi-netta', 'net NASpI')} explains these thresholds in detail.</p>
${tabAnni(h, R, undefined, undefined, 'IRPEF and net pay by calendar year on an average of ' + h.eur(R))}
<h2>Nearby averages</h2>
<p>On ${h.eur(2200)} the gap with your pay is smaller, as the page on ${h.a('naspi-stipendio-2200', 'NASpI on €2,200')} shows; on ${h.eur(3500)} you pass the maximum and the benefit stops growing, as the page on ${h.a('naspi-stipendio-3500', 'NASpI on €3,500')} explains. The details of the cap are on the page about the ${h.a('massimale-naspi', 'NASpI maximum')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
