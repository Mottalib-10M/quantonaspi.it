import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

/** NASpI di partenza: media di 1.600 euro. Compensi occasionali dell'anno: tre livelli. */
const MEDIA = 1600;
const LIVELLI = [1200, 3000, 4800];
const calc = (h: Helpers) => {
  const n = h.M.importoMensile(MEDIA).importo;
  return { n, righe: LIVELLI.map((r) => ({ r, c: h.M.cumulo('occasionale', r, n) })) };
};

export default defineGuide({
  id: 'naspi-lavoro-occasionale',
  group: 'lavoro',
  order: 4,
  tool: 'cumulo',
  outil: { defaultTipo: 'occasionale', defaultReddito: 3000 },
  related: ['naspi-e-lavoro', 'naspi-partita-iva', 'naspi-anticipata', 'requisiti-naspi', 'naspi-netta'],
  sources: ['dl50', 'dlgs22', 'scheda'],
  it: {
    slug: 'naspi-e-lavoro-occasionale',
    nav: 'NASpI e lavoro occasionale',
    card: 'Prestazioni occasionali con Libretto Famiglia o contratto INPS: la NASpI resta intera entro il limite annuo.',
    title: 'NASpI e lavoro occasionale 2026: limite annuo e cumulo',
    description: 'NASpI e lavoro occasionale nel 2026: con Libretto Famiglia o contratto PrestO la NASpI resta intera entro il limite annuo. Cosa cambia con la ritenuta.',
    h1: 'NASpI e lavoro occasionale: quando la prestazione resta intera',
    intro: 'Indica i compensi occasionali che prevedi nell’anno e la tua NASpI mensile: il calcolo verifica il limite annuo delle prestazioni occasionali INPS. Sotto la pagina spiega perché la ricevuta con ritenuta d’acconto segue un’altra regola.',
    resume: (h) => `Le prestazioni occasionali regolate dall’articolo 54-bis del decreto-legge n. 50 del 2017, cioè i lavori pagati con il Libretto Famiglia o con il contratto di prestazione occasionale sulla piattaforma INPS, si possono svolgere durante la NASpI senza che la prestazione venga ridotta. La legge stabilisce che questi compensi non incidono sullo stato di disoccupazione e sono esenti da imposte, entro un limite di ${h.eur(h.P.naspi.cumulo.occasionale_soglia)} per anno civile per ciascun lavoratore, sommando tutti i committenti. Per un singolo committente il tetto è più basso. Chi riceve la NASpI quindi può fare la babysitter, piccoli lavori domestici o aiutare in un’impresa per qualche giornata, purché il pagamento passi dai canali INPS. Diverso è il lavoro autonomo occasionale con ricevuta e ritenuta d’acconto, previsto dal codice civile: per l’INPS è un’attività autonoma e segue la regola della NASpI ridotta, con la comunicazione del reddito previsto entro un mese.`,
    faqs: (h) => [
      { q: 'Devo comunicare all’INPS le prestazioni con il Libretto Famiglia?', a: 'Il pagamento con il Libretto Famiglia o con il contratto di prestazione occasionale passa già dalla piattaforma INPS, che registra committente, giornate e compenso. Non serve quindi la comunicazione del reddito previsto richiesta per il lavoro dipendente o autonomo. Conviene però tenere traccia dei compensi dell’anno, perché il limite riguarda la somma di tutti i committenti.' },
      { q: 'La ricevuta con ritenuta d’acconto è lavoro occasionale?', a: `Nel linguaggio comune sì, ma per la NASpI no. La prestazione autonoma occasionale dell’articolo 2222 del codice civile, pagata con ricevuta e ritenuta, è trattata come lavoro autonomo: la NASpI resta solo se il reddito annuo previsto è sotto ${h.eur(h.P.naspi.cumulo.autonomo_soglia)} ed è ridotta in proporzione, con la comunicazione all’INPS entro un mese dall’inizio.` },
      { q: 'Che cosa succede se supero il limite annuo?', a: 'Oltre il limite il lavoro non rientra più nelle prestazioni occasionali previste dalla legge e il rapporto va inquadrato in un altro modo, come lavoro dipendente o autonomo, con le regole di cumulo che valgono per quel tipo. Il calcolo qui sopra segnala il superamento: in quel caso conviene chiedere all’INPS o a un patronato come trattare i compensi in più.' },
    ],
    body: (h) => {
      const { n, righe } = calc(h);
      const C = h.P.naspi.cumulo;
      const it = h.lang === 'it';
      return `<h2>NASpI e lavoro occasionale: che cosa sono le prestazioni occasionali</h2>
<p>L’${h.src('dl50', 'articolo 54-bis del d.l. n. 50 del 2017')} ha sostituito i vecchi voucher con due strumenti gestiti dall’INPS. Il Libretto Famiglia serve alle persone fisiche, fuori dall’attività d’impresa, per pagare piccoli lavori domestici, giardinaggio, assistenza a bambini, anziani o persone con disabilità, ripetizioni private. Il contratto di prestazione occasionale, chiamato PrestO, serve a imprese, professionisti ed enti entro i limiti dimensionali fissati dalla legge. In entrambi i casi il committente registra la prestazione sulla piattaforma INPS, versa il compenso con contributi e assicurazione inclusi, e l’INPS paga il lavoratore. Il limite annuo per ciascun prestatore, sommando tutti i committenti, è di ${h.eur(C.occasionale_soglia)}; per lo stesso committente il tetto è più basso, e alcuni settori, come l’edilizia, sono esclusi.</p>
<h2>Perché la NASpI resta intera</h2>
<p>Lo stesso articolo stabilisce che i compensi delle prestazioni occasionali non incidono sullo stato di disoccupazione. È questa la differenza con il lavoro dipendente e con la partita IVA: lì la NASpI scende dell’${h.pct(C.riduzione_quota, 0)} del reddito guadagnato, qui no. Chi lavora qualche ora con il Libretto Famiglia tiene quindi la NASpI piena, senza la comunicazione del reddito previsto richiesta dall’${h.src('dlgs22', 'articolo 9 o dall’articolo 10 del decreto NASpI')}. I compensi sono anche esenti da IRPEF, quindi non si sommano alla NASpI nella dichiarazione. La tabella mostra tre livelli di compenso annuo con una NASpI di partenza di ${h.eur(n, 2)}, quella di chi aveva una retribuzione media di ${h.eur(MEDIA)}.</p>
${h.table(
  it ? ['Compensi occasionali nell’anno', 'Entro il limite', 'NASpI al mese'] : ['Occasional pay in the year', 'Within the limit', 'NASpI a month'],
  righe.map(({ r, c }) => [h.eur(r), c.esito === 'intera' ? (it ? 'Sì' : 'Yes') : 'No', h.eur(c.naspiRidotta, 2)]),
  it ? `Prestazioni con Libretto Famiglia o PrestO, limite annuo di ${h.eur(C.occasionale_soglia)}` : `Work paid through Libretto Famiglia or PrestO, yearly limit of ${h.eur(C.occasionale_soglia)}`,
  ['r', 'l', 'r'],
)}
<h2>La ricevuta con ritenuta è un’altra cosa</h2>
<p>Molti chiamano lavoro occasionale anche l’incarico pagato con una ricevuta e la ritenuta d’acconto, senza partita IVA. Per il codice civile è un contratto d’opera, previsto dall’articolo 2222, e per l’INPS è un’attività di lavoro autonomo. Durante la NASpI segue quindi la regola dell’articolo 10: la prestazione resta solo se il reddito annuo previsto è sotto ${h.eur(C.autonomo_soglia)}, viene ridotta dell’${h.pct(C.riduzione_quota, 0)} di quel reddito e il reddito va comunicato all’INPS entro un mese dall’inizio, come spiega la pagina sulla ${h.a('naspi-partita-iva', 'NASpI con partita IVA')}. Sbagliare canale costa caro: una ricevuta non comunicata può far decadere la NASpI, mentre la stessa somma pagata con il Libretto Famiglia non l’avrebbe toccata.</p>
<h2>Prima di accettare un lavoretto</h2>
<p>Chiedi al committente come intende pagarti. Se è una famiglia e il lavoro è domestico, il Libretto Famiglia è lo strumento giusto e protegge la NASpI. Se è un’impresa, verifica che possa usare il contratto di prestazione occasionale; altrimenti ti proporrà un contratto da dipendente, con le regole del ${h.a('naspi-e-lavoro', 'lavoro part-time')}, o una ricevuta, con quelle del lavoro autonomo. Tieni nota dei compensi dell’anno, perché il limite è annuale e conta la somma. La ${h.src('scheda', 'scheda INPS sulla NASpI')} resta il riferimento per le variazioni da comunicare. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-and-occasional-work',
    nav: 'NASpI and occasional work',
    card: 'Occasional jobs paid through Libretto Famiglia or the INPS contract: NASpI stays whole within the yearly limit.',
    title: 'NASpI and occasional work 2026: the yearly limit explained',
    description: 'NASpI and occasional work in Italy for 2026: jobs paid via Libretto Famiglia or PrestO leave NASpI whole within a yearly cap. Receipts follow other rules.',
    h1: 'NASpI and occasional work: when the benefit stays whole',
    intro: 'Enter the occasional pay you expect over the year and your monthly NASpI: the calculation checks the yearly limit for INPS occasional work. The page then explains why a freelance receipt with withholding tax follows a different rule.',
    resume: (h) => `Occasional work under article 54-bis of Decree-Law 50 of 2017, meaning jobs paid through the Libretto Famiglia or the occasional work contract on the INPS platform, can be done while on NASpI without the benefit being reduced. The law says this pay does not affect unemployed status and is tax-free, up to ${h.eur(h.P.naspi.cumulo.occasionale_soglia)} per calendar year for each worker, adding up every client. For a single client the cap is lower. Someone on NASpI can therefore babysit, do small household jobs or help a business for a few days, as long as payment goes through the INPS channels. Self-employed occasional work paid with a receipt and withholding tax, as provided in the civil code, is different: INPS treats it as self-employment, so it follows the reduced-NASpI rule, with notice of expected income within one month.`,
    faqs: (h) => [
      { q: 'Do I have to report Libretto Famiglia jobs to INPS?', a: 'Payment through the Libretto Famiglia or the occasional work contract already goes through the INPS platform, which records client, days and pay. So you do not need the expected-income notice required for employee or self-employed work. Do keep track of what you earn over the year, because the limit covers all clients together.' },
      { q: 'Is a receipt with withholding tax occasional work?', a: `In everyday speech yes, but not for NASpI. Self-employed occasional work under article 2222 of the civil code, paid with a receipt and withholding tax, is treated as self-employment: NASpI continues only if expected yearly income is below ${h.eur(h.P.naspi.cumulo.autonomo_soglia)}, it is reduced in proportion, and you must notify INPS within one month of starting.` },
      { q: 'What happens if I go over the yearly limit?', a: 'Above the limit the work no longer counts as occasional work under the law, and it has to be framed some other way, as employee or self-employed work, with the combining rules for that type. The calculation above flags when you go over: in that case ask INPS or a patronato how the extra pay should be handled.' },
    ],
    body: (h) => {
      const { n, righe } = calc(h);
      const C = h.P.naspi.cumulo;
      return `<h2>What counts as occasional work</h2>
<p>${h.src('dl50', 'Article 54-bis of Decree-Law 50 of 2017')} replaced the old vouchers with two tools run by INPS. The Libretto Famiglia is for private individuals, outside any business, to pay for small household jobs, gardening, care of children, older or disabled people, and private tutoring. The occasional work contract, known as PrestO, is for businesses, professionals and organisations within size limits set by law. In both cases the client registers the job on the INPS platform and pays the fee with contributions and insurance included, and INPS pays the worker. The yearly limit per worker, across all clients, is ${h.eur(C.occasionale_soglia)}; for a single client the cap is lower, and some sectors, such as construction, are excluded.</p>
<h2>Why NASpI stays whole</h2>
<p>The same article says that pay for occasional work does not affect unemployed status. That is the difference from employee work and from a VAT number: there NASpI falls by ${h.pct(C.riduzione_quota, 0)} of what you earn, here it does not. Someone working a few hours through the Libretto Famiglia keeps full NASpI, without the expected-income notice required by ${h.src('dlgs22', 'article 9 or article 10 of the NASpI decree')}. The pay is also exempt from IRPEF, so it is not added to NASpI in your tax return. The table shows three levels of yearly pay with a starting NASpI of ${h.eur(n, 2)}, the amount for someone whose average pay was ${h.eur(MEDIA)}.</p>
${h.table(
  ['Occasional pay in the year', 'Within the limit', 'NASpI a month'],
  righe.map(({ r, c }) => [h.eur(r), c.esito === 'intera' ? 'Yes' : 'No', h.eur(c.naspiRidotta, 2)]),
  `Work paid through Libretto Famiglia or PrestO, yearly limit of ${h.eur(C.occasionale_soglia)}`,
  ['r', 'l', 'r'],
)}
<h2>A receipt with withholding tax is something else</h2>
<p>Many people also call it occasional work when a job is paid with a receipt and withholding tax, without a VAT number. Under the civil code it is a contract for services under article 2222, and for INPS it is self-employment. While on NASpI it therefore follows the article 10 rule: the benefit continues only if expected yearly income is below ${h.eur(C.autonomo_soglia)}, it is reduced by ${h.pct(C.riduzione_quota, 0)} of that income, and the income must be reported to INPS within one month of starting, as the page on ${h.a('naspi-partita-iva', 'NASpI and self-employment')} explains. Using the wrong channel is costly: an unreported receipt can cost you NASpI, while the same sum paid through the Libretto Famiglia would not have touched it.</p>
<h2>Before you take on a small job</h2>
<p>Ask the client how they plan to pay you. If it is a household and the work is domestic, the Libretto Famiglia is the right tool and protects your NASpI. If it is a business, check whether it can use the occasional work contract; otherwise it will offer you an employee contract, under the ${h.a('naspi-e-lavoro', 'part-time work')} rules, or a receipt, under the self-employment rules. Keep a note of what you earn during the year, because the limit is yearly and the total is what counts. The ${h.src('scheda', 'INPS page on NASpI')} remains the reference for changes you must report. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
