'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { fullName } from '@/lib/format';
import { PLANS, type PlanId } from '@/lib/subscription-plans';
import { Badge, Card, PageHeader } from '@/components/ui';

interface Sub {
  id: string;
  plan: PlanId;
  status: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [unread, setUnread] = useState<number | null>(null);
  const [sub, setSub] = useState<Sub | null | undefined>(undefined);

  useEffect(() => {
    api<{ count: number }>('/api/notifications/count')
      .then((r) => setUnread(r.count))
      .catch(() => setUnread(0));
    api<{ items: Sub[] }>('/api/subscriptions')
      .then((r) =>
        setSub(r.items.find((s) => s.status === 'ACTIVE' || s.status === 'PENDING') ?? null),
      )
      .catch(() => setSub(null));
  }, []);

  if (!user) return null;
  const tiles = [
    {
      href: '/notifications',
      title: 'Notifications',
      value: unread === null ? '…' : `${unread} non lue${unread > 1 ? 's' : ''}`,
    },
    { href: '/uploads', title: 'Fichiers', value: 'Téléverser et retrouver' },
    { href: '/emails', title: 'Emails', value: 'Derniers messages reçus' },
    {
      href: '/subscription',
      title: 'Souscription',
      value: sub === undefined ? '…' : sub ? `${PLANS[sub.plan]?.label ?? sub.plan}` : 'Aucune',
    },
  ];

  return (
    <>
      <PageHeader
        title={`Bonjour ${user.firstName ?? fullName(user)}`}
        description="Voici l’essentiel de votre compte."
      />
      {!user.emailVerifiedAt && (
        <p className="mb-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">
          Votre email n’est pas vérifié.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {tiles.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="rounded-xl focus-visible:outline-2 focus-visible:outline-indigo-600"
          >
            <Card className="h-full transition-colors hover:border-indigo-300">
              <p className="text-sm font-medium text-slate-500">{t.title}</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">{t.value}</p>
            </Card>
          </Link>
        ))}
      </div>
      {sub?.status === 'PENDING' && (
        <div className="mt-4">
          <Badge tone="amber">Souscription en attente de paiement</Badge>
        </div>
      )}
    </>
  );
}
