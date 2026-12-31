import type { IHorloge } from '../domain/ports/outbound/horloge.port.js';

/** Horloge figée, pour que les dates des tests soient déterministes. */
export class FixedHorloge implements IHorloge {
  constructor(private readonly date: Date) {}

  maintenant(): Date {
    return this.date;
  }
}
