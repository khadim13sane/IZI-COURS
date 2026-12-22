'use client';

import { Suspense, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { api, ApiError, storeCsrfToken } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { AuthCard } from '@/components/AuthCard';
import { Button, ErrorNote, Field } from '@/components/ui';

function VerifyForm() {
  const router = useRouter();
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
      router.replace('/dashboard');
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
      title="Vérifiez votre email"
      subtitle="Saisissez le code reçu par email."
      footer={
        <Link href="/login" className="underline">
          Retour à la connexion
        </Link>
      }
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <Field
          label="Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Field
          label="Code de vérification"
          required
          inputMode="text"
          autoComplete="one-time-code"
          value={code}
          onChange={(e) => setCode(e.target.value.trim())}
        />
        {error && <ErrorNote message={error} />}
        <Button type="submit" disabled={busy}>
          {busy ? 'Vérification…' : 'Vérifier'}
        </Button>
        <Button type="button" variant="secondary" onClick={resend} disabled={!email}>
          Renvoyer le code
        </Button>
      </form>
    </AuthCard>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyForm />
    </Suspense>
  );
}
