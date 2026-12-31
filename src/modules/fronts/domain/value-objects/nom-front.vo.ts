import { FrontInvalideError } from '../errors/front-invalide.error.js';

const FORME = /^[a-z][a-z0-9-]{1,62}$/;

/** Nom d'un front : minuscules, chiffres et tirets, commence par une lettre (ex. mfe-monitoring). */
export class NomFront {
  private constructor(readonly valeur: string) {}

  static of(valeur: string): NomFront {
    if (!FORME.test(valeur)) {
      throw new FrontInvalideError('nom');
    }
    return new NomFront(valeur);
  }
}
