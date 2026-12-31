import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Put,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { ListerFrontsUseCase } from '../../application/use-cases/lister-fronts.use-case.js';
import { InscrireFrontUseCase } from '../../application/use-cases/inscrire-front.use-case.js';
import { RetirerFrontUseCase } from '../../application/use-cases/retirer-front.use-case.js';
import { RegisterFrontRequestDto } from './dtos/register-front.request.dto.js';
import { DeployTokenGuard } from './guards/deploy-token.guard.js';
import { versLaCommande, versLaReponse } from './mappers/front.http-mapper.js';

@Controller('fronts')
export class FrontsController {
  constructor(
    private readonly lister: ListerFrontsUseCase,
    private readonly inscrire: InscrireFrontUseCase,
    private readonly retirer: RetirerFrontUseCase,
  ) {}

  /** Liste ouverte : le shell la lit au démarrage. */
  @Get()
  async list() {
    const fronts = await this.lister.execute();
    return fronts.map(versLaReponse);
  }

  /** Inscrit ou met à jour un front. 201 si créé, 200 si mis à jour. */
  @Put(':nom')
  @UseGuards(DeployTokenGuard)
  async register(
    @Param('nom') nom: string,
    @Body() corps: RegisterFrontRequestDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { created, front } = await this.inscrire.execute(
      versLaCommande(nom, corps),
    );
    res.status(created ? HttpStatus.CREATED : HttpStatus.OK);
    return versLaReponse(front);
  }

  /** Retire un front. */
  @Delete(':nom')
  @UseGuards(DeployTokenGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('nom') nom: string) {
    await this.retirer.execute(nom);
  }
}
