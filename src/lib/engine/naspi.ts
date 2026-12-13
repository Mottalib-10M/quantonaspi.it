/**
 * Moteur NASpI : fonctions pures, tous les chiffres viennent des paramètres (data/params-2026.json).
 *
 * Textes appliqués (relus le 2026-11-01) :
 * - d.lgs. 22/2015 : art. 3 (requisiti, lettera c-bis dal 2025), art. 4 (calcolo e riduzione del 3 %),
 *   art. 5 (durata), art. 6 (domanda e decorrenza), art. 8 (anticipazione, comma 3-bis dal 2026),
 *   artt. 9 e 10 (cumulo con lavoro subordinato e autonomo), art. 12 (contribuzione figurativa) ;
 * - circolare INPS n. 4/2026 : retribuzione di riferimento e importo massimo 2026 ;
 * - TUIR artt. 11 e 13, legge 207/2024 commi 4-9, DL 3/2020 : IRPEF sull'indennità (stima annua).
 *
 * Convenzioni (dette anche nella pagina Metodo) :
 * - un « mese di fruizione » è un periodo di 30 giorni a partire dalla decorrenza, come nella prassi INPS
 *   che contava la vecchia riduzione « dal 91° giorno » ;
 * - la riduzione del 3 % si applica sull'importo del mese precedente (riduzione composta) ;
 * - la durata in giorni è metà delle settimane utili per 7, arrotondata al giorno inferiore.
 */

export interface NaspiParams {
  retribuzione_riferimento: number;
  importo_massimo: number;
  quota_base: number;
  quota_eccedenza: number;
  moltiplicatore_settimane: number;
  settimane_minime: number;
  settimane_riferimento_max: number;
  riduzione_mensile: number;
  riduzione_dal_mese: number;
  riduzione_dal_mese_over: number;
  eta_over: number;
  giorni_mese: number;
  domanda_giorni: number;
  decorrenza_giorno: number;
  decorrenza_giusta_causa_giorno: number;
  figurativa_moltiplicatore: number;
  dimissioni: { dal: string; settimane_minime: number; finestra_mesi: number };
  anticipazione: { prima_quota: number; seconda_quota: number; due_rate_dal: string; seconda_entro_mesi: number; domanda_giorni: number };
  cumulo: { subordinato_soglia: number; subordinato_soglia_scheda: number; autonomo_soglia: number; occasionale_soglia: number; riduzione_quota: number; sospensione_max_mesi: number; comunicazione_giorni: number };
}
export interface IrpefParams {
  scaglioni: Array<{ fino_a: number | null; aliquota: number }>;
  detrazione: { soglia1: number; importo1: number; soglia2: number; base2: number; incremento2: number; soglia3: number; base3: number; maggiorazione_da: number; maggiorazione_a: number; maggiorazione: number; giorni_anno: number };
  trattamento_integrativo: { importo: number; soglia_piena: number; soglia_ridotta: number; riduzione_capienza: number };
  cuneo: { somma_soglia: number; somma_fasce: Array<{ fino_a: number; quota: number }>; detrazione_da: number; detrazione_piena_fino: number; detrazione_fino: number; detrazione_importo: number };
}
export interface Params { naspi: NaspiParams; irpef: IrpefParams }

export const r2 = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;

/* ------------------------------------------------------------------ dates (ISO, UTC) */
const D = (iso: string) => new Date(`${iso}T00:00:00Z`);
const iso = (d: Date) => d.toISOString().slice(0, 10);
export function addDays(s: string, n: number): string { const d = D(s); d.setUTCDate(d.getUTCDate() + n); return iso(d); }
export function addMonths(s: string, n: number): string {
  const d = D(s); const day = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + n);
  const last = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, last));
  return iso(d);
}
export const daysBetween = (a: string, b: string) => Math.round((D(b).getTime() - D(a).getTime()) / 86400000);

/* ------------------------------------------------------------------ importo (art. 4) */
/** Retribuzione media mensile : imponibile previdenziale dei 4 anni / settimane di contribuzione × 4,33. */
export function retribuzioneMedia(p: NaspiParams, imponibile: number, settimane: number): number {
  const s = Math.min(Math.max(settimane, 0), p.settimane_riferimento_max);
  return s > 0 ? r2((Math.max(imponibile, 0) / s) * p.moltiplicatore_settimane) : 0;
}
/** Dalla retribuzione annua (RAL) di chi ha lavorato tutte le settimane : RAL / 52 × 4,33. */
export function mediaDaRal(p: NaspiParams, ral: number): number { return r2((Math.max(ral, 0) / 52) * p.moltiplicatore_settimane); }

export type Regola = 'base' | 'eccedenza' | 'massimale';
export interface Importo { media: number; importo: number; regola: Regola; base: number; eccedenza: number; tagliato: number }
/** Primo importo mensile lordo : 75 % fino alla soglia, più 25 % dell'eccedenza, entro l'importo massimo. */
export function importoMensile(p: NaspiParams, media: number): Importo {
  const m = Math.max(media, 0);
  const rif = p.retribuzione_riferimento;
  const base = r2(p.quota_base * Math.min(m, rif));
  const eccedenza = m > rif ? r2(p.quota_eccedenza * (m - rif)) : 0;
  const grezzo = r2(base + eccedenza);
  if (grezzo > p.importo_massimo) return { media: m, importo: p.importo_massimo, regola: 'massimale', base, eccedenza, tagliato: r2(grezzo - p.importo_massimo) };
  return { media: m, importo: grezzo, regola: m > rif ? 'eccedenza' : 'base', base, eccedenza, tagliato: 0 };
}
/** Retribuzione media oltre la quale si riceve l'importo massimo. */
export function mediaAlMassimale(p: NaspiParams): number {
  return r2(p.retribuzione_riferimento + (p.importo_massimo - p.quota_base * p.retribuzione_riferimento) / p.quota_eccedenza);
}

/* ------------------------------------------------------------------ durata (art. 5) */
export interface Durata { utili: number; settimane: number; giorni: number; mesi: number; esclusePerLimite: number }
/** Metà delle settimane di contribuzione degli ultimi 4 anni, al netto di quelle già indennizzate. */
export function durata(p: NaspiParams, settimane4anni: number, giaIndennizzate = 0): Durata {
  const tot = Math.max(settimane4anni, 0);
  const capped = Math.min(tot, p.settimane_riferimento_max);
  const utili = Math.max(capped - Math.max(giaIndennizzate, 0), 0);
  const giorni = Math.floor((utili * 7) / 2);
  return { utili, settimane: utili / 2, giorni, mesi: giorni / p.giorni_mese, esclusePerLimite: tot - capped };
}

/* ------------------------------------------------------------------ riduzione (art. 4, c. 3) */
/** Mese di fruizione dal quale scatta la riduzione : il 6°, l'8° per chi ha almeno 55 anni alla domanda. */
export const meseRiduzione = (p: NaspiParams, eta: number) => (eta >= p.eta_over ? p.riduzione_dal_mese_over : p.riduzione_dal_mese);
/** Coefficiente del mese k (1 = primo mese) : 1 fino al mese prima della riduzione, poi 0,97, 0,97², … */
export function coefficiente(p: NaspiParams, k: number, dal: number): number {
  const n = Math.max(0, k - dal + 1);
  return Math.pow(1 - p.riduzione_mensile, n);
}

export interface Mese { k: number; dal: string; al: string; giorni: number; coeff: number; mensile: number; lordo: number }
/** Calendario per mese di fruizione (periodi di 30 giorni dalla decorrenza). */
export function calendario(p: NaspiParams, importo: number, giorni: number, dal: number, decorrenza: string): Mese[] {
  const out: Mese[] = [];
  const n = Math.ceil(giorni / p.giorni_mese);
  for (let k = 1; k <= n; k++) {
    const g = Math.min(p.giorni_mese, giorni - (k - 1) * p.giorni_mese);
    const coeff = coefficiente(p, k, dal);
    const mensile = r2(importo * coeff);
    const start = addDays(decorrenza, (k - 1) * p.giorni_mese);
    out.push({ k, dal: start, al: addDays(start, g - 1), giorni: g, coeff, mensile, lordo: r2((mensile * g) / p.giorni_mese) });
  }
  return out;
}

export interface Simulazione extends Importo { durata: Durata; meseRiduzione: number; mesi: Mese[]; totale: number; ultimoPieno: number; fine: string | null }
export interface SimInput { media: number; settimane: number; eta: number; giaIndennizzate?: number; decorrenza: string }
export function simula(p: NaspiParams, x: SimInput): Simulazione {
  const imp = importoMensile(p, x.media);
  const du = durata(p, x.settimane, x.giaIndennizzate ?? 0);
  const dal = meseRiduzione(p, x.eta);
  const mesi = du.giorni > 0 ? calendario(p, imp.importo, du.giorni, dal, x.decorrenza) : [];
  const totale = r2(mesi.reduce((s, m) => s + m.lordo, 0));
  return { ...imp, durata: du, meseRiduzione: dal, mesi, totale, ultimoPieno: dal - 1, fine: mesi.length ? mesi[mesi.length - 1].al : null };
}

/* ------------------------------------------------------------------ domanda e decorrenza (art. 6) */
export type Motivo = 'licenziamento' | 'licenziamento_giusta_causa' | 'fine_termine' | 'giusta_causa' | 'consensuale_conciliazione' | 'dimissioni_tutela' | 'dimissioni' | 'consensuale';
export const MOTIVI: Motivo[] = ['licenziamento', 'licenziamento_giusta_causa', 'fine_termine', 'giusta_causa', 'consensuale_conciliazione', 'dimissioni_tutela', 'dimissioni', 'consensuale'];
export const motivoInvolontario = (m: Motivo) => m !== 'dimissioni' && m !== 'consensuale';
export interface Decorrenza { scadenza: string; decorrenza: string | null; inTempo: boolean; giornoBase: number; attesa: number }
/** Termine di 68 giorni e decorrenza : dall'8° giorno dopo la cessazione (38° per il licenziamento per giusta causa,
 *  prassi INPS) se la domanda è presentata entro quel giorno, altrimenti dal giorno dopo la domanda. */
export function decorrenza(p: NaspiParams, cessazione: string, domanda: string, motivo: Motivo = 'licenziamento'): Decorrenza {
  const giornoBase = motivo === 'licenziamento_giusta_causa' ? p.decorrenza_giusta_causa_giorno : p.decorrenza_giorno;
  const scadenza = addDays(cessazione, p.domanda_giorni);
  const inTempo = daysBetween(domanda, scadenza) >= 0;
  const base = addDays(cessazione, giornoBase);
  const dec = !inTempo ? null : daysBetween(domanda, base) >= 0 ? base : addDays(domanda, 1);
  return { scadenza, decorrenza: dec, inTempo, giornoBase, attesa: dec ? daysBetween(cessazione, dec) : 0 };
}

/* ------------------------------------------------------------------ requisiti (art. 3) */
export type Esito = 'ok' | 'no_motivo' | 'no_settimane' | 'no_dimissioni_recenti';
export interface Requisiti { ok: boolean; esito: Esito; mancano: number }
export interface ReqInput { motivo: Motivo; settimane4anni: number; cessazione: string; dimissioniRecenti?: boolean; settimaneDaDimissioni?: number }
export function requisiti(p: NaspiParams, x: ReqInput): Requisiti {
  if (!motivoInvolontario(x.motivo)) return { ok: false, esito: 'no_motivo', mancano: 0 };
  if (x.settimane4anni < p.settimane_minime) return { ok: false, esito: 'no_settimane', mancano: p.settimane_minime - x.settimane4anni };
  const cbis = daysBetween(p.dimissioni.dal, x.cessazione) >= 0 && !!x.dimissioniRecenti;
  const da = x.settimaneDaDimissioni ?? 0;
  if (cbis && da < p.dimissioni.settimane_minime) return { ok: false, esito: 'no_dimissioni_recenti', mancano: p.dimissioni.settimane_minime - da };
  return { ok: true, esito: 'ok', mancano: 0 };
}

/* ------------------------------------------------------------------ IRPEF (stima annua) */
export function imposta(ip: IrpefParams, reddito: number): number {
  let resto = Math.max(reddito, 0), prec = 0, tot = 0;
  for (const s of ip.scaglioni) {
    const lim = s.fino_a ?? Infinity;
    const q = Math.min(resto, lim - prec);
    if (q <= 0) break;
    tot += q * s.aliquota; resto -= q; prec = lim;
  }
  return r2(tot);
}
/** Detrazione art. 13, comma 1, TUIR, rapportata ai giorni dell'anno (più 65 € tra 25 000 e 35 000). */
export function detrazioneLavoro(ip: IrpefParams, reddito: number, giorni: number): number {
  const d = ip.detrazione, R = Math.max(reddito, 0);
  let base = 0;
  if (R <= d.soglia1) base = d.importo1;
  else if (R <= d.soglia2) base = d.base2 + (d.incremento2 * (d.soglia2 - R)) / (d.soglia2 - d.soglia1);
  else if (R <= d.soglia3) base = (d.base3 * (d.soglia3 - R)) / (d.soglia3 - d.soglia2);
  const quota = Math.min(Math.max(giorni, 0), d.giorni_anno) / d.giorni_anno;
  const magg = R > d.maggiorazione_da && R <= d.maggiorazione_a ? d.maggiorazione : 0;
  return r2(base * quota + magg);
}
export interface Irpef { reddito: number; giorni: number; lorda: number; detrazione: number; ulteriore: number; netta: number; integrativo: number; sommaNonImponibile: number }
/** IRPEF sull'indennità di un anno, come se fosse l'unico reddito : imposta lorda, detrazione per lavoro dipendente,
 *  ulteriore detrazione (20 000-40 000), trattamento integrativo e somma non imponibile. Addizionali escluse. */
export function irpefAnno(ip: IrpefParams, reddito: number, giorni: number): Irpef {
  const R = Math.max(reddito, 0), g = Math.min(Math.max(giorni, 0), ip.detrazione.giorni_anno);
  const quota = g / ip.detrazione.giorni_anno;
  const lorda = imposta(ip, R);
  const detrazione = detrazioneLavoro(ip, R, g);
  const c = ip.cuneo;
  let ulteriore = 0;
  if (R > c.detrazione_da && R <= c.detrazione_piena_fino) ulteriore = c.detrazione_importo * quota;
  else if (R > c.detrazione_piena_fino && R < c.detrazione_fino) ulteriore = ((c.detrazione_importo * (c.detrazione_fino - R)) / (c.detrazione_fino - c.detrazione_piena_fino)) * quota;
  ulteriore = r2(Math.min(ulteriore, Math.max(lorda - detrazione, 0)));
  const netta = r2(Math.max(lorda - detrazione - ulteriore, 0));
  const ti = ip.trattamento_integrativo;
  let integrativo = 0;
  if (R > 0 && R <= ti.soglia_piena && lorda > detrazione - ti.riduzione_capienza) integrativo = ti.importo * quota;
  else if (R > ti.soglia_piena && R <= ti.soglia_ridotta && detrazione > lorda) integrativo = Math.min(ti.importo * quota, detrazione - lorda);
  integrativo = r2(integrativo);
  let sommaNonImponibile = 0;
  if (R > 0 && R <= c.somma_soglia && g > 0) {
    const annuo = (R * ip.detrazione.giorni_anno) / g;
    const f = c.somma_fasce.find((x) => annuo <= x.fino_a) ?? c.somma_fasce[c.somma_fasce.length - 1];
    sommaNonImponibile = r2(R * f.quota);
  }
  return { reddito: r2(R), giorni: g, lorda, detrazione, ulteriore, netta, integrativo, sommaNonImponibile };
}
export interface MeseNetto extends Mese { irpef: number; netto: number }
export interface Netto { mesi: MeseNetto[]; anni: Array<{ anno: number } & Irpef>; totaleLordo: number; totaleIrpef: number; totaleNetto: number; bonus: number }
/** Netto mese per mese : l'IRPEF di ogni anno solare è ripartita sui mesi in proporzione al lordo. */
export function netto(ip: IrpefParams, mesi: Mese[]): Netto {
  const byYear = new Map<number, { lordo: number; giorni: number }>();
  for (const m of mesi) {
    // Un mese a cavallo di due anni : giorni e lordo ripartiti sui due anni.
    let g = 0;
    for (let i = 0; i < m.giorni; i++) {
      const y = Number(addDays(m.dal, i).slice(0, 4));
      const e = byYear.get(y) ?? { lordo: 0, giorni: 0 };
      e.giorni += 1; e.lordo += m.lordo / m.giorni; byYear.set(y, e); g++;
    }
  }
  const anni = [...byYear.entries()].sort((a, b) => a[0] - b[0]).map(([anno, e]) => ({ anno, ...irpefAnno(ip, e.lordo, e.giorni) }));
  const aliq = new Map(anni.map((a) => [a.anno, a.reddito > 0 ? a.netta / a.reddito : 0]));
  const out: MeseNetto[] = mesi.map((m) => {
    let tax = 0;
    for (let i = 0; i < m.giorni; i++) tax += (m.lordo / m.giorni) * (aliq.get(Number(addDays(m.dal, i).slice(0, 4))) ?? 0);
    const irpef = r2(tax);
    return { ...m, irpef, netto: r2(m.lordo - irpef) };
  });
  const totaleLordo = r2(mesi.reduce((s, m) => s + m.lordo, 0));
  const totaleIrpef = r2(anni.reduce((s, a) => s + a.netta, 0));
  const bonus = r2(anni.reduce((s, a) => s + a.integrativo + a.sommaNonImponibile, 0));
  return { mesi: out, anni, totaleLordo, totaleIrpef, totaleNetto: r2(totaleLordo - totaleIrpef), bonus };
}

/* ------------------------------------------------------------------ anticipazione (art. 8) */
export interface Anticipazione { residuo: number; dueRate: boolean; prima: number; seconda: number; secondaEntro: string | null; scadenzaDomanda: string; mesiResidui: number }
/** Importo non ancora erogato (con le riduzioni che sarebbero scattate), pagato al 70 % e al 30 % per le domande dal 2026. */
export function anticipazione(p: NaspiParams, mesi: Mese[], mesiRicevuti: number, inizioAttivita: string, domanda?: string): Anticipazione {
  const a = p.anticipazione;
  const rest = mesi.slice(Math.max(0, Math.min(mesiRicevuti, mesi.length)));
  const residuo = r2(rest.reduce((s, m) => s + m.lordo, 0));
  const dom = domanda ?? inizioAttivita;
  const dueRate = daysBetween(a.due_rate_dal, dom) >= 0;
  const prima = dueRate ? r2(residuo * a.prima_quota) : residuo;
  const seconda = r2(residuo - prima);
  const fine = mesi.length ? mesi[mesi.length - 1].al : null;
  const seiMesi = addMonths(dom, a.seconda_entro_mesi);
  const secondaEntro = !dueRate || !fine ? null : daysBetween(fine, seiMesi) >= 0 ? fine : seiMesi;
  return { residuo, dueRate, prima, seconda, secondaEntro, scadenzaDomanda: addDays(inizioAttivita, a.domanda_giorni), mesiResidui: rest.length };
}

/* ------------------------------------------------------------------ cumulo (artt. 9 e 10) */
export type TipoLavoro = 'subordinato' | 'autonomo' | 'occasionale';
export type EsitoCumulo = 'ridotta' | 'sospesa' | 'decade' | 'intera';
export interface Cumulo { esito: EsitoCumulo; soglia: number; riduzioneMensile: number; naspiRidotta: number; mensileLavoro: number }
/** Riduzione dell'80 % del reddito previsto, ripartita sui mesi (stima : reddito annuo / 12). */
export function cumulo(p: NaspiParams, tipo: TipoLavoro, redditoAnnuo: number, naspiMensile: number, durataMesi = 12): Cumulo {
  const c = p.cumulo, R = Math.max(redditoAnnuo, 0);
  const mensileLavoro = r2(R / 12);
  if (tipo === 'occasionale') {
    return R <= c.occasionale_soglia
      ? { esito: 'intera', soglia: c.occasionale_soglia, riduzioneMensile: 0, naspiRidotta: naspiMensile, mensileLavoro }
      : { esito: 'decade', soglia: c.occasionale_soglia, riduzioneMensile: 0, naspiRidotta: 0, mensileLavoro };
  }
  const soglia = tipo === 'subordinato' ? c.subordinato_soglia : c.autonomo_soglia;
  if (R <= soglia) {
    const rid = r2(Math.min(naspiMensile, (c.riduzione_quota * R) / 12));
    return { esito: 'ridotta', soglia, riduzioneMensile: rid, naspiRidotta: r2(naspiMensile - rid), mensileLavoro };
  }
  if (tipo === 'subordinato' && durataMesi <= c.sospensione_max_mesi) return { esito: 'sospesa', soglia, riduzioneMensile: naspiMensile, naspiRidotta: 0, mensileLavoro };
  return { esito: 'decade', soglia, riduzioneMensile: naspiMensile, naspiRidotta: 0, mensileLavoro };
}

/* ------------------------------------------------------------------ contribuzione figurativa (art. 12) */
export const tettoFigurativa = (p: NaspiParams) => r2(p.figurativa_moltiplicatore * p.importo_massimo);
export const retribuzioneFigurativa = (p: NaspiParams, media: number) => r2(Math.min(Math.max(media, 0), tettoFigurativa(p)));
