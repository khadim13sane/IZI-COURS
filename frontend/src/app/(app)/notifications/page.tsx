'use client';

import { useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { useToast } from '@/contexts/ToastContext';
import { formatDate } from '@/lib/format';
import { usePaginated } from '@/lib/usePaginated';
import { Badge, Button, Card, EmptyState, ErrorNote, Loading, PageHeader } from '@/components/ui';

interface Notif {
  id: string;
  type: string;
  title: string;
  body: string;
  readAt: string | null;
  createdAt: string;
}
type Prefs = Record<string, { email?: boolean; inApp?: boolean }>;

const PREF_TYPES: { key: string; label: string }[] = [
  { key: 'WELCOME', label: 'Bienvenue' },
  { key: 'PAYMENT_RECEIVED', label: 'Paiement reçu' },
];

export default function NotificationsPage() {
  const { toast } = useToast();
  const [onlyUnread, setOnlyUnread] = useState(false);
  const list = usePaginated<Notif>('/api/notifications', onlyUnread ? { unread: 'true' } : {});
  const [prefs, setPrefs] = useState<Prefs>({});

  useEffect(() => {
    api<{ prefs: Prefs }>('/api/notifications/prefs')
      .then((r) => setPrefs(r.prefs))
      .catch(() => {});
  }, []);

  async function markRead(ids: string[] | 'all') {
    try {
      await api('/api/notifications', { method: 'PATCH', body: { ids } });
      await list.reload();
    } catch {
      toast('Action impossible pour le moment.', 'error');
    }
  }

  async function togglePref(type: string, channel: 'email' | 'inApp', value: boolean) {
    const next = { ...prefs, [type]: { ...prefs[type], [channel]: value } };
    setPrefs(next);
    try {
      await api('/api/notifications/prefs', {
        method: 'PATCH',
        body: { prefs: { [type]: next[type] } },
      });
    } catch {
      toast('Préférence non enregistrée.', 'error');
    }
  }

  return (
    <>
      <PageHeader
        title="Notifications"
        description="Vos alertes récentes et vos préférences."
        action={
          <Button variant="secondary" onClick={() => markRead('all')}>
            Tout marquer comme lu
          </Button>
        }
      />
      <label className="mb-4 flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={onlyUnread}
          onChange={(e) => setOnlyUnread(e.target.checked)}
          className="size-4"
        />
        Non lues seulement
      </label>
      {list.error && <ErrorNote message={list.error} />}
      {list.loading && list.items.length === 0 ? (
        <Loading />
      ) : list.items.length === 0 ? (
        <EmptyState
          title="Aucune notification"
          hint="Elles apparaîtront ici dès qu’il y a du nouveau."
        />
      ) : (
        <ul className="flex flex-col gap-2">
          {list.items.map((n) => (
            <li key={n.id}>
              <Card className={n.readAt ? 'opacity-70' : 'border-indigo-200'}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900">{n.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{n.body}</p>
                    <p className="mt-2 text-xs text-slate-400">{formatDate(n.createdAt)}</p>
                  </div>
                  {n.readAt ? (
                    <Badge>Lue</Badge>
                  ) : (
                    <Button variant="secondary" onClick={() => markRead([n.id])}>
                      Marquer lue
                    </Button>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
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

      <Card className="mt-8">
        <h2 className="text-lg font-semibold">Préférences</h2>
        <table className="mt-3 w-full text-sm">
          <thead className="text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="py-2 font-medium">Événement</th>
              <th className="font-medium">Dans l’app</th>
              <th className="font-medium">Email</th>
            </tr>
          </thead>
          <tbody>
            {PREF_TYPES.map((t) => (
              <tr key={t.key} className="border-t border-slate-100">
                <td className="py-3">{t.label}</td>
                {(['inApp', 'email'] as const).map((c) => (
                  <td key={c}>
                    <input
                      type="checkbox"
                      aria-label={`${t.label} — ${c}`}
                      className="size-4"
                      checked={prefs[t.key]?.[c] ?? true}
                      onChange={(e) => togglePref(t.key, c, e.target.checked)}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}
