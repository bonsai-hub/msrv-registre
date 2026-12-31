import { Module } from '@nestjs/common';
import { ListerFrontsUseCase } from './application/use-cases/lister-fronts.use-case.js';
import { InscrireFrontUseCase } from './application/use-cases/inscrire-front.use-case.js';
import { RetirerFrontUseCase } from './application/use-cases/retirer-front.use-case.js';
import { HORLOGE } from './domain/ports/outbound/horloge.port.js';
import { FRONT_REPOSITORY } from './domain/ports/outbound/front.repository.port.js';
import { FrontRepositoryAdapter } from './infrastructure/persistence/prisma/front.repository.adapter.js';
import { SystemeHorlogeAdapter } from './infrastructure/horloge/systeme-horloge.adapter.js';
import { FrontsController } from './presentation/http/fronts.controller.js';
import { DeployTokenGuard } from './presentation/http/guards/deploy-token.guard.js';

/** Composition root du contexte fronts : câblage des ports vers leurs adapters. */
@Module({
  controllers: [FrontsController],
  providers: [
    DeployTokenGuard,
    ListerFrontsUseCase,
    InscrireFrontUseCase,
    RetirerFrontUseCase,
    { provide: FRONT_REPOSITORY, useClass: FrontRepositoryAdapter },
    { provide: HORLOGE, useClass: SystemeHorlogeAdapter },
  ],
})
export class FrontsModule {}
