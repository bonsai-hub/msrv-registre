/** Réponse HTTP d'un front (contrat de transport, distinct du domaine). */
export class FrontResponseDto {
  nom!: string;
  version!: string;
  entree!: string;
  misAJourLe!: string;
}
