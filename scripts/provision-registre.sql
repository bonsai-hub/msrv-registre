-- Rôle et base du service registre. Idempotent : on peut le relancer sans effet de bord.
-- Le mot de passe arrive dans la variable psql :'registre_password' (stdin, jamais dans le dépôt).
-- Le mot de passe est réaligné à chaque exécution sur la valeur du fichier .env de bonsai.

SELECT 'CREATE ROLE registre LOGIN'
WHERE NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'registre') \gexec

SELECT format('ALTER ROLE registre WITH LOGIN PASSWORD %L', :'registre_password') \gexec

SELECT 'CREATE DATABASE registre OWNER registre'
WHERE NOT EXISTS (SELECT 1 FROM pg_database WHERE datname = 'registre') \gexec

REVOKE ALL ON DATABASE registre FROM PUBLIC;
GRANT CONNECT ON DATABASE registre TO registre;
