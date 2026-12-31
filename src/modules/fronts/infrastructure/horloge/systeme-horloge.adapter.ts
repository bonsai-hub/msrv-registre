import { Injectable } from '@nestjs/common';
import type { IHorloge } from '../../domain/ports/outbound/horloge.port.js';

/** Horloge système, branchée sur le port `IHorloge`. */
@Injectable()
export class SystemeHorlogeAdapter implements IHorloge {
  maintenant(): Date {
    return new Date();
  }
}
