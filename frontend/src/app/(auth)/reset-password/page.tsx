'use client';

import { Suspense, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { useToast } from '@/contexts/ToastContext';
import { AuthCard, AuthField, AuthSubmit, authLinkClass } from '@/components/AuthCard';
import { ErrorNote } from '@/components/ui';

function ResetForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { toast } = useToast();
  const [email, setEmail] = useState(params.get('email') ?? '');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await api('/api/auth/reset-password', { method: 'POST', body: { email, code, newPassword } });
      toast('Mot de passe mis à jour. Connectez-vous.', 'success');
      router.replace('/login');
    } catch (err) {
      const map: Record<string, string> = {
        PASSWORD_BANNED: 'Ce mot de passe est trop courant.',
        PASSWORD_PWNED: 'Ce mot de passe a fuité. Choisissez-en un autre.',
        PASSWORD_TOO_SHORT: 'Mot de passe trop court.',
      };
      setError(
        err instanceof ApiError ? (map[err.code] ?? 'Code invalide ou expiré.') : 'Erreur réseau.',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard
      title="Nouveau mot de passe"
      subtitle="Saisis le code reçu par email et choisis un nouveau mot de passe."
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
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <AuthField
          label="Code"
          icon="key"
          required
          autoComplete="one-time-code"
          value={code}
          onChange={(e) => setCode(e.target.value.trim())}
        />
        <AuthField
          label="Nouveau mot de passe"
          icon="lock"
          type="password"
          required
          autoComplete="new-password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        {error && <ErrorNote message={error} />}
        <AuthSubmit busy={busy} busyLabel="Enregistrement…">
          Réinitialiser
        </AuthSubmit>
      </form>
    </AuthCard>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetForm />
    </Suspense>
  );
}
