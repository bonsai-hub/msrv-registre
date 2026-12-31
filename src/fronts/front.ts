import type { Front } from '../core/prisma/generated/client.js';

/** Représentation publique d'un front inscrit (sans champ interne). */
export interface FrontView {
  nom: string;
  version: string;
  entree: string;
  misAJourLe: string;
}

export function toFrontView(front: Front): FrontView {
  return {
    nom: front.nom,
    version: front.version,
    entree: front.entree,
    misAJourLe: front.misAJourLe.toISOString(),
  };
}

/** Nom de front : minuscules, chiffres et tirets, commence par une lettre (ex. mfe-monitoring). */
export const NOM_FRONT = /^[a-z][a-z0-9-]{1,62}$/;
