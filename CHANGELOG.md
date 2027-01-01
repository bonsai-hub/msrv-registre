# Changelog

Format : [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [0.1.2] - 2027-01-01

### Modifié
- Le point d'entrée d'un front peut être un chemin absolu sur le site (ex. `/monitoring/remoteEntry.json`), en plus d'une URL http(s).

## [0.1.1] - 2026-12-31

### Modifié
- Les migrations Prisma sont appliquées à chaque déploiement, avant le démarrage du conteneur.
- Passerelle : chemins de vérification corrigés dans le README, redémarrage de la passerelle après un changement de configuration.

## [0.1.0] - 2026-12-31

### Ajouté
- Registre des micro-frontends (ADR 0019) : liste ouverte (`GET /api/fronts`), inscription ou mise à jour (`PUT /api/fronts/:nom`), retrait (`DELETE /api/fronts/:nom`).
- Écritures protégées par le jeton de pipeline (`REGISTRE_TOKEN`), comparé à temps constant ; refusées si le jeton n'est pas configuré.
- Architecture hexagonale du module `fronts` (domaine, application, infrastructure, présentation).
- Base PostgreSQL dédiée `registre`, script de provisioning idempotent.
