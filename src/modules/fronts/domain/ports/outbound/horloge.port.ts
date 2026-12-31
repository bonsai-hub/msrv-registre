export const HORLOGE = Symbol('HORLOGE');

/** Source de l'heure : injectée pour que les dates restent testables. */
export interface IHorloge {
  maintenant(): Date;
}
