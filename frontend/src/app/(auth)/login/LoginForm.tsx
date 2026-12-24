'use client';

import { Suspense, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { AuthCard, Divider, GoogleButton } from '@/components/AuthCard';
import { Button, ErrorNote, Field } from '@/components/ui';

function safeNext(raw: string | null): string {
  return raw && raw.startsWith('/') && !raw.startsWith('//') ? raw : '/dashboard';
}

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { refresh } = useAuth();
  const next = safeNext(params.get('next'));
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
      router.replace(next);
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
      title="Connexion"
      subtitle="Content de vous revoir."
      footer={
        <>
          Pas encore de compte ?{' '}
          <Link href="/signup" className="font-medium text-indigo-700 underline">
            Créer un compte
          </Link>
        </>
      }
    >
      <GoogleButton next={next} />
      <Divider>ou</Divider>
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <Field
          label="Email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Field
          label="Mot de passe"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <ErrorNote message={error} />}
        {unverified && (
          <Link
            href={`/verify-email?email=${encodeURIComponent(email)}`}
            className="text-sm text-indigo-700 underline"
          >
            Vérifier mon adresse email
          </Link>
        )}
        <Button type="submit" disabled={busy}>
          {busy ? 'Connexion…' : 'Se connecter'}
        </Button>
        <Link href="/forgot-password" className="text-center text-sm text-slate-600 underline">
          Mot de passe oublié ?
        </Link>
      </form>
    </AuthCard>
  );
}

export default function LoginClient() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
