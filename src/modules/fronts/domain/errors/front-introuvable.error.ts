import { DomainError } from '../../../../shared/domain/domain-error.js';

/** Le front demandé n'est pas inscrit dans le registre. */
export class FrontIntrouvableError extends DomainError {
  readonly code = 'FRONT_NOT_FOUND';

  constructor() {
    super("Ce front n'est pas inscrit.");
  }
}
