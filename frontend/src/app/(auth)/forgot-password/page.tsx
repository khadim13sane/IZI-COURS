'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { AuthCard, AuthField, AuthSubmit, authLinkClass } from '@/components/AuthCard';
import { ErrorNote } from '@/components/ui';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await api('/api/auth/forgot-password', { method: 'POST', body: { email } });
      router.push(`/reset-password?email=${encodeURIComponent(email)}`);
    } catch (err) {
      setError(
        err instanceof ApiError && err.status === 429
          ? 'Trop de demandes. Réessayez plus tard.'
          : 'Erreur réseau.',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard
      title="Mot de passe oublié"
      subtitle="Indique ton email : on t'envoie un code de réinitialisation."
      footer={
        <Link href="/login" className={authLinkClass}>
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
          autoComplete="email"
          placeholder="fatou@exemple.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {error && <ErrorNote message={error} />}
        <AuthSubmit busy={busy} busyLabel="Envoi…">
          Envoyer le code
        </AuthSubmit>
      </form>
    </AuthCard>
  );
}
