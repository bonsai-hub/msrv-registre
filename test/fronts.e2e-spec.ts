import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/app.setup.js';
import { PrismaService } from '../src/core/prisma/prisma.service.js';

const TOKEN = process.env['REGISTRE_TOKEN'] as string;
const entree = 'https://bonsai.tailba7dfd.ts.net/monitoring/remoteEntry.json';

describe('registre des fronts (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication({ abortOnError: false });
    configureApp(app);
    await app.init();
  });

  beforeEach(async () => {
    await app.get(PrismaService).front.deleteMany();
  });

  afterAll(async () => {
    await app?.close();
  });

  it('liste vide au départ', async () => {
    await request(app.getHttpServer())
      .get('/api/fronts')
      .expect(200)
      .expect([]);
  });

  it('inscrit un front (201), puis le met à jour (200), et la liste le reflète', async () => {
    const server = app.getHttpServer();

    const created = await request(server)
      .put('/api/fronts/mfe-monitoring')
      .set('Authorization', `Bearer ${TOKEN}`)
      .send({ version: '0.1.0', entree })
      .expect(201);
    expect(created.body).toMatchObject({
      nom: 'mfe-monitoring',
      version: '0.1.0',
      entree,
    });

    await request(server)
      .put('/api/fronts/mfe-monitoring')
      .set('Authorization', `Bearer ${TOKEN}`)
      .send({ version: '0.2.0', entree })
      .expect(200);

    const list = await request(server).get('/api/fronts').expect(200);
    expect(list.body).toHaveLength(1);
    expect(list.body[0]).toMatchObject({
      nom: 'mfe-monitoring',
      version: '0.2.0',
    });
  });

  it('refuse une écriture sans jeton ou avec un mauvais jeton (401)', async () => {
    const server = app.getHttpServer();
    await request(server)
      .put('/api/fronts/mfe-monitoring')
      .send({ version: '0.1.0', entree })
      .expect(401);
    await request(server)
      .put('/api/fronts/mfe-monitoring')
      .set('Authorization', 'Bearer mauvais-jeton')
      .send({ version: '0.1.0', entree })
      .expect(401);
    await request(server).delete('/api/fronts/mfe-monitoring').expect(401);
  });

  it('refuse un nom de front ou une version invalides (400)', async () => {
    const server = app.getHttpServer();
    await request(server)
      .put('/api/fronts/Mauvais_Nom')
      .set('Authorization', `Bearer ${TOKEN}`)
      .send({ version: '0.1.0', entree })
      .expect(400);
    await request(server)
      .put('/api/fronts/mfe-ok')
      .set('Authorization', `Bearer ${TOKEN}`)
      .send({ version: 'pas-semver', entree })
      .expect(400);
    await request(server)
      .put('/api/fronts/mfe-ok')
      .set('Authorization', `Bearer ${TOKEN}`)
      .send({ version: '0.1.0', entree: 'javascript:alert(1)' })
      .expect(400);
  });

  it('retire un front (204), puis 404 si on le retire à nouveau', async () => {
    const server = app.getHttpServer();
    await request(server)
      .put('/api/fronts/mfe-monitoring')
      .set('Authorization', `Bearer ${TOKEN}`)
      .send({ version: '0.1.0', entree })
      .expect(201);
    await request(server)
      .delete('/api/fronts/mfe-monitoring')
      .set('Authorization', `Bearer ${TOKEN}`)
      .expect(204);
    await request(server)
      .delete('/api/fronts/mfe-monitoring')
      .set('Authorization', `Bearer ${TOKEN}`)
      .expect(404);
  });
});
