/**
 * Registre des mini-simulateurs (RECETTE §9.3) : un fichier par sujet dans `lib/minis/<kind>.ts`,
 * chargé ici automatiquement. Chaque fichier exporte `default` : (lang) => MiniSpec, et appelle le
 * moteur du site (lib/engine), jamais un second calcul.
 */
import type { MiniSpec } from './mini-types';
import P from '../data/params-2026.json';
export type Lang = 'it' | 'en';
type Factory = (l: Lang) => MiniSpec;
const mods = import.meta.glob<{ default: Factory }>(['./minis/*.ts', '!./minis/_*.ts'], { eager: true });
export const MINIS: Record<string, Factory> = Object.fromEntries(
  Object.entries(mods).map(([f, m]) => [f.split('/').pop()!.replace(/\.ts$/, ''), m.default]),
);
export const KINDS = () => Object.keys(MINIS);
/** Étape suivante de chaque mini (une seule par sujet : la démarche ne dépend pas du montant). */
const SUITE: Record<string, { it: string; en: string }> = {
  anticipo: { it: 'Chiedi l’anticipazione entro 30 giorni dall’inizio dell’attività.', en: 'Claim the advance within 30 days of starting the business.' },
  cumulo: { it: 'Comunica il reddito previsto all’INPS entro 30 giorni.', en: 'Tell INPS your expected income within 30 days.' },
  dimissioni: { it: 'Conta le settimane sul tuo estratto conto INPS.', en: 'Count the weeks on your INPS contribution record.' },
  durata: { it: 'Conta le settimane sul tuo estratto conto INPS.', en: 'Count the weeks on your INPS contribution record.' },
  figurativa: { it: 'Controlla l’accredito sul tuo estratto conto INPS.', en: 'Check the credit on your INPS contribution record.' },
  importo: { it: 'Fai domanda all’INPS entro 68 giorni dalla fine del lavoro.', en: 'Apply to INPS within 68 days of the end of your job.' },
  netto: { it: 'Chiedi le detrazioni d’imposta quando invii la domanda.', en: 'Ask for the tax credits when you send the claim.' },
  partitaiva: { it: 'Comunica il reddito previsto all’INPS entro 30 giorni.', en: 'Tell INPS your expected income within 30 days.' },
  riduzione: { it: 'Controlla l’importo di ogni mese su MyINPS.', en: 'Check each month’s amount on MyINPS.' },
  scadenza: { it: 'Invia la domanda su inps.it o chiedi a un patronato.', en: 'Apply on inps.it or ask a patronato.' },
};
/** Minis qui ne rendent pas d'argent d'abord : durée, délai, condition, coefficient du mois. */
const LIBRES: Record<string, string> = { dimissioni: 'condition en semaines, aucun montant', durata: 'durée, aucun montant', scadenza: 'délai, aucun montant', riduzione: 'le coefficient explique le montant du mois' };
const VALEURS = P.exemple.valeurs as Record<string, number>;
const DEJA = new Map<string, MiniSpec>();
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = MINIS[kind], l: Lang = lang === 'en' ? 'en' : 'it', k = `${kind}|${l}`;
  if (!f) throw new Error(`Mini-simulateur inconnu : ${kind} (créer src/lib/minis/${kind}.ts)`);
  if (!DEJA.has(k)) {
    const s = f(l);
    DEJA.set(k, { ...s, ensuite: { texte: SUITE[kind][l] }, memeEnsuite: 'même démarche quel que soit le montant', lignesLibres: LIBRES[kind], inputs: s.inputs.map((i) => ({ ...i, def: VALEURS[`${kind}.${i.id}`] ?? i.def })) });
  }
  return DEJA.get(k)!;
}
