# msrv-registre

Registre des micro-frontends de bonsai : pour chaque front, son nom, sa version et l'adresse de son point d'entrée. Le shell (`mfe-shell`) le lit au démarrage. Décision : [ADR 0019](https://github.com/bonsai-hub/docs/blob/main/decisions/0019-decouverte-des-fronts-par-registre.md). Conception : [msrv-registre](https://github.com/bonsai-hub/docs/blob/main/architecture/services/msrv-registre.md).

## API

| Méthode | Chemin | Accès | Rôle |
|---|---|---|---|
| `GET` | `/api/fronts` | ouvert (tailnet, via la passerelle `/registre/`) | Liste des fronts inscrits |
| `PUT` | `/api/fronts/:nom` | jeton de pipeline (`Authorization: Bearer …`) | Inscrit (201) ou met à jour (200) un front |
| `DELETE` | `/api/fronts/:nom` | jeton de pipeline | Retire un front (204, 404 si inconnu) |
| `GET` | `/api/health` | ouvert | Santé du service et de la base |

Corps de `PUT` : `{ "version": "0.1.0", "entree": "https://…/remoteEntry.json" }`. Le nom doit commencer par une lettre et ne contenir que minuscules, chiffres et tirets.

Sans jeton configuré (`REGISTRE_TOKEN`), toutes les écritures sont refusées. En production, l'application ne démarre pas sans ce jeton.

## Structure du code

Architecture hexagonale (monolithe modulaire, un module = un contexte) : [règles](https://github.com/bonsai-hub/docs) dans `~/.claude/instructions/back/`. Les dépendances vont toujours vers le centre.

```
src/modules/fronts/
  domain/             entité Front, value objects, erreurs métier, ports sortants (sans framework)
  application/        cas d'usage (ListerFronts, InscrireFront, RetirerFront), DTO d'application
  infrastructure/     adapters sortants : Prisma (repository, mapper), horloge
  presentation/http/  contrôleur, DTO de transport, mapper HTTP, garde de jeton
  fronts.module.ts    câblage des ports vers leurs adapters
src/core/             technique partagé (config, Prisma, filtres d'erreurs, santé)
src/shared/           classes de base du domaine (DomainError)
```

`npm run deps:check` vérifie ces règles de dépendance.

## Développement

```bash
cp .env.template .env           # valeurs locales
npm install                     # génère aussi le client Prisma
npm run prisma:migrate          # applique les migrations sur la base locale
npm run dev                     # ou npm run start:dev
npm test                        # tests unitaires
npm run test:e2e                # e2e : base PostgreSQL requise (DATABASE_URL)
```

Les e2e utilisent la base `registre_test` sur le port `REGISTRE_TEST_PORT` (5432 par défaut).

## Déploiement sur bonsai

Le service ne porte pas sa base : elle est dans `infra-data` (réseau `donnees`). Il rejoint aussi le réseau `edge` pour que la passerelle le joigne.

### Premier déploiement (une fois)

1. Cloner le dépôt sur bonsai : `/opt/bonsai/msrv-registre` (runbook 10).
2. Créer le rôle et la base, avec le mot de passe de `REGISTRE_DB_PASSWORD` (secret GitHub) :

```bash
cd /opt/bonsai/msrv-registre
set -a; . ./.env; set +a          # ou ajouter le mot de passe à la main
PGUSER="$(grep '^POSTGRES_USER=' /opt/bonsai/infra-data/.env | cut -d= -f2-)"
{ printf "\\set registre_password '%s'\n" "$DB_PASSWORD"; cat scripts/provision-registre.sql; } \
  | docker exec -i postgres psql -U "$PGUSER" -d postgres -v ON_ERROR_STOP=1 -q
```

3. Lancer le déploiement (push sur `main`, ou relancer le workflow). Il écrit `.env` depuis les secrets et lance le conteneur. Les migrations sont à appliquer une fois : `docker compose exec app npx prisma migrate deploy`.
4. Vérifier depuis bonsai : `curl -s http://127.0.0.1:8080/registre/health` (la passerelle retire `/registre` et ajoute `/api`). Après un changement de `infra-edge/config/nginx.conf`, redémarrer la passerelle : `docker compose restart passerelle` dans `/opt/bonsai/infra-edge`.

### Secrets GitHub du dépôt

| Secret | Rôle |
|---|---|
| `REGISTRE_DB_PASSWORD` | mot de passe du rôle `registre` (le même que sur bonsai) |
| `REGISTRE_TOKEN` | jeton de pipeline des écritures (32 caractères minimum) |
| `TS_AUTHKEY`, `DEPLOY_SSH_KEY`, `DEPLOY_HOST`, `DEPLOY_HOST_FINGERPRINT`, `DEPLOY_USER` | accès au déploiement (comme les autres dépôts) |

Le jeton de pipeline n'est jamais commité. Chaque front l'obtient comme secret de son propre dépôt.
