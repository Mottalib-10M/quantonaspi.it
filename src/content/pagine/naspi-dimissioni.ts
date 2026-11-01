import { defineGuide } from '../../lib/guide-types';

export default defineGuide({
  id: 'naspi-dimissioni',
  group: 'diritto',
  order: 2,
  tool: 'requisiti',
  outil: { defaultMotivo: 'giusta_causa' },
  mini: 'dimissioni',
  miniHref: 'requisiti-naspi',
  related: ['requisiti-naspi', 'naspi-risoluzione-consensuale', 'domanda-naspi', 'naspi-licenziamento', 'naspi-2026'],
  sources: ['dlgs22', 'circ98', 'l207', 'dlgs151', 'scheda'],
  it: {
    slug: 'naspi-dimissioni',
    nav: 'NASpI e dimissioni',
    card: 'Dimissioni volontarie, per giusta causa o in maternità: quando la NASpI spetta e la regola dei 12 mesi in vigore dal 2025.',
    title: 'NASpI dopo le dimissioni: giusta causa e regola dal 2025',
    description: 'NASpI dopo le dimissioni: quando spetta con la giusta causa o in maternità, perché le dimissioni volontarie la escludono e cosa cambia dal 2025. Verifica ora.',
    h1: 'NASpI e dimissioni: quando spetta anche se te ne vai tu',
    intro: 'Chi si dimette di solito perde la NASpI, ma non sempre. Indica il motivo delle dimissioni e le settimane di contributi: la verifica distingue la giusta causa, il periodo tutelato e la regola introdotta per le cessazioni dal 2025.',
    resume: (h) => `Le dimissioni volontarie non danno diritto alla NASpI, perché l’indennità copre solo la perdita involontaria del lavoro. La legge però tratta come involontarie due forme di dimissioni: quelle per giusta causa, quando il comportamento del datore rende impossibile proseguire anche per un giorno, e quelle date durante il periodo tutelato di maternità o paternità previsto dall’articolo 55 del d.lgs. n. 151 del 2001. In questi casi la NASpI si calcola come dopo un licenziamento, con le stesse ${h.num(h.P.naspi.settimane_minime)} settimane minime nei quattro anni. Dal ${h.date(h.P.naspi.dimissioni.dal)} le dimissioni volontarie lasciano anche una traccia sul lavoro successivo: se nei ${h.num(h.P.naspi.dimissioni.finestra_mesi)} mesi prima della nuova cessazione hai lasciato di tua scelta un posto a tempo indeterminato, la NASpI spetta solo se dopo quelle dimissioni hai accumulato almeno ${h.num(h.P.naspi.dimissioni.settimane_minime)} settimane di contributi. La giusta causa e il periodo tutelato restano fuori da questa regola, come conferma la circolare INPS n. 98 del 2025.`,
    faqs: (h) => [
      { q: 'Il datore non mi paga da due mesi: posso dimettermi e prendere la NASpI?', a: 'Il mancato pagamento della retribuzione è il caso più citato di giusta causa. Conviene prima mettere per iscritto la richiesta di pagamento, per esempio con una diffida, e conservare buste paga ed estratti conto. Nelle dimissioni telematiche va indicata la giusta causa: è da lì che l’INPS riconosce la cessazione come involontaria.' },
      { q: 'Se l’INPS contesta la giusta causa cosa succede?', a: 'L’INPS può chiedere elementi a sostegno, come la diffida al datore, una denuncia o il ricorso al giudice. Se la giusta causa viene esclusa, la cessazione torna a essere una dimissione volontaria e la NASpI non spetta, con la richiesta di restituire quanto già pagato. Per questo è prudente documentare tutto prima di dimettersi.' },
      { q: 'Mi sono dimessa quando mio figlio aveva otto mesi: ho la NASpI?', a: `Sì. Le dimissioni date fino al compimento del primo anno di vita del figlio rientrano nel periodo tutelato e vanno convalidate dall’Ispettorato del lavoro. Con la convalida la NASpI spetta come dopo un licenziamento, se hai ${h.num(h.P.naspi.settimane_minime)} settimane di contributi nei quattro anni. Vale anche per il padre che ha fruito del congedo di paternità.` },
      { q: 'Mi sono dimesso a marzo e il nuovo contratto è scaduto a luglio: perdo la NASpI?', a: `Dipende dalle settimane del nuovo contratto. Se le dimissioni erano da un posto a tempo indeterminato e sono avvenute nei ${h.num(h.P.naspi.dimissioni.finestra_mesi)} mesi prima della scadenza, servono almeno ${h.num(h.P.naspi.dimissioni.settimane_minime)} settimane di contributi maturate dopo le dimissioni. Da marzo a luglio sono circa diciassette settimane: il requisito è rispettato e la NASpI si calcola su tutti i contributi dei quattro anni.` },
    ],
    body: (h) => `<h2>Dimissioni volontarie: perché la NASpI non spetta</h2>
<p>L’${h.src('dlgs22', 'articolo 3 del decreto NASpI')} parla di disoccupazione involontaria. Chi decide di lasciare il posto, per un lavoro migliore, per trasferirsi o per stanchezza, compie una scelta libera e non ha diritto all’indennità, qualunque sia l’anzianità o il numero di contributi. Non cambia nulla se le dimissioni arrivano dopo un periodo difficile in azienda: senza una giusta causa riconosciuta, per l’INPS resta una scelta. Le dimissioni si presentano solo in via telematica, con il modulo del Ministero del lavoro, e nel modulo va indicato il tipo: ordinarie o per giusta causa. È quell’indicazione, insieme ai documenti, che apre la strada alla NASpI.</p>
<h2>La giusta causa: i casi più frequenti</h2>
<p>La giusta causa è un fatto del datore così grave da non permettere di continuare il rapporto neppure durante il preavviso. La giurisprudenza e la prassi INPS hanno riconosciuto più volte questi casi:</p>
<ul>
<li>stipendi non pagati o pagati con ritardi ripetuti;</li>
<li>demansionamento, cioè l’assegnazione a mansioni inferiori senza accordo;</li>
<li>mobbing, molestie o comportamenti ingiuriosi di un superiore;</li>
<li>trasferimento ad altra sede senza comprovate ragioni tecniche, organizzative o produttive;</li>
<li>cambiamenti notevoli delle condizioni di lavoro dopo la cessione dell’azienda.</li>
</ul>
<p>Non basta dichiararla: l’INPS può chiedere di dimostrarla con diffide, denunce o un ricorso. Chi ha dubbi può verificare il proprio caso con un patronato o un sindacato prima di firmare le dimissioni.</p>
<h2>Il periodo tutelato di maternità e paternità</h2>
<p>L’${h.src('dlgs151', 'articolo 55 del d.lgs. n. 151 del 2001')} protegge chi si dimette durante la gravidanza e fino al primo anno di vita del figlio, o del suo ingresso in famiglia in caso di adozione o affidamento. Queste dimissioni vanno convalidate dall’Ispettorato territoriale del lavoro e danno diritto alla NASpI, perché la legge presume che il genitore lasci per necessità di cura. La tutela vale anche per il padre lavoratore che ha fruito del congedo di paternità.</p>
<h2>Dimissioni nei ${h.num(h.P.naspi.dimissioni.finestra_mesi)} mesi prima: la regola dal 2025</h2>
<p>La ${h.src('l207', 'legge di bilancio 2025')} ha aggiunto la lettera c-bis all’articolo 3. Si guarda all’indietro dalla data in cui perdi il lavoro: se nei ${h.num(h.P.naspi.dimissioni.finestra_mesi)} mesi precedenti c’è una dimissione volontaria da un contratto a tempo indeterminato, servono almeno ${h.num(h.P.naspi.dimissioni.settimane_minime)} settimane di contributi dopo quella data. La ${h.src('circ98', 'circolare INPS n. 98 del 2025')} chiarisce che la regola riguarda le cessazioni dal ${h.date(h.P.naspi.dimissioni.dal)} e che le dimissioni per giusta causa o nel periodo tutelato non contano. Se il requisito è rispettato, importo e ${h.a('durata-naspi', 'durata')} si calcolano su tutti i contributi dei quattro anni, compresi quelli del vecchio posto.</p>
<!--mini:dimissioni-->
<h2>Dopo le dimissioni per giusta causa</h2>
<p>Il percorso è quello di ogni altra cessazione: ${h.a('domanda-naspi', 'domanda')} entro ${h.num(h.P.naspi.domanda_giorni)} giorni dall’ultimo giorno di lavoro, decorrenza dall’${h.num(h.P.naspi.decorrenza_giorno)}° giorno, importo pari al ${h.pct(h.P.naspi.quota_base, 0)} della retribuzione media fino alla soglia dell’anno, come riassume la ${h.src('scheda', 'scheda INPS')}. Gli stipendi arretrati e il TFR restano un credito verso il datore, da chiedere a parte, anche con l’aiuto di un sindacato: la NASpI non li sostituisce. Chi invece ha firmato un accordo di uscita con l’azienda trova le regole nella pagina sulla ${h.a('naspi-risoluzione-consensuale', 'risoluzione consensuale')}, mentre chi è stato mandato via legge quella sul ${h.a('naspi-licenziamento', 'licenziamento')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`,
  },
  en: {
    slug: 'naspi-after-resigning',
    nav: 'NASpI after resigning',
    card: 'Voluntary resignation, just cause or resignation during maternity: when NASpI is paid and the 12-month rule in force since 2025.',
    title: 'NASpI after resigning: just cause and the 2025 rule',
    description: 'NASpI after resigning in Italy: when just cause or the maternity period still gives you the benefit, why a free choice rules it out and what changed in 2025.',
    h1: 'NASpI and resignation: when you still get it after leaving',
    intro: 'If you resign you usually lose NASpI, but not always. Enter the reason you left and your weeks of contributions: the check separates just cause, the protected period and the rule that applies to jobs ending from 2025.',
    resume: (h) => `Voluntary resignation gives no right to NASpI, because the benefit only covers involuntary job loss. The law does treat two kinds of resignation as involuntary: resignation for just cause, when the employer’s conduct makes it impossible to carry on even for a day, and resignation during the protected maternity or paternity period set by article 55 of Legislative Decree 151 of 2001. In those cases NASpI is worked out exactly as after a dismissal, with the same minimum of ${h.num(h.P.naspi.settimane_minime)} weeks in four years. Since ${h.date(h.P.naspi.dimissioni.dal)} a voluntary resignation also leaves a mark on the next job: if in the ${h.num(h.P.naspi.dimissioni.finestra_mesi)} months before the new job ends you chose to leave a permanent position, NASpI is due only if you built up at least ${h.num(h.P.naspi.dimissioni.settimane_minime)} weeks of contributions after that resignation. Just cause and the protected period stay outside this rule, as INPS circular 98 of 2025 confirms.`,
    faqs: (h) => [
      { q: 'My employer has not paid me for two months: can I resign and get NASpI?', a: 'Unpaid wages are the textbook case of just cause. It is wise to demand payment in writing first, for instance with a formal notice, and to keep payslips and bank statements. In the online resignation form you tick just cause: that is how INPS sees the job loss as involuntary.' },
      { q: 'What happens if INPS disputes my just cause?', a: 'INPS may ask for supporting evidence, such as the formal notice to the employer, a complaint or a court claim. If just cause is ruled out, the exit becomes a voluntary resignation and NASpI is not due, and INPS asks for the money already paid back. That is why documenting everything before you resign is the safe route.' },
      { q: 'I resigned when my baby was eight months old: do I get NASpI?', a: `Yes. Resignation up to the child’s first birthday falls in the protected period and must be validated by the labour inspectorate. Once validated, NASpI is paid as after a dismissal, if you have ${h.num(h.P.naspi.settimane_minime)} weeks of contributions in the four years. Fathers who took paternity leave are covered too.` },
      { q: 'I resigned in March and my new contract ended in July: do I lose NASpI?', a: `It depends on the weeks of the new contract. If you resigned a permanent job within the ${h.num(h.P.naspi.dimissioni.finestra_mesi)} months before the contract ended, you need at least ${h.num(h.P.naspi.dimissioni.settimane_minime)} weeks of contributions earned after resigning. March to July is about seventeen weeks: the condition is met and NASpI is based on all contributions in the four years.` },
    ],
    body: (h) => `<h2>Voluntary resignation: why NASpI is not paid</h2>
<p>${h.src('dlgs22', 'Article 3 of the NASpI decree')} speaks of involuntary unemployment. If you decide to leave, for a better job, to move or because you have had enough, that is a free choice and there is no benefit, whatever your seniority or contribution record. It makes no difference that the resignation follows a tough spell at work: without recognised just cause, INPS sees a choice. In Italy you can only resign online, through the Ministry of Labour form, and the form asks for the type: ordinary or for just cause. That box, together with your documents, is what opens the way to NASpI.</p>
<h2>Just cause: the usual cases</h2>
<p>Just cause is something the employer does that is serious enough to stop you working even through the notice period. Courts and INPS practice have repeatedly accepted these situations:</p>
<ul>
<li>wages not paid, or paid late again and again;</li>
<li>demotion, meaning lower duties imposed without your agreement;</li>
<li>bullying, harassment or insulting behaviour by a manager;</li>
<li>transfer to another site with no proven technical, organisational or production reason;</li>
<li>major changes in working conditions after the business is sold.</li>
</ul>
<p>Stating it is not enough: INPS may ask you to prove it with formal notices, complaints or a court claim. If in doubt, have a patronato or a trade union look at your case before you sign the resignation.</p>
<h2>The protected maternity and paternity period</h2>
<p>${h.src('dlgs151', 'Article 55 of Legislative Decree 151 of 2001')} protects anyone who resigns during pregnancy and up to the child’s first birthday, or the first year after an adoption or foster placement. Such a resignation must be validated by the local labour inspectorate and gives the right to NASpI, because the law assumes the parent leaves out of care needs. Working fathers who took paternity leave are covered as well.</p>
<h2>Resigning in the previous ${h.num(h.P.naspi.dimissioni.finestra_mesi)} months: the 2025 rule</h2>
<p>The ${h.src('l207', '2025 budget law')} added letter c-bis to article 3. You look back from the day you lose your job: if in the previous ${h.num(h.P.naspi.dimissioni.finestra_mesi)} months there is a voluntary resignation from a permanent contract, you need at least ${h.num(h.P.naspi.dimissioni.settimane_minime)} weeks of contributions after that date. ${h.src('circ98', 'INPS circular 98 of 2025')} explains that the rule covers jobs ending from ${h.date(h.P.naspi.dimissioni.dal)} and that resignation for just cause or in the protected period does not count. Once the condition is met, amount and ${h.a('durata-naspi', 'duration')} are based on all contributions in the four years, the old job included.</p>
<!--mini:dimissioni-->
<h2>After resigning for just cause</h2>
<p>The path is the same as for any other job loss: a ${h.a('domanda-naspi', 'claim')} within ${h.num(h.P.naspi.domanda_giorni)} days of your last working day, payment from day ${h.num(h.P.naspi.decorrenza_giorno)}, and ${h.pct(h.P.naspi.quota_base, 0)} of your average pay up to the yearly threshold, as the ${h.src('scheda', 'INPS page')} sums up. Unpaid wages and severance pay (TFR) remain a debt of the employer, to be claimed separately, with a trade union’s help if needed: NASpI does not replace them. If you signed an exit deal with the company, see the page on ${h.a('naspi-risoluzione-consensuale', 'mutual termination')}; if you were let go, read the one on ${h.a('naspi-licenziamento', 'dismissal')}. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`,
  },
});
