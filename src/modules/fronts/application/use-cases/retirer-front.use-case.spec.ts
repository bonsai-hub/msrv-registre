import { describe, expect, it } from 'vitest';
import { FrontIntrouvableError } from '../../domain/errors/front-introuvable.error.js';
import { Front } from '../../domain/front.entity.js';
import { InMemoryFrontRepository } from '../../testing/in-memory-front.repository.js';
import { RetirerFrontUseCase } from './retirer-front.use-case.js';

describe('RetirerFrontUseCase', () => {
  it('retire un front inscrit', async () => {
    const depot = new InMemoryFrontRepository();
    depot.stockes.set(
      'mfe-monitoring',
      Front.inscrire({
        nom: 'mfe-monitoring',
        version: '0.1.0',
        entree: 'https://x/remoteEntry.json',
        maintenant: new Date(),
      }),
    );

    await new RetirerFrontUseCase(depot).execute('mfe-monitoring');

    expect(depot.stockes.size).toBe(0);
  });

  it('lève FrontIntrouvableError pour un front non inscrit', async () => {
    await expect(
      new RetirerFrontUseCase(new InMemoryFrontRepository()).execute(
        'mfe-absent',
      ),
    ).rejects.toBeInstanceOf(FrontIntrouvableError);
  });
});
