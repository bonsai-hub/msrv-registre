import { describe, expect, it } from 'vitest';
import { Front } from '../../domain/front.entity.js';
import { InMemoryFrontRepository } from '../../testing/in-memory-front.repository.js';
import { ListerFrontsUseCase } from './lister-fronts.use-case.js';

const maintenant = new Date('2026-12-31T10:00:00.000Z');
const inscrit = (nom: string) =>
  Front.inscrire({
    nom,
    version: '0.1.0',
    entree: 'https://x/remoteEntry.json',
    maintenant,
  });

describe('ListerFrontsUseCase', () => {
  it('liste les fronts triés par nom', async () => {
    const depot = new InMemoryFrontRepository();
    for (const nom of ['mfe-shell', 'mfe-monitoring'])
      depot.stockes.set(nom, inscrit(nom));

    const liste = await new ListerFrontsUseCase(depot).execute();

    expect(liste.map((f) => f.nom)).toEqual(['mfe-monitoring', 'mfe-shell']);
  });

  it('renvoie une liste vide quand rien n’est inscrit', async () => {
    expect(
      await new ListerFrontsUseCase(new InMemoryFrontRepository()).execute(),
    ).toEqual([]);
  });
});
