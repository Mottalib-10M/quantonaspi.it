import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'domanda-naspi',
  group: 'diritto',
  order: 6,
  tool: 'domanda',
  outil: {},
  mini: 'scadenza',
  related: ['requisiti-naspi', 'naspi-licenziamento', 'pagamento-naspi', 'naspi-netta', 'naspi-e-lavoro'],
  sources: ['dlgs22', 'scheda', 'tuir'],
  it: {
    slug: 'domanda-naspi',
    nav: 'Domanda NASpI',
    card: 'Termine di 68 giorni, primo giorno pagato, canali per presentare la domanda e patto di servizio: la richiesta passo per passo.',
    title: 'Domanda NASpI 2026: termine, decorrenza e passaggi',
    description: 'Domanda NASpI 2026: entro quanti giorni presentarla, da quando parte il pagamento e come farla online, con un patronato o al telefono. Calcola le tue date ora.',
    h1: 'Domanda NASpI: termine, decorrenza e come farla',
    intro: 'Inserisci l’ultimo giorno di lavoro e il giorno in cui presenti la domanda: il calcolatore mostra il termine da non superare, il primo giorno di NASpI e i giorni che perderesti aspettando. Sotto trovi i passaggi della richiesta.',
    resume: (h) => `La domanda di NASpI si presenta all’INPS entro ${h.num(h.P.naspi.domanda_giorni)} giorni dalla fine del rapporto di lavoro: è un termine di decadenza, superato il quale l’indennità è persa per quella cessazione. Se la domanda arriva entro l’${h.num(h.P.naspi.decorrenza_giorno)}° giorno, la NASpI decorre da quel giorno; se arriva dopo, decorre dal giorno successivo alla domanda, e i giorni di attesa non vengono pagati. Per questo conviene presentarla appena finisce il lavoro. La richiesta si fa online sul sito dell’INPS con SPID, carta d’identità elettronica o CNS, tramite un patronato, che la invia gratuitamente, oppure con il contact center. Nella domanda si indicano l’IBAN su cui ricevere i pagamenti, la scelta sulle detrazioni d’imposta e l’eventuale reddito da lavoro previsto. La domanda vale anche come dichiarazione di immediata disponibilità al lavoro: entro ${h.num(h.P.naspi.patto_servizio_giorni)} giorni va poi confermato il patto di servizio con il centro per l’impiego, pena la riduzione e nei casi più gravi la perdita dell’indennità.`,
    faqs: (h) => [
      { q: 'Posso presentare la domanda di NASpI prima dell’ultimo giorno di lavoro?', a: `No. La domanda presuppone che il rapporto sia già finito, perché la disoccupazione inizia il giorno dopo la cessazione. Puoi però preparare in anticipo IBAN, credenziali SPID e dati del datore, e inviare la domanda il giorno stesso della fine: la NASpI partirà comunque dall’${h.num(h.P.naspi.decorrenza_giorno)}° giorno.` },
      { q: `Ho superato i ${h.num(h.P.naspi.domanda_giorni)} giorni: c’è un modo per recuperare la NASpI?`, a: 'Per quella cessazione no, il termine è di decadenza e la domanda tardiva viene respinta. Restano però i contributi: le settimane non usate potranno contare per una NASpI futura, alla fine di un altro rapporto, se rientrano ancora nei quattro anni precedenti.' },
      { q: 'A cosa serve il modulo NASpI-Com?', a: 'È il modulo online con cui, dopo la domanda, comunichi all’INPS le novità: un nuovo lavoro, il reddito annuo previsto da un’attività, il cambio di IBAN o di indirizzo. Le comunicazioni sul lavoro vanno fatte nei termini di legge, altrimenti l’INPS può sospendere o revocare la NASpI.' },
      { q: 'Nella domanda conviene chiedere le detrazioni?', a: `Se la NASpI è il tuo reddito principale dell’anno, di solito sì: senza detrazioni l’INPS trattiene l’IRPEF piena e recuperi la differenza solo con la dichiarazione dei redditi. Se nello stesso anno un altro datore ti applica già le detrazioni per lavoro dipendente, chiederle anche all’INPS può portare a un conguaglio a debito. Il calcolo del ${h.a('naspi-netta', 'netto')} mostra la differenza.` },
    ],
    body: (h) => `<h2>Il termine: ${h.num(h.P.naspi.domanda_giorni)} giorni dalla cessazione</h2>
<p>L’${h.src('dlgs22', 'articolo 6 del d.lgs. n. 22 del 2015')} fissa due date. La prima è il termine: la domanda va presentata entro ${h.num(h.P.naspi.domanda_giorni)} giorni dalla cessazione del rapporto, a pena di decadenza. La seconda è la decorrenza: la NASpI spetta dall’${h.num(h.P.naspi.decorrenza_giorno)}° giorno successivo alla fine del lavoro, oppure dal primo giorno dopo la domanda se questa è più tardiva. In mezzo c’è una zona grigia che costa: chi presenta la domanda al trentesimo giorno ha diritto alla NASpI, ma perde i giorni tra l’${h.num(h.P.naspi.decorrenza_giorno)}° e il trentesimo. Il calcolatore in alto li conta per te. Dopo un licenziamento per giusta causa la ${h.src('scheda', 'scheda INPS')} fissa la decorrenza più avanti, al ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)}° giorno, come spiega la pagina sul ${h.a('naspi-licenziamento', 'licenziamento')}.</p>
<!--mini:scadenza-->
<h2>I tre canali per presentarla</h2>
<ul>
<li><strong>Online</strong>, sul sito dell’INPS, con SPID, carta d’identità elettronica o CNS, nel servizio dedicato alla NASpI.</li>
<li><strong>Con un patronato</strong>, che compila e invia la domanda senza costi per il lavoratore e può controllare prima la posizione contributiva.</li>
<li><strong>Con il contact center</strong> dell’INPS, al numero 803 164 da rete fissa o 06 164 164 da cellulare.</li>
</ul>
<p>Qualunque canale scegli, ricevi una ricevuta con data e numero di protocollo: conservala, perché è la prova che hai rispettato il termine.</p>
<h2>Cosa serve per compilarla</h2>
<p>La domanda chiede pochi dati, ma vanno preparati prima. Servono la data di fine del rapporto e il datore, che l’INPS di solito trova già nella comunicazione obbligatoria; l’IBAN di un conto o di una carta intestati o cointestati a te; la scelta sulle detrazioni per lavoro dipendente previste dall’${h.src('tuir', 'articolo 13 del TUIR')}; e, se stai già lavorando o stai per iniziare, il reddito annuo previsto da quell’attività. Su quest’ultimo punto le regole sono nella pagina su ${h.a('naspi-e-lavoro', 'NASpI e lavoro')}.</p>
<h2>Dopo l’invio: disponibilità e patto di servizio</h2>
<p>La domanda di NASpI vale come dichiarazione di immediata disponibilità al lavoro: non serve una registrazione separata al centro per l’impiego per iniziare. Entro ${h.num(h.P.naspi.patto_servizio_giorni)} giorni dalla domanda però va confermato il patto di servizio personalizzato, l’accordo con il centro per l’impiego sulle azioni di ricerca del lavoro. Chi non si presenta alle convocazioni o rifiuta senza motivo un’offerta congrua rischia prima una riduzione e poi la decadenza dalla NASpI, come prevedono le ${h.src('dlgs22', 'regole di condizionalità del decreto NASpI')}.</p>
<h2>Esito, pagamenti e comunicazioni</h2>
<p>L’esito arriva nell’area personale del sito INPS e, se la domanda è accolta, la NASpI viene pagata ogni mese sull’IBAN indicato: i tempi e le date dei versamenti sono nella pagina sui ${h.a('pagamento-naspi', 'pagamenti NASpI')}. Ogni novità successiva, un nuovo contratto, un’attività autonoma, un cambio di conto, si comunica con il modulo NASpI-Com, che si trova nello stesso servizio online. Chi ha i requisiti e ha già inviato la domanda può stimare importo e calendario con il ${h.a('home', 'simulatore della NASpI')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`,
  },
  en: {
    slug: 'naspi-claim',
    nav: 'NASpI claim',
    card: 'The 68-day deadline, the first paid day, the ways to apply and the service agreement: the claim step by step.',
    title: 'NASpI claim 2026: deadline, start date and the steps',
    description: 'NASpI claim in Italy for 2026: how many days you have to apply, when payment starts and how to file online, via a patronato or by phone. Work out your dates.',
    h1: 'NASpI claim: deadline, start date and how to apply',
    intro: 'Enter your last working day and the day you file the claim: the calculator shows the deadline you must not miss, the first day of NASpI and the days you would lose by waiting. Below are the steps of the claim.',
    resume: (h) => `The NASpI claim is filed with INPS within ${h.num(h.P.naspi.domanda_giorni)} days of the job ending: it is a hard deadline, and once it has passed the benefit for that job is lost. If you apply by day ${h.num(h.P.naspi.decorrenza_giorno)}, NASpI starts on that day; if you apply later, it starts the day after your claim, and the days spent waiting are not paid. That is why it pays to apply as soon as the job ends. You can file online on the INPS website with SPID, the electronic identity card or a CNS, through a patronato, which sends it free of charge, or through the contact centre. In the claim you give the IBAN for payments, your choice on tax credits and any income you expect from work. The claim also counts as a declaration that you are immediately available for work: within ${h.num(h.P.naspi.patto_servizio_giorni)} days you then confirm the service agreement with the job centre, or face a cut and, in the worst cases, the loss of the benefit.`,
    faqs: (h) => [
      { q: 'Can I file the NASpI claim before my last working day?', a: `No. The claim assumes the job has already ended, because unemployment starts the day after. You can get your IBAN, SPID login and employer details ready in advance and send the claim on the day the job ends: NASpI will still start on day ${h.num(h.P.naspi.decorrenza_giorno)}.` },
      { q: `I missed the ${h.num(h.P.naspi.domanda_giorni)} days: is there any way to recover NASpI?`, a: 'Not for that job: the deadline is final and a late claim is rejected. Your contributions remain, though: unused weeks may count towards a future NASpI when another job ends, if they still fall within the previous four years at that point.' },
      { q: 'What is the NASpI-Com form for?', a: 'It is the online form you use after the claim to tell INPS about changes: a new job, the yearly income you expect from an activity, a new IBAN or address. Work-related notices must be sent within the legal deadlines, or INPS may suspend or revoke NASpI.' },
      { q: 'Should I ask for tax credits in the claim?', a: `If NASpI is your main income of the year, usually yes: without tax credits INPS withholds full IRPEF and you only get the difference back through your tax return. If another employer already applies the employee tax credit in the same year, asking INPS as well can leave you owing tax at the year-end balance. The ${h.a('naspi-netta', 'net NASpI')} calculation shows the difference.` },
    ],
    body: (h) => `<h2>The deadline: ${h.num(h.P.naspi.domanda_giorni)} days from the end of the job</h2>
<p>${h.src('dlgs22', 'Article 6 of Legislative Decree 22 of 2015')} sets two dates. The first is the deadline: the claim must be filed within ${h.num(h.P.naspi.domanda_giorni)} days of the job ending, or the right is lost. The second is the start: NASpI is due from day ${h.num(h.P.naspi.decorrenza_giorno)} after the job ends, or from the day after the claim if that comes later. In between lies a costly grey zone: if you apply on day thirty you still get NASpI, but you lose the days between day ${h.num(h.P.naspi.decorrenza_giorno)} and day thirty. The calculator above counts them for you. After a summary dismissal the ${h.src('scheda', 'INPS page')} sets a later start, day ${h.num(h.P.naspi.decorrenza_giusta_causa_giorno)}, as the page on ${h.a('naspi-licenziamento', 'dismissal')} explains.</p>
<!--mini:scadenza-->
<h2>Three ways to send the NASpI claim</h2>
<ul>
<li><strong>Online</strong>, on the INPS website, with SPID, the electronic identity card or a CNS, in the NASpI service.</li>
<li><strong>Through a patronato</strong>, a free advice office that fills in and sends the claim and can check your contribution record first.</li>
<li><strong>Through the INPS contact centre</strong>, on 803 164 from a landline or 06 164 164 from a mobile.</li>
</ul>
<p>Whichever route you take, you get a receipt with a date and a reference number: keep it, as it proves you met the deadline.</p>
<h2>What you need to fill it in</h2>
<p>The claim asks for little, but have it ready. You need the end date of the job and the employer, which INPS usually already has from the mandatory filing; the IBAN of an account or card in your name or joint name; your choice on the employee tax credit under ${h.src('tuir', 'article 13 of the TUIR')}; and, if you are already working or about to start, the yearly income you expect from that work. The rules on that last point are on the page about ${h.a('naspi-e-lavoro', 'NASpI and work')}.</p>
<h2>After sending: availability and the service agreement</h2>
<p>The NASpI claim counts as a declaration of immediate availability for work: you do not need a separate registration at the job centre to start. Within ${h.num(h.P.naspi.patto_servizio_giorni)} days of the claim, though, you must confirm the personal service agreement, the plan agreed with the job centre for your job search. Missing appointments or turning down a suitable offer without good reason leads first to a cut and then to the loss of NASpI, under the ${h.src('dlgs22', 'conditionality rules of the NASpI decree')}.</p>
<h2>Outcome, payments and updates</h2>
<p>The outcome appears in your personal area on the INPS website and, if the claim is accepted, NASpI is paid every month to the IBAN you gave: timing and payment dates are on the page about ${h.a('pagamento-naspi', 'NASpI payments')}. Any later change, a new contract, self-employment, a new account, is reported with the NASpI-Com form in the same online service. If you qualify and have filed your claim, you can estimate amount and calendar with the ${h.a('home', 'NASpI simulator')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`,
  },
});
