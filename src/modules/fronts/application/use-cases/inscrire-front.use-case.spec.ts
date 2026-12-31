import { describe, expect, it } from 'vitest';
import { FrontInvalideError } from '../../domain/errors/front-invalide.error.js';
import { InMemoryFrontRepository } from '../../testing/in-memory-front.repository.js';
import { FixedHorloge } from '../../testing/fixed-horloge.js';
import { InscrireFrontUseCase } from './inscrire-front.use-case.js';

const entree = 'https://bonsai.tailba7dfd.ts.net/monitoring/remoteEntry.json';
const maintenant = new Date('2026-12-31T10:00:00.000Z');

function cas() {
  const depot = new InMemoryFrontRepository();
  return {
    depot,
    usecase: new InscrireFrontUseCase(depot, new FixedHorloge(maintenant)),
  };
}

describe('InscrireFrontUseCase', () => {
  it('crée un front absent et le signale comme créé', async () => {
    const { depot, usecase } = cas();

    const resultat = await usecase.execute({
      nom: 'mfe-monitoring',
      version: '0.1.0',
      entree,
    });

    expect(resultat.created).toBe(true);
    expect(resultat.front).toEqual({
      nom: 'mfe-monitoring',
      version: '0.1.0',
      entree,
      misAJourLe: maintenant,
    });
    expect(depot.stockes.has('mfe-monitoring')).toBe(true);
  });

  it('met à jour un front déjà inscrit et le signale comme mis à jour', async () => {
    const { depot, usecase } = cas();
    await usecase.execute({ nom: 'mfe-monitoring', version: '0.1.0', entree });

    const resultat = await usecase.execute({
      nom: 'mfe-monitoring',
      version: '0.2.0',
      entree,
    });

    expect(resultat.created).toBe(false);
    expect(resultat.front.version).toBe('0.2.0');
    expect(depot.stockes.size).toBe(1);
  });

  it('ne sauvegarde rien quand la version est invalide', async () => {
    const { depot, usecase } = cas();

    await expect(
      usecase.execute({ nom: 'mfe-monitoring', version: 'pas-semver', entree }),
    ).rejects.toBeInstanceOf(FrontInvalideError);
    expect(depot.stockes.size).toBe(0);
  });
});
