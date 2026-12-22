'use client';

import { useState } from 'react';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { formatDate } from '@/lib/format';
import { usePaginated } from '@/lib/usePaginated';
import {
  Badge,
  Button,
  EmptyState,
  ErrorNote,
  Field,
  Loading,
  PageHeader,
  StatusBadge,
  Table,
} from '@/components/ui';

interface AdminUser {
  id: string;
  email: string;
  firstName: string | null;
  lastName: string | null;
  name: string | null;
  role: string;
  status: string;
  emailVerifiedAt: string | null;
  createdAt: string;
}

export default function AdminUsersPage() {
  const { user: me } = useAuth();
  const { toast } = useToast();
  const [q, setQ] = useState('');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('');
  const params: Record<string, string> = {};
  if (query) params.q = query;
  if (status) params.status = status;
  const list = usePaginated<AdminUser>('/api/admin/users', params);

  async function setUserStatus(u: AdminUser, next: 'ACTIVE' | 'SUSPENDED') {
    try {
      await api(`/api/admin/users/${u.id}/status`, { method: 'PATCH', body: { status: next } });
      toast(next === 'SUSPENDED' ? 'Utilisateur suspendu.' : 'Utilisateur rétabli.', 'success');
      await list.reload();
    } catch (err) {
      toast(
        err instanceof ApiError && err.status === 403
          ? 'Droits insuffisants (SUPERADMIN requis).'
          : 'Action impossible.',
        'error',
      );
    }
  }

  return (
    <>
      <PageHeader
        title="Utilisateurs"
        description="Prénom, nom, rôle et statut de chaque compte."
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setQuery(q.trim());
        }}
        className="mb-4 flex flex-wrap items-end gap-3"
      >
        <div className="min-w-56 flex-1">
          <Field
            label="Rechercher (nom, prénom, email)"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-slate-700">
          Statut
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm"
          >
            <option value="">Tous</option>
            <option value="ACTIVE">Actifs</option>
            <option value="SUSPENDED">Suspendus</option>
          </select>
        </label>
        <Button type="submit">Rechercher</Button>
      </form>
      {list.error && <ErrorNote message={list.error} />}
      {list.loading && list.items.length === 0 ? (
        <Loading />
      ) : list.items.length === 0 ? (
        <EmptyState title="Aucun utilisateur" />
      ) : (
        <Table head={['Prénom', 'Nom', 'Email', 'Rôle', 'Statut', 'Inscrit le', '']}>
          {list.items.map((u) => (
            <tr key={u.id}>
              <td className="px-4 py-3 font-medium">{u.firstName ?? '—'}</td>
              <td className="px-4 py-3 font-medium">
                {u.lastName ?? (u.firstName ? '—' : (u.name ?? '—'))}
              </td>
              <td className="px-4 py-3 text-slate-600">
                {u.email}
                {!u.emailVerifiedAt && (
                  <span className="ml-2">
                    <Badge tone="amber">non vérifié</Badge>
                  </span>
                )}
              </td>
              <td className="px-4 py-3">
                <Badge tone="indigo">{u.role}</Badge>
              </td>
              <td className="px-4 py-3">
                <StatusBadge status={u.status} />
              </td>
              <td className="px-4 py-3 text-slate-600">{formatDate(u.createdAt)}</td>
              <td className="px-4 py-3 text-right">
                {u.id !== me?.id &&
                  (u.status === 'ACTIVE' ? (
                    <Button variant="secondary" onClick={() => setUserStatus(u, 'SUSPENDED')}>
                      Suspendre
                    </Button>
                  ) : (
                    <Button variant="secondary" onClick={() => setUserStatus(u, 'ACTIVE')}>
                      Rétablir
                    </Button>
                  ))}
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
