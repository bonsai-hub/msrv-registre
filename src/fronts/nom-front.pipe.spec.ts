import { BadRequestException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { NomFrontPipe } from './nom-front.pipe.js';

describe('NomFrontPipe', () => {
  const pipe = new NomFrontPipe();

  it('accepte un nom en minuscules, chiffres et tirets', () => {
    expect(pipe.transform('mfe-monitoring')).toBe('mfe-monitoring');
    expect(pipe.transform('shell')).toBe('shell');
  });

  it('refuse majuscules, underscore, chiffre en tête et nom trop court', () => {
    for (const mauvais of ['Mfe', 'mfe_x', '1mfe', 'a']) {
      expect(() => pipe.transform(mauvais)).toThrow(BadRequestException);
    }
  });
});
