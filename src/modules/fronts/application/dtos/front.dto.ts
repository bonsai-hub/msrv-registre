import type { Front } from '../../domain/front.entity.js';

/** Vue d'un front pour les couches d'entrée : aucun type du domaine n'en sort. */
export interface FrontDto {
  readonly nom: string;
  readonly version: string;
  readonly entree: string;
  readonly misAJourLe: Date;
}

export function toFrontDto(front: Front): FrontDto {
  return {
    nom: front.nom.valeur,
    version: front.version.valeur,
    entree: front.entree.valeur,
    misAJourLe: front.misAJourLe,
  };
}
