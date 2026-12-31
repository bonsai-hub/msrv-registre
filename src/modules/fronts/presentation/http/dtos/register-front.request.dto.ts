import { IsString } from 'class-validator';

/** Corps de PUT /fronts/:nom. Seule la forme est vérifiée ici ; le format de la version et de l'adresse relève du domaine. */
export class RegisterFrontRequestDto {
  @IsString()
  version!: string;

  @IsString()
  entree!: string;
}
