import { type ExecutionContext, UnauthorizedException } from '@nestjs/common';
import type { ConfigService } from '@nestjs/config';
import { describe, expect, it } from 'vitest';
import { DeployTokenGuard } from './deploy-token.guard.js';

const JETON = 'jeton-de-test-registre-32-caracteres-min';

function contexte(authorization?: string): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({
        headers: authorization === undefined ? {} : { authorization },
      }),
    }),
  } as unknown as ExecutionContext;
}

function garde(jeton: string | undefined): DeployTokenGuard {
  return new DeployTokenGuard({ get: () => jeton } as unknown as ConfigService);
}

describe('DeployTokenGuard', () => {
  it('laisse passer le bon jeton', () => {
    expect(garde(JETON).canActivate(contexte(`Bearer ${JETON}`))).toBe(true);
  });

  it('refuse un jeton absent, mal formé ou faux', () => {
    expect(() => garde(JETON).canActivate(contexte())).toThrow(
      UnauthorizedException,
    );
    expect(() => garde(JETON).canActivate(contexte(JETON))).toThrow(
      UnauthorizedException,
    );
    expect(() =>
      garde(JETON).canActivate(contexte('Bearer autre-jeton')),
    ).toThrow(UnauthorizedException);
  });

  it('refuse toute écriture quand aucun jeton n’est configuré (fermé par défaut)', () => {
    expect(() =>
      garde(undefined).canActivate(contexte(`Bearer ${JETON}`)),
    ).toThrow(UnauthorizedException);
  });
});
