import { describe, expect, it } from 'vitest';
import { FrontInvalideError } from './errors/front-invalide.error.js';
import { Front } from './front.entity.js';

const maintenant = new Date('2026-12-31T10:00:00.000Z');
const entree = 'https://bonsai.tailba7dfd.ts.net/monitoring/remoteEntry.json';

describe('Front', () => {
  it('accepte un nom, une version et une adresse valides', () => {
    const front = Front.inscrire({
      nom: 'mfe-monitoring',
      version: '0.1.0',
      entree,
      maintenant,
    });

    expect(front.nom.valeur).toBe('mfe-monitoring');
    expect(front.version.valeur).toBe('0.1.0');
    expect(front.entree.valeur).toBe(entree);
  });

  it.each(['Mfe', 'mfe_x', '1mfe', 'a', ''])('refuse le nom « %s »', (nom) => {
    expect(() =>
      Front.inscrire({ nom, version: '0.1.0', entree, maintenant }),
    ).toThrow(FrontInvalideError);
  });

  it.each(['pas-semver', '1.2', 'v1.0.0'])(
    'refuse la version « %s »',
    (version) => {
      expect(() =>
        Front.inscrire({ nom: 'mfe-ok', version, entree, maintenant }),
      ).toThrow(FrontInvalideError);
    },
  );

  it.each([
    'javascript:alert(1)',
    'ftp://exemple/remoteEntry.json',
    'pas une url',
  ])("refuse l'adresse « %s »", (adresse) => {
    expect(() =>
      Front.inscrire({
        nom: 'mfe-ok',
        version: '0.1.0',
        entree: adresse,
        maintenant,
      }),
    ).toThrow(FrontInvalideError);
  });

  it("met à jour la version et l'adresse, sans changer le nom", () => {
    const front = Front.inscrire({
      nom: 'mfe-monitoring',
      version: '0.1.0',
      entree,
      maintenant,
    });
    const plusTard = new Date('2027-01-01T10:00:00.000Z');

    const mis = front.mettreAJour({
      version: '0.2.0',
      entree,
      maintenant: plusTard,
    });

    expect(mis.nom.valeur).toBe('mfe-monitoring');
    expect(mis.version.valeur).toBe('0.2.0');
    expect(mis.misAJourLe).toEqual(plusTard);
    expect(front.version.valeur).toBe('0.1.0');
  });
});
