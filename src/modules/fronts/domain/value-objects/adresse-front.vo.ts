import { FrontInvalideError } from '../errors/front-invalide.error.js';

/**
 * Adresse du point d'entrée d'un front (remoteEntry).
 * Accepte une URL absolue http(s) ou un chemin absolu sur le site (ex. /monitoring/remoteEntry.json),
 * résolu par le navigateur par rapport à l'adresse du shell.
 */
export class AdresseFront {
  private constructor(readonly valeur: string) {}

  static of(valeur: string): AdresseFront {
    if (valeur.startsWith('/')) {
      // `//hote/chemin` désigne un autre hôte : refusé, on n'accepte que les chemins du site.
      if (valeur.startsWith('//') || /\s/.test(valeur)) {
        throw new FrontInvalideError('entree');
      }
      return new AdresseFront(valeur);
    }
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
