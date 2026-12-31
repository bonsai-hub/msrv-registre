import { DomainError } from '../../../../shared/domain/domain-error.js';

/** Un élément du front ne respecte pas la forme attendue (nom, version, adresse). */
export class FrontInvalideError extends DomainError {
  readonly code = 'FRONT_INVALID';

  constructor(champ: string) {
    super(`Le champ « ${champ} » du front est invalide.`);
  }
}
