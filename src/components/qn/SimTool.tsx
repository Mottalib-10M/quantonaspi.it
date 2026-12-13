/**
 * Simulatore principale : retribuzione, settimane dei 4 anni, età, fine del rapporto → importo lordo e netto, durata,
 * riduzione del 3% e calendario mese per mese. Artt. 4, 5 e 6 d.lgs. 22/2015 ; circolare INPS n. 4/2026 ; IRPEF 2026.
 * `vista` sceglie il chiffre mis en avant (importo, netto, durata, calendario), le moteur est le même.
 */
import { useEffect, useMemo, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import DateField from '../ui/DateField';
import { Shell, Head, Rows, Note, EtapeSuivante, MethodLink, Row2 } from '../calc/kit';
import { completa, mediaDaRal, addDays, type Regola } from '../../lib/engine/index';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';
import { T, eur, num, pct, dts, oggiRoma, isIso, type L } from './common';

export type Vista = 'importo' | 'netto' | 'durata' | 'calendario';
export interface SimProps { lang: L; id?: string; today: string; methodHref?: string; vista?: Vista; defaultImporto?: number; defaultUnita?: 'anno' | 'mese'; defaultSettimane?: number; defaultEta?: number }

const REGOLA: Record<Regola, { it: string; en: string }> = {
  base: { it: '75% della retribuzione media', en: '75% of average pay' },
  eccedenza: { it: '75% fino alla soglia + 25% dell’eccedenza', en: '75% up to the threshold + 25% above it' },
  massimale: { it: 'Importo massimo 2026 applicato', en: '2026 maximum applied' },
};

export default function SimTool({ lang: l, id = 'naspi', today, methodHref, vista = 'importo', defaultImporto = 28000, defaultUnita = 'anno', defaultSettimane = 156, defaultEta = 40 }: SimProps) {
  const [importo, setImporto] = useState(defaultImporto);
  const [unita, setUnita] = useState<'anno' | 'mese'>(defaultUnita);
  const [sett, setSett] = useState(defaultSettimane);
  const [eta, setEta] = useState(defaultEta);
  const [fine, setFine] = useState(today);
  const [gia, setGia] = useState(0);
  useEffect(() => {
    const u = readParams(window.location.search);
    const c = u.get('c');
    setFine(isIso(c) ? c : oggiRoma());
    const r = Number(u.get('r')); if (r > 0) setImporto(r);
    const un = u.get('u'); if (un === 'anno' || un === 'mese') setUnita(un);
    const s = Number(u.get('s')); if (s > 0) setSett(s);
    const e = Number(u.get('e')); if (e > 0) setEta(e);
    const g = Number(u.get('g')); if (g > 0) setGia(g);
  }, []);
  useEffect(() => { updateURL({ r: importo, u: unita, s: sett, e: eta, c: fine, g: gia || undefined }); }, [importo, unita, sett, eta, fine, gia]);

  const media = unita === 'anno' ? mediaDaRal(importo) : importo;
  const dec = addDays(fine, P.naspi.decorrenza_giorno);
  const s = useMemo(() => completa(media, sett, eta, dec, gia), [media, sett, eta, dec, gia]);
  const nm = s.net.mesi;
  const primoNetto = nm[0]?.netto ?? 0;
  const mesiPieni = Math.floor(s.durata.giorni / P.naspi.giorni_mese);
  const giorniResto = s.durata.giorni - mesiPieni * P.naspi.giorni_mese;
  const durataTxt = T(l, `${num(mesiPieni, l)} mesi${giorniResto ? ` e ${num(giorniResto, l)} giorni` : ''}`, `${num(mesiPieni, l)} months${giorniResto ? ` and ${num(giorniResto, l)} days` : ''}`);
  const sotto = sett < P.naspi.settimane_minime;
  const meseRid = s.mesi.find((m) => m.k === s.meseRiduzione);

  const form = (
    <>
      <Row2>
        <NumberField lang={l} id={`${id}-r`} label={unita === 'anno' ? T(l, 'Retribuzione lorda annua (RAL)', 'Gross annual pay (RAL)') : T(l, 'Retribuzione media mensile', 'Average monthly pay')} value={importo} onChange={setImporto} unit="€" max={2_000_000}
          help={unita === 'anno' ? T(l, 'Con tredicesima ed eventuale quattordicesima', 'Including the 13th and any 14th month') : T(l, 'Imponibile INPS dei 4 anni / settimane × 4,33', 'INPS-taxable pay of 4 years / weeks × 4.33')} />
        <SelectField id={`${id}-u`} label={T(l, 'La cifra è', 'The figure is')} value={unita} onChange={(x) => { const v = x as 'anno' | 'mese'; if (v !== unita) setImporto(v === 'mese' ? Math.round(mediaDaRal(importo)) : Math.round((importo / P.naspi.moltiplicatore_settimane) * 52)); setUnita(v); }}
          options={[{ value: 'anno', label: T(l, 'All’anno (RAL)', 'Per year (RAL)') }, { value: 'mese', label: T(l, 'Media mensile INPS', 'INPS monthly average') }]} />
      </Row2>
      <Row2>
        <NumberField lang={l} id={`${id}-s`} label={T(l, 'Settimane di contributi in 4 anni', 'Weeks of contributions in 4 years')} value={sett} onChange={setSett} max={600}
          help={sett > P.naspi.settimane_riferimento_max ? T(l, `${num(P.naspi.settimane_riferimento_max, l)} retenute su ${num(sett, l)}: contano solo 4 anni`, `${num(P.naspi.settimane_riferimento_max, l)} counted out of ${num(sett, l)}: only 4 years count`) : T(l, 'Un anno pieno vale 52 settimane', 'A full year is 52 weeks')} />
        <NumberField lang={l} id={`${id}-e`} label={T(l, 'Età alla domanda', 'Age when you apply')} value={eta} onChange={setEta} unit={T(l, 'anni', 'years')} max={120}
          help={T(l, `Da ${num(P.naspi.eta_over, l)} anni il taglio parte dall’${num(P.naspi.riduzione_dal_mese_over, l)}° mese`, `From ${num(P.naspi.eta_over, l)} the cut starts in month ${num(P.naspi.riduzione_dal_mese_over, l)}`)} />
      </Row2>
      <Row2>
        <DateField id={`${id}-c`} label={T(l, 'Ultimo giorno di lavoro', 'Last day of work')} value={fine} onChange={setFine} help={T(l, `La NASpI parte dall’${num(P.naspi.decorrenza_giorno, l)}° giorno se fai domanda entro allora`, `NASpI starts on day ${num(P.naspi.decorrenza_giorno, l)} if you apply by then`)} />
        <NumberField lang={l} id={`${id}-g`} label={T(l, 'Settimane già indennizzate', 'Weeks already paid out')} value={gia} onChange={setGia} max={600} help={T(l, 'Da una NASpI precedente negli stessi 4 anni', 'By an earlier NASpI in the same 4 years')} />
      </Row2>
    </>
  );

  const head = sotto
    ? <Head label={T(l, 'NASpI', 'NASpI')} value={T(l, 'Non spetta', 'Not due')} sub={T(l, `Servono almeno ${num(P.naspi.settimane_minime, l)} settimane di contributi nei 4 anni`, `You need at least ${num(P.naspi.settimane_minime, l)} weeks of contributions in the 4 years`)} />
    : vista === 'netto' ? <Head label={T(l, 'NASpI netta del primo mese', 'Net NASpI, first month')} value={eur(primoNetto, l)} sub={T(l, `Lordo ${eur(s.importo, l)}, IRPEF stimata ${eur(nm[0]?.irpef ?? 0, l)}`, `Gross ${eur(s.importo, l)}, estimated tax ${eur(nm[0]?.irpef ?? 0, l)}`)} />
    : vista === 'durata' ? <Head label={T(l, 'Durata della NASpI', 'NASpI duration')} value={durataTxt} sub={s.fine ? T(l, `${num(s.durata.giorni, l)} giorni, dal ${dts(dec, l)} al ${dts(s.fine, l)}`, `${num(s.durata.giorni, l)} days, from ${dts(dec, l)} to ${dts(s.fine, l)}`) : undefined} />
    : vista === 'calendario' ? <Head label={T(l, 'Totale lordo di tutta la NASpI', 'Gross total of the whole NASpI')} value={eur(s.totale, l, 0)} sub={T(l, `In ${durataTxt}, netto stimato ${eur(s.net.totaleNetto, l, 0)}`, `Over ${durataTxt}, estimated net ${eur(s.net.totaleNetto, l, 0)}`)} />
    : <Head label={T(l, 'NASpI lorda del primo mese', 'Gross NASpI, first month')} value={eur(s.importo, l)} sub={T(l, `Netto stimato ${eur(primoNetto, l)} · per ${durataTxt}`, `Estimated net ${eur(primoNetto, l)} · for ${durataTxt}`)} />;

  const result = (
    <>
      {head}
      {!sotto && (
        <Rows rows={[
          [T(l, 'Retribuzione media mensile', 'Average monthly pay'), eur(s.media, l)],
          [REGOLA[s.regola][l], eur(s.importo, l), true],
          [T(l, 'Netto stimato del primo mese', 'Estimated net, first month'), eur(primoNetto, l)],
          [T(l, 'Durata', 'Duration'), `${num(s.durata.giorni, l)} ${T(l, 'giorni', 'days')}`],
          [T(l, `Dal ${num(s.meseRiduzione, l)}° mese: −${pct(P.naspi.riduzione_mensile, l, 0)} al mese`, `From month ${num(s.meseRiduzione, l)}: −${pct(P.naspi.riduzione_mensile, l, 0)} a month`), meseRid ? dts(meseRid.dal, l) : T(l, 'non scatta', 'never reached')],
          [T(l, 'Totale lordo', 'Gross total'), eur(s.totale, l, 0)],
          [T(l, 'Totale netto stimato', 'Estimated net total'), eur(s.net.totaleNetto, l, 0), true],
          ...(s.net.bonus > 0 ? [[T(l, 'Bonus fiscali stimati (pagati a parte)', 'Estimated tax top-ups (paid separately)'), eur(s.net.bonus, l, 0)] as [string, string]] : []),
        ]} />
      )}
      {s.regola === 'massimale' && !sotto && <Note>{T(l, `Il calcolo darebbe ${eur(s.importo + s.tagliato, l)}: la circolare INPS n. 4/2026 ferma la NASpI a ${eur(P.naspi.importo_massimo, l)}.`, `The formula would give ${eur(s.importo + s.tagliato, l)}: INPS circular 4/2026 caps NASpI at ${eur(P.naspi.importo_massimo, l)}.`)}</Note>}
      {s.durata.esclusePerLimite > 0 && <Note>{T(l, `${num(s.durata.esclusePerLimite, l)} settimane sono oltre i 4 anni e non contano.`, `${num(s.durata.esclusePerLimite, l)} weeks fall outside the 4 years and do not count.`)}</Note>}
      <Note>{T(l, 'Netto: IRPEF 2026 con la detrazione per lavoro dipendente, senza addizionali regionali e comunali né detrazioni per familiari.', 'Net: 2026 income tax with the employee tax credit, before regional and municipal surcharges and family credits.')}</Note>
      <EtapeSuivante texte={T(l, 'Fai domanda all’INPS entro 68 giorni dalla fine del lavoro.', 'Apply to INPS within 68 days of the end of your job.')} />
      <MethodLink href={methodHref} lang={l} />
    </>
  );

  const aperto = vista === 'calendario' || vista === 'netto';
  const below = !sotto && s.mesi.length > 0 ? (
    <details className="mt-6" open={aperto}>
      <summary className="cursor-pointer text-sm font-semibold text-accent-700">{T(l, 'Il calendario mese per mese', 'The month-by-month calendar')}</summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-navy-300 bg-navy-50 text-left">
            <th scope="col" className="px-2 py-2">{T(l, 'Mese', 'Month')}</th>
            <th scope="col" className="px-2 py-2">{T(l, 'Periodo', 'Period')}</th>
            <th scope="col" className="px-2 py-2 text-right">{T(l, 'Coefficiente', 'Factor')}</th>
            <th scope="col" className="px-2 py-2 text-right">{T(l, 'Lordo', 'Gross')}</th>
            <th scope="col" className="px-2 py-2 text-right">{T(l, 'Netto stimato', 'Est. net')}</th>
          </tr></thead>
          <tbody>
            {nm.map((m) => (
              <tr key={m.k} className="border-b border-navy-100">
                <td className="tabular-nums px-2 py-1.5">{num(m.k, l)}</td>
                <td className="tabular-nums px-2 py-1.5">{dts(m.dal, l)} → {dts(m.al, l)}</td>
                <td className="tabular-nums px-2 py-1.5 text-right">{pct(m.coeff, l, 1)}</td>
                <td className="tabular-nums px-2 py-1.5 text-right">{eur(m.lordo, l)}</td>
                <td className="tabular-nums px-2 py-1.5 text-right">{eur(m.netto, l)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-navy-600">{T(l, `Mesi di fruizione di ${num(P.naspi.giorni_mese, l)} giorni dalla decorrenza; l’ultimo è pagato per i giorni che restano.`, `Benefit months of ${num(P.naspi.giorni_mese, l)} days from the start date; the last one is paid for the days left.`)}</p>
    </details>
  ) : undefined;

  return <Shell id={id} lang={l} suppose={T(l, `Esempio: ${eur(defaultImporto, l, 0)} ${defaultUnita === 'anno' ? 'lordi all’anno' : 'lordi al mese'}, ${num(defaultSettimane, l)} settimane, ${num(defaultEta, l)} anni`, `Example: ${eur(defaultImporto, l, 0)} gross ${defaultUnita === 'anno' ? 'a year' : 'a month'}, ${num(defaultSettimane, l)} weeks, age ${num(defaultEta, l)}`)} form={form} result={result} after={below} />;
}
