// Droit d'accès aux contenus réservés au Pass Daraji (corrigés des annales payantes).
// Même règle que l'assistant IA : Pass ACTIVE dont la période n'est pas échue, ou rôle
// ADMIN / SUPERADMIN. Toujours relu en base : ni le navigateur ni le jeton ne décident.
import 'server-only';
import { prisma } from '@/lib/server/prisma';

export async function hasPassOrAdmin(userId: string): Promise<boolean> {
  const pass = await prisma.subscription.findFirst({
    where: { userId, status: 'ACTIVE', currentPeriodEnd: { gt: new Date() } },
    select: { id: true },
  });
  if (pass) return true;
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { role: true } });
  return user?.role === 'ADMIN' || user?.role === 'SUPERADMIN';
}
