'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import {
  AuthCard,
  AuthField,
  AuthSubmit,
  AuthTabs,
  GoogleSection,
  authLinkClass,
} from '@/components/AuthCard';
import { ErrorNote } from '@/components/ui';

type Props = { googleEnabled: boolean; returnTo: string };

function LoginForm({ googleEnabled, returnTo }: Props) {
  const { refresh } = useAuth();
  const nextQuery = `next=${encodeURIComponent(returnTo)}`;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [unverified, setUnverified] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setUnverified(false);
    setBusy(true);
    try {
      await api('/api/auth/login', { method: 'POST', body: { email, password } });
      await refresh();
      // Full navigation: returnTo is usually a Daraji page, not an izikit route.
      window.location.assign(returnTo);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.code === 'EMAIL_NOT_VERIFIED') setUnverified(true);
        setError(
          err.code === 'ACCOUNT_SUSPENDED'
            ? 'Ce compte est suspendu. Contactez le support.'
            : err.status === 423 || err.status === 429
              ? 'Trop de tentatives. Réessayez dans quelques minutes.'
              : err.code === 'EMAIL_NOT_VERIFIED'
                ? 'Adresse email non vérifiée.'
                : 'Email ou mot de passe incorrect.',
        );
      } else {
        setError('Erreur réseau. Réessayez.');
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard
      title="Bon retour"
      subtitle="Connecte-toi pour continuer."
      tabs={<AuthTabs active="login" query={nextQuery} />}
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
        <AuthField
          label="Mot de passe"
          icon="lock"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aside={
            <div className="flex justify-end">
              <Link href="/forgot-password" className={`text-sm ${authLinkClass}`}>
                Mot de passe oublié ?
              </Link>
            </div>
          }
        />
        {error && <ErrorNote message={error} />}
        {unverified && (
          <Link
            href={`/verify-email?email=${encodeURIComponent(email)}&${nextQuery}`}
            className={`text-sm ${authLinkClass}`}
          >
            Vérifier mon adresse email
          </Link>
        )}
        <AuthSubmit busy={busy} busyLabel="Connexion…">
          Se connecter
        </AuthSubmit>
      </form>
      <GoogleSection enabled={googleEnabled} next={returnTo} />
    </AuthCard>
  );
}

export default function LoginClient(props: Props) {
  return <LoginForm {...props} />;
}
