/**
 * NASpI e lavoro : contratto da dipendente, partita IVA o prestazioni occasionali → NASpI intera, ridotta dell'80%
 * del reddito previsto, sospesa o persa. Artt. 9 e 10 d.lgs. 22/2015 ; art. 54-bis DL 50/2017 ; soglie del messaggio
 * INPS n. 1414/2024 (reddito minimo escluso da imposizione).
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { Shell, Head, Rows, Note, EtapeSuivante, MethodLink, Row2 } from '../calc/kit';
import { cumulo, type TipoLavoro } from '../../lib/engine/index';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';
import { T, eur, eur0, num, pct, type L } from './common';

export interface CumuloProps { lang: L; id?: string; methodHref?: string; defaultTipo?: TipoLavoro; defaultReddito?: number; defaultNaspi?: number; defaultMesi?: number; tipi?: TipoLavoro[] }
const TIPO: Record<TipoLavoro, { it: string; en: string }> = {
  subordinato: { it: 'Contratto da dipendente (anche part-time)', en: 'Employment contract (part-time too)' },
  autonomo: { it: 'Partita IVA o impresa individuale', en: 'Self-employed (partita IVA) or sole trader' },
  occasionale: { it: 'Prestazioni occasionali (PrestO, libretto famiglia)', en: 'Occasional work (PrestO, family voucher book)' },
};

export default function CumuloTool({ lang: l, id = 'cumulo', methodHref, defaultTipo = 'subordinato', defaultReddito = 6000, defaultNaspi = 1100, defaultMesi = 12, tipi = ['subordinato', 'autonomo', 'occasionale'] }: CumuloProps) {
  const [tipo, setTipo] = useState<TipoLavoro>(defaultTipo);
  const [reddito, setReddito] = useState(defaultReddito);
  const [naspi, setNaspi] = useState(defaultNaspi);
  const [mesi, setMesi] = useState(defaultMesi);
  useEffect(() => {
    const u = readParams(window.location.search);
    const t = u.get('t') as TipoLavoro | null; if (t && tipi.includes(t)) setTipo(t);
    const r = u.get('r'); if (r !== null && !isNaN(Number(r))) setReddito(Number(r));
    const n = Number(u.get('n')); if (n > 0) setNaspi(n);
    const m = Number(u.get('m')); if (m > 0) setMesi(m);
  }, []);
  useEffect(() => { updateURL({ t: tipo, r: reddito, n: naspi, m: tipo === 'subordinato' ? mesi : undefined }); }, [tipo, reddito, naspi, mesi]);

  const c = cumulo(tipo, reddito, naspi, mesi);
  const C = P.naspi.cumulo;
  const label: Record<string, { it: string; en: string }> = {
    intera: { it: 'NASpI intera', en: 'Full NASpI' },
    ridotta: { it: 'NASpI ridotta', en: 'Reduced NASpI' },
    sospesa: { it: 'NASpI sospesa', en: 'NASpI suspended' },
    decade: { it: 'NASpI persa', en: 'NASpI lost' },
  };
  const form = (
    <>
      <SelectField id={`${id}-t`} label={T(l, 'Che lavoro inizi durante la NASpI', 'What work you start on NASpI')} value={tipo} onChange={(x) => setTipo(x as TipoLavoro)} options={tipi.map((t) => ({ value: t, label: TIPO[t][l] }))} />
      <Row2>
        <NumberField lang={l} id={`${id}-r`} label={tipo === 'autonomo' ? T(l, 'Reddito annuo previsto (utile)', 'Expected yearly income (profit)') : T(l, 'Reddito annuo previsto (lordo)', 'Expected yearly pay (gross)')} value={reddito} onChange={setReddito} unit="€" max={1_000_000}
          help={T(l, `Soglia: ${eur0(c.soglia, l)} l’anno`, `Threshold: ${eur0(c.soglia, l)} a year`)} />
        <NumberField lang={l} id={`${id}-n`} label={T(l, 'NASpI mensile attuale', 'Current monthly NASpI')} value={naspi} onChange={setNaspi} unit="€" decimals={2} max={P.naspi.importo_massimo} help={T(l, 'L’importo lordo del tuo ultimo pagamento', 'The gross amount of your last payment')} />
      </Row2>
      {tipo === 'subordinato' && <NumberField lang={l} id={`${id}-m`} label={T(l, 'Durata del contratto', 'Length of the contract')} value={mesi} onChange={setMesi} unit={T(l, 'mesi', 'months')} max={600} help={T(l, `Fino a ${num(C.sospensione_max_mesi, l)} mesi la NASpI si sospende invece di decadere`, `Up to ${num(C.sospensione_max_mesi, l)} months NASpI is suspended instead of lost`)} />}
    </>
  );
  const result = (
    <>
      <Head label={label[c.esito][l]} value={c.esito === 'sospesa' || c.esito === 'decade' ? eur(0, l) : eur(c.naspiRidotta, l)} sub={c.esito === 'ridotta' ? T(l, `${eur(c.riduzioneMensile, l)} in meno al mese`, `${eur(c.riduzioneMensile, l)} less a month`) : c.esito === 'sospesa' ? T(l, 'Riprende alla fine del contratto', 'Resumes when the contract ends') : c.esito === 'intera' ? T(l, 'I compensi si sommano alla NASpI', 'Earnings add to your NASpI') : T(l, 'Il reddito supera la soglia', 'Income above the threshold')} />
      <Rows rows={[
        [T(l, 'Reddito mensile del lavoro', 'Monthly income from the work'), eur(c.mensileLavoro, l)],
        [T(l, 'NASpI ricevuta al mese', 'NASpI received a month'), eur(c.esito === 'sospesa' || c.esito === 'decade' ? 0 : c.naspiRidotta, l)],
        [T(l, 'Totale al mese', 'Total a month'), eur(c.mensileLavoro + (c.esito === 'sospesa' || c.esito === 'decade' ? 0 : c.naspiRidotta), l), true],
      ]} />
      {c.esito === 'ridotta' && <Note>{T(l, `La riduzione è l’${pct(C.riduzione_quota, l, 0)} del reddito previsto, rapportato ai mesi tra l’inizio del lavoro e la fine della NASpI o dell’anno. Il reddito va comunicato all’INPS entro ${num(C.comunicazione_giorni, l)} giorni con il modulo NASpI-Com, anche se è zero.`, `The cut is ${pct(C.riduzione_quota, l, 0)} of the expected income, spread over the months between the start of the work and the end of NASpI or of the year. Report the income to INPS within ${num(C.comunicazione_giorni, l)} days on the NASpI-Com form, even if it is zero.`)}</Note>}
      {c.esito === 'decade' && tipo === 'subordinato' && <Note>{T(l, `Un contratto di più di ${num(C.sospensione_max_mesi, l)} mesi con un reddito oltre la soglia fa perdere la NASpI. I contributi del nuovo lavoro serviranno a una NASpI futura.`, `A contract of more than ${num(C.sospensione_max_mesi, l)} months with pay above the threshold ends NASpI. The new job’s contributions will count towards a future NASpI.`)}</Note>}
      {c.esito === 'sospesa' && <Note>{T(l, 'La sospensione è d’ufficio: le settimane di NASpI non godute restano, e i contributi del contratto contano per una NASpI futura.', 'The suspension is automatic: unused NASpI weeks are kept, and the contract’s contributions count for a future NASpI.')}</Note>}
      {tipo !== 'occasionale' && <EtapeSuivante texte={T(l, `Comunica il reddito previsto all’INPS entro ${num(C.comunicazione_giorni, l)} giorni, con il servizio NASpI-Com.`, `Tell INPS your expected income within ${num(C.comunicazione_giorni, l)} days, with the NASpI-Com service.`)} />}
      <MethodLink href={methodHref} lang={l} />
    </>
  );
  return <Shell id={id} lang={l} suppose={T(l, `Esempio: ${eur0(defaultReddito, l)} all’anno di lavoro, NASpI di ${eur0(defaultNaspi, l)} al mese`, `Example: ${eur0(defaultReddito, l)} a year from work, NASpI of ${eur0(defaultNaspi, l)} a month`)} form={form} result={result} />;
}
