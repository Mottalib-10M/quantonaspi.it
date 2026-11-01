/** Moteur lié aux paramètres : pages, outils et mini-simulateurs appellent ces fonctions, jamais un second calcul. */
import { params } from './params';
import * as N from './naspi';
export type { Regola, Importo, Durata, Mese, Simulazione, Motivo, Decorrenza, Esito, Requisiti, Irpef, MeseNetto, Netto, Anticipazione, TipoLavoro, EsitoCumulo, Cumulo } from './naspi';
export { addDays, addMonths, daysBetween, r2, MOTIVI, motivoInvolontario } from './naspi';
const p = params.naspi, ip = params.irpef;
export const retribuzioneMedia = (imponibile: number, settimane: number) => N.retribuzioneMedia(p, imponibile, settimane);
export const mediaDaRal = (ral: number) => N.mediaDaRal(p, ral);
export const importoMensile = (media: number) => N.importoMensile(p, media);
export const mediaAlMassimale = () => N.mediaAlMassimale(p);
export const durata = (settimane: number, gia = 0) => N.durata(p, settimane, gia);
export const meseRiduzione = (eta: number) => N.meseRiduzione(p, eta);
export const coefficiente = (k: number, dal: number) => N.coefficiente(p, k, dal);
export const calendario = (importo: number, giorni: number, dal: number, dec: string) => N.calendario(p, importo, giorni, dal, dec);
export const simula = (x: N.SimInput) => N.simula(p, x);
export const decorrenza = (cessazione: string, domanda: string, motivo?: N.Motivo) => N.decorrenza(p, cessazione, domanda, motivo);
export const requisiti = (x: N.ReqInput) => N.requisiti(p, x);
export const imposta = (reddito: number) => N.imposta(ip, reddito);
export const detrazioneLavoro = (reddito: number, giorni: number) => N.detrazioneLavoro(ip, reddito, giorni);
export const irpefAnno = (reddito: number, giorni: number) => N.irpefAnno(ip, reddito, giorni);
export const netto = (mesi: N.Mese[]) => N.netto(ip, mesi);
export const anticipazione = (mesi: N.Mese[], ricevuti: number, inizio: string, domanda?: string) => N.anticipazione(p, mesi, ricevuti, inizio, domanda);
export const cumulo = (tipo: N.TipoLavoro, reddito: number, naspi: number, durataMesi?: number) => N.cumulo(p, tipo, reddito, naspi, durataMesi);
export const tettoFigurativa = () => N.tettoFigurativa(p);
export const retribuzioneFigurativa = (media: number) => N.retribuzioneFigurativa(p, media);
/** Simulazione completa dalla retribuzione media mensile : importo, durata, calendario lordo e netto. */
export function completa(media: number, settimane: number, eta: number, dec: string, gia = 0) {
  const s = N.simula(p, { media, settimane, eta, giaIndennizzate: gia, decorrenza: dec });
  return { ...s, net: N.netto(ip, s.mesi) };
}
