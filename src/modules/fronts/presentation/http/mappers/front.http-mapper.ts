import type { FrontDto } from '../../../application/dtos/front.dto.js';
import type { InscrireFrontCommand } from '../../../application/dtos/inscrire-front.command.js';
import type { RegisterFrontRequestDto } from '../dtos/register-front.request.dto.js';
import type { FrontResponseDto } from '../dtos/front.response.dto.js';

export function versLaReponse(front: FrontDto): FrontResponseDto {
  return {
    nom: front.nom,
    version: front.version,
    entree: front.entree,
    misAJourLe: front.misAJourLe.toISOString(),
  };
}

export function versLaCommande(
  nom: string,
  corps: RegisterFrontRequestDto,
): InscrireFrontCommand {
  return { nom, version: corps.version, entree: corps.entree };
}
