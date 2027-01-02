'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import {
  AuthCard,
  AuthField,
  AuthSelect,
  AuthSubmit,
  AuthTabs,
  GoogleSection,
} from '@/components/AuthCard';
import { SIGNUP_CLASS_CHOICES, seriesOf } from '@/lib/server/daraji/class-options';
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
  const [classId, setClassId] = useState('');
  const [seriesId, setSeriesId] = useState('');
  const series = seriesOf(classId);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await api('/api/auth/signup', {
        method: 'POST',
        body: { email, password, firstName, lastName, classId, seriesId: seriesId || undefined },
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
        <AuthSelect
          label="Ta classe"
          required
          value={classId}
          hint="Elle détermine les cours, exercices et annales auxquels ton compte donne accès."
          onChange={(e) => {
            setClassId(e.target.value);
            setSeriesId('');
          }}
        >
          <option value="" disabled>
            Choisis ta classe
          </option>
          {SIGNUP_CLASS_CHOICES.map((c) => (
            <option key={c.classId} value={c.classId}>
              {c.label}
            </option>
          ))}
        </AuthSelect>
        {series.length > 0 && (
          <AuthSelect
            label="Ta série"
            required={classId === 'terminale'}
            value={seriesId}
            onChange={(e) => setSeriesId(e.target.value)}
          >
            <option value="" disabled={classId === 'terminale'}>
              {classId === 'terminale' ? 'Choisis ta série' : 'Je ne sais pas encore'}
            </option>
            {series.map((sr) => (
              <option key={sr} value={sr}>
                {sr === 'G' ? 'STEG' : sr}
              </option>
            ))}
          </AuthSelect>
        )}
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
