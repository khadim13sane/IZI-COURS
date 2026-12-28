'use client';

import { Suspense, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { api, ApiError, storeCsrfToken } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { AuthCard, AuthField, AuthSubmit, authLinkClass } from '@/components/AuthCard';
import { ErrorNote } from '@/components/ui';

function VerifyForm({ returnTo }: { returnTo: string }) {
  const params = useSearchParams();
  const { refresh } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState(params.get('email') ?? '');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await api<{ csrfToken?: string }>('/api/auth/verify-email', {
        method: 'POST',
        body: { email, code },
      });
      if (res.csrfToken) storeCsrfToken(res.csrfToken);
      await refresh();
      window.location.assign(returnTo);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.status === 429
            ? 'Trop de tentatives. Réessayez plus tard.'
            : 'Code invalide ou expiré.'
          : 'Erreur réseau.',
      );
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    try {
      await api('/api/auth/resend-verification', { method: 'POST', body: { email } });
      toast('Nouveau code envoyé si l’adresse existe.', 'success');
    } catch {
      toast('Impossible de renvoyer le code pour le moment.', 'error');
    }
  }

  return (
    <AuthCard
      title="Vérifie ton email"
      subtitle="Saisis le code reçu par email pour activer ton compte."
      footer={
        <Link href={`/login?next=${encodeURIComponent(returnTo)}`} className={authLinkClass}>
          Retour à la connexion
        </Link>
      }
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <AuthField
          label="Email"
          icon="mail"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <AuthField
          label="Code de vérification"
          icon="key"
          required
          inputMode="text"
          autoComplete="one-time-code"
          value={code}
          onChange={(e) => setCode(e.target.value.trim())}
        />
        {error && <ErrorNote message={error} />}
        <AuthSubmit busy={busy} busyLabel="Vérification…">
          Vérifier
        </AuthSubmit>
        <button
          type="button"
          onClick={resend}
          disabled={!email}
          className="min-h-12 w-full cursor-pointer rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F] disabled:cursor-not-allowed disabled:opacity-50"
        >
          Renvoyer le code
        </button>
      </form>
    </AuthCard>
  );
}

export default function VerifyEmailForm({ returnTo }: { returnTo: string }) {
  return (
    <Suspense fallback={null}>
      <VerifyForm returnTo={returnTo} />
    </Suspense>
  );
}
