'use client';

import { useState } from 'react';
import { api } from '@/lib/api';
import { useToast } from '@/contexts/ToastContext';
import { formatDate } from '@/lib/format';
import { formatPrice } from '@/lib/utils';
import { PASS_FEATURES, PLANS, PLAN_IDS, type PlanId } from '@/lib/subscription-plans';
import { usePaginatedSubscriptions } from './useSubscriptions';
import { Button, Card, ErrorNote, Loading, PageHeader, StatusBadge, Table } from '@/components/ui';

export default function SubscriptionPage() {
  const { toast } = useToast();
  const { items, loading, error, reload } = usePaginatedSubscriptions();
  const [busy, setBusy] = useState<string | null>(null);
  const current = items.find((s) => s.status === 'ACTIVE' || s.status === 'PENDING');

  async function cancel() {
    setBusy('cancel');
    try {
      await api('/api/subscriptions', { method: 'PATCH', body: { action: 'cancel' } });
      toast('Souscription annulée.', 'success');
      await reload();
    } catch {
      toast('Annulation impossible.', 'error');
    } finally {
      setBusy(null);
    }
  }

  return (
    <>
      <PageHeader
        title="Pass Daradji"
        description="Les trois formules du Pass Daradji. Le paiement passe par Moneroo (Wave, Orange Money, carte)."
      />
      {error && <ErrorNote message={error} />}
      {loading ? (
        <Loading />
      ) : (
        <>
          {current && (
            <Card className="mb-6 border-indigo-200">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-slate-500">Pass actuel</p>
                  <p className="text-lg font-semibold">
                    {PLANS[current.plan as PlanId]?.label ?? current.plan}{' '}
                    <StatusBadge status={current.status} />
                  </p>
                  <p className="text-sm text-slate-600">
                    Période jusqu’au {formatDate(current.currentPeriodEnd)}
                  </p>
                </div>
                <Button variant="danger" onClick={cancel} disabled={busy !== null}>
                  Annuler
                </Button>
              </div>
            </Card>
          )}
          <div className="grid gap-4 md:grid-cols-3">
            {PLAN_IDS.map((id) => {
              const p = PLANS[id];
              return (
                <Card key={id} className="flex flex-col">
                  <h2 className="text-lg font-semibold">{p.label}</h2>
                  <p className="mt-1 text-2xl font-semibold">
                    {formatPrice(p.amountFcfa, 'FCFA')}
                    <span className="text-sm font-normal text-slate-500"> {p.periodLabel}</span>
                  </p>
                  <ul className="mt-4 flex-1 space-y-1.5 text-sm text-slate-600">
                    {PASS_FEATURES.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                  {/* Le paiement Moneroo arrive avec le checkout du Pass (tâche 12). */}
                  <Button className="mt-5" disabled title="Paiement bientôt disponible">
                    Payer
                  </Button>
                </Card>
              );
            })}
          </div>
          {items.length > 0 && (
            <>
              <h2 className="mb-3 mt-8 text-lg font-semibold">Historique</h2>
              <Table head={['Plan', 'Statut', 'Début', 'Fin']}>
                {items.map((s) => (
                  <tr key={s.id}>
                    <td className="px-4 py-3 font-medium">
                      {PLANS[s.plan as PlanId]?.label ?? s.plan}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={s.status} />
                    </td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(s.currentPeriodStart)}</td>
                    <td className="px-4 py-3 text-slate-600">{formatDate(s.currentPeriodEnd)}</td>
                  </tr>
                ))}
              </Table>
            </>
          )}
        </>
      )}
    </>
  );
}
