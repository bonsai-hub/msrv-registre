import { describe, expect, it } from 'vitest';
import { FrontInvalideError } from '../errors/front-invalide.error.js';
import { AdresseFront } from './adresse-front.vo.js';

describe('AdresseFront', () => {
  it.each([
    '/monitoring/remoteEntry.json',
    'https://exemple.test/remoteEntry.json',
  ])('accepte %s', (valeur) => {
    expect(AdresseFront.of(valeur).valeur).toBe(valeur);
  });

  it.each([
    '//autre-hote/remoteEntry.json',
    'monitoring/remoteEntry.json',
    'ftp://exemple.test/remoteEntry.json',
    '/avec espace/remoteEntry.json',
    '',
  ])('refuse %j', (valeur) => {
    expect(() => AdresseFront.of(valeur)).toThrow(FrontInvalideError);
  });
});
