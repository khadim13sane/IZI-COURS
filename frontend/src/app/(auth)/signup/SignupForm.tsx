'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { AuthCard, AuthField, AuthSubmit, AuthTabs, GoogleSection } from '@/components/AuthCard';
import { ErrorNote } from '@/components/ui';

const MESSAGES: Record<string, string> = {
  PASSWORD_BANNED: 'Ce mot de passe est trop courant.',
  PASSWORD_PWNED: 'Ce mot de passe a fuité. Choisissez-en un autre.',
  PASSWORD_TOO_SHORT: 'Mot de passe trop court (10 caractères minimum).',
  TOO_MANY_SIGNUP_ATTEMPTS: 'Trop de tentatives. Réessayez plus tard.',
  VALIDATION_FAILED: 'Vérifiez les champs saisis.',
};

export default function SignupForm({
  googleEnabled,
  returnTo,
}: {
  googleEnabled: boolean;
  returnTo: string;
}) {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await api('/api/auth/signup', {
        method: 'POST',
        body: { email, password, firstName, lastName },
      });
      router.push(
        `/verify-email?email=${encodeURIComponent(email)}&next=${encodeURIComponent(returnTo)}`,
      );
    } catch (err) {
      setError(err instanceof ApiError ? (MESSAGES[err.code] ?? err.message) : 'Erreur réseau.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard
      title="Créer un compte"
      subtitle="Commence gratuitement en 30 secondes."
      tabs={<AuthTabs active="signup" query={`next=${encodeURIComponent(returnTo)}`} />}
      footer="Un code de vérification te sera envoyé par email."
    >
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <AuthField
            label="Prénom"
            icon="user"
            required
            autoComplete="given-name"
            maxLength={80}
            placeholder="Fatou"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <AuthField
            label="Nom"
            icon="user"
            required
            autoComplete="family-name"
            maxLength={80}
            placeholder="Diop"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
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
        <AuthField
          label="Mot de passe"
          icon="lock"
          type="password"
          required
          autoComplete="new-password"
          hint="10 caractères minimum."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <ErrorNote message={error} />}
        <AuthSubmit busy={busy} busyLabel="Création…">
          Créer mon compte
        </AuthSubmit>
      </form>
      <GoogleSection enabled={googleEnabled} next={returnTo} />
    </AuthCard>
  );
}
