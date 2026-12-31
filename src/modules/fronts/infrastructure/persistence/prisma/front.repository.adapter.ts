import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../../core/prisma/prisma.service.js';
import type { Front } from '../../../domain/front.entity.js';
import type { IFrontRepository } from '../../../domain/ports/outbound/front.repository.port.js';
import type { NomFront } from '../../../domain/value-objects/nom-front.vo.js';
import { versLaPersistance, versLeDomaine } from './front.mapper.js';

/** Adapter Prisma du port `IFrontRepository`. */
@Injectable()
export class FrontRepositoryAdapter implements IFrontRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<Front[]> {
    const lignes = await this.prisma.front.findMany();
    return lignes.map(versLeDomaine);
  }

  async findByNom(nom: NomFront): Promise<Front | null> {
    const ligne = await this.prisma.front.findUnique({
      where: { nom: nom.valeur },
    });
    return ligne ? versLeDomaine(ligne) : null;
  }

  async save(front: Front): Promise<void> {
    const donnees = versLaPersistance(front);
    await this.prisma.front.upsert({
      where: { nom: donnees.nom },
      create: donnees,
      update: {
        version: donnees.version,
        entree: donnees.entree,
        misAJourLe: donnees.misAJourLe,
      },
    });
  }

  async delete(nom: NomFront): Promise<boolean> {
    const { count } = await this.prisma.front.deleteMany({
      where: { nom: nom.valeur },
    });
    return count > 0;
  }
}
