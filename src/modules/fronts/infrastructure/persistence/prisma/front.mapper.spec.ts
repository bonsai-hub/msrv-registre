import { describe, expect, it } from 'vitest';
import { versLaPersistance, versLeDomaine } from './front.mapper.js';

const misAJourLe = new Date('2026-12-31T10:00:00.000Z');

describe('front.mapper', () => {
  it('reconstitue un front depuis une ligne Prisma', () => {
    const front = versLeDomaine({
      nom: 'mfe-monitoring',
      version: '0.1.0',
      entree: 'https://x/remoteEntry.json',
      misAJourLe,
    });

    expect(front.nom.valeur).toBe('mfe-monitoring');
    expect(front.misAJourLe).toEqual(misAJourLe);
  });

  it('transforme un front en données de persistance, dans les deux sens', () => {
    const donnees = {
      nom: 'mfe-monitoring',
      version: '0.1.0',
      entree: 'https://x/remoteEntry.json',
      misAJourLe,
    };

    expect(versLaPersistance(versLeDomaine(donnees))).toEqual(donnees);
  });
});
