import { defineGuide } from '../../lib/guide-types';
import type { Helpers } from '../../lib/guide-types';

/** Esempio della pagina : contratto a termine con RAL di 22 000 euro e 40 settimane nei quattro anni. */
const RAL = 22000;
const SETT = 40;
const es = (h: Helpers) => h.M.simula({ media: h.M.mediaDaRal(RAL), settimane: SETT, eta: 35, decorrenza: '2026-07-08' });
const giorni = (h: Helpers, s: number, gia = 0) => h.M.durata(s, gia).giorni;

export default defineGuide({
  id: 'naspi-fine-contratto',
  group: 'diritto',
  order: 5,
  tool: 'sim',
  outil: { vista: 'durata', defaultImporto: RAL, defaultSettimane: SETT },
  mini: 'durata',
  related: ['durata-naspi', 'requisiti-naspi', 'domanda-naspi', 'naspi-e-lavoro', 'naspi-dimissioni'],
  sources: ['dlgs22', 'scheda', 'circ4'],
  it: {
    slug: 'naspi-fine-contratto-a-termine',
    nav: 'NASpI a fine contratto a termine',
    card: 'Contratto scaduto, stagione finita o missione chiusa: quanto dura la NASpI con pochi mesi di lavoro e contratti in serie.',
    title: 'NASpI a fine contratto a termine: durata con pochi mesi',
    description: 'NASpI a fine contratto a termine: spetta alla scadenza, anche per stagionali e somministrati. Scopri quante settimane contano con più contratti e quanto dura.',
    h1: 'NASpI a fine contratto a termine',
    intro: 'A fine contratto a termine la NASpI spetta, perché la scadenza è una perdita involontaria del lavoro. Inserisci la retribuzione annua e le settimane di contributi: vedi quanti giorni ti spettano e fino a quando.',
    resume: (h) => `Quando un contratto a tempo determinato arriva alla scadenza, il lavoratore non ha scelto di smettere e ha diritto alla NASpI, purché nei quattro anni precedenti abbia almeno ${h.num(h.P.naspi.settimane_minime)} settimane di contributi. Lo stesso vale per il lavoro stagionale, per la fine di un contratto di somministrazione con l’agenzia e per l’apprendistato che il datore non prosegue dopo il periodo formativo. Chi ha lavorato con contratti brevi e ripetuti ha spesso una NASpI corta, perché la durata è pari alla metà delle settimane utili: con ${h.num(SETT)} settimane si ottengono ${h.num(giorni(h, SETT))} giorni. Le settimane che hanno già dato una disoccupazione in passato non si contano di nuovo, e nemmeno quelle oltre i quattro anni. L’importo segue invece le regole di sempre: con una retribuzione annua di ${h.eur(RAL)} il primo mese vale circa ${h.eur(es(h).importo)} lordi. Se il contratto finisce prima della scadenza per tue dimissioni, la cessazione torna volontaria e la NASpI non spetta.`,
    faqs: (h) => [
      { q: 'Il datore non mi ha rinnovato il contratto: è una cessazione involontaria?', a: 'Sì. Il mancato rinnovo coincide con la scadenza del termine fissato nel contratto e l’INPS lo tratta come perdita involontaria del lavoro. Non conta che il datore avesse promesso una proroga o una conferma: conta la data di fine indicata nella comunicazione obbligatoria.' },
      { q: 'Faccio la stagione ogni estate: ogni anno la NASpI dura meno?', a: `Spesso sì. A ogni stagione si contano le settimane dei quattro anni precedenti, ma vanno tolte quelle che hanno già dato una NASpI negli anni prima. Con ${h.num(26)} settimane nuove per stagione la durata resta intorno a ${h.num(giorni(h, 26))} giorni, perché ogni anno si consuma la metà di quanto si è maturato.` },
      { q: 'Lavoro con un’agenzia interinale tra una missione e l’altra: ho la NASpI?', a: 'Se il contratto con l’agenzia è a tempo determinato e finisce, sì. Se invece sei assunto dall’agenzia a tempo indeterminato, la fine di una missione non chiude il rapporto e tra una missione e l’altra ricevi l’indennità di disponibilità prevista dal contratto collettivo, non la NASpI.' },
    ],
    body: (h) => `<h2>NASpI a fine contratto a termine: la scadenza è involontaria</h2>
<p>L’${h.src('dlgs22', 'articolo 3 del d.lgs. n. 22 del 2015')} non distingue tra contratto stabile e contratto a termine: conta solo che il lavoro sia finito senza una scelta del lavoratore. La scadenza naturale del termine, compreso il mancato rinnovo, rientra in questo caso. Sono coperti anche i contratti stagionali, per esempio nel turismo, la fine del contratto a termine con un’agenzia di somministrazione e l’apprendistato che il datore decide di non proseguire alla fine della formazione. Restano fuori le dimissioni prima della scadenza: in quel caso il lavoratore rinuncia ai giorni che mancano, e per la legge è una scelta.</p>
<h2>Come si contano le settimane con più contratti</h2>
<p>Con una carriera fatta di contratti brevi, il calcolo della ${h.a('durata-naspi', 'durata')} chiede tre passaggi. Si sommano le settimane coperte da contributi in tutti i rapporti dei quattro anni precedenti la cessazione, part-time compreso. Si tolgono le settimane che hanno già fatto nascere una NASpI o una disoccupazione precedente, anche se quella NASpI è stata pagata solo in parte. Si divide per due il risultato. La tabella mostra quanto dura la NASpI con il numero di settimane più frequente per chi ha uno o più contratti a termine.</p>
${h.table(
  ['Settimane utili nei 4 anni', 'Giorni di NASpI', 'Mesi di 30 giorni circa'],
  [13, 20, 26, 40, 52, 78, 104].map((s) => [h.num(s), h.num(giorni(h, s)), h.num(h.M.durata(s).mesi, 1)]),
  'Durata della NASpI secondo le settimane utili (art. 5 d.lgs. 22/2015)',
  ['l', 'r', 'r'],
)}
<p>Un esempio con contratti in serie: ${h.num(60)} settimane nei quattro anni, di cui ${h.num(20)} hanno già dato una NASpI dopo il primo contratto. Restano ${h.num(h.M.durata(60, 20).utili)} settimane utili e la nuova NASpI dura ${h.num(giorni(h, 60, 20))} giorni. Senza la NASpI precedente sarebbero stati ${h.num(giorni(h, 60))}.</p>
<p><a data-lien-outil href="/it/durata-naspi/">Calcola la durata partendo dalle tue settimane</a></p>
<h2>L’importo con un contratto breve</h2>
<p>L’importo dipende dalla retribuzione media degli ultimi quattro anni, divisa per le settimane di contributi e moltiplicata per ${h.num(h.P.naspi.moltiplicatore_settimane, 2)}. Per chi ha lavorato solo con il contratto appena scaduto, la media coincide in pratica con la paga di quel contratto. Con una retribuzione annua di ${h.eur(RAL)} e ${h.num(SETT)} settimane, il primo mese vale ${h.eur(es(h).importo, 2)} lordi e la NASpI complessiva vale circa ${h.eur(es(h).totale)} lordi, tutta pagata prima del mese della riduzione mensile. Il limite è lo stesso per tutti: il ${h.src('circ4', 'massimale del 2026')} vale ${h.eur(h.P.naspi.importo_massimo, 2)} al mese.</p>
<h2>Se arriva un nuovo contratto</h2>
<p>Chi riceve la NASpI e trova un altro lavoro a termine non perde tutto. Se il nuovo contratto dura fino a ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} mesi e il reddito supera la soglia, la NASpI si sospende e riprende alla fine; se il reddito resta sotto la soglia, si cumula in misura ridotta. Le regole e le soglie sono nella pagina su ${h.a('naspi-e-lavoro', 'NASpI e lavoro')}. Un contratto più lungo con un reddito sopra soglia fa invece decadere l’indennità, e alla scadenza successiva si riparte con un nuovo calcolo. La ${h.a('domanda-naspi', 'domanda')} va presentata entro ${h.num(h.P.naspi.domanda_giorni)} giorni da ogni cessazione, come ricorda la ${h.src('scheda', 'scheda INPS')}. Testi riletti il ${h.date(h.P.retrieved_at)}.</p>`,
  },
  en: {
    slug: 'naspi-end-of-fixed-term-contract',
    nav: 'NASpI when a fixed-term contract ends',
    card: 'Contract expired, season over or agency assignment closed: how long NASpI lasts after a few months and back-to-back contracts.',
    title: 'NASpI at the end of a fixed-term contract: how long',
    description: 'NASpI at the end of a fixed-term contract in Italy: due at expiry, for seasonal and agency staff too. See which weeks count across contracts and its duration.',
    h1: 'NASpI at the end of a fixed-term contract',
    intro: 'The expiry of a fixed-term contract is an involuntary job loss. Enter your yearly pay and the weeks of contributions in the last four years: you see how many days of NASpI you are due and until when.',
    resume: (h) => `When a fixed-term contract reaches its end date, the worker did not choose to stop and is entitled to NASpI, provided they have at least ${h.num(h.P.naspi.settimane_minime)} weeks of contributions in the previous four years. The same applies to seasonal work, to the end of a fixed-term contract with a staffing agency and to an apprenticeship the employer does not continue after the training period. People who have worked on short, repeated contracts often get a short NASpI, because it lasts half the counted weeks: ${h.num(SETT)} weeks give ${h.num(giorni(h, SETT))} days. Weeks that already produced an unemployment benefit in the past are not counted again, nor are those older than four years. The amount follows the usual rules: on yearly pay of ${h.eur(RAL)} the first month is worth about ${h.eur(es(h).importo)} gross. If the contract ends early because you resign, the exit becomes voluntary and NASpI is not due.`,
    faqs: (h) => [
      { q: 'My employer did not renew my contract: is that involuntary?', a: 'Yes. Non-renewal coincides with the end date set in the contract, and INPS treats it as involuntary job loss. It does not matter that the employer had promised an extension or a permanent post: what counts is the end date in the mandatory filing.' },
      { q: 'I work every summer season: does NASpI get shorter each year?', a: `Often, yes. Each season the weeks of the previous four years are counted, but those that already produced NASpI in earlier years are taken off. With ${h.num(26)} new weeks per season the duration stays around ${h.num(giorni(h, 26))} days, because each year you use up half of what you have earned.` },
      { q: 'I work through a temp agency between assignments: do I get NASpI?', a: 'If your contract with the agency is fixed-term and it ends, yes. If the agency employs you on a permanent contract, the end of an assignment does not end the job, and between assignments you receive the availability allowance set by the collective agreement, not NASpI.' },
    ],
    body: (h) => `<h2>NASpI at the end of a fixed-term contract: the end is involuntary</h2>
<p>${h.src('dlgs22', 'Article 3 of Legislative Decree 22 of 2015')} makes no distinction between permanent and fixed-term jobs: all that matters is that the job ended without the worker choosing it. The natural expiry of the term, non-renewal included, is such a case. Also covered are seasonal contracts, in tourism for instance, the end of a fixed-term contract with a staffing agency, and an apprenticeship the employer decides not to continue at the end of training. Resigning before the end date is excluded: the worker gives up the remaining days, and in law that is a choice.</p>
<h2>How weeks are counted across several contracts</h2>
<p>With a career made of short contracts, working out the ${h.a('durata-naspi', 'duration')} takes three steps. Add up the weeks covered by contributions in every job in the four years before the job loss, part-time included. Take off the weeks that already gave rise to an earlier NASpI or unemployment benefit, even if that NASpI was only partly paid. Halve the result. The table shows how long NASpI lasts for the week counts most common among people on one or more fixed-term contracts.</p>
${h.table(
  ['Counted weeks in 4 years', 'Days of NASpI', 'About how many 30-day months'],
  [13, 20, 26, 40, 52, 78, 104].map((s) => [h.num(s), h.num(giorni(h, s)), h.num(h.M.durata(s).mesi, 1)]),
  'NASpI duration by counted weeks (art. 5, Legislative Decree 22/2015)',
  ['l', 'r', 'r'],
)}
<p>An example with back-to-back contracts: ${h.num(60)} weeks in the four years, ${h.num(20)} of which already gave NASpI after the first contract. That leaves ${h.num(h.M.durata(60, 20).utili)} counted weeks, and the new NASpI lasts ${h.num(giorni(h, 60, 20))} days. Without the earlier NASpI it would have been ${h.num(giorni(h, 60))}.</p>
<p><a data-lien-outil href="/en/naspi-duration/">Work out the duration from your own weeks</a></p>
<h2>The amount after a short contract</h2>
<p>The amount depends on average pay over the last four years, divided by the weeks of contributions and multiplied by ${h.num(h.P.naspi.moltiplicatore_settimane, 2)}. If the contract that just ended is your only job, the average is in practice the pay of that contract. On yearly pay of ${h.eur(RAL)} and ${h.num(SETT)} weeks, the first month is worth ${h.eur(es(h).importo, 2)} gross and the whole NASpI comes to about ${h.eur(es(h).totale)} gross, all of it paid before the month the monthly cut starts. The cap is the same for everyone: the ${h.src('circ4', '2026 maximum')} is ${h.eur(h.P.naspi.importo_massimo, 2)} a month.</p>
<h2>If a new contract comes along</h2>
<p>If you are on NASpI and find another fixed-term job, you do not lose everything. If the new contract lasts up to ${h.num(h.P.naspi.cumulo.sospensione_max_mesi)} months and the income is above the threshold, NASpI is suspended and resumes afterwards; if the income stays below the threshold, you keep a reduced NASpI alongside it. The rules and thresholds are on the page about ${h.a('naspi-e-lavoro', 'NASpI and work')}. A longer contract with income above the threshold ends the benefit, and when that job ends you start again with a new calculation. A ${h.a('domanda-naspi', 'claim')} is due within ${h.num(h.P.naspi.domanda_giorni)} days of each job ending, as the ${h.src('scheda', 'INPS page')} reminds you. Texts reread on ${h.date(h.P.retrieved_at)}.</p>`,
  },
});
