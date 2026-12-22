'use client';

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

interface Mail {
  id: string;
  subject: string;
  status: string;
  sentAt: string | null;
  createdAt: string;
}

export default function EmailsPage() {
  const list = usePaginated<Mail>('/api/emails');
  return (
    <>
      <PageHeader title="Emails" description="Les derniers emails envoyés à votre adresse." />
      {list.error && <ErrorNote message={list.error} />}
      {list.loading && list.items.length === 0 ? (
        <Loading />
      ) : list.items.length === 0 ? (
        <EmptyState
          title="Aucun email"
          hint="Les messages envoyés par l’application apparaîtront ici."
        />
      ) : (
        <Table head={['Objet', 'Statut', 'Créé le', 'Envoyé le']}>
          {list.items.map((m) => (
            <tr key={m.id}>
              <td className="px-4 py-3 font-medium">{m.subject}</td>
              <td className="px-4 py-3">
                <StatusBadge status={m.status} />
              </td>
              <td className="px-4 py-3 text-slate-600">{formatDate(m.createdAt)}</td>
              <td className="px-4 py-3 text-slate-600">{formatDate(m.sentAt)}</td>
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
