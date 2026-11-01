/**
 * Contrôle rapide du contenu, sans build (RECETTE §11, §7, §21) : snippets au caractère près, bloc citable de
 * 120 mots, longueur minimale, FAQ jamais répétée, liens internes et mini-simulateurs qui existent.
 * Le contrôle bloquant reste `npm run check` ; ce test sert à écrire les pages vite et juste.
 */
import { describe, expect, it } from 'vitest';
import { PAGES } from '../lib/guides';
import { HOME } from './home';
import { helpers } from '../lib/helpers';
import { ROUTES } from '../i18n/routes';
import { MINIS } from '../lib/mini-specs';

const words = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const START_BAN = /^(italia|italy|italian|calcolo|calcolatore|simulatore|calculator|calculadora|chi |about|faq|metodo|method|quanto|quanta|come |how |what |when |cosa |quando )/i;
const LANGS = ['it', 'en'] as const;
const ids = new Set(ROUTES.map((r) => r.id));

describe('pagine', () => {
  const allQ = new Map<string, string>();
  for (const lang of LANGS) {
    const H = helpers(lang);
    for (const f of HOME[lang].faqs(H)) allQ.set(f.q, `home/${lang}`);
  }
  for (const p of PAGES) {
    for (const lang of LANGS) {
      const x = p[lang];
      const H = helpers(lang);
      describe(`${p.id} (${lang})`, () => {
        it('titre 50-60, terme-clé en tête', () => {
          expect(x.title.length, x.title).toBeGreaterThanOrEqual(50);
          expect(x.title.length, x.title).toBeLessThanOrEqual(60);
          expect(START_BAN.test(x.title), x.title).toBe(false);
          expect(x.title.includes('—'), x.title).toBe(false);
        });
        it('description 150-160', () => {
          expect(x.description.length, x.description).toBeGreaterThanOrEqual(150);
          expect(x.description.length, x.description).toBeLessThanOrEqual(160);
        });
        it('bloc citable ≥ 120 mots', () => {
          expect(words(x.resume(H))).toBeGreaterThanOrEqual(120);
        });
        it('longueur', () => {
          const n = words(x.intro + ' ' + x.resume(H) + ' ' + x.body(H) + ' ' + x.faqs(H).map((f) => f.q + ' ' + f.a).join(' '));
          const min = p.tool ? 600 : 1250;
          expect(n, `${n} mots`).toBeGreaterThanOrEqual(min);
        });
        it('pas de tiret cadratin ni de valeur indéfinie', () => {
          const all = x.body(H) + x.resume(H) + x.faqs(H).map((f) => f.a).join(' ');
          expect(all.includes('—')).toBe(false);
          expect(/undefined|NaN|\[object/.test(all)).toBe(false);
        });
        it('liens et minis existants', () => {
          for (const r of p.related) expect(ids.has(r), r).toBe(true);
          const minis = [...x.body(H).matchAll(/<!--mini:([A-Za-z0-9_]+)-->/g)].map((m) => m[1].split('_')[0]);
          if (p.mini) minis.push(p.mini.split('_')[0]);
          for (const m of minis) expect(MINIS[m], m).toBeTruthy();
          for (const m of x.body(H).matchAll(/href="([^"]+)"/g)) if (m[1].startsWith('/')) expect(ROUTES.some((r) => Object.values(r.paths).includes(m[1])), m[1]).toBe(true);
        });
        it('FAQ propres à la page', () => {
          for (const f of x.faqs(H)) {
            const prev = allQ.get(f.q);
            expect(prev, `${f.q} déjà sur ${prev}`).toBeUndefined();
            allQ.set(f.q, `${p.id}/${lang}`);
          }
        });
      });
    }
  }
});
