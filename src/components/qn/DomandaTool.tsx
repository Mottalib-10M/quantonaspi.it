/**
 * Domanda e decorrenza : ultimo giorno di lavoro, giorno della domanda, motivo → termine dei 68 giorni e primo giorno
 * di NASpI. Art. 6 d.lgs. 22/2015 ; prassi INPS per il licenziamento per giusta causa (38° giorno).
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import DateField from '../ui/DateField';
import { Shell, Head, Rows, Note, EtapeSuivante, MethodLink, Row2 } from '../calc/kit';
import { decorrenza, addDays, daysBetween, MOTIVI, motivoInvolontario, type Motivo } from '../../lib/engine/index';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';
import { T, num, dts, oggiRoma, isIso, MOTIVO_LABEL, type L } from './common';

export interface DomandaProps { lang: L; id?: string; today: string; methodHref?: string; defaultMotivo?: Motivo }

export default function DomandaTool({ lang: l, id = 'domanda', today, methodHref, defaultMotivo = 'licenziamento' }: DomandaProps) {
  const [fine, setFine] = useState(addDays(today, -10));
  const [dom, setDom] = useState(today);
  const [motivo, setMotivo] = useState<Motivo>(defaultMotivo);
  useEffect(() => {
    const u = readParams(window.location.search);
    const oggi = oggiRoma();
    const c = u.get('c'), d = u.get('d');
    setFine(isIso(c) ? c : addDays(oggi, -10));
    setDom(isIso(d) ? d : oggi);
    const m = u.get('m') as Motivo | null; if (m && MOTIVI.includes(m)) setMotivo(m);
  }, []);
  useEffect(() => { updateURL({ c: fine, d: dom, m: motivo }); }, [fine, dom, motivo]);

  const r = decorrenza(fine, dom, motivo);
  const prima = daysBetween(dom, fine) > 0;
  const invol = motivoInvolontario(motivo);
  const form = (
    <>
      <SelectField id={`${id}-m`} label={T(l, 'Come è finito il rapporto', 'How the job ended')} value={motivo} onChange={(x) => setMotivo(x as Motivo)} options={MOTIVI.map((m) => ({ value: m, label: MOTIVO_LABEL[m][l] }))} />
      <Row2>
        <DateField id={`${id}-c`} label={T(l, 'Ultimo giorno di lavoro', 'Last day of work')} value={fine} onChange={setFine} />
        <DateField id={`${id}-d`} label={T(l, 'Giorno della domanda', 'Day you apply')} value={dom} onChange={setDom} help={T(l, 'Online su inps.it, con un patronato o il contact center', 'Online on inps.it, through a patronato or the contact centre')} />
      </Row2>
    </>
  );
  const head = !invol
    ? <Head label={T(l, 'Primo giorno di NASpI', 'First day of NASpI')} value={T(l, 'Non spetta', 'Not due')} sub={T(l, 'Le dimissioni volontarie non danno diritto alla NASpI', 'Voluntary resignation gives no right to NASpI')} />
    : prima ? <Head label={T(l, 'Primo giorno di NASpI', 'First day of NASpI')} value="–" sub={T(l, 'La domanda non può precedere la fine del rapporto', 'You cannot apply before the job ends')} />
    : r.decorrenza ? <Head label={T(l, 'Primo giorno di NASpI', 'First day of NASpI')} value={dts(r.decorrenza, l)} sub={T(l, `${num(r.attesa, l)} giorni dopo la fine del lavoro`, `${num(r.attesa, l)} days after the job ended`)} />
    : <Head label={T(l, 'Primo giorno di NASpI', 'First day of NASpI')} value={T(l, 'Fuori termine', 'Too late')} sub={T(l, `Il termine era il ${dts(r.scadenza, l)}`, `The deadline was ${dts(r.scadenza, l)}`)} />;
  const result = (
    <>
      {head}
      <Rows rows={[
        [T(l, `Termine di ${num(P.naspi.domanda_giorni, l)} giorni`, `${num(P.naspi.domanda_giorni, l)}-day deadline`), dts(r.scadenza, l), true],
        [T(l, `Decorrenza se fai domanda entro il ${num(r.giornoBase, l)}° giorno`, `Start if you apply by day ${num(r.giornoBase, l)}`), dts(addDays(fine, r.giornoBase), l)],
        [T(l, 'Giorni rimasti per la domanda', 'Days left to apply'), num(Math.max(daysBetween(dom, r.scadenza), 0), l)],
      ]} />
      {invol && r.decorrenza && r.decorrenza !== addDays(fine, r.giornoBase) && <Note>{T(l, 'Hai fatto domanda dopo quel giorno: la NASpI parte dal giorno dopo la domanda, quindi più tardi di quanto avrebbe potuto.', 'You applied after that day: NASpI starts the day after you apply, so later than it could have.')}</Note>}
      <Note>{T(l, `Entro ${num(P.naspi.patto_servizio_giorni, l)} giorni dalla domanda va confermato il patto di servizio con il centro per l’impiego.`, `Within ${num(P.naspi.patto_servizio_giorni, l)} days of applying you must confirm the service agreement with the job centre.`)}</Note>
      {r.decorrenza && invol && <EtapeSuivante texte={T(l, 'Invia la domanda su inps.it o chiedi a un patronato: il servizio è gratuito.', 'Apply on inps.it or ask a patronato: the service is free.')} />}
      <MethodLink href={methodHref} lang={l} />
    </>
  );
  return <Shell id={id} lang={l} suppose={T(l, 'Esempio: lavoro finito 10 giorni prima della domanda', 'Example: job ended 10 days before the claim')} form={form} result={result} />;
}
