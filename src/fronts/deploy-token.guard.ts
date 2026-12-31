import {
  CanActivate,
  type ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { timingSafeEqual } from 'node:crypto';
import type { Request } from 'express';

/**
 * Protège les écritures : seul le pipeline de déploiement connaît REGISTRE_TOKEN.
 * Sans jeton configuré, toute écriture est refusée (fermé par défaut).
 */
@Injectable()
export class DeployTokenGuard implements CanActivate {
  constructor(private readonly config: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const expected = this.config.get<string>('REGISTRE_TOKEN');
    if (!expected) {
      throw new UnauthorizedException(
        'Les écritures sont désactivées sur ce service.',
      );
    }

    const header =
      context.switchToHttp().getRequest<Request>().headers.authorization ?? '';
    const match = /^Bearer (.+)$/.exec(header);
    if (!match || !sameToken(match[1], expected)) {
      throw new UnauthorizedException(
        'Jeton de déploiement manquant ou invalide.',
      );
    }
    return true;
  }
}

/** Comparaison à temps constant, pour ne pas révéler le jeton par la durée de réponse. */
function sameToken(given: string, expected: string): boolean {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
