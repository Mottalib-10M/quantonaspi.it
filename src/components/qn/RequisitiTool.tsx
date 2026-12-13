/**
 * « Mi spetta la NASpI? » : motivo della cessazione, settimane dei 4 anni, dimissioni volontarie nei 12 mesi
 * precedenti (lettera c-bis dal 2025). Art. 3 d.lgs. 22/2015 ; circolare INPS n. 98/2025.
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import Toggle from '../ui/Toggle';
import DateField from '../ui/DateField';
import { Shell, Head, Rows, Note, EtapeSuivante, MethodLink, Row2 } from '../calc/kit';
import { requisiti, durata, addDays, MOTIVI, type Motivo } from '../../lib/engine/index';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';
import { T, num, dts, oggiRoma, isIso, MOTIVO_LABEL, type L } from './common';

export interface RequisitiProps { lang: L; id?: string; today: string; methodHref?: string; defaultMotivo?: Motivo; defaultSettimane?: number; defaultRecenti?: boolean; defaultDa?: number }

export default function RequisitiTool({ lang: l, id = 'requisiti', today, methodHref, defaultMotivo = 'licenziamento', defaultSettimane = 40, defaultRecenti = false, defaultDa = 8 }: RequisitiProps) {
  const [motivo, setMotivo] = useState<Motivo>(defaultMotivo);
  const [sett, setSett] = useState(defaultSettimane);
  const [rec, setRec] = useState(defaultRecenti);
  const [da, setDa] = useState(defaultDa);
  const [fine, setFine] = useState(today);
  useEffect(() => {
    const u = readParams(window.location.search);
    const c = u.get('c'); setFine(isIso(c) ? c : oggiRoma());
    const m = u.get('m') as Motivo | null; if (m && MOTIVI.includes(m)) setMotivo(m);
    const s = Number(u.get('s')); if (s > 0) setSett(s);
    if (u.get('d') === '1') setRec(true);
    const k = u.get('k'); if (k !== null && !isNaN(Number(k))) setDa(Number(k));
  }, []);
  useEffect(() => { updateURL({ m: motivo, s: sett, d: rec ? 1 : 0, k: da, c: fine }); }, [motivo, sett, rec, da, fine]);

  const r = requisiti({ motivo, settimane4anni: sett, cessazione: fine, dimissioniRecenti: rec, settimaneDaDimissioni: da });
  const du = durata(sett);
  const D = P.naspi.dimissioni;
  const msg: Record<string, { it: string; en: string }> = {
    ok: { it: 'La NASpI ti spetta', en: 'You are entitled to NASpI' },
    no_motivo: { it: 'No: la cessazione non è involontaria', en: 'No: the job did not end involuntarily' },
    no_settimane: { it: `No: mancano ${num(r.mancano, l)} settimane di contributi`, en: `No: ${num(r.mancano, l)} weeks of contributions short` },
    no_dimissioni_recenti: { it: `No: mancano ${num(r.mancano, l)} settimane dopo le dimissioni`, en: `No: ${num(r.mancano, l)} weeks short since the resignation` },
  };
  const form = (
    <>
      <SelectField id={`${id}-m`} label={T(l, 'Come è finito il rapporto di lavoro', 'How the job ended')} value={motivo} onChange={(x) => setMotivo(x as Motivo)} options={MOTIVI.map((m) => ({ value: m, label: MOTIVO_LABEL[m][l] }))} />
      <Row2>
        <NumberField lang={l} id={`${id}-s`} label={T(l, 'Settimane di contributi in 4 anni', 'Weeks of contributions in 4 years')} value={sett} onChange={setSett} max={600} help={T(l, `Ne servono almeno ${num(P.naspi.settimane_minime, l)}`, `You need at least ${num(P.naspi.settimane_minime, l)}`)} />
        <DateField id={`${id}-c`} label={T(l, 'Ultimo giorno di lavoro', 'Last day of work')} value={fine} onChange={setFine} />
      </Row2>
      <Row2>
        <Toggle id={`${id}-d`} label={T(l, `Dimissioni da un tempo indeterminato nei ${num(D.finestra_mesi, l)} mesi prima?`, `Resigned a permanent job in the ${num(D.finestra_mesi, l)} months before?`)} value={rec ? '1' : '0'} onChange={(x) => setRec(x === '1')} options={[{ value: '0', label: 'No' }, { value: '1', label: T(l, 'Sì', 'Yes') }]} />
        {rec && <NumberField lang={l} id={`${id}-k`} label={T(l, 'Settimane di contributi da allora', 'Weeks of contributions since then')} value={da} onChange={setDa} max={600} help={T(l, `Ne servono ${num(D.settimane_minime, l)} nel nuovo lavoro`, `${num(D.settimane_minime, l)} needed in the new job`)} />}
      </Row2>
    </>
  );
  const result = (
    <>
      <Head label={r.ok ? T(l, 'Per quanto tempo', 'For how long') : T(l, 'Settimane di contributi indicate', 'Weeks of contributions entered')} value={r.ok ? T(l, `${num(du.giorni, l)} giorni, circa ${num(Math.floor(du.mesi), l)} mesi`, `${num(du.giorni, l)} days, about ${num(Math.floor(du.mesi), l)} months`) : num(sett, l)} reponse={msg[r.esito][l]} ton={r.ok ? 'favorable' : 'defavorable'} />
      <Rows rows={[
        [T(l, 'Cessazione involontaria', 'Involuntary job loss'), r.esito === 'no_motivo' ? 'No' : T(l, 'Sì', 'Yes')],
        [T(l, `Almeno ${num(P.naspi.settimane_minime, l)} settimane in 4 anni`, `At least ${num(P.naspi.settimane_minime, l)} weeks in 4 years`), sett >= P.naspi.settimane_minime ? T(l, 'Sì', 'Yes') : 'No'],
        [T(l, 'Regola delle dimissioni recenti', 'Recent-resignation rule'), !rec ? T(l, 'Non si applica', 'Does not apply') : r.esito === 'no_dimissioni_recenti' ? T(l, 'Non rispettata', 'Not met') : T(l, 'Rispettata', 'Met')],
        [T(l, 'Domanda entro il', 'Apply by'), dts(addDays(fine, P.naspi.domanda_giorni), l)],
      ]} />
      {r.esito === 'no_motivo' && <Note>{T(l, 'Restano coperte le dimissioni per giusta causa, quelle nel periodo tutelato di maternità o paternità e la risoluzione consensuale in conciliazione.', 'Resignation for just cause, resignation in the protected maternity or paternity period and mutual termination in conciliation are still covered.')}</Note>}
      {rec && <Note>{T(l, `Regola in vigore per le cessazioni dal ${dts(D.dal, l)}: dopo dimissioni volontarie da un tempo indeterminato servono ${num(D.settimane_minime, l)} settimane di contributi nel lavoro successivo.`, `Rule for jobs ending from ${dts(D.dal, l)}: after resigning a permanent job you need ${num(D.settimane_minime, l)} weeks of contributions in the next one.`)}</Note>}
      <EtapeSuivante texte={r.ok ? T(l, 'Controlla le settimane sul tuo estratto conto INPS, poi fai domanda.', 'Check your weeks on your INPS contribution record, then apply.') : T(l, 'Chiedi a un patronato di controllare il tuo caso: il servizio è gratuito.', 'Ask a patronato to check your case: the service is free.')} />
      <MethodLink href={methodHref} lang={l} />
    </>
  );
  return <Shell id={id} lang={l} suppose={T(l, `Esempio: ${num(defaultSettimane, l)} settimane di contributi`, `Example: ${num(defaultSettimane, l)} weeks of contributions`)} form={form} result={result} />;
}
