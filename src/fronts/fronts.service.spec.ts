import { NotFoundException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { FrontsService } from './fronts.service.js';

const maintenant = new Date('2026-12-31T10:00:00.000Z');

function service(delegate: Record<string, unknown>) {
  return new FrontsService({ front: delegate } as never);
}

describe('FrontsService', () => {
  it('liste les fronts par nom, sans champ interne', async () => {
    const findMany = vi.fn().mockResolvedValue([
      {
        nom: 'mfe-monitoring',
        version: '0.1.0',
        entree: 'https://x/remoteEntry.json',
        misAJourLe: maintenant,
      },
    ]);

    const list = await service({ findMany }).list();

    expect(findMany).toHaveBeenCalledWith({ orderBy: { nom: 'asc' } });
    expect(list).toEqual([
      {
        nom: 'mfe-monitoring',
        version: '0.1.0',
        entree: 'https://x/remoteEntry.json',
        misAJourLe: maintenant.toISOString(),
      },
    ]);
  });

  it('signale la création quand le front n’existait pas', async () => {
    const dto = { version: '0.1.0', entree: 'https://x/remoteEntry.json' };
    const row = { ...dto, nom: 'mfe-monitoring', misAJourLe: maintenant };
    const delegate = {
      findUnique: vi.fn().mockResolvedValue(null),
      upsert: vi.fn().mockResolvedValue(row),
    };

    const result = await service(delegate).register('mfe-monitoring', dto);

    expect(result.created).toBe(true);
    expect(result.front.version).toBe('0.1.0');
  });

  it('signale la mise à jour quand le front existait', async () => {
    const dto = { version: '0.2.0', entree: 'https://x/remoteEntry.json' };
    const delegate = {
      findUnique: vi.fn().mockResolvedValue({ nom: 'mfe-monitoring' }),
      upsert: vi.fn().mockResolvedValue({
        ...dto,
        nom: 'mfe-monitoring',
        misAJourLe: maintenant,
      }),
    };

    const result = await service(delegate).register('mfe-monitoring', dto);

    expect(result.created).toBe(false);
  });

  it('lève 404 quand on retire un front inconnu', async () => {
    const deleteMany = vi.fn().mockResolvedValue({ count: 0 });

    await expect(
      service({ deleteMany }).remove('mfe-absent'),
    ).rejects.toBeInstanceOf(NotFoundException);
  });
});
