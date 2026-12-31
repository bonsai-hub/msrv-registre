import { FrontInvalideError } from '../errors/front-invalide.error.js';

/** Adresse du point d'entrée d'un front (remoteEntry), en http ou https. */
export class AdresseFront {
  private constructor(readonly valeur: string) {}

  static of(valeur: string): AdresseFront {
    let url: URL;
    try {
      url = new URL(valeur);
    } catch {
      throw new FrontInvalideError('entree');
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      throw new FrontInvalideError('entree');
    }
    return new AdresseFront(valeur);
  }
}
