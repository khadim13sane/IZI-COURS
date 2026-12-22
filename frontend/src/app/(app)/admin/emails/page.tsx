'use client';

import { useState } from 'react';
import { formatDate } from '@/lib/format';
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

interface Job {
  id: string;
  to: string;
  subject: string;
  status: string;
  attempts: number;
  lastError: string | null;
  createdAt: string;
  sentAt: string | null;
}

export default function AdminEmailsPage() {
  const [status, setStatus] = useState('');
  const list = usePaginated<Job>('/api/admin/email-queue', status ? { status } : {});
  return (
    <>
      <PageHeader title="File d’emails" description="Emails récents envoyés par l’application." />
      <label className="mb-4 flex max-w-xs flex-col gap-1.5 text-sm font-medium text-slate-700">
        Statut
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"
        >
          <option value="">Tous</option>
          {['PENDING', 'SENT', 'FAILED', 'DEAD'].map((s) => (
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
        <EmptyState title="File vide" />
      ) : (
        <Table head={['Destinataire', 'Objet', 'Statut', 'Essais', 'Créé le', 'Erreur']}>
          {list.items.map((j) => (
            <tr key={j.id}>
              <td className="px-4 py-3">{j.to}</td>
              <td className="px-4 py-3 font-medium">{j.subject}</td>
              <td className="px-4 py-3">
                <StatusBadge status={j.status} />
              </td>
              <td className="px-4 py-3 text-slate-600">{j.attempts}</td>
              <td className="px-4 py-3 text-slate-600">{formatDate(j.createdAt)}</td>
              <td
                className="max-w-48 truncate px-4 py-3 text-xs text-red-600"
                title={j.lastError ?? ''}
              >
                {j.lastError ?? ''}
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
