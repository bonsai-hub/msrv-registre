import type { Front } from '../../front.entity.js';
import type { NomFront } from '../../value-objects/nom-front.vo.js';

export const FRONT_REPOSITORY = Symbol('FRONT_REPOSITORY');

/** Persistance des fronts inscrits. Implémentée par l'adapter Prisma. */
export interface IFrontRepository {
  findAll(): Promise<Front[]>;
  findByNom(nom: NomFront): Promise<Front | null>;
  save(front: Front): Promise<void>;
  /** Retourne `false` si le front n'existait pas. */
  delete(nom: NomFront): Promise<boolean>;
}
