/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://quantonaspi.it";
export const SITE_NAMES: Record<string, string> = {"it": "Quanto NASpI", "en": "Quanto NASpI"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "NASpI";
export const LANG_TAGS: Record<string, string> = {"it": "it-IT", "en": "en-IT"};
export const OG_LOCALES: Record<string, string> = {"it": "it_IT", "en": "en_GB"};
export const LOCALE_TAG = 'it-IT';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026';
/** Une locale par langue (RECETTE §4) : virgule décimale en italien, point en anglais. */
export const LOCALE_BY_LANG: Record<string, string> = { it: 'it-IT', en: 'en-GB' };
/** Date du dernier vrai changement du contenu, écrite par scripts/date-maj.mjs avant chaque build (IV.8.2). Jamais à la main. */
export { date as LAST_UPDATED } from './date-maj.json';
/** Variante de squelette 1-3 (place de la FAQ et des sources) : accueils ≤ 30 % de blocs communs (check-regles). */
export const TRAME_VARIANTE = 2;
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"it": "Editore di simulatori indipendenti sulla NASpI: importo lordo e netto, durata, riduzione mensile, anticipazione e cumulo con il lavoro", "en": "Publisher of independent simulators on Italy's NASpI unemployment benefit: gross and net amount, duration, monthly cut, lump sum and work"};
export const AUTHOR_DESC: Record<string, string> = {"it": "Radif Partners legge il decreto legislativo n. 22 del 2015, le leggi di bilancio, le circolari e i messaggi dell'INPS e il TUIR, e ne ricava simulatori che girano interamente nel browser: importo lordo e netto della NASpI, durata, riduzione del 3% al mese, calendario dei pagamenti, anticipazione in un'unica soluzione e cumulo con un lavoro. Radif Partners non è l'INPS, non è un patronato e non dà consulenza.", "en": "Radif Partners reads Legislative Decree 22/2015, Italy's budget laws, INPS circulars and messages and the income tax code, and turns them into simulators that run entirely in your browser: gross and net NASpI, duration, the 3% monthly cut, the payment calendar, the lump-sum advance and combining the benefit with work. It is not INPS or a patronato and gives no advice."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"it": ["NASpI (d.lgs. n. 22/2015)", "Retribuzione di riferimento e massimale NASpI", "Riduzione mensile del 3% (décalage)", "Anticipazione NASpI in un'unica soluzione", "Requisiti NASpI dopo le dimissioni (legge n. 207/2024)", "IRPEF e detrazioni per redditi da NASpI", "DIS-COLL"], "en": ["Italy's NASpI unemployment benefit", "NASpI reference pay and monthly cap", "The 3% monthly reduction of NASpI", "The NASpI lump-sum advance for starting a business", "NASpI eligibility after resigning", "Italian income tax on unemployment benefit", "DIS-COLL for freelance collaborators"]};
export const CONTACT_EMAIL = "contatti@quantonaspi.it";
export const THEME_COLOR = '#1A5E45';
export const LOGO_SYMBOL = 'QN';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-BM1DMDB3M2';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zsmtrqt90m';
export const INDEXNOW_KEY = '7ad4aa1d52e6174fc0af2b32d156eb8b';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: 'Radif Partners',            // raison sociale ou nom commercial exploité
  legalForm: '',  // vide : publication à titre personnel, pas de société
  street: '49 rue du Ressort',
  postalCode: '63000',
  city: 'Clermont-Ferrand',
  country: "France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "Partita IVA / TVA",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city'];

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
