import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'naspi-licenziamento',
  group: 'diritto',
  order: 3,
  tool: 'domanda',
  outil: { defaultMotivo: 'licenziamento' },
  mini: 'scadenza',
  miniHref: 'domanda-naspi',
  related: ['domanda-naspi', 'requisiti-naspi', 'naspi-dimissioni', 'naspi-risoluzione-consensuale', 'naspi-anticipata'],
  sources: ['dlgs22', 'scheda', 'l604', 'circ4'],
  it: {
    slug: 'naspi-licenziamento',
    nav: 'NASpI dopo il licenziamento',
    card: 'Licenziamento economico, disciplinare o per giusta causa: la NASpI spetta sempre, cambia solo il giorno da cui parte.',
    title: 'NASpI dopo il licenziamento: giusta causa e decorrenza',
    description: 'NASpI dopo il licenziamento: spetta anche per giusta causa o motivo disciplinare, ma cambia il primo giorno pagato. Inserisci le date: termine e decorrenza.',
    h1: 'NASpI dopo il licenziamento: da quando la prendi',
    intro: 'Qualunque sia il motivo del licenziamento, la NASpI resta possibile. Scegli il tipo di licenziamento, l’ultimo giorno di lavoro e il giorno in cui farai domanda: vedi il termine per presentarla e il primo giorno che l’INPS ti pagherà.',
    resume: (h) => `Il licenziamento è il caso tipico di perdita involontaria del lavoro e dà diritto alla NASpI in tutte le sue forme: per giustificato motivo oggettivo, cioè per ragioni economiche o organizzative dell’azienda, per giustificato motivo soggettivo e anche per giusta causa, quando il datore contesta al lavoratore una colpa grave. Il motivo non incide su importo e durata, che dipendono solo dalla retribuzione e dalle settimane di contributi degli ultimi quattro anni. Incide invece sulla data di partenza. Dopo un licenziamento economico o con preavviso la NASpI decorre dall’${h.num(h.P.naspi.decorrenza_giorno)}° giorno successivo alla cessazione, se la domanda è già presentata; dopo un licenziamento per giusta causa la scheda INPS fissa la decorrenza al ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)}° giorno. In entrambi i casi la domanda va presentata entro ${h.num(h.P.naspi.domanda_giorni)} giorni dalla fine del rapporto e, se arriva più tardi del giorno di decorrenza, la NASpI parte dal giorno successivo alla domanda. Impugnare il licenziamento non impedisce di chiedere la NASpI nel frattempo.`,
    faqs: (h) => [
      { q: 'Ho impugnato il licenziamento: posso chiedere la NASpI lo stesso?', a: 'Sì. L’impugnazione e la NASpI sono strade separate e non serve aspettare la fine della causa per presentare la domanda. Se il giudice dispone la reintegrazione o l’azienda ti riassume, il rapporto riprende e l’INPS va informato: le mensilità di NASpI ricevute per lo stesso periodo vanno di regola restituite.' },
      { q: 'Perché con la giusta causa la NASpI parte più tardi?', a: `La scheda INPS fissa la decorrenza al ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)}° giorno dopo il licenziamento per giusta causa, contro l’${h.num(h.P.naspi.decorrenza_giorno)}° degli altri casi. Il termine per la domanda resta di ${h.num(h.P.naspi.domanda_giorni)} giorni. L’importo e la durata non cambiano: si sposta solo l’inizio dei pagamenti.` },
      { q: 'L’azienda chiude e licenzia tutti: devo fare qualcosa di diverso?', a: 'No, il licenziamento collettivo o per chiusura dell’attività è un licenziamento per motivo oggettivo e la domanda di NASpI è la stessa di ogni altro caso. Se l’azienda è in liquidazione o fallita, il TFR e le ultime mensilità non pagate si chiedono a parte al Fondo di garanzia dell’INPS.' },
    ],
    body: (h) => `<h2>Tre tipi di licenziamento, un solo diritto</h2>
<p>Per la NASpI conta che il lavoro sia finito per decisione del datore. Il licenziamento per giustificato motivo oggettivo nasce da ragioni dell’impresa: un reparto che chiude, una crisi, una riorganizzazione. Quello per giustificato motivo soggettivo nasce da un inadempimento notevole del lavoratore e si chiude con il preavviso. Il licenziamento per giusta causa è il più grave, perché interrompe il rapporto senza preavviso. Tutti e tre sono perdita involontaria ai sensi dell’${h.src('dlgs22', 'articolo 3 del d.lgs. n. 22 del 2015')}, purché ci siano le ${h.num(h.P.naspi.settimane_minime)} settimane di contributi nei quattro anni, e nessuno riduce l’importo: la colpa del lavoratore non è una ragione per pagare meno.</p>
<h2>Il primo giorno pagato</h2>
<p>La differenza tra i tre casi è la decorrenza. L’articolo 6 del decreto fa partire la NASpI dall’${h.num(h.P.naspi.decorrenza_giorno)}° giorno dopo la cessazione, oppure dal giorno successivo alla domanda se la presenti più tardi. Per il licenziamento per giusta causa la ${h.src('scheda', 'scheda INPS')} sposta l’inizio al ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)}° giorno. Nella pratica, un lavoratore licenziato per motivo economico che fa domanda subito riceve la prima quota circa una settimana dopo l’ultimo giorno; uno licenziato per giusta causa aspetta più di un mese, anche se la domanda è pronta il giorno stesso. Il calcolatore qui sopra mostra le due date affiancate al termine dei ${h.num(h.P.naspi.domanda_giorni)} giorni.</p>
<!--mini:scadenza-->
<h2>Preavviso e indennità sostitutiva</h2>
<p>Con il licenziamento con preavviso il rapporto finisce allo scadere del preavviso, anche se l’azienda ti chiede di non lavorarlo e te lo paga come indennità sostitutiva. È la data di fine del rapporto indicata nella comunicazione obbligatoria del datore che fa partire i ${h.num(h.P.naspi.domanda_giorni)} giorni. Conviene quindi leggere con attenzione la lettera di licenziamento e chiedere al datore, o controllare nel fascicolo previdenziale, quale data è stata comunicata, prima di calcolare il termine.</p>
<h2>Contestare il licenziamento senza perdere la NASpI</h2>
<p>Chi ritiene il licenziamento illegittimo può impugnarlo nei termini previsti dall’${h.src('l604', 'articolo 6 della legge n. 604 del 1966')}. La causa non sospende la NASpI e non serve aspettare la sentenza per fare domanda: chi la rinvia rischia anzi di superare il termine e perdere il diritto. Se poi il giudice ordina la reintegrazione, o le parti trovano un accordo che ripristina il rapporto, si torna al lavoro e l’INPS va avvisato, perché il periodo coperto torna a essere lavorato e retribuito.</p>
<h2>Cosa succede dopo la domanda</h2>
<p>La domanda di NASpI vale come dichiarazione di disponibilità al lavoro. Entro ${h.num(h.P.naspi.patto_servizio_giorni)} giorni va confermato il patto di servizio con il centro per l’impiego e da lì parte la ricerca attiva. L’importo segue le regole di sempre, con il tetto del ${h.src('circ4', 'massimale 2026')}: puoi stimarlo con il ${h.a('home', 'simulatore della NASpI')} o ricevere il residuo in un’unica soluzione con la ${h.a('naspi-anticipata', 'NASpI anticipata')} se apri un’attività. Tutti i passaggi della richiesta sono nella pagina sulla ${h.a('domanda-naspi', 'domanda NASpI')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`,
  },
  en: {
    slug: 'naspi-after-dismissal',
    nav: 'NASpI after dismissal',
    card: 'Economic, disciplinary or summary dismissal: NASpI is always due, only the first paid day changes.',
    title: 'NASpI after dismissal: summary dismissal and start date',
    description: 'NASpI after dismissal in Italy: it is due even after summary or disciplinary dismissal, but the first paid day moves. Enter your dates for deadline and start.',
    h1: 'NASpI after dismissal: when your payments start',
    intro: 'Whatever the reason for the dismissal, NASpI is still possible. Pick the type of dismissal, your last working day and the day you will apply: you see the claim deadline and the first day INPS will pay you.',
    resume: (h) => `Dismissal is the standard case of involuntary job loss and gives the right to NASpI in all its forms: for objective reasons, meaning the company’s economic or organisational needs, for subjective reasons, and even for just cause, when the employer accuses the worker of serious misconduct. The reason has no effect on amount or duration, which depend only on your pay and your weeks of contributions over the last four years. It does affect the start date. After an economic dismissal or one with notice, NASpI runs from day ${h.num(h.P.naspi.decorrenza_giorno)} after the job ends, if you have already applied; after a summary dismissal for just cause the INPS page sets the start at day ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)}. Either way the claim must be filed within ${h.num(h.P.naspi.domanda_giorni)} days of the job ending, and if it comes in later than the start day, NASpI begins the day after you apply. Challenging the dismissal in court does not stop you claiming NASpI in the meantime.`,
    faqs: (h) => [
      { q: 'I am challenging my dismissal: can I still claim NASpI?', a: 'Yes. The legal challenge and NASpI are separate tracks, and you do not need to wait for the case to end before applying. If the court orders reinstatement or the company takes you back, the job resumes and INPS must be told: NASpI received for the same period normally has to be paid back.' },
      { q: 'Why does NASpI start later after a summary dismissal?', a: `The INPS page sets the start at day ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)} after a dismissal for just cause, against day ${h.num(h.P.naspi.decorrenza_giorno)} in other cases. The claim deadline stays at ${h.num(h.P.naspi.domanda_giorni)} days. Amount and duration do not change: only the first payment moves, so plan on a month without income.` },
      { q: 'The company is closing and laying everyone off: is anything different?', a: 'No. A collective dismissal or one due to closure is an objective-reason dismissal and the NASpI claim is the same as in any other case. If the company is in liquidation or bankrupt, your TFR and last unpaid wages are claimed separately from the INPS guarantee fund.' },
    ],
    body: (h) => `<h2>Three kinds of dismissal, one right</h2>
<p>For NASpI what matters is that the employer ended the job. Dismissal for objective reasons comes from the business: a department closing, a downturn, a restructuring. Dismissal for subjective reasons follows a significant breach by the worker and comes with notice. Dismissal for just cause is the most serious, because it ends the job with no notice at all. All three are involuntary job loss under ${h.src('dlgs22', 'article 3 of Legislative Decree 22 of 2015')}, provided you have ${h.num(h.P.naspi.settimane_minime)} weeks of contributions in four years, and none of them lowers the amount: the worker’s fault is not a reason to pay less.</p>
<h2>The first paid day</h2>
<p>Where the three differ is the start date. Article 6 of the decree starts NASpI on day ${h.num(h.P.naspi.decorrenza_giorno)} after the job ends, or the day after your claim if you file later. For summary dismissal the ${h.src('scheda', 'INPS page')} moves the start to day ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)}. In practice, someone laid off for economic reasons who applies at once is paid from about a week after the last day; someone dismissed for just cause waits more than a month, even with the claim ready on day one. The calculator above shows both dates next to the ${h.num(h.P.naspi.domanda_giorni)}-day deadline.</p>
<!--mini:scadenza-->
<h2>Notice and pay in lieu of notice</h2>
<p>With a dismissal on notice, the job ends when the notice runs out, even if the company asks you not to work it and pays it as compensation instead. It is the end date in the employer’s mandatory filing that starts the ${h.num(h.P.naspi.domanda_giorni)}-day clock. So read the dismissal letter carefully and check with the employer, or in your INPS record, which date was reported before you work out the deadline.</p>
<h2>Challenging the dismissal without losing NASpI</h2>
<p>If you think the dismissal is unlawful you can challenge it within the time limits of ${h.src('l604', 'article 6 of Law 604 of 1966')}. The case does not suspend NASpI and you do not need to wait for a ruling to apply: putting the claim off may in fact make you miss the deadline and lose the right. If the court then orders reinstatement, or a settlement restores the job, you go back to work and INPS must be told, because that period becomes worked and paid again.</p>
<h2>What happens after the claim</h2>
<p>The NASpI claim counts as a declaration that you are available for work. Within ${h.num(h.P.naspi.patto_servizio_giorni)} days you confirm the service agreement with the job centre and the active job search begins. The amount follows the usual rules, capped at the ${h.src('circ4', '2026 maximum')}: estimate it with the ${h.a('home', 'NASpI simulator')}, or take the balance in one go with the ${h.a('naspi-anticipata', 'NASpI lump sum')} if you start a business. Every step of the claim is on the page about the ${h.a('domanda-naspi', 'NASpI claim')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`,
  },
});
