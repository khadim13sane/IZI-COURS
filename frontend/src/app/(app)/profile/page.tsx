'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { api, ApiError } from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/contexts/ToastContext';
import { Button, Card, ErrorNote, Field, PageHeader } from '@/components/ui';

export default function ProfilePage() {
  const { user, refresh } = useAuth();
  const { toast } = useToast();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) {
      setFirstName(user.firstName ?? '');
      setLastName(user.lastName ?? '');
    }
  }, [user]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await api('/api/auth/me', { method: 'PATCH', body: { firstName, lastName } });
      await refresh();
      toast('Profil mis à jour.', 'success');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erreur réseau.');
    } finally {
      setBusy(false);
    }
  }

  if (!user) return null;
  return (
    <>
      <PageHeader title="Profil" description="Vos informations personnelles." />
      <Card className="max-w-xl">
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Prénom"
              required
              maxLength={80}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <Field
              label="Nom"
              required
              maxLength={80}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          <Field label="Email" value={user.email} readOnly disabled />
          {error && <ErrorNote message={error} />}
          <Button type="submit" disabled={busy} className="self-start">
            {busy ? 'Enregistrement…' : 'Enregistrer'}
          </Button>
        </form>
      </Card>
    </>
  );
}
