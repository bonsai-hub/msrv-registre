import type { Front } from '../domain/front.entity.js';
import type { IFrontRepository } from '../domain/ports/outbound/front.repository.port.js';
import type { NomFront } from '../domain/value-objects/nom-front.vo.js';

/** Fake du port de persistance, en mémoire. Utilisé par les tests de cas d'usage. */
export class InMemoryFrontRepository implements IFrontRepository {
  readonly stockes = new Map<string, Front>();

  async findAll(): Promise<Front[]> {
    return [...this.stockes.values()];
  }

  async findByNom(nom: NomFront): Promise<Front | null> {
    return this.stockes.get(nom.valeur) ?? null;
  }

  async save(front: Front): Promise<void> {
    this.stockes.set(front.nom.valeur, front);
  }

  async delete(nom: NomFront): Promise<boolean> {
    return this.stockes.delete(nom.valeur);
  }
}
