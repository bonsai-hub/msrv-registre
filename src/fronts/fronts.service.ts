import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../core/prisma/prisma.service.js';
import { type FrontView, toFrontView } from './front.js';
import type { RegisterFrontDto } from './register-front.dto.js';

@Injectable()
export class FrontsService {
  constructor(private readonly prisma: PrismaService) {}

  /** Liste des fronts inscrits, par nom. */
  async list(): Promise<FrontView[]> {
    const rows = await this.prisma.front.findMany({ orderBy: { nom: 'asc' } });
    return rows.map(toFrontView);
  }

  /** Inscrit un front ou met à jour sa version et son adresse. `created` dit lequel des deux a eu lieu. */
  async register(
    nom: string,
    dto: RegisterFrontDto,
  ): Promise<{ created: boolean; front: FrontView }> {
    const existing = await this.prisma.front.findUnique({
      where: { nom },
      select: { nom: true },
    });
    const row = await this.prisma.front.upsert({
      where: { nom },
      create: { nom, version: dto.version, entree: dto.entree },
      update: { version: dto.version, entree: dto.entree },
    });
    return { created: existing === null, front: toFrontView(row) };
  }

  /** Retire un front de la liste. 404 si le front n'est pas inscrit. */
  async remove(nom: string): Promise<void> {
    const { count } = await this.prisma.front.deleteMany({ where: { nom } });
    if (count === 0) {
      throw new NotFoundException("Ce front n'est pas inscrit.");
    }
  }
}
