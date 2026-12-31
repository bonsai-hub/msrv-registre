/** Demande d'inscription ou de mise à jour d'un front. */
export interface InscrireFrontCommand {
  readonly nom: string;
  readonly version: string;
  readonly entree: string;
}
