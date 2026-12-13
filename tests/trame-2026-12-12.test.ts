/** Trame du 2026-12-12 (efietswijzer.nl, testeurs naïfs et build) : quatre défauts du gabarit, réglés à la source. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { valeurAffichee } from '../src/components/calc/MiniSim';
import { libellesTrame } from '../src/lib/libelles-trame';
const lire = (p: string) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');

describe('trame 2026-12-12', () => {
  it('Sources.astro : aucune expression régulière dans le gabarit (esbuild « Duplicate flag m »)', () => {
    const gabarit = lire('src/components/Sources.astro').split(/^---$/m).slice(2).join('---');
    expect(gabarit).not.toMatch(/\{[^}]*\/\^\\d/);
  });
  it('néerlandais : pas de césure automatique dans les titres', () => {
    const css = lire('src/styles/global.css');
    const auto = css.split('\n').find((l) => /hyphens:\s*auto/.test(l) && /:lang\(de\)/.test(l)) ?? '';
    expect(auto).not.toMatch(/:lang\(nl\)/);
    expect(css).toMatch(/:lang\(nl\)\s*:is\(h1, h2, h3, h4\)\s*\{\s*hyphens:\s*manual/);
  });
  it('repli des réglages en néerlandais : ni « gegevens » (lu comme données personnelles) ni « nog N »', () => {
    for (const n of [1, 2]) expect(libellesTrame('nl').plusDeReglages(n)).not.toMatch(/gegeven|nog \d/);
  });
  it('devise à la place que lui donne la langue : « € 10 » en néerlandais, « 10 € » en français, « €10 » en anglais', () => {
    const i = { id: 'x', label: 'x', def: 10, unit: '€' };
    expect(valeurAffichee(i, 10, 'nl')).toBe('€ 10');
    expect(valeurAffichee(i, 10, 'fr')).toBe('10 €');
    expect(valeurAffichee(i, 10, 'en')).toBe('€10');
    expect(valeurAffichee({ ...i, unit: 'km' }, 10, 'nl')).toBe('10 km');
  });
});
