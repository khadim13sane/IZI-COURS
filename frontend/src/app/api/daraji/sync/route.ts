// GET / PUT /api/daraji/sync — progrès de l'élève connecté (profil, leçons,
// TD, dissertations). Le client Daraji fusionne d'abord le local et le cloud
// (GET), puis renvoie le résultat (PUT) : le serveur enregistre ce qu'il reçoit,
// sauf l'XP qui ne baisse jamais (max du stocké et de l'envoyé).
export const runtime = 'nodejs';

import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import type { Prisma } from '@prisma/client';
import { requireAuth } from '@/lib/server/middleware';
import { verifyCsrf } from '@/lib/server/auth';
import { prisma } from '@/lib/server/prisma';
import { makeRequestContext, withRequestContext } from '@/lib/server/observability/request-context';

const NO_STORE = { 'Cache-Control': 'no-store' };
const DRAFT_MAX_CHARS = 4000;
const TD_DRAFTS_MAX_BYTES = 64 * 1024;

const id = z.string().min(1).max(200);

type DraftValue = string | Record<string, string | number | boolean>;

/** Un brouillon d'exercice : texte (chaîne seule, ancien format) ou objet { text, onPaper, photoName }. */
function trimDraft(value: unknown, maxChars: number): DraftValue | null {
  if (typeof value === 'string') return value.slice(0, maxChars);
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const out: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    if (typeof v === 'string') out[k] = v.slice(0, k === 'text' ? maxChars : 200);
    else if (typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v))) out[k] = v;
  }
  return out;
}

/**
 * Brouillons d'un TD ramenés à une taille raisonnable au lieu de refuser toute la
 * synchronisation (un seul brouillon trop long bloquait tous les progrès de l'élève).
 * Chaque texte est coupé à DRAFT_MAX_CHARS ; si le TD dépasse encore la limite, les
 * textes des derniers exercices sont vidés, mais « rédigé sur papier » et la photo restent.
 */
function trimTdDrafts(drafts: Record<string, unknown>): Record<string, DraftValue> {
  const entries = Object.entries(drafts)
    .slice(0, 500)
    .map(([k, v]) => [k.slice(0, 50), trimDraft(v, DRAFT_MAX_CHARS)] as const)
    .filter((e): e is readonly [string, DraftValue] => e[1] !== null);
  const out: Record<string, DraftValue> = {};
  let bytes = 2;
  for (const [k, v] of entries) {
    let value = v;
    let size = Buffer.byteLength(JSON.stringify({ [k]: value })) - 1;
    if (bytes + size > TD_DRAFTS_MAX_BYTES) {
      value =
        typeof value === 'string'
          ? ''
          : { ...value, ...(typeof value.text === 'string' ? { text: '' } : {}) };
      size = Buffer.byteLength(JSON.stringify({ [k]: value })) - 1;
      if (bytes + size > TD_DRAFTS_MAX_BYTES) break;
    }
    out[k] = value;
    bytes += size;
  }
  return out;
}
const text = z.string().max(200).optional().default('');

const Profile = z.object({
  firstName: z.string().max(100).optional().default(''),
  lastName: z.string().max(100).optional().default(''),
  school: text,
  classId: z.string().max(50).optional().default('3eme'),
  seriesId: text,
  seriesLabel: z.string().max(100).optional().default('3ème'),
  examGoal: text,
  xp: z.number().int().min(0).max(10_000_000).optional().default(0),
  dataSaver: z.boolean().optional().default(false),
  kind: z.enum(['student', 'teacher']).optional(),
});

const Lesson = z.object({
  lessonId: id,
  completed: z.boolean().default(false),
  isFavorite: z.boolean().default(false),
  bestQuizScore: z.number().int().min(0).nullable().default(null),
  bestQuizTotal: z.number().int().min(0).nullable().default(null),
});

const Td = z.object({
  tdId: id,
  completedExercises: z.array(z.number().int()).max(500).default([]),
  drafts: z.record(z.string(), z.unknown()).default({}).transform(trimTdDrafts),
});

const Dissertation = z.object({
  annaleId: id,
  unlocked: z.boolean().default(false),
  draft: z
    .string()
    .default('')
    .transform((s) => s.slice(0, DRAFT_MAX_CHARS)),
  onPaper: z.boolean().default(false),
});

const Body = z.object({
  profile: Profile.nullable().optional(),
  lessons: z.array(Lesson).max(2000).default([]),
  td: z.array(Td).max(500).default([]),
  dissertations: z.array(Dissertation).max(200).default([]),
});

export async function GET(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const auth = await requireAuth(req.headers.get('authorization'));
    if (auth instanceof NextResponse) return auth;
    const userId = auth.user.sub;

    const [user, profile, lessons, td, dissertations] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: { firstName: true, lastName: true },
      }),
      prisma.studentProfile.findUnique({ where: { userId } }),
      prisma.lessonProgress.findMany({ where: { userId } }),
      prisma.tdProgress.findMany({ where: { userId } }),
      prisma.dissertationProgress.findMany({ where: { userId } }),
    ]);

    return NextResponse.json(
      {
        profile: profile
          ? {
              firstName: user?.firstName ?? '',
              lastName: user?.lastName ?? '',
              school: profile.school ?? '',
              classId: profile.classId,
              seriesId: profile.seriesId ?? '',
              seriesLabel: profile.seriesLabel,
              examGoal: profile.examGoal ?? '',
              xp: profile.xp,
              dataSaver: profile.dataSaver,
              kind: profile.kind,
            }
          : null,
        lessons: lessons.map((l) => ({
          lessonId: l.lessonId,
          completed: l.completed,
          isFavorite: l.isFavorite,
          bestQuizScore: l.bestQuizScore,
          bestQuizTotal: l.bestQuizTotal,
        })),
        td: td.map((t) => ({
          tdId: t.tdId,
          completedExercises: t.completedExercises,
          drafts: t.drafts,
        })),
        dissertations: dissertations.map((d) => ({
          annaleId: d.annaleId,
          unlocked: d.unlocked,
          draft: d.draft,
          onPaper: d.onPaper,
        })),
      },
      { headers: NO_STORE },
    );
  });
}

export async function PUT(req: NextRequest): Promise<NextResponse> {
  const ctx = makeRequestContext(req.headers);
  return withRequestContext(ctx, async () => {
    const csrfFail = verifyCsrf(req);
    if (csrfFail) return csrfFail;

    const auth = await requireAuth(req.headers.get('authorization'));
    if (auth instanceof NextResponse) return auth;
    const userId = auth.user.sub;

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'VALIDATION_FAILED', message: 'Invalid request body' },
        { status: 400 },
      );
    }
    const { profile, lessons, td, dissertations } = parsed.data;

    const ops: Prisma.PrismaPromise<unknown>[] = [];

    if (profile) {
      const names: { firstName?: string; lastName?: string } = {};
      if (profile.firstName.trim()) names.firstName = profile.firstName.trim();
      if (profile.lastName.trim()) names.lastName = profile.lastName.trim();
      if (names.firstName || names.lastName) {
        ops.push(prisma.user.update({ where: { id: userId }, data: names }));
      }

      const stored = await prisma.studentProfile.findUnique({
        where: { userId },
        select: { xp: true, kind: true },
      });
      const fields = {
        school: profile.school || null,
        classId: profile.classId || '3eme',
        seriesId: profile.seriesId || null,
        seriesLabel: profile.seriesLabel || '3ème',
        examGoal: profile.examGoal || null,
        xp: Math.max(profile.xp, stored?.xp ?? 0),
        dataSaver: profile.dataSaver,
        ...(profile.kind ? { kind: profile.kind } : {}),
      };
      // La classe enregistrée fait foi : un élève ne la change pas par la synchro.
      // Seuls les administrateurs et les comptes enseignants gardent la main dessus.
      const withoutClass: Partial<typeof fields> = { ...fields };
      delete withoutClass.classId;
      delete withoutClass.seriesId;
      delete withoutClass.seriesLabel;
      const account = await prisma.user.findUnique({
        where: { id: userId },
        select: { role: true },
      });
      const mayChangeClass =
        account?.role === 'ADMIN' || account?.role === 'SUPERADMIN' || stored?.kind === 'teacher';
      ops.push(
        prisma.studentProfile.upsert({
          where: { userId },
          create: { userId, ...fields },
          update: mayChangeClass ? fields : withoutClass,
        }),
      );
    }

    for (const { lessonId, ...data } of lessons) {
      ops.push(
        prisma.lessonProgress.upsert({
          where: { userId_lessonId: { userId, lessonId } },
          create: { userId, lessonId, ...data },
          update: data,
        }),
      );
    }

    for (const { tdId, completedExercises, drafts } of td) {
      const data = { completedExercises, drafts: drafts as Prisma.InputJsonValue };
      ops.push(
        prisma.tdProgress.upsert({
          where: { userId_tdId: { userId, tdId } },
          create: { userId, tdId, ...data },
          update: data,
        }),
      );
    }

    for (const { annaleId, ...data } of dissertations) {
      ops.push(
        prisma.dissertationProgress.upsert({
          where: { userId_annaleId: { userId, annaleId } },
          create: { userId, annaleId, ...data },
          update: data,
        }),
      );
    }

    if (ops.length > 0) await prisma.$transaction(ops);
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  });
}
