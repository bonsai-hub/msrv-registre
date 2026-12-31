import type { Front as FrontLigne } from '../../../../../core/prisma/generated/client.js';
import { Front } from '../../../domain/front.entity.js';

/** Ligne Prisma → entité du domaine (passe par les invariants via `reconstituer`). */
export function versLeDomaine(ligne: FrontLigne): Front {
  return Front.reconstituer({
    nom: ligne.nom,
    version: ligne.version,
    entree: ligne.entree,
    misAJourLe: ligne.misAJourLe,
  });
}

/** Entité du domaine → données Prisma. */
export function versLaPersistance(front: Front) {
  return {
    nom: front.nom.valeur,
    version: front.version.valeur,
    entree: front.entree.valeur,
    misAJourLe: front.misAJourLe,
  };
}
