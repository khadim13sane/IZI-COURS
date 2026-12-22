'use client';

import { useState } from 'react';
import { formatDate } from '@/lib/format';
import { formatPrice } from '@/lib/utils';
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

interface AdminOrder {
  id: string;
  amount: number;
  currency: string;
  status: string;
  customerEmail: string | null;
  paymentMethod: string | null;
  createdAt: string;
  paidAt: string | null;
}

export default function AdminOrdersPage() {
  const [status, setStatus] = useState('');
  const list = usePaginated<AdminOrder>('/api/admin/orders', status ? { status } : {});
  return (
    <>
      <PageHeader title="Commandes" description="Paiements reçus et en attente." />
      <label className="mb-4 flex max-w-xs flex-col gap-1.5 text-sm font-medium text-slate-700">
        Statut
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"
        >
          <option value="">Tous</option>
          {['PENDING', 'PAID', 'EXPIRED', 'FAILED', 'REFUNDED'].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      {list.error && <ErrorNote message={list.error} />}
      {list.loading && list.items.length === 0 ? (
        <Loading />
      ) : list.items.length === 0 ? (
        <EmptyState title="Aucune commande" />
      ) : (
        <Table head={['Client', 'Montant', 'Statut', 'Moyen', 'Créée le', 'Payée le']}>
          {list.items.map((o) => (
            <tr key={o.id}>
              <td className="px-4 py-3">{o.customerEmail ?? '—'}</td>
              <td className="px-4 py-3 font-medium">
                {formatPrice(o.amount, o.currency === 'XOF' ? 'FCFA' : o.currency)}
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={o.status} />
              </td>
              <td className="px-4 py-3 text-slate-600">{o.paymentMethod ?? '—'}</td>
              <td className="px-4 py-3 text-slate-600">{formatDate(o.createdAt)}</td>
              <td className="px-4 py-3 text-slate-600">{formatDate(o.paidAt)}</td>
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
