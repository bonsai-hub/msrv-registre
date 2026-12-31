import { FrontInvalideError } from '../errors/front-invalide.error.js';

const SEMVER = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/;

/** Version publiée d'un front, au format semver. */
export class VersionFront {
  private constructor(readonly valeur: string) {}

  static of(valeur: string): VersionFront {
    if (!SEMVER.test(valeur)) {
      throw new FrontInvalideError('version');
    }
    return new VersionFront(valeur);
  }
}
