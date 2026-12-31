import { IsString, IsUrl, Matches } from 'class-validator';

/** Corps de PUT /fronts/:nom : la version publiée et l'adresse du point d'entrée (remoteEntry). */
export class RegisterFrontDto {
  @IsString()
  @Matches(/^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/, {
    message: 'version doit être au format semver (x.y.z)',
  })
  version!: string;

  @IsUrl({ protocols: ['http', 'https'], require_tld: false })
  entree!: string;
}
