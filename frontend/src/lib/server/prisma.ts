import { PrismaClient } from '@prisma/client';
import { PrismaNeon } from '@prisma/adapter-neon';
import { Pool, neonConfig } from '@neondatabase/serverless';
import ws from 'ws';

declare global {
  // `var` is required for `declare global` to attach to globalThis.

  var __prisma: PrismaClient | undefined;
}

/**
 * Sur Neon, on passe par le pilote serverless (WebSocket sur le port 443)
 * plutôt que par le protocole Postgres sur le port 5432 : ça fonctionne même
 * derrière un réseau qui filtre 5432, et ça supporte les transactions
 * interactives. Les autres hébergeurs Postgres gardent le moteur Prisma
 * classique. `PRISMA_NEON_ADAPTER=off` force le mode classique.
 * Les migrations (`prisma migrate`) passent toujours par DIRECT_URL / 5432.
 */
function createPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL ?? '';
  const useNeonAdapter = /\.neon\.tech\b/.test(url) && process.env.PRISMA_NEON_ADAPTER !== 'off';
  if (!useNeonAdapter) return new PrismaClient();

  neonConfig.webSocketConstructor = ws;
  const pool = new Pool({ connectionString: url });
  return new PrismaClient({ adapter: new PrismaNeon(pool) });
}

export const prisma: PrismaClient = global.__prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
  global.__prisma = prisma;
}
