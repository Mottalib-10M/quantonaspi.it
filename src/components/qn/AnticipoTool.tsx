/**
 * NASpI anticipata : importo non ancora erogato (con le riduzioni che sarebbero scattate), prima rata del 70% e
 * seconda del 30% per le domande dal 2026, termine di 30 giorni dall'inizio dell'attività. Art. 8 d.lgs. 22/2015
 * (comma 3-bis, legge 199/2025) ; messaggio INPS n. 1215/2026.
 */
import { useEffect, useMemo, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import DateField from '../ui/DateField';
import { Shell, Head, Rows, Note, EtapeSuivante, MethodLink, Row2 } from '../calc/kit';
import { simula, anticipazione, mediaDaRal, addDays } from '../../lib/engine/index';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';
import { T, eur, num, pct, dts, oggiRoma, isIso, type L } from './common';

export interface AnticipoProps { lang: L; id?: string; today: string; methodHref?: string; defaultRal?: number; defaultSettimane?: number; defaultEta?: number; defaultRicevuti?: number }

export default function AnticipoTool({ lang: l, id = 'anticipo', today, methodHref, defaultRal = 26000, defaultSettimane = 156, defaultEta = 40, defaultRicevuti = 2 }: AnticipoProps) {
  const [ral, setRal] = useState(defaultRal);
  const [sett, setSett] = useState(defaultSettimane);
  const [eta, setEta] = useState(defaultEta);
  const [ricevuti, setRicevuti] = useState(defaultRicevuti);
  const [inizio, setInizio] = useState(today);
  useEffect(() => {
    const u = readParams(window.location.search);
    const a = u.get('a'); setInizio(isIso(a) ? a : oggiRoma());
    const r = Number(u.get('r')); if (r > 0) setRal(r);
    const s = Number(u.get('s')); if (s > 0) setSett(s);
    const e = Number(u.get('e')); if (e > 0) setEta(e);
    const m = u.get('m'); if (m !== null && !isNaN(Number(m))) setRicevuti(Number(m));
  }, []);
  useEffect(() => { updateURL({ r: ral, s: sett, e: eta, m: ricevuti, a: inizio }); }, [ral, sett, eta, ricevuti, inizio]);

  // La NASpI è iniziata « ricevuti » mesi di fruizione prima dell'attività.
  const dec = addDays(inizio, -ricevuti * P.naspi.giorni_mese);
  const s = useMemo(() => simula({ media: mediaDaRal(ral), settimane: sett, eta, decorrenza: dec }), [ral, sett, eta, dec]);
  const max = s.mesi.length;
  const a = anticipazione(s.mesi, Math.min(ricevuti, max), inizio);
  const A = P.naspi.anticipazione;

  const form = (
    <>
      <Row2>
        <NumberField lang={l} id={`${id}-r`} label={T(l, 'Retribuzione lorda annua (RAL)', 'Gross annual pay (RAL)')} value={ral} onChange={setRal} unit="€" max={2_000_000} help={T(l, 'Quella del lavoro che hai perso', 'From the job you lost')} />
        <NumberField lang={l} id={`${id}-s`} label={T(l, 'Settimane di contributi in 4 anni', 'Weeks of contributions in 4 years')} value={sett} onChange={setSett} max={600} help={T(l, `Ne contano al massimo ${num(P.naspi.settimane_riferimento_max, l)}`, `At most ${num(P.naspi.settimane_riferimento_max, l)} count`)} />
      </Row2>
      <Row2>
        <NumberField lang={l} id={`${id}-e`} label={T(l, 'Età alla domanda di NASpI', 'Age when you applied for NASpI')} value={eta} onChange={setEta} unit={T(l, 'anni', 'years')} max={120} />
        <SelectField id={`${id}-m`} label={T(l, 'Mesi di NASpI già ricevuti', 'NASpI months already paid')} value={String(Math.min(ricevuti, Math.max(max, 0)))} onChange={(x) => setRicevuti(Number(x))}
          options={Array.from({ length: Math.max(max, 1) }, (_, k) => ({ value: String(k), label: k === 0 ? T(l, 'Nessuno', 'None') : T(l, `${k} ${k === 1 ? 'mese' : 'mesi'}`, `${k} ${k === 1 ? 'month' : 'months'}`) }))} />
      </Row2>
      <DateField id={`${id}-a`} label={T(l, 'Inizio dell’attività o firma della quota', 'Start of the business or co-op share')} value={inizio} onChange={setInizio} help={T(l, `La domanda va fatta entro ${num(A.domanda_giorni, l)} giorni da questa data`, `Apply within ${num(A.domanda_giorni, l)} days of this date`)} />
    </>
  );
  const result = (
    <>
      <Head label={a.dueRate ? T(l, `Prima rata (${pct(A.prima_quota, l, 0)})`, `First instalment (${pct(A.prima_quota, l, 0)})`) : T(l, 'Anticipazione in unica soluzione', 'Single lump-sum advance')} value={eur(a.prima, l)} sub={T(l, `Su ${eur(a.residuo, l)} di NASpI non ancora pagata (${num(a.mesiResidui, l)} mesi)`, `Out of ${eur(a.residuo, l)} of NASpI not yet paid (${num(a.mesiResidui, l)} months)`)} />
      <Rows rows={[
        [T(l, 'NASpI mensile iniziale', 'Initial monthly NASpI'), eur(s.importo, l)],
        [T(l, 'Importo complessivo residuo', 'Total still due'), eur(a.residuo, l), true],
        ...(a.dueRate ? [
          [T(l, `Seconda rata (${pct(A.seconda_quota, l, 0)})`, `Second instalment (${pct(A.seconda_quota, l, 0)})`), eur(a.seconda, l)] as [string, string],
          [T(l, 'Seconda rata entro il', 'Second instalment by'), a.secondaEntro ? dts(a.secondaEntro, l) : '–'] as [string, string],
        ] : []),
        [T(l, 'Domanda entro il', 'Apply by'), dts(a.scadenzaDomanda, l)],
      ]} />
      {a.dueRate && <Note>{T(l, 'La seconda rata arriva solo se non sei stato riassunto come dipendente e non hai una pensione diretta (salvo l’assegno ordinario di invalidità).', 'The second instalment is paid only if you have not been hired as an employee again and have no direct pension (the ordinary disability allowance excepted).')}</Note>}
      <Note>{T(l, 'Importi lordi: l’anticipazione non dà contributi figurativi e va restituita per intero se torni a lavorare da dipendente prima della fine del periodo coperto.', 'Gross amounts: the advance earns no notional contributions and must be repaid in full if you take a job as an employee before the period it covers ends.')}</Note>
      <EtapeSuivante texte={T(l, 'Apri la partita IVA o firma la quota, poi invia la domanda di anticipazione sul sito INPS.', 'Start the business or sign the co-op share, then send the advance claim on the INPS website.')} />
      <MethodLink href={methodHref} lang={l} />
    </>
  );
  return <Shell id={id} lang={l} suppose={T(l, `Esempio: ${eur(defaultRal, l, 0)} lordi all’anno, ${num(defaultRicevuti, l)} mesi già ricevuti`, `Example: ${eur(defaultRal, l, 0)} gross a year, ${num(defaultRicevuti, l)} months already paid`)} form={form} result={result} />;
}
