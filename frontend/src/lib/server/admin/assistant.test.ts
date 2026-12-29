import { prismaMock } from '@/test-utils/prisma-mock';
import { describe, expect, it } from 'vitest';
import { isAssistantEnabled, recordAssistantUse, usageDay } from './assistant';

describe('usageDay', () => {
  it('ramène l’instant au jour UTC à minuit', () => {
    expect(usageDay(new Date('2026-12-29T23:59:59Z')).toISOString()).toBe(
      '2026-12-29T00:00:00.000Z',
    );
  });
});

describe('isAssistantEnabled', () => {
  it('est activé par défaut', async () => {
    prismaMock.appSetting.findUnique.mockResolvedValue(null);
    expect(await isAssistantEnabled()).toBe(true);
  });
  it('est coupé seulement pour la valeur "false"', async () => {
    prismaMock.appSetting.findUnique.mockResolvedValue({ value: 'false' } as never);
    expect(await isAssistantEnabled()).toBe(false);
    prismaMock.appSetting.findUnique.mockResolvedValue({ value: 'true' } as never);
    expect(await isAssistantEnabled()).toBe(true);
  });
});

describe('recordAssistantUse', () => {
  it('incrémente le compteur du jour de l’élève', async () => {
    await recordAssistantUse('u1', new Date('2026-12-29T10:00:00Z'));
    expect(prismaMock.aiUsageDaily.upsert.mock.calls[0]![0]).toMatchObject({
      where: { userId_usageDate: { userId: 'u1', usageDate: new Date('2026-12-29T00:00:00Z') } },
    });
  });
});
