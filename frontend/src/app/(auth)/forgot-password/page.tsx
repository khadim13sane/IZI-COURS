'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { AuthCard } from '@/components/AuthCard';
import { Button, ErrorNote, Field } from '@/components/ui';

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
      subtitle="Nous vous envoyons un code de réinitialisation."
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
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {error && <ErrorNote message={error} />}
        <Button type="submit" disabled={busy}>
          {busy ? 'Envoi…' : 'Envoyer le code'}
        </Button>
      </form>
    </AuthCard>
  );
}
