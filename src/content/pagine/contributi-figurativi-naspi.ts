import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

const MEDIE = [1300, 2000, 2800, 3500, 4500, 6000];

const tabella = (h: Helpers, it: boolean) => h.table(
  it ? ['Retribuzione media', 'NASpI primo mese', 'Retribuzione accreditata', 'Parte non coperta'] : ['Average pay', 'NASpI month one', 'Pay credited', 'Part not covered'],
  MEDIE.map((m) => { const f = h.M.retribuzioneFigurativa(m); return [h.eur(m), h.eur(h.M.importoMensile(m).importo, 2), h.eur(f, 2), h.eur(Math.max(m - f, 0), 2)]; }),
  it ? 'Valori mensili 2026. La retribuzione accreditata è la base su cui si calcolano i contributi figurativi.' : 'Monthly 2026 values. The pay credited is the base on which notional contributions are worked out.',
  ['l', 'r', 'r', 'r'],
);

export default defineGuide({
  id: 'contributi-figurativi-naspi',
  group: 'importo',
  order: 7,
  tool: 'sim',
  outil: { vista: 'importo' },
  related: ['naspi-over-55', 'massimale-naspi', 'naspi-anticipata', 'durata-naspi', 'naspi-2026'],
  sources: ['dlgs22', 'circ4', 'scheda'],
  it: {
    slug: 'contributi-figurativi-naspi',
    nav: 'Contributi figurativi',
    card: 'Su quale retribuzione l’INPS accredita i contributi per la pensione durante la NASpI, il tetto del 2026 e il caso dell’anticipazione.',
    title: 'Contributi figurativi NASpI 2026: cosa vale per la pensione',
    description: 'Contributi figurativi NASpI 2026: calcolati sullo stipendio medio fino a 1,4 volte l’importo massimo, utili per la pensione, persi con l’anticipazione.',
    h1: 'Contributi figurativi della NASpI: la pensione durante la disoccupazione',
    intro: 'Mentre ricevi la NASpI la tua posizione per la pensione non resta ferma. Inserisci lo stipendio: il simulatore mostra l’indennità, e il riquadro qui sotto la retribuzione su cui l’INPS accredita i contributi figurativi.',
    resume: (h) => `Per tutti i periodi in cui ricevi la NASpI l’INPS accredita contributi figurativi, cioè contributi che nessuno versa ma che contano come se fossero stati pagati. L’articolo 12 del decreto legislativo n. 22 del 2015 li rapporta alla stessa retribuzione media mensile usata per calcolare l’indennità, non all’indennità stessa, entro un tetto pari a ${h.num(h.P.naspi.figurativa_moltiplicatore, 1)} volte l’importo massimo mensile della NASpI dell’anno: nel 2026 il tetto è di ${h.eur(h.M.tettoFigurativa(), 2)}. Chi guadagnava ${h.eur(2000)} al mese riceve una NASpI di ${h.eur(h.M.importoMensile(2000).importo, 2)}, ma per la pensione si vede accreditare una retribuzione di ${h.eur(h.M.retribuzioneFigurativa(2000), 2)}. I figurativi contano per raggiungere i requisiti della pensione e ne aumentano l’importo. Una regola di salvaguardia impedisce che retribuzioni figurative più basse abbassino la media su cui si calcola la parte retributiva. L’anticipazione della NASpI, invece, non dà diritto ai contributi figurativi: chi la chiede rinuncia a quelli dei mesi residui.`,
    faqs: (h) => [
      { q: 'I contributi della NASpI contano per la pensione anticipata?', a: 'Contano come anzianità contributiva: la legge lo dice espressamente anche per i periodi esclusi dal calcolo della retribuzione pensionabile. Alcune forme di uscita anticipata hanno però regole proprie sui contributi figurativi, quindi prima di contare su una data è bene far verificare l’estratto conto da un patronato.' },
      { q: 'Dove vedo i contributi figurativi della NASpI?', a: 'Nell’estratto conto contributivo, che si consulta nell’area riservata MyINPS. I periodi di disoccupazione indennizzata compaiono come contribuzione figurativa, di solito qualche tempo dopo la fine dell’indennità. Se mancano o hanno importi strani, si può chiedere la rettifica all’INPS, anche tramite patronato, allegando la lettera di accoglimento della domanda.' },
      { q: 'La regola di salvaguardia serve anche a chi è tutto nel contributivo?', a: 'No, perché non ce n’è bisogno. Nel sistema contributivo non si calcola una retribuzione pensionabile media: ogni contributo si aggiunge al montante e viene rivalutato. I figurativi della NASpI, quindi, possono solo aumentare la pensione, mai abbassarla, anche quando la retribuzione accreditata è più bassa dello stipendio di prima.' },
    ],
    body: (h) => {
      const alto = 4500, f = h.M.retribuzioneFigurativa(alto);
      return `<h2>Contributi figurativi e NASpI: che cosa dice l’articolo 12</h2>
<p>L’${h.src('dlgs22', 'articolo 12 del d.lgs. n. 22 del 2015')} ha due commi. Il primo stabilisce la base: la contribuzione figurativa è rapportata alla retribuzione dell’articolo 4, comma 1, cioè alla retribuzione media mensile degli ultimi quattro anni, entro un limite di ${h.num(h.P.naspi.figurativa_moltiplicatore, 1)} volte l’importo massimo mensile della NASpI per l’anno in corso. Con l’importo massimo del 2026 fissato dalla ${h.src('circ4', 'circolare INPS n. 4')} in ${h.eur(h.P.naspi.importo_massimo, 2)}, il limite è ${h.eur(h.M.tettoFigurativa(), 2)} al mese. Il secondo comma protegge la pensione: le retribuzioni figurative, rivalutate, non entrano nella retribuzione pensionabile se sono più basse della media ottenuta senza di esse, pur restando valide come anzianità contributiva.</p>
<h2>Indennità e contributi non sono la stessa cosa</h2>
<p>La differenza tra ciò che ricevi e ciò che viene accreditato è grande. L’indennità segue la formula del ${h.pct(h.P.naspi.quota_base, 0)} e del ${h.pct(h.P.naspi.quota_eccedenza, 0)}, si ferma al massimale e dopo alcuni mesi cala; i contributi figurativi si calcolano invece sulla retribuzione piena, fino al tetto, e non subiscono la riduzione mensile. Per chi guadagnava fino a ${h.eur(h.M.tettoFigurativa(), 2)} al mese, quindi, la posizione per la pensione cresce come se lo stipendio non si fosse interrotto. Chi guadagnava di più perde solo la parte oltre il tetto: con ${h.eur(alto)} di retribuzione media vengono accreditati ${h.eur(f, 2)} e restano scoperti ${h.eur(alto - f, 2)} al mese.</p>
${tabella(h, true)}
<!--mini:figurativa-->
<h2>Per la pensione: requisiti e importo</h2>
<p>I mesi di NASpI contano due volte. Contano per i requisiti, perché aggiungono settimane di anzianità contributiva utili per la pensione di vecchiaia o anticipata. E contano per l’importo: nella parte calcolata con il sistema contributivo, la retribuzione accreditata genera contributi che entrano nel montante come quelli di un lavoro. Per la parte retributiva, che riguarda solo chi ha contributi prima del 1996, scatta la salvaguardia del secondo comma. Per chi ha superato i ${h.num(h.P.naspi.eta_over)} anni questo è spesso il vero valore della NASpI, come spiega la pagina sulla ${h.a('naspi-over-55', 'NASpI dopo i 55 anni')}. Una durata più lunga, quindi, vale anche come contributi: le regole sono nella pagina sulla ${h.a('durata-naspi', 'durata della NASpI')}.</p>
<h2>L’anticipazione rinuncia ai contributi</h2>
<p>Chi chiede la ${h.a('naspi-anticipata', 'NASpI anticipata')} per aprire un’attività riceve in un colpo l’importo che restava da percepire, ma per quei mesi l’INPS non accredita contributi figurativi: lo dice l’articolo 8, comma 2, dello stesso decreto. È un costo nascosto della scelta. I contributi dell’attività aperta, versati alla gestione degli artigiani, dei commercianti o alla gestione separata, possono compensarlo almeno in parte, ma su basi diverse. Prima di chiedere l’anticipazione conviene quindi confrontare l’importo incassato con i contributi che si perdono. La ${h.src('scheda', 'scheda INPS')} ricorda la stessa regola. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
  en: {
    slug: 'naspi-pension-contributions',
    nav: 'Pension contributions',
    card: 'The pay on which INPS credits pension contributions during NASpI, the 2026 ceiling and what happens with the lump sum.',
    title: 'NASpI pension contributions 2026: what counts in Italy',
    description: 'NASpI pension contributions in Italy for 2026: credited on average pay up to 1.4 times the maximum benefit, counted for your pension, lost with the lump sum.',
    h1: 'Pension contributions on NASpI: your pension while unemployed',
    intro: 'While you receive NASpI your pension record does not stand still. Enter your pay: the simulator shows the benefit, and the box below shows the pay on which INPS credits notional contributions.',
    resume: (h) => `For every period in which you receive NASpI, Italy’s unemployment benefit, INPS credits notional contributions (contributi figurativi): contributions nobody pays in but which count as if they had been paid. Article 12 of Legislative Decree 22 of 2015 links them to the same average monthly pay used to work out the benefit, not to the benefit itself, up to a ceiling of ${h.num(h.P.naspi.figurativa_moltiplicatore, 1)} times the year’s maximum monthly NASpI: in 2026 that ceiling is ${h.eur(h.M.tettoFigurativa(), 2)}. Someone who earned ${h.eur(2000)} a month receives NASpI of ${h.eur(h.M.importoMensile(2000).importo, 2)}, yet has pay of ${h.eur(h.M.retribuzioneFigurativa(2000), 2)} credited towards their pension. These contributions count towards the conditions for a pension and raise its amount. A safeguard stops lower notional pay from dragging down the average used for the earnings-related part. The lump-sum NASpI, on the other hand, gives no notional contributions: if you ask for it you give up those for the remaining months.`,
    faqs: (h) => [
      { q: 'Do NASpI contributions count for early retirement?', a: 'They count as length of contributions: the law says so in so many words, even for periods left out of the pensionable pay calculation. Some early-exit schemes have their own rules on notional contributions, though, so before relying on a date have a patronato, a free advice centre, check your contribution statement.' },
      { q: 'Where can I see my NASpI contributions?', a: 'In your contribution statement (estratto conto contributivo), available in the MyINPS personal area. Periods of paid unemployment show up as notional contributions, usually some time after the benefit ends. If they are missing or the amounts look wrong, you can ask INPS to correct them.' },
      { q: 'Does the safeguard matter if my whole pension is contribution-based?', a: 'No, because it is not needed. Under the contribution-based system there is no average pensionable pay: each contribution is added to your pension pot and uprated over time. NASpI notional contributions can therefore only raise your pension, never lower it.' },
    ],
    body: (h) => {
      const alto = 4500, f = h.M.retribuzioneFigurativa(alto);
      return `<h2>NASpI pension contributions: what article 12 says</h2>
<p>${h.src('dlgs22', 'Article 12 of Legislative Decree 22 of 2015')} has two paragraphs. The first sets the base: notional contributions are linked to the pay in article 4(1), that is your average monthly pay over the last four years, up to ${h.num(h.P.naspi.figurativa_moltiplicatore, 1)} times the maximum monthly NASpI for the current year. With the 2026 maximum fixed by ${h.src('circ4', 'INPS circular 4')} at ${h.eur(h.P.naspi.importo_massimo, 2)}, the ceiling is ${h.eur(h.M.tettoFigurativa(), 2)} a month. The second paragraph protects your pension: notional pay, once uprated, is left out of pensionable pay if it is lower than the average worked out without it, while still counting as length of contributions.</p>
<h2>The benefit and the contributions are not the same thing</h2>
<p>The gap between what you receive and what is credited is wide. The benefit follows the ${h.pct(h.P.naspi.quota_base, 0)} and ${h.pct(h.P.naspi.quota_eccedenza, 0)} formula, stops at the cap and falls after a few months; notional contributions are worked out on your full pay, up to the ceiling, and are not cut month by month. If you earned up to ${h.eur(h.M.tettoFigurativa(), 2)} a month, your pension record grows as if your salary had never stopped. Higher earners only lose the part above the ceiling: on average pay of ${h.eur(alto)}, ${h.eur(f, 2)} is credited and ${h.eur(alto - f, 2)} a month is left uncovered.</p>
${tabella(h, false)}
<!--mini:figurativa-->
<h2>For your pension: conditions and amount</h2>
<p>Months on NASpI count twice. They count towards the conditions, adding weeks of contributions that help you reach an old-age or early pension. And they count towards the amount: in the part of your pension worked out under the contribution-based system, the credited pay generates contributions that go into your pension pot just like a job’s. For the earnings-related part, which only concerns people with contributions before 1996, the safeguard in the second paragraph applies. For people past ${h.num(h.P.naspi.eta_over)} this is often the real value of NASpI, as the page on ${h.a('naspi-over-55', 'NASpI over 55')} explains. A longer claim is therefore also worth more contributions; the rules are on the page about ${h.a('durata-naspi', 'NASpI duration')}.</p>
<h2>The lump sum gives up the contributions</h2>
<p>If you ask for the ${h.a('naspi-anticipata', 'lump-sum NASpI')} to start a business, you receive the remaining benefit in one go, but INPS credits no notional contributions for those months: article 8(2) of the same decree says so. It is a hidden cost of that choice. The contributions you pay on the new business, to the scheme for craft workers, for traders or the separate scheme (gestione separata), can make up for it at least in part, though on a different base. Before asking for the lump sum, then, weigh the cash you get against the contributions you lose. The ${h.src('scheda', 'INPS NASpI page')} states the same rule. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`;
    },
  },
});
