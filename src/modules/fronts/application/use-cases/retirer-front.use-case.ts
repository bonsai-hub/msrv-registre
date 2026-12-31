import { Inject, Injectable } from '@nestjs/common';
import { FrontIntrouvableError } from '../../domain/errors/front-introuvable.error.js';
import {
  FRONT_REPOSITORY,
  type IFrontRepository,
} from '../../domain/ports/outbound/front.repository.port.js';
import { NomFront } from '../../domain/value-objects/nom-front.vo.js';

/** Retire un front du registre. Lève `FrontIntrouvableError` s'il n'est pas inscrit. */
@Injectable()
export class RetirerFrontUseCase {
  constructor(
    @Inject(FRONT_REPOSITORY) private readonly fronts: IFrontRepository,
  ) {}

  async execute(nom: string): Promise<void> {
    const supprime = await this.fronts.delete(NomFront.of(nom));
    if (!supprime) {
      throw new FrontIntrouvableError();
    }
  }
}
