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
import { DeployTokenGuard } from './deploy-token.guard.js';
import { NomFrontPipe } from './nom-front.pipe.js';
import { RegisterFrontDto } from './register-front.dto.js';
import { FrontsService } from './fronts.service.js';

@Controller('fronts')
export class FrontsController {
  constructor(private readonly fronts: FrontsService) {}

  /** Liste ouverte : le shell la lit au démarrage. */
  @Get()
  list() {
    return this.fronts.list();
  }

  /** Inscrit ou met à jour un front. 201 si créé, 200 si mis à jour. */
  @Put(':nom')
  @UseGuards(DeployTokenGuard)
  async register(
    @Param('nom', NomFrontPipe) nom: string,
    @Body() dto: RegisterFrontDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { created, front } = await this.fronts.register(nom, dto);
    res.status(created ? HttpStatus.CREATED : HttpStatus.OK);
    return front;
  }

  /** Retire un front. */
  @Delete(':nom')
  @UseGuards(DeployTokenGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('nom', NomFrontPipe) nom: string) {
    return this.fronts.remove(nom);
  }
}
