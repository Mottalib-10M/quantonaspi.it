/**
 * Tests du moteur NASpI (RECETTE §17.4, points 4 et 5) : valeurs de la circolare INPS n. 4/2026, règles du
 * d.lgs. 22/2015 testées des deux côtés de chaque seuil et de chaque date, exemple de la circolare INPS 94/2015.
 */
import { describe, expect, it } from 'vitest';
import raw from '../../data/params-2026.json';
import * as N from './naspi';
import * as M from './index';

const P = raw as unknown as N.Params;
const p = P.naspi;

describe('paramètres 2026 (circolare INPS n. 4 del 28/01/2026, par. 6)', () => {
  it('retribuzione di riferimento et importo massimo', () => {
    expect(p.retribuzione_riferimento).toBe(1456.72);
    expect(p.importo_massimo).toBe(1584.7);
  });
  it('IRPEF 2026 : deuxième tranche à 33 % (legge 199/2025, art. 1, c. 3)', () => {
    expect(P.irpef.scaglioni.map((s) => s.aliquota)).toEqual([0.23, 0.33, 0.43]);
  });
});

describe('importo (art. 4 d.lgs. 22/2015)', () => {
  it('75 % sous la soglia', () => {
    expect(M.importoMensile(1000)).toMatchObject({ importo: 750, regola: 'base' });
  });
  it('exactement à la soglia : 75 % de 1 456,72', () => {
    expect(M.importoMensile(1456.72)).toMatchObject({ importo: 1092.54, regola: 'base' });
  });
  it('au-dessus : 75 % de la soglia + 25 % de l’excédent', () => {
    expect(M.importoMensile(2000)).toMatchObject({ importo: 1228.36, regola: 'eccedenza', eccedenza: 135.82 });
  });
  it('plafond : 1 584,70 € dès 3 425,36 € de retribuzione media', () => {
    expect(M.mediaAlMassimale()).toBe(3425.36);
    expect(M.importoMensile(3425.36).importo).toBe(1584.7);
    expect(M.importoMensile(3425).regola).toBe('eccedenza');
    expect(M.importoMensile(4000)).toMatchObject({ importo: 1584.7, regola: 'massimale' });
  });
  it('retribuzione media = imponibile / semaines × 4,33', () => {
    expect(M.retribuzioneMedia(60000, 156)).toBe(1665.38);
    expect(M.mediaDaRal(26000)).toBe(2165);
    expect(M.retribuzioneMedia(1000, 0)).toBe(0);
  });
});

describe('durata (art. 5)', () => {
  it('moitié des semaines des 4 ans, en jours', () => {
    expect(M.durata(208)).toMatchObject({ utili: 208, settimane: 104, giorni: 728 });
    expect(M.durata(13).giorni).toBe(45);
  });
  it('fenêtre de 4 ans : au-delà de 208 semaines rien ne compte', () => {
    expect(M.durata(250)).toMatchObject({ utili: 208, giorni: 728, esclusePerLimite: 42 });
  });
  it('semaines déjà indemnisées retirées', () => {
    expect(M.durata(156, 20)).toMatchObject({ utili: 136, giorni: 476 });
  });
});

describe('riduzione del 3 % (art. 4, c. 3, dal 2022)', () => {
  it('dal sesto mese sotto i 55 anni', () => {
    const dal = M.meseRiduzione(54);
    expect(dal).toBe(6);
    expect(M.coefficiente(5, dal)).toBe(1);
    expect(M.coefficiente(6, dal)).toBeCloseTo(0.97, 10);
    expect(M.coefficiente(7, dal)).toBeCloseTo(0.9409, 10);
  });
  it('dall’ottavo mese a 55 anni compiuti alla domanda', () => {
    const dal = M.meseRiduzione(55);
    expect(dal).toBe(8);
    expect(M.coefficiente(7, dal)).toBe(1);
    expect(M.coefficiente(8, dal)).toBeCloseTo(0.97, 10);
  });
  it('exemple de la circolare INPS 94/2015 (règle de 2015, dès le 4e mois) : 1 300 → 1 261 → 1 223,17 → 1 186,47', () => {
    const p2015 = { ...p, riduzione_dal_mese: 4 };
    const m = N.calendario(p2015, 1300, 180, 4, '2015-05-08').map((x) => x.mensile);
    expect(m).toEqual([1300, 1300, 1300, 1261, 1223.17, 1186.47]);
  });
  it('dernier mois partiel payé au prorata', () => {
    const m = M.calendario(900, 45, 6, '2026-03-09');
    expect(m).toHaveLength(2);
    expect(m[1]).toMatchObject({ giorni: 15, lordo: 450, dal: '2026-04-08', al: '2026-04-22' });
  });
});

describe('domanda e decorrenza (art. 6)', () => {
  it('domande dans les 8 jours : dès le 8e jour', () => {
    expect(M.decorrenza('2026-03-31', '2026-04-02')).toMatchObject({ decorrenza: '2026-04-08', inTempo: true, scadenza: '2026-06-07' });
  });
  it('domande plus tard : le lendemain de la domande', () => {
    expect(M.decorrenza('2026-03-31', '2026-04-20').decorrenza).toBe('2026-04-21');
  });
  it('68 jours : le 68e jour est encore bon, le 69e non', () => {
    expect(M.decorrenza('2026-03-31', '2026-06-07').inTempo).toBe(true);
    expect(M.decorrenza('2026-03-31', '2026-06-08')).toMatchObject({ inTempo: false, decorrenza: null });
  });
  it('licenziamento per giusta causa : dal 38° giorno (prassi INPS)', () => {
    expect(M.decorrenza('2026-03-31', '2026-04-02', 'licenziamento_giusta_causa').decorrenza).toBe('2026-05-08');
  });
});

describe('requisiti (art. 3)', () => {
  const base = { motivo: 'licenziamento' as const, settimane4anni: 40, cessazione: '2026-02-01' };
  it('dimissioni ordinarie et résolution consensuelle hors conciliation : non', () => {
    expect(M.requisiti({ ...base, motivo: 'dimissioni' }).esito).toBe('no_motivo');
    expect(M.requisiti({ ...base, motivo: 'consensuale' }).esito).toBe('no_motivo');
    expect(M.requisiti({ ...base, motivo: 'giusta_causa' }).ok).toBe(true);
    expect(M.requisiti({ ...base, motivo: 'consensuale_conciliazione' }).ok).toBe(true);
  });
  it('13 semaines en 4 ans : 12 non, 13 oui', () => {
    expect(M.requisiti({ ...base, settimane4anni: 12 })).toMatchObject({ ok: false, esito: 'no_settimane', mancano: 1 });
    expect(M.requisiti({ ...base, settimane4anni: 13 }).ok).toBe(true);
  });
  it('lettera c-bis (dal 2025) : 13 semaines depuis la démission des 12 derniers mois', () => {
    expect(M.requisiti({ ...base, dimissioniRecenti: true, settimaneDaDimissioni: 10 })).toMatchObject({ ok: false, esito: 'no_dimissioni_recenti', mancano: 3 });
    expect(M.requisiti({ ...base, dimissioniRecenti: true, settimaneDaDimissioni: 13 }).ok).toBe(true);
  });
  it('c-bis ne joue pas pour une cessation du 31/12/2024', () => {
    expect(M.requisiti({ ...base, cessazione: '2024-12-31', dimissioniRecenti: true, settimaneDaDimissioni: 2 }).ok).toBe(true);
  });
});

describe('IRPEF 2026 (TUIR artt. 11 e 13 ; legge 207/2024 ; DL 3/2020)', () => {
  it('imposta lorda par tranches', () => {
    expect(M.imposta(30000)).toBe(7100);
    expect(M.imposta(60000)).toBe(18000);
  });
  it('detrazione art. 13 au prorata des jours', () => {
    expect(M.detrazioneLavoro(12000, 365)).toBe(1955);
    expect(M.detrazioneLavoro(12000, 182)).toBe(974.82);
    expect(M.detrazioneLavoro(20000, 365)).toBe(2642.31);
    expect(M.detrazioneLavoro(30000, 365)).toBe(1801.36);
  });
  it('15 000 € sur toute l’année : impôt 1 495 €, trattamento integrativo 1 200 €, somme exonérée 5,3 %', () => {
    expect(M.irpefAnno(15000, 365)).toMatchObject({ lorda: 3450, detrazione: 1955, netta: 1495, integrativo: 1200, sommaNonImponibile: 795 });
  });
  it('6 000 € : incapiente, pas de trattamento integrativo, somme exonérée 7,1 %', () => {
    expect(M.irpefAnno(6000, 365)).toMatchObject({ netta: 0, integrativo: 0, sommaNonImponibile: 426 });
  });
  it('ulteriore detrazione entre 20 000 et 40 000', () => {
    expect(M.irpefAnno(25000, 365).ulteriore).toBe(1000);
    expect(M.irpefAnno(36000, 365).ulteriore).toBe(500);
    expect(M.irpefAnno(40000, 365).ulteriore).toBe(0);
  });
  it('netto mensuel : la somme des mois rend le total, impôt réparti par année civile', () => {
    const s = M.completa(2000, 156, 40, '2026-09-08');
    const n = s.net;
    expect(n.anni.map((a) => a.anno)).toEqual([2026, 2027, 2028]);
    expect(n.totaleNetto).toBeCloseTo(n.mesi.reduce((t, m) => t + m.netto, 0), 0);
    expect(n.totaleLordo).toBe(s.totale);
  });
});

describe('anticipazione (art. 8, comma 3-bis dal 2026)', () => {
  const mesi = M.calendario(1000, 360, 6, '2026-02-01');
  it('résidu avec les réductions qui auraient joué', () => {
    expect(mesi.map((m) => m.mensile)).toEqual([1000, 1000, 1000, 1000, 1000, 970, 940.9, 912.67, 885.29, 858.73, 832.97, 807.98]);
  });
  it('70 % puis 30 % au plus tard six mois après la demande', () => {
    expect(M.anticipazione(mesi, 2, '2026-04-01')).toMatchObject({ residuo: 9208.54, dueRate: true, prima: 6445.98, seconda: 2762.56, secondaEntro: '2026-10-01', scadenzaDomanda: '2026-05-01', mesiResidui: 10 });
  });
  it('demande de 2025 : une seule fois', () => {
    expect(M.anticipazione(mesi, 2, '2025-12-10', '2025-12-15')).toMatchObject({ dueRate: false, seconda: 0, secondaEntro: null });
  });
});

describe('cumulo (artt. 9 e 10)', () => {
  it('subordinato sous 8 500 € : réduction de 80 % du revenu', () => {
    expect(M.cumulo('subordinato', 6000, 1000)).toMatchObject({ esito: 'ridotta', riduzioneMensile: 400, naspiRidotta: 600 });
    expect(M.cumulo('subordinato', 8500, 1000).esito).toBe('ridotta');
  });
  it('subordinato au-dessus : suspension jusqu’à 6 mois, sinon déchéance', () => {
    expect(M.cumulo('subordinato', 9000, 1000, 6).esito).toBe('sospesa');
    expect(M.cumulo('subordinato', 9000, 1000, 7).esito).toBe('decade');
  });
  it('autonomo : 5 500 €', () => {
    expect(M.cumulo('autonomo', 5000, 1000)).toMatchObject({ esito: 'ridotta', naspiRidotta: 666.67 });
    expect(M.cumulo('autonomo', 5600, 1000).esito).toBe('decade');
  });
  it('occasionale jusqu’à 5 000 € : cumul intégral', () => {
    expect(M.cumulo('occasionale', 4000, 1000)).toMatchObject({ esito: 'intera', naspiRidotta: 1000 });
  });
});

describe('contribuzione figurativa (art. 12)', () => {
  it('plafond 1,4 × importo massimo', () => {
    expect(M.tettoFigurativa()).toBe(2218.58);
    expect(M.retribuzioneFigurativa(3000)).toBe(2218.58);
    expect(M.retribuzioneFigurativa(1800)).toBe(1800);
  });
});
