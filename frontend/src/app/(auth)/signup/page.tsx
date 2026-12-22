'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { AuthCard, Divider, GoogleButton } from '@/components/AuthCard';
import { Button, ErrorNote, Field } from '@/components/ui';

const MESSAGES: Record<string, string> = {
  PASSWORD_BANNED: 'Ce mot de passe est trop courant.',
  PASSWORD_PWNED: 'Ce mot de passe a fuité. Choisissez-en un autre.',
  PASSWORD_TOO_SHORT: 'Mot de passe trop court (10 caractères minimum).',
  TOO_MANY_SIGNUP_ATTEMPTS: 'Trop de tentatives. Réessayez plus tard.',
  VALIDATION_FAILED: 'Vérifiez les champs saisis.',
};

export default function SignupPage() {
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
      router.push(`/verify-email?email=${encodeURIComponent(email)}`);
    } catch (err) {
      setError(err instanceof ApiError ? (MESSAGES[err.code] ?? err.message) : 'Erreur réseau.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthCard
      title="Créer un compte"
      subtitle="Un code de vérification sera envoyé par email."
      footer={
        <>
          Déjà inscrit ?{' '}
          <Link href="/login" className="font-medium text-indigo-700 underline">
            Se connecter
          </Link>
        </>
      }
    >
      <GoogleButton />
      <Divider>ou</Divider>
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Prénom"
            required
            autoComplete="given-name"
            maxLength={80}
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <Field
            label="Nom"
            required
            autoComplete="family-name"
            maxLength={80}
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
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
          autoComplete="new-password"
          hint="10 caractères minimum."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <ErrorNote message={error} />}
        <Button type="submit" disabled={busy}>
          {busy ? 'Création…' : 'Créer mon compte'}
        </Button>
      </form>
    </AuthCard>
  );
}
