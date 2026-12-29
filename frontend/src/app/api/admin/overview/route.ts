// GET /api/admin/overview — Vue d'ensemble de l'administration (lecture seule).
// Période : ?period=7d|30d|90d|12m (30d par défaut). Les revenus suivent les mêmes règles que
// l'onglet Paiements (PAID_WHERE, commission de 5 %). Aucune référence du prestataire ne sort d'ici.
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/server/middleware';
import { prisma } from '@/lib/server/prisma';
import { enforceAdminRateLimit } from '@/lib/server/middleware/rate-limit-by-userid';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';
import { PAID_WHERE, revenueFrom } from '@/lib/server/admin/payments';
import { usageDay } from '@/lib/server/admin/assistant';
import {
  bucketKey,
  buildBuckets,
  conversionRate,
  fillSeries,
  kpiSince,
  parsePeriod,
  periodStart,
  whoOf,
} from '@/lib/server/admin/overview';

const WHO = { name: true, firstName: true, lastName: true, email: true } as const;

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAdmin('ADMIN');
    if (auth instanceof NextResponse) return auth;
    const limited = await enforceAdminRateLimit(auth.admin.id);
    if (limited) return limited;

    const now = new Date();
    const period = parsePeriod(req.nextUrl.searchParams.get('period'));
    const since = periodStart(period, now); // début des graphiques (seaux calendaires)
    const from = kpiSince(period, now); // début des chiffres clés (même fenêtre que l'onglet Paiements)
    const buckets = buildBuckets(period, now);
    const students = { role: 'USER' } as const;

    // Les séries sont regroupées ici plutôt qu'en SQL : elles réutilisent PAID_WHERE
    // tel quel. Acceptable tant que la période ne compte pas des dizaines de milliers de lignes.
    const [
      studentsCount,
      activeRows,
      signups,
      paid,
      payers,
      questions,
      openReports,
      paidInPeriod,
      signupsInPeriod,
      byClass,
      bySeries,
      recentPayments,
      recentSignups,
      recentReports,
    ] = await Promise.all([
      prisma.user.count({ where: students }),
      prisma.subscription.findMany({
        where: { status: 'ACTIVE', currentPeriodEnd: { gt: now }, user: students },
        distinct: ['userId'],
        select: { userId: true },
      }),
      prisma.user.count({ where: { ...students, createdAt: { gte: from } } }),
      prisma.subscription.aggregate({
        where: { ...PAID_WHERE, createdAt: { gte: from } },
        _sum: { amountFcfa: true },
      }),
      prisma.subscription.findMany({
        where: { ...PAID_WHERE, user: students },
        distinct: ['userId'],
        select: { userId: true },
      }),
      prisma.aiUsageDaily.aggregate({
        where: { usageDate: usageDay(now) },
        _sum: { messageCount: true },
      }),
      prisma.contentReport.count({ where: { status: 'NEW' } }),
      prisma.subscription.findMany({
        where: { ...PAID_WHERE, createdAt: { gte: since } },
        select: { createdAt: true, amountFcfa: true },
      }),
      prisma.user.findMany({
        where: { ...students, createdAt: { gte: since } },
        select: { createdAt: true },
      }),
      prisma.studentProfile.groupBy({
        by: ['classId'],
        where: { kind: 'student' },
        _count: { _all: true },
      }),
      prisma.studentProfile.groupBy({
        by: ['seriesLabel'],
        where: { kind: 'student', classId: 'terminale' },
        _count: { _all: true },
      }),
      prisma.subscription.findMany({
        where: PAID_WHERE,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 5,
        select: {
          id: true,
          amountFcfa: true,
          provider: true,
          createdAt: true,
          user: { select: WHO },
        },
      }),
      prisma.user.findMany({
        where: students,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 5,
        select: {
          id: true,
          ...WHO,
          createdAt: true,
          studentProfile: { select: { classId: true } },
        },
      }),
      prisma.contentReport.findMany({
        where: { status: { not: 'FIXED' } },
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 5,
        select: { id: true, targetLabel: true, kind: true, status: true, createdAt: true },
      }),
    ]);

    const body = {
      period,
      kpis: {
        students: studentsCount,
        activePasses: activeRows.length,
        signups,
        revenue: revenueFrom(paid._sum.amountFcfa ?? 0),
        conversionPercent: conversionRate(payers.length, studentsCount),
        questionsToday: questions._sum.messageCount ?? 0,
        openReports,
      },
      revenueSeries: fillSeries(
        buckets,
        paidInPeriod.map((s) => ({ key: bucketKey(period, s.createdAt), value: s.amountFcfa })),
      ),
      signupSeries: fillSeries(
        buckets,
        signupsInPeriod.map((u) => ({ key: bucketKey(period, u.createdAt), value: 1 })),
      ),
      byClass: byClass.map((r) => ({ classId: r.classId, count: r._count._all })),
      terminaleBySeries: bySeries.map((r) => ({ series: r.seriesLabel, count: r._count._all })),
      recentPayments: recentPayments.map((s) => ({
        id: s.id,
        who: whoOf(s.user),
        amountFcfa: s.amountFcfa,
        provider: s.provider,
        createdAt: s.createdAt,
      })),
      recentSignups: recentSignups.map((u) => ({
        id: u.id,
        who: whoOf(u),
        classId: u.studentProfile?.classId ?? null,
        createdAt: u.createdAt,
      })),
      recentReports: recentReports.map((r) => ({
        id: r.id,
        targetLabel: r.targetLabel,
        kind: r.kind,
        status: r.status,
        createdAt: r.createdAt,
      })),
    };
    return NextResponse.json(body, { headers: { 'x-request-id': ctx.requestId } });
  });
}
