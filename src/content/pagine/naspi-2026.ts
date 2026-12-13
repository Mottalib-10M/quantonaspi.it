import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

/** Esempio della pagina : retribuzione media mensile di 2 000 euro. */
const MEDIA = 2000;
const N = (h: Helpers) => h.P.naspi;
const sc = (h: Helpers, i: number) => h.P.irpef.scaglioni[i];
/** NASpI massima di dodici mesi senza riduzione : resta sotto il primo scaglione IRPEF ? */
const annoMax = (h: Helpers) => N(h).importo_massimo * 12;

export default defineGuide({
  id: 'naspi-2026',
  group: 'diritto',
  order: 7,
  mini: 'importo',
  related: ['requisiti-naspi', 'massimale-naspi', 'naspi-anticipata', 'naspi-netta', 'riduzione-naspi', 'naspi-dimissioni'],
  sources: ['circ4', 'mess1215', 'l199', 'l207', 'circ98', 'mess2829', 'mess3649', 'l234', 'dlgs22'],
  it: {
    slug: 'naspi-2026',
    nav: 'NASpI 2026: le novità',
    card: 'Nuovo massimale, anticipazione in due rate, IRPEF al 33% e regola delle dimissioni: cosa cambia per chi chiede la NASpI nel 2026.',
    title: 'NASpI 2026: novità su importi, anticipazione e IRPEF',
    description: 'NASpI 2026: importo massimo e soglia aggiornati dall’INPS, anticipazione in due rate, IRPEF al 33% e regola delle dimissioni. Tutte le novità in una pagina.',
    h1: 'NASpI 2026: tutte le novità dell’anno',
    intro: 'Ogni gennaio l’INPS aggiorna gli importi della NASpI, e il 2026 ha portato anche due cambiamenti di legge: l’anticipazione per chi apre un’attività non si paga più tutta insieme e lo scaglione IRPEF intermedio è sceso. Qui trovi le novità in ordine, con i numeri in vigore e le fonti.',
    resume: (h) => `Nel 2026 la NASpI si calcola con una retribuzione di riferimento di ${h.eur(N(h).retribuzione_riferimento, 2)} e un importo massimo di ${h.eur(N(h).importo_massimo, 2)} al mese, fissati dalla circolare INPS n. 4 del 28 gennaio 2026. Fino a quella soglia l’indennità vale il ${h.pct(N(h).quota_base, 0)} della retribuzione media mensile, oltre si aggiunge il ${h.pct(N(h).quota_eccedenza, 0)} della parte eccedente. La legge di bilancio 2026 ha cambiato l’anticipazione: per le domande dal ${h.date(N(h).anticipazione.due_rate_dal)} chi apre un’attività riceve il ${h.pct(N(h).anticipazione.prima_quota, 0)} del residuo subito e il ${h.pct(N(h).anticipazione.seconda_quota, 0)} più avanti, come spiega il messaggio INPS n. 1215. La stessa legge ha portato lo scaglione IRPEF tra ${h.eur(sc(h, 0).fino_a ?? 0)} e ${h.eur(sc(h, 1).fino_a ?? 0)} dal 35 al ${h.pct(sc(h, 1).aliquota, 0)}. Restano in vigore la regola delle dimissioni introdotta nel 2025, la riduzione del ${h.pct(N(h).riduzione_mensile, 0)} al mese dal ${h.num(N(h).riduzione_dal_mese)}° mese, o dall’${h.num(N(h).riduzione_dal_mese_over)}° per chi ha almeno ${h.num(N(h).eta_over)} anni, e il requisito di ${h.num(N(h).settimane_minime)} settimane in quattro anni senza le trenta giornate.`,
    faqs: (h) => [
      { q: 'Le novità del 2026 valgono anche per la DIS-COLL?', a: 'Per gli importi sì: la circolare INPS n. 4 del 2026 applica alla DIS-COLL, l’indennità dei collaboratori coordinati e continuativi, la stessa retribuzione di riferimento e lo stesso importo massimo della NASpI. Requisiti, durata e domanda della DIS-COLL seguono però regole proprie, diverse da quelle descritte in questa pagina.' },
      { q: `L’IRPEF al ${h.pct(sc(h, 1).aliquota, 0)} cambia il netto della mia NASpI?`, a: `Solo se nell’anno il tuo reddito complessivo supera ${h.eur(sc(h, 0).fino_a ?? 0)}. Dodici mesi di NASpI al massimo valgono ${h.eur(annoMax(h))} lordi, sotto quella soglia: chi vive della sola NASpI paga solo l’aliquota del ${h.pct(sc(h, 0).aliquota, 0)}. Il beneficio arriva a chi nello stesso anno ha avuto anche uno stipendio alto prima di perdere il lavoro.` },
      { q: 'Nel 2027 cambieranno di nuovo gli importi?', a: 'Sì, ogni anno l’INPS rivaluta la retribuzione di riferimento e l’importo massimo in base all’indice dei prezzi, con una circolare che esce di solito tra gennaio e febbraio. Aggiorneremo questa pagina e il simulatore appena la circolare sarà pubblicata, con la data di rilettura in fondo alla pagina.' },
    ],
    body: (h) => `<h2>I numeri della NASpI nel 2026</h2>
<p>La ${h.src('circ4', 'circolare INPS n. 4 del 2026')} ha fissato i valori dell’anno. Sono i due numeri che decidono quasi tutto il calcolo: la soglia oltre la quale la percentuale scende e il tetto che nessuna NASpI può superare, qualunque sia lo stipendio. Accanto ci sono i parametri del decreto, che non cambiano ogni anno ma vanno letti insieme.</p>
${h.table(
  ['Voce', 'Valore 2026', 'Fonte'],
  [
    [`Retribuzione di riferimento (soglia del ${h.pct(N(h).quota_base, 0)})`, h.eur(N(h).retribuzione_riferimento, 2), h.src('circ4', 'circ. INPS 4/2026')],
    ['Importo massimo mensile', h.eur(N(h).importo_massimo, 2), h.src('circ4', 'circ. INPS 4/2026')],
    ['Retribuzione media che raggiunge il massimo', h.eur(h.M.mediaAlMassimale(), 2), 'calcolo del sito'],
    ['Riduzione mensile', `${h.pct(N(h).riduzione_mensile, 0)} dal ${h.num(N(h).riduzione_dal_mese)}° mese (${h.num(N(h).riduzione_dal_mese_over)}° da ${h.num(N(h).eta_over)} anni)`, h.src('l234', 'L. 234/2021')],
    ['Contributi minimi', `${h.num(N(h).settimane_minime)} settimane in ${h.num(N(h).anni_riferimento)} anni`, h.src('dlgs22', 'art. 3 d.lgs. 22/2015')],
    ['Termine per la domanda', `${h.num(N(h).domanda_giorni)} giorni`, h.src('dlgs22', 'art. 6 d.lgs. 22/2015')],
    ['Anticipazione per nuove attività', `${h.pct(N(h).anticipazione.prima_quota, 0)} + ${h.pct(N(h).anticipazione.seconda_quota, 0)}`, h.src('mess1215', 'mess. INPS 1215/2026')],
    ['Aliquote IRPEF', h.P.irpef.scaglioni.map((s) => h.pct(s.aliquota, 0)).join(' / '), h.src('l199', 'L. 199/2025')],
  ],
  'Parametri della NASpI in vigore nel 2026',
  ['l', 'r', 'l'],
)}
<p>Un esempio aiuta a leggere la tabella. Con una retribuzione media di ${h.eur(MEDIA)} al mese, la NASpI parte da ${h.eur(h.M.importoMensile(MEDIA).importo, 2)} lordi: ${h.eur(h.M.importoMensile(MEDIA).base, 2)} come quota sulla soglia e ${h.eur(h.M.importoMensile(MEDIA).eccedenza, 2)} come quota sulla parte eccedente. Il tetto scatta solo con una media sopra ${h.eur(h.M.mediaAlMassimale())}: sotto quel livello, ogni euro in più di stipendio vale ancora un quarto di euro di NASpI. La pagina sul ${h.a('massimale-naspi', 'massimale NASpI 2026')} mostra chi lo raggiunge e quanto perde chi lo supera.</p>
<h2>Anticipazione: dal 2026 in due rate</h2>
<p>Chi percepisce la NASpI e avvia un’attività autonoma, un’impresa individuale o entra in una cooperativa può chiedere di ricevere in un’unica soluzione la parte di indennità non ancora pagata, entro ${h.num(N(h).anticipazione.domanda_giorni)} giorni dall’inizio dell’attività. Fino al 2025 l’INPS versava l’intero importo. La ${h.src('l199', 'legge di bilancio 2026')} ha modificato l’articolo 8 del decreto e il ${h.src('mess1215', 'messaggio INPS n. 1215 del 2026')} ha dato le istruzioni: per le domande presentate dal ${h.date(N(h).anticipazione.due_rate_dal)} arriva subito il ${h.pct(N(h).anticipazione.prima_quota, 0)}, mentre il restante ${h.pct(N(h).anticipazione.seconda_quota, 0)} viene pagato alla fine del periodo in cui la NASpI sarebbe durata, e comunque entro ${h.num(N(h).anticipazione.seconda_entro_mesi)} mesi dalla domanda. La seconda rata spetta solo se nel frattempo non hai trovato un lavoro dipendente e non sei andato in pensione. È la novità più concreta dell’anno per chi pensa di mettersi in proprio, e cambia il piano dei primi mesi: la ${h.a('naspi-anticipata', 'NASpI anticipata')} calcola le due rate e la data della seconda.</p>
<h2>IRPEF 2026: lo scaglione centrale al ${h.pct(sc(h, 1).aliquota, 0)}</h2>
<p>La NASpI è un reddito assimilato al lavoro dipendente e l’INPS trattiene l’IRPEF ogni mese, applicando le detrazioni se le hai chieste nella domanda. La ${h.src('l199', 'legge n. 199 del 2025')} ha abbassato l’aliquota sul reddito tra ${h.eur(sc(h, 0).fino_a ?? 0)} e ${h.eur(sc(h, 1).fino_a ?? 0)} dal 35 al ${h.pct(sc(h, 1).aliquota, 0)}, lasciando il ${h.pct(sc(h, 0).aliquota, 0)} fino a ${h.eur(sc(h, 0).fino_a ?? 0)} e il ${h.pct(sc(h, 2).aliquota, 0)} oltre ${h.eur(sc(h, 1).fino_a ?? 0)}. Per la NASpI da sola l’effetto è nullo: anche dodici mesi pieni al massimale fanno ${h.eur(annoMax(h))} lordi, dentro il primo scaglione. Il taglio conta per chi, nello stesso anno, ha avuto mesi di stipendio pieno prima della disoccupazione e supera ${h.eur(sc(h, 0).fino_a ?? 0)} di reddito complessivo: in quel caso il conguaglio della dichiarazione dei redditi è più leggero. Il calcolo della ${h.a('naspi-netta', 'NASpI netta')} applica le aliquote nuove.</p>
<h2>Il cuneo fiscale sulle prestazioni che sostituiscono lo stipendio</h2>
<p>Dal 2025 la ${h.src('l207', 'legge n. 207 del 2024')} riconosce ai lavoratori dipendenti con redditi bassi e medi una somma che non concorre al reddito e, sopra ${h.eur(h.P.irpef.cuneo.detrazione_da)}, una detrazione aggiuntiva fino a ${h.eur(h.P.irpef.cuneo.detrazione_importo)} l’anno. Con il ${h.src('mess2829', 'messaggio n. 2829 del 14 settembre 2026')} l’INPS ha chiarito che queste misure riguardano anche le prestazioni che sostituiscono la retribuzione, perché il TUIR le tratta come redditi della stessa categoria. Con il ${h.src('mess3649', 'messaggio n. 3649 del 10 novembre 2026')} ha poi spiegato come paga la somma: in automatico, con un accredito separato dalla NASpI, da novembre 2026 e con gli arretrati dal 1° gennaio. Dal 2027 arriverà in undici rate da febbraio. Non spetta sull’anticipazione né sulla DIS-COLL. Il nostro calcolo la mostra a parte, senza sommarla alla rata mensile.</p>
<h2>Quello che vale dal 2025: la regola delle dimissioni</h2>
<p>Non è una novità del 2026, ma molti la scoprono solo quando presentano la domanda. Per le cessazioni dal ${h.date(N(h).dimissioni.dal)}, chi nei ${h.num(N(h).dimissioni.finestra_mesi)} mesi prima ha lasciato un posto a tempo indeterminato con dimissioni volontarie deve avere almeno ${h.num(N(h).dimissioni.settimane_minime)} settimane di contributi dopo quella data, come prevede la ${h.src('l207', 'legge di bilancio 2025')} spiegata dalla ${h.src('circ98', 'circolare INPS n. 98 del 2025')}. Restano fuori le dimissioni per giusta causa e quelle nel periodo tutelato di maternità. Il dettaglio, con i casi pratici, è nella pagina su ${h.a('naspi-dimissioni', 'NASpI e dimissioni')}.</p>
<h2>Quello che vale dal 2022 e resta uguale</h2>
<p>La ${h.src('l234', 'legge di bilancio 2022')} ha disegnato la NASpI che conosciamo oggi, e il 2026 non l’ha toccata. Il requisito delle trenta giornate di lavoro effettivo nell’ultimo anno non esiste più: bastano le ${h.num(N(h).settimane_minime)} settimane nei quattro anni. La riduzione mensile del ${h.pct(N(h).riduzione_mensile, 0)} parte dal ${h.num(N(h).riduzione_dal_mese)}° mese di fruizione, e dall’${h.num(N(h).riduzione_dal_mese_over)}° per chi alla domanda ha almeno ${h.num(N(h).eta_over)} anni; si calcola sull’importo del mese precedente, quindi si accumula. La ${h.a('riduzione-naspi', 'riduzione della NASpI')} mostra l’effetto mese per mese. Restano invariati anche la durata, pari alla metà delle settimane utili, il termine di ${h.num(N(h).domanda_giorni)} giorni per la domanda e la contribuzione figurativa che la NASpI accredita ai fini della pensione.</p>
<h2>Cosa controllare se perdi il lavoro nel 2026</h2>
<ul>
<li>Che la cessazione sia involontaria o rientri nelle eccezioni, con la verifica dei ${h.a('requisiti-naspi', 'requisiti NASpI')}.</li>
<li>Se nell’ultimo anno ti sei dimesso da un posto fisso, quante settimane hai maturato dopo.</li>
<li>La data della domanda, per non perdere giorni oltre l’${h.num(N(h).decorrenza_giorno)}° e non superare i ${h.num(N(h).domanda_giorni)}.</li>
<li>La scelta sulle detrazioni, se nell’anno hai avuto altri redditi.</li>
<li>Se vuoi aprire un’attività, il calendario delle due rate dell’anticipazione.</li>
</ul>
<p>Il ${h.a('home', 'simulatore della NASpI')} applica tutti i valori di questa pagina. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`,
  },
  en: {
    slug: 'naspi-2026-changes',
    nav: 'NASpI 2026: what changed',
    card: 'New maximum, the lump sum paid in two parts, IRPEF at 33% and the resignation rule: what changes for NASpI claims in 2026.',
    title: 'NASpI 2026 changes: amounts, lump sum and income tax',
    description: 'NASpI 2026 changes in Italy: the new INPS maximum and threshold, the lump sum paid in two parts, IRPEF at 33% and the resignation rule, all on one page.',
    h1: 'NASpI 2026: every change this year',
    intro: 'Every January INPS updates the NASpI amounts, and 2026 also brought two changes in the law: the lump sum for people starting a business is no longer paid all at once, and the middle IRPEF band went down. Here are the changes in order, with the figures in force and the sources.',
    resume: (h) => `In 2026 NASpI is worked out with a reference pay of ${h.eur(N(h).retribuzione_riferimento, 2)} and a maximum of ${h.eur(N(h).importo_massimo, 2)} a month, set by INPS circular 4 of 28 January 2026. Up to that threshold the benefit is ${h.pct(N(h).quota_base, 0)} of average monthly pay; above it, ${h.pct(N(h).quota_eccedenza, 0)} of the excess is added. The 2026 budget law changed the lump sum: for claims from ${h.date(N(h).anticipazione.due_rate_dal)}, anyone starting a business gets ${h.pct(N(h).anticipazione.prima_quota, 0)} of the remaining balance at once and ${h.pct(N(h).anticipazione.seconda_quota, 0)} later, as INPS message 1215 explains. The same law cut the IRPEF rate on income between ${h.eur(sc(h, 0).fino_a ?? 0)} and ${h.eur(sc(h, 1).fino_a ?? 0)} from 35 to ${h.pct(sc(h, 1).aliquota, 0)}. Still in force are the resignation rule introduced in 2025, the monthly cut of ${h.pct(N(h).riduzione_mensile, 0)} from month ${h.num(N(h).riduzione_dal_mese)}, or month ${h.num(N(h).riduzione_dal_mese_over)} for people aged ${h.num(N(h).eta_over)} or over, and the requirement of ${h.num(N(h).settimane_minime)} weeks in four years with no thirty-day rule.`,
    faqs: (h) => [
      { q: 'Do the 2026 changes apply to DIS-COLL as well?', a: 'For the amounts, yes: INPS circular 4 of 2026 gives DIS-COLL, the benefit for coordinated freelance collaborators, the same reference pay and the same maximum as NASpI. DIS-COLL conditions, duration and claim follow their own rules, though, which differ from those described on this page.' },
      { q: `Does the ${h.pct(sc(h, 1).aliquota, 0)} IRPEF rate change my net NASpI?`, a: `Only if your total income for the year goes above ${h.eur(sc(h, 0).fino_a ?? 0)}. Twelve months of NASpI at the maximum come to ${h.eur(annoMax(h))} gross, below that line: if NASpI is your only income you only pay the ${h.pct(sc(h, 0).aliquota, 0)} rate. The gain goes to people who also earned a high salary earlier in the same year, before losing their job.` },
      { q: 'Will the amounts change again in 2027?', a: 'Yes. Every year INPS updates the reference pay and the maximum in line with the price index, through a circular that usually comes out between January and February. We will update this page and the simulator as soon as it is published.' },
    ],
    body: (h) => `<h2>NASpI figures for 2026</h2>
<p>${h.src('circ4', 'INPS circular 4 of 2026')} set the figures for the year. These are the two numbers that drive almost the whole calculation: the threshold above which the percentage drops, and the cap no NASpI can exceed, however high the salary. Next to them are the parameters of the decree, which do not change every year but have to be read together.</p>
${h.table(
  ['Item', '2026 value', 'Source'],
  [
    [`Reference pay (${h.pct(N(h).quota_base, 0)} threshold)`, h.eur(N(h).retribuzione_riferimento, 2), h.src('circ4', 'INPS circ. 4/2026')],
    ['Monthly maximum', h.eur(N(h).importo_massimo, 2), h.src('circ4', 'INPS circ. 4/2026')],
    ['Average pay that reaches the maximum', h.eur(h.M.mediaAlMassimale(), 2), 'our calculation'],
    ['Monthly cut', `${h.pct(N(h).riduzione_mensile, 0)} from month ${h.num(N(h).riduzione_dal_mese)} (month ${h.num(N(h).riduzione_dal_mese_over)} from age ${h.num(N(h).eta_over)})`, h.src('l234', 'Law 234/2021')],
    ['Minimum contributions', `${h.num(N(h).settimane_minime)} weeks in ${h.num(N(h).anni_riferimento)} years`, h.src('dlgs22', 'art. 3, Leg. Decree 22/2015')],
    ['Claim deadline', `${h.num(N(h).domanda_giorni)} days`, h.src('dlgs22', 'art. 6, Leg. Decree 22/2015')],
    ['Lump sum for a new business', `${h.pct(N(h).anticipazione.prima_quota, 0)} + ${h.pct(N(h).anticipazione.seconda_quota, 0)}`, h.src('mess1215', 'INPS msg. 1215/2026')],
    ['IRPEF rates', h.P.irpef.scaglioni.map((s) => h.pct(s.aliquota, 0)).join(' / '), h.src('l199', 'Law 199/2025')],
  ],
  'NASpI parameters in force in 2026',
  ['l', 'r', 'l'],
)}
<p>An example makes the table easier to read. With average pay of ${h.eur(MEDIA)} a month, NASpI starts at ${h.eur(h.M.importoMensile(MEDIA).importo, 2)} gross: ${h.eur(h.M.importoMensile(MEDIA).base, 2)} on the part up to the threshold and ${h.eur(h.M.importoMensile(MEDIA).eccedenza, 2)} on the excess. The cap only bites with an average above ${h.eur(h.M.mediaAlMassimale())}: below that, every extra euro of salary is still worth a quarter of a euro of NASpI. The page on the ${h.a('massimale-naspi', '2026 NASpI maximum')} shows who reaches it and how much those above it lose.</p>
<h2>The lump sum: two payments from 2026</h2>
<p>If you are on NASpI and start self-employment or a sole business, or join a cooperative, you can ask for the part of the benefit not yet paid in a single sum, within ${h.num(N(h).anticipazione.domanda_giorni)} days of starting. Until 2025 INPS paid the whole amount. The ${h.src('l199', '2026 budget law')} amended article 8 of the decree and ${h.src('mess1215', 'INPS message 1215 of 2026')} set out the instructions: for claims filed from ${h.date(N(h).anticipazione.due_rate_dal)} you get ${h.pct(N(h).anticipazione.prima_quota, 0)} straight away, while the remaining ${h.pct(N(h).anticipazione.seconda_quota, 0)} is paid when NASpI would have ended, and in any case within ${h.num(N(h).anticipazione.seconda_entro_mesi)} months of the claim. The second payment is due only if in the meantime you have not taken a job as an employee or retired. It is the most practical change of the year for anyone thinking of going freelance, and it reshapes the plan for the first months: the ${h.a('naspi-anticipata', 'NASpI lump sum')} page works out both payments and the date of the second.</p>
<h2>IRPEF 2026: the middle band at ${h.pct(sc(h, 1).aliquota, 0)}</h2>
<p>NASpI is taxed like employment income, and INPS withholds IRPEF every month, applying tax credits if you asked for them in the claim. ${h.src('l199', 'Law 199 of 2025')} cut the rate on income between ${h.eur(sc(h, 0).fino_a ?? 0)} and ${h.eur(sc(h, 1).fino_a ?? 0)} from 35 to ${h.pct(sc(h, 1).aliquota, 0)}, keeping ${h.pct(sc(h, 0).aliquota, 0)} up to ${h.eur(sc(h, 0).fino_a ?? 0)} and ${h.pct(sc(h, 2).aliquota, 0)} above ${h.eur(sc(h, 1).fino_a ?? 0)}. For NASpI on its own the effect is nil: even twelve full months at the maximum come to ${h.eur(annoMax(h))} gross, inside the first band. The cut matters if, in the same year, you had months of full salary before unemployment and your total income exceeds ${h.eur(sc(h, 0).fino_a ?? 0)}: then the balance on your tax return is lighter. The ${h.a('naspi-netta', 'net NASpI')} calculation uses the new rates.</p>
<h2>The tax wedge on benefits that replace pay</h2>
<p>Since 2025, ${h.src('l207', 'Law 207 of 2024')} gives employees on low and middle incomes a sum that is not counted as income and, above ${h.eur(h.P.irpef.cuneo.detrazione_da)}, an extra tax credit of up to ${h.eur(h.P.irpef.cuneo.detrazione_importo)} a year. With ${h.src('mess2829', 'message 2829 of 14 September 2026')}, INPS made clear that these measures also cover benefits that replace pay, because the TUIR puts them in the same income category. ${h.src('mess3649', 'Message 3649 of 10 November 2026')} then explained how the sum is paid: automatically, as a payment separate from NASpI, from November 2026 and with arrears from 1 January. From 2027 it comes in eleven instalments starting in February. It is not paid on the lump-sum advance or on DIS-COLL. Our calculation shows it separately, without adding it to the monthly payment.</p>
<h2>In force since 2025: the resignation rule</h2>
<p>It is not new in 2026, but many people only find out when they file the claim. For jobs ending from ${h.date(N(h).dimissioni.dal)}, anyone who in the previous ${h.num(N(h).dimissioni.finestra_mesi)} months resigned from a permanent job needs at least ${h.num(N(h).dimissioni.settimane_minime)} weeks of contributions after that date, under the ${h.src('l207', '2025 budget law')} as explained by ${h.src('circ98', 'INPS circular 98 of 2025')}. Resignation for just cause or during the protected maternity period is excluded. The detail, with worked cases, is on the page about ${h.a('naspi-dimissioni', 'NASpI and resignation')}.</p>
<h2>In force since 2022 and unchanged</h2>
<p>The ${h.src('l234', '2022 budget law')} shaped NASpI as we know it today, and 2026 left it alone. The requirement of thirty days of actual work in the last year is gone: the ${h.num(N(h).settimane_minime)} weeks in four years are enough. The monthly cut of ${h.pct(N(h).riduzione_mensile, 0)} starts from month ${h.num(N(h).riduzione_dal_mese)} of payment, and from month ${h.num(N(h).riduzione_dal_mese_over)} for people aged ${h.num(N(h).eta_over)} or over when they claim; it applies to the previous month’s amount, so it compounds. The page on the ${h.a('riduzione-naspi', 'NASpI monthly reduction')} shows the effect month by month. Also unchanged are the duration, half the counted weeks, the ${h.num(N(h).domanda_giorni)}-day claim deadline and the notional pension contributions that NASpI credits.</p>
<h2>What to check if you lose your job in 2026</h2>
<ul>
<li>That the job loss is involuntary or fits one of the exceptions, with the ${h.a('requisiti-naspi', 'NASpI eligibility')} check.</li>
<li>If you resigned a permanent job in the last year, how many weeks you have built up since.</li>
<li>The claim date, so as not to lose days after day ${h.num(N(h).decorrenza_giorno)} and not to pass day ${h.num(N(h).domanda_giorni)}.</li>
<li>Your choice on tax credits, if you had other income in the year.</li>
<li>If you plan to start a business, the timing of the two lump-sum payments.</li>
</ul>
<p>The ${h.a('home', 'NASpI simulator')} applies every figure on this page. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`,
  },
});
