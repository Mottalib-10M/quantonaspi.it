import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'naspi-risoluzione-consensuale',
  group: 'diritto',
  order: 4,
  tool: 'requisiti',
  outil: { defaultMotivo: 'consensuale_conciliazione' },
  mini: 'dimissioni',
  miniHref: 'requisiti-naspi',
  related: ['requisiti-naspi', 'naspi-licenziamento', 'naspi-dimissioni', 'domanda-naspi', 'durata-naspi'],
  sources: ['dlgs22', 'l604', 'circ98', 'l207'],
  it: {
    slug: 'naspi-risoluzione-consensuale',
    nav: 'NASpI e risoluzione consensuale',
    card: 'Accordo di uscita con l’azienda: la NASpI spetta solo se firmato nella conciliazione davanti all’Ispettorato.',
    title: 'NASpI e risoluzione consensuale: quando l’accordo vale',
    description: 'NASpI e risoluzione consensuale: spetta solo con l’accordo firmato nella conciliazione dell’art. 7 L. 604/1966, non con quella ordinaria. Verifica il tuo caso.',
    h1: 'NASpI e risoluzione consensuale del rapporto',
    intro: 'Lasciare l’azienda con un accordo è sempre più comune, ma per la NASpI conta dove e come l’accordo viene firmato. Scegli il tipo di risoluzione e le tue settimane di contributi per sapere se l’indennità spetta.',
    resume: (h) => `La risoluzione consensuale è l’accordo con cui lavoratore e datore chiudono insieme il rapporto. Per la NASpI è di regola una scelta del lavoratore, come le dimissioni, e quindi non dà diritto all’indennità. C’è una sola eccezione prevista dall’articolo 3 del d.lgs. n. 22 del 2015: la risoluzione consensuale raggiunta nella procedura di conciliazione dell’articolo 7 della legge n. 604 del 1966, che si apre davanti all’Ispettorato territoriale del lavoro quando un datore con i requisiti dimensionali previsti intende licenziare per giustificato motivo oggettivo un dipendente assunto prima del 7 marzo 2015. In quel caso l’accordo prende il posto di un licenziamento già annunciato e la legge lo tratta come perdita involontaria: la NASpI spetta con le solite ${h.num(h.P.naspi.settimane_minime)} settimane in quattro anni. Una risoluzione consensuale ordinaria, firmata online, in sede sindacale o davanti a un notaio, non dà la NASpI e, dal ${h.date(h.P.naspi.dimissioni.dal)}, se riguarda un posto a tempo indeterminato pesa anche sul lavoro successivo come una dimissione.`,
    faqs: (h) => [
      { q: 'L’azienda mi propone un incentivo all’esodo: perdo la NASpI se accetto?', a: 'Dipende dalla forma dell’uscita. Se l’azienda ti licenzia e poi firmate una conciliazione sull’incentivo, la cessazione resta un licenziamento e la NASpI spetta. Se invece l’incentivo accompagna una risoluzione consensuale ordinaria o le tue dimissioni, la NASpI non spetta. Prima di firmare chiedi per iscritto come sarà comunicata la cessazione.' },
      { q: 'Come capisco se la mia conciliazione è quella dell’articolo 7?', a: 'La procedura parte con una comunicazione del datore all’Ispettorato territoriale del lavoro in cui dichiara di voler licenziare per motivo oggettivo. Il verbale firmato davanti alla commissione dell’Ispettorato richiama la procedura. Se hai firmato solo in azienda, online o in sede sindacale senza quella comunicazione, non è la conciliazione dell’articolo 7.' },
      { q: 'Ho firmato una risoluzione consensuale e poi ho lavorato a termine: ho la NASpI alla scadenza?', a: `Sì, se dopo l’accordo hai almeno ${h.num(h.P.naspi.dimissioni.settimane_minime)} settimane di contributi. La legge di bilancio 2025 ha esteso alla risoluzione consensuale di un posto fisso la regola delle dimissioni: conta solo se avvenuta nei ${h.num(h.P.naspi.dimissioni.finestra_mesi)} mesi prima della nuova cessazione. La scadenza del contratto a termine è involontaria e la NASpI si calcola su tutti i contributi dei quattro anni.` },
    ],
    body: (h) => `<h2>NASpI e risoluzione consensuale: l’accordo è una scelta</h2>
<p>Quando il rapporto finisce per accordo, nessuno è stato mandato via: entrambe le parti hanno voluto chiudere. Per questo l’${h.src('dlgs22', 'articolo 3 del decreto NASpI')} esclude la risoluzione consensuale dalle cause che danno diritto all’indennità, come le dimissioni volontarie. Non contano la durata del rapporto, la somma ricevuta per l’uscita o il fatto che l’idea sia partita dall’azienda. Il punto da cui partire è sempre lo stesso: come viene registrata la cessazione nella comunicazione obbligatoria del datore e con quale procedura è stato firmato l’accordo.</p>
<h2>L’eccezione dell’articolo 7 della legge n. 604 del 1966</h2>
<p>Il comma 2 dell’articolo 3 fa salva la risoluzione consensuale intervenuta nell’ambito della procedura dell’${h.src('l604', 'articolo 7 della legge n. 604 del 1966')}. La procedura riguarda i datori con i requisiti dimensionali dell’articolo 18 dello Statuto dei lavoratori che vogliono licenziare per giustificato motivo oggettivo un dipendente assunto prima del 7 marzo 2015, data di avvio delle tutele crescenti. Il datore deve prima comunicare all’Ispettorato la sua intenzione e i motivi; le parti vengono convocate davanti a una commissione e cercano un accordo. Se l’accordo arriva e chiude il rapporto, la legge lo considera un licenziamento evitato all’ultimo momento: la cessazione è involontaria e la NASpI spetta.</p>
<h3>Cosa resta escluso</h3>
<ul>
<li>la risoluzione consensuale firmata con la procedura telematica del Ministero;</li>
<li>l’accordo firmato in sede sindacale o davanti a un notaio senza la procedura dell’articolo 7;</li>
<li>le uscite incentivate costruite come dimissioni.</li>
</ul>
<h2>Accordo dopo il licenziamento: un caso diverso</h2>
<p>Capita spesso che il datore licenzi e che solo dopo le parti firmino una conciliazione su somme, ferie o rinuncia alla causa. Qui l’ordine è decisivo: il rapporto si è chiuso con il licenziamento, e l’accordo successivo riguarda solo i soldi. La cessazione resta involontaria e la NASpI si chiede come dopo ogni ${h.a('naspi-licenziamento', 'licenziamento')}. Il rischio nasce quando lo stesso accordo viene presentato come risoluzione del rapporto: per questo il testo e la data del verbale vanno letti prima della firma.</p>
<h2>L’effetto sul lavoro successivo dal 2025</h2>
<p>La ${h.src('l207', 'legge di bilancio 2025')} ha introdotto un requisito in più per chi ha lasciato un posto a tempo indeterminato e poi perde un nuovo lavoro entro ${h.num(h.P.naspi.dimissioni.finestra_mesi)} mesi. La ${h.src('circ98', 'circolare INPS n. 98 del 2025')} applica la regola anche alle risoluzioni consensuali del rapporto stabile, tranne quella in conciliazione dell’articolo 7. Servono quindi almeno ${h.num(h.P.naspi.dimissioni.settimane_minime)} settimane di contributi dopo l’accordo. La logica e il calcolo sono gli stessi spiegati nella pagina sulle ${h.a('naspi-dimissioni', 'dimissioni')}.</p>
<p><a data-lien-outil href="/it/naspi-dimissioni/">Controlla se le settimane dopo le dimissioni bastano</a></p>
<h2>Se la NASpI spetta</h2>
<p>Con la conciliazione dell’articolo 7 la NASpI segue le regole ordinarie: ${h.a('domanda-naspi', 'domanda')} entro ${h.num(h.P.naspi.domanda_giorni)} giorni, importo calcolato sulla retribuzione dei quattro anni e ${h.a('durata-naspi', 'durata')} pari alla metà delle settimane utili. L’incentivo all’esodo eventualmente pagato non riduce la NASpI e non entra nella retribuzione media. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`,
  },
  en: {
    slug: 'naspi-mutual-termination',
    nav: 'NASpI and mutual termination',
    card: 'Leaving by agreement with your employer: NASpI is due only if you sign in the conciliation before the labour inspectorate.',
    title: 'NASpI and mutual termination: when an exit deal counts',
    description: 'NASpI and mutual termination in Italy: the benefit is paid only if you sign in the conciliation of article 7 of Law 604/1966, not after an ordinary exit deal.',
    h1: 'NASpI and mutual termination of employment',
    intro: 'Leaving a company by agreement is increasingly common, but for NASpI it matters where and how the deal is signed. Choose the type of termination and your weeks of contributions to see whether the benefit is due.',
    resume: (h) => `A mutual termination is the agreement by which worker and employer end the job together. For NASpI it is, as a rule, the worker’s own choice, like resigning, so it gives no right to the benefit. Article 3 of Legislative Decree 22 of 2015 makes only one exception: a mutual termination reached in the conciliation procedure of article 7 of Law 604 of 1966, which takes place before the local labour inspectorate when an employer of the required size means to dismiss, for objective reasons, an employee hired before 7 March 2015. There the agreement replaces a dismissal that had already been announced, and the law treats it as involuntary job loss: NASpI is due with the usual ${h.num(h.P.naspi.settimane_minime)} weeks in four years. An ordinary mutual termination, signed online, at a trade union or before a notary, gives no NASpI and, since ${h.date(h.P.naspi.dimissioni.dal)}, when it ends a permanent job it also weighs on the next job just like a resignation.`,
    faqs: (h) => [
      { q: 'My employer offers me a leaving bonus: do I lose NASpI if I accept?', a: 'It depends on how the exit is set up. If the company dismisses you and you then sign a settlement about the bonus, the job still ended by dismissal and NASpI is due. If the bonus comes with an ordinary mutual termination or your resignation, NASpI is not due. Before signing, ask in writing how the exit will be reported.' },
      { q: 'How do I know whether my conciliation is the article 7 one?', a: 'The procedure starts with a notice from the employer to the local labour inspectorate saying it intends to dismiss for objective reasons. The record signed before the inspectorate’s committee refers to that procedure. If you only signed in the office, online or at a trade union without that notice, it is not the article 7 conciliation.' },
      { q: 'I signed a mutual termination, then worked on a fixed-term contract: do I get NASpI when it ends?', a: `Yes, if you have at least ${h.num(h.P.naspi.dimissioni.settimane_minime)} weeks of contributions after the agreement. The 2025 budget law extended the resignation rule to the mutual termination of a permanent job: it only matters if it happened in the ${h.num(h.P.naspi.dimissioni.finestra_mesi)} months before the new job ended. The expiry of the fixed-term contract is involuntary, and NASpI is based on all contributions in the four years.` },
    ],
    body: (h) => `<h2>NASpI and mutual termination: an agreement is a choice</h2>
<p>When a job ends by agreement, nobody was pushed out: both sides wanted to close it. That is why ${h.src('dlgs22', 'article 3 of the NASpI decree')} leaves mutual termination out of the reasons that give the benefit, alongside voluntary resignation. Length of service, the sum paid on leaving and whether the company made the first move are all irrelevant. The starting point is always the same: how the exit is recorded in the employer’s mandatory filing, and under which procedure the agreement was signed.</p>
<h2>The exception in article 7 of Law 604 of 1966</h2>
<p>Paragraph 2 of article 3 saves a mutual termination reached within the procedure of ${h.src('l604', 'article 7 of Law 604 of 1966')}. The procedure concerns employers that meet the size threshold of article 18 of the Workers’ Statute and want to dismiss, for objective reasons, an employee hired before 7 March 2015, the day the new dismissal rules took effect. The employer must first notify the inspectorate of its intention and its reasons; both sides are called before a committee and look for a deal. If a deal is reached and ends the job, the law sees it as a dismissal avoided at the last minute: the exit is involuntary and NASpI is due.</p>
<h3>What stays excluded</h3>
<ul>
<li>a mutual termination signed through the Ministry’s online procedure;</li>
<li>an agreement signed at a trade union or before a notary outside the article 7 procedure;</li>
<li>paid exits structured as a resignation.</li>
</ul>
<h2>A settlement after dismissal is a different case</h2>
<p>Often the employer dismisses first, and only afterwards do the parties sign a settlement on money, holidays or dropping a claim. The order is what counts: the job ended with the dismissal, and the later deal only covers payments. The exit is still involuntary and you claim NASpI as after any ${h.a('naspi-licenziamento', 'dismissal')}. The danger arises when the same deal is drafted as the termination of the job itself, so read the wording and date of the record before you sign.</p>
<h2>The effect on the next job since 2025</h2>
<p>The ${h.src('l207', '2025 budget law')} added a condition for anyone who left a permanent job and then loses a new one within ${h.num(h.P.naspi.dimissioni.finestra_mesi)} months. ${h.src('circ98', 'INPS circular 98 of 2025')} applies the rule to mutual terminations of a permanent job too, except the article 7 conciliation. You therefore need at least ${h.num(h.P.naspi.dimissioni.settimane_minime)} weeks of contributions after the agreement. The logic and the count are the same as on the page about ${h.a('naspi-dimissioni', 'resigning')}.</p>
<p><a data-lien-outil href="/en/naspi-after-resigning/">Check whether your weeks since resigning are enough</a></p>
<h2>If NASpI is due</h2>
<p>After an article 7 conciliation, NASpI follows the ordinary rules: a ${h.a('domanda-naspi', 'claim')} within ${h.num(h.P.naspi.domanda_giorni)} days, an amount based on pay over the four years and a ${h.a('durata-naspi', 'duration')} of half the counted weeks. Any leaving bonus does not reduce NASpI and is not part of the average pay. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`,
  },
});
