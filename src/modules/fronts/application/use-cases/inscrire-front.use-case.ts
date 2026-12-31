import { Inject, Injectable } from '@nestjs/common';
import { Front } from '../../domain/front.entity.js';
import {
  HORLOGE,
  type IHorloge,
} from '../../domain/ports/outbound/horloge.port.js';
import {
  FRONT_REPOSITORY,
  type IFrontRepository,
} from '../../domain/ports/outbound/front.repository.port.js';
import { NomFront } from '../../domain/value-objects/nom-front.vo.js';
import { type FrontDto, toFrontDto } from '../dtos/front.dto.js';
import type { InscrireFrontCommand } from '../dtos/inscrire-front.command.js';

export interface InscriptionFrontResultat {
  /** `true` si le front vient d'être créé, `false` s'il a été mis à jour. */
  readonly created: boolean;
  readonly front: FrontDto;
}

/** Inscrit un front, ou met à jour sa version et son adresse s'il est déjà inscrit. */
@Injectable()
export class InscrireFrontUseCase {
  constructor(
    @Inject(FRONT_REPOSITORY) private readonly fronts: IFrontRepository,
    @Inject(HORLOGE) private readonly horloge: IHorloge,
  ) {}

  async execute(
    commande: InscrireFrontCommand,
  ): Promise<InscriptionFrontResultat> {
    const maintenant = this.horloge.maintenant();
    const existant = await this.fronts.findByNom(NomFront.of(commande.nom));

    const front = existant
      ? existant.mettreAJour({
          version: commande.version,
          entree: commande.entree,
          maintenant,
        })
      : Front.inscrire({
          nom: commande.nom,
          version: commande.version,
          entree: commande.entree,
          maintenant,
        });

    await this.fronts.save(front);
    return { created: existant === null, front: toFrontDto(front) };
  }
}
