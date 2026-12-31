import { defineConfig } from 'vitest/config';

// Les tests e2e démarrent l'application complète : une base PostgreSQL doit répondre sur DATABASE_URL.
// Port configurable (REGISTRE_TEST_PORT) pour une base locale hors du 5432 par défaut.
const port = process.env['REGISTRE_TEST_PORT'] ?? '5432';
const url = `postgresql://registre:change-me@localhost:${port}/registre_test`;

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    fileParallelism: false,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    env: {
      NODE_ENV: 'test',
      APP_LOG_LEVEL: 'error',
      REGISTRE_TOKEN: 'jeton-de-test-registre-32-caracteres-min',
      DB_NAME: 'registre_test',
      DB_HOST: 'localhost',
      DB_PORT: port,
      DB_USERNAME: 'registre',
      DB_PASSWORD: 'change-me',
      DATABASE_URL: url,
    },
  },
});
