import { AdresseFront } from './value-objects/adresse-front.vo.js';
import { NomFront } from './value-objects/nom-front.vo.js';
import { VersionFront } from './value-objects/version-front.vo.js';

/** Un micro-frontend inscrit : son nom, sa version publiée et l'adresse de son point d'entrée. */
export class Front {
  private constructor(
    readonly nom: NomFront,
    readonly version: VersionFront,
    readonly entree: AdresseFront,
    readonly misAJourLe: Date,
  ) {}

  static inscrire(params: {
    nom: string;
    version: string;
    entree: string;
    maintenant: Date;
  }): Front {
    return new Front(
      NomFront.of(params.nom),
      VersionFront.of(params.version),
      AdresseFront.of(params.entree),
      params.maintenant,
    );
  }

  /** Reconstitue un front depuis le stockage, sans nouvelle date de mise à jour. */
  static reconstituer(params: {
    nom: string;
    version: string;
    entree: string;
    misAJourLe: Date;
  }): Front {
    return new Front(
      NomFront.of(params.nom),
      VersionFront.of(params.version),
      AdresseFront.of(params.entree),
      params.misAJourLe,
    );
  }

  /** Nouvelle version et nouvelle adresse ; le nom ne change jamais. */
  mettreAJour(params: {
    version: string;
    entree: string;
    maintenant: Date;
  }): Front {
    return new Front(
      this.nom,
      VersionFront.of(params.version),
      AdresseFront.of(params.entree),
      params.maintenant,
    );
  }
}
