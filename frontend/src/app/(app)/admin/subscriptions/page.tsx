'use client';

import { useState } from 'react';
import { api } from '@/lib/api';
import { useToast } from '@/contexts/ToastContext';
import { formatDate, fullName } from '@/lib/format';
import { PLANS, type PlanId } from '@/lib/subscription-plans';
import { usePaginated } from '@/lib/usePaginated';
import {
  Button,
  EmptyState,
  ErrorNote,
  Loading,
  PageHeader,
  StatusBadge,
  Table,
} from '@/components/ui';

interface AdminSub {
  id: string;
  plan: string;
  status: string;
  currentPeriodEnd: string;
  createdAt: string;
  user: {
    id: string;
    email: string;
    firstName: string | null;
    lastName: string | null;
    name: string | null;
  };
}

export default function AdminSubscriptionsPage() {
  const { toast } = useToast();
  const [status, setStatus] = useState('');
  const list = usePaginated<AdminSub>('/api/admin/subscriptions', status ? { status } : {});

  async function update(id: string, next: 'ACTIVE' | 'CANCELED' | 'EXPIRED') {
    try {
      await api(`/api/admin/subscriptions/${id}`, { method: 'PATCH', body: { status: next } });
      toast('Souscription mise à jour.', 'success');
      await list.reload();
    } catch {
      toast('Action impossible.', 'error');
    }
  }

  return (
    <>
      <PageHeader
        title="Souscriptions"
        description="Activez une souscription après réception du paiement."
      />
      <label className="mb-4 flex max-w-xs flex-col gap-1.5 text-sm font-medium text-slate-700">
        Statut
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"
        >
          <option value="">Tous</option>
          <option value="PENDING">En attente</option>
          <option value="ACTIVE">Actives</option>
          <option value="CANCELED">Annulées</option>
          <option value="EXPIRED">Expirées</option>
        </select>
      </label>
      {list.error && <ErrorNote message={list.error} />}
      {list.loading && list.items.length === 0 ? (
        <Loading />
      ) : list.items.length === 0 ? (
        <EmptyState title="Aucune souscription" />
      ) : (
        <Table head={['Client', 'Plan', 'Statut', 'Fin de période', '']}>
          {list.items.map((s) => (
            <tr key={s.id}>
              <td className="px-4 py-3">
                <p className="font-medium">{fullName(s.user)}</p>
                <p className="text-xs text-slate-500">{s.user.email}</p>
              </td>
              <td className="px-4 py-3">{PLANS[s.plan as PlanId]?.label ?? s.plan}</td>
              <td className="px-4 py-3">
                <StatusBadge status={s.status} />
              </td>
              <td className="px-4 py-3 text-slate-600">{formatDate(s.currentPeriodEnd)}</td>
              <td className="space-x-2 px-4 py-3 text-right">
                {s.status === 'PENDING' && (
                  <Button onClick={() => update(s.id, 'ACTIVE')}>Activer</Button>
                )}
                {(s.status === 'PENDING' || s.status === 'ACTIVE') && (
                  <Button variant="secondary" onClick={() => update(s.id, 'CANCELED')}>
                    Annuler
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </Table>
      )}
      {list.hasMore && (
        <Button
          variant="secondary"
          className="mt-4"
          onClick={list.loadMore}
          disabled={list.loading}
        >
          Charger plus
        </Button>
      )}
    </>
  );
}
