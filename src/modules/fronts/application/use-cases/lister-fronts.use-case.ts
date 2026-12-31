import { Inject, Injectable } from '@nestjs/common';
import {
  FRONT_REPOSITORY,
  type IFrontRepository,
} from '../../domain/ports/outbound/front.repository.port.js';
import { type FrontDto, toFrontDto } from '../dtos/front.dto.js';

/** Liste les fronts inscrits, triés par nom. */
@Injectable()
export class ListerFrontsUseCase {
  constructor(
    @Inject(FRONT_REPOSITORY) private readonly fronts: IFrontRepository,
  ) {}

  async execute(): Promise<FrontDto[]> {
    const liste = await this.fronts.findAll();
    return liste.map(toFrontDto).sort((a, b) => a.nom.localeCompare(b.nom));
  }
}
