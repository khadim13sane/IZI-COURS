'use client';

import { useRef, useState, type FormEvent } from 'react';
import { getCsrfToken } from '@/lib/api';
import { useToast } from '@/contexts/ToastContext';
import { formatBytes, formatDate } from '@/lib/format';
import { usePaginated } from '@/lib/usePaginated';
import { Button, Card, EmptyState, ErrorNote, Loading, PageHeader, Table } from '@/components/ui';

interface Upload {
  id: string;
  key: string;
  filename: string;
  mimeType: string;
  sizeBytes: number;
  createdAt: string;
}

const UPLOAD_ERRORS: Record<string, string> = {
  STORAGE_NOT_CONFIGURED: 'Le stockage de fichiers n’est pas encore configuré (Cloudinary).',
  FILE_TOO_LARGE: 'Fichier trop volumineux.',
  INVALID_MIME: 'Type de fichier non autorisé.',
  MAGIC_BYTE_MISMATCH: 'Le contenu ne correspond pas au type du fichier.',
  UPLOAD_FAILED: 'Échec de l’envoi. Réessayez.',
};

export default function UploadsPage() {
  const { toast } = useToast();
  const list = usePaginated<Upload>('/api/uploads');
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const file = input.current?.files?.[0];
    if (!file) return;
    setBusy(true);
    setError(null);
    const form = new FormData();
    form.append('file', file);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: form,
        credentials: 'include',
        headers: { 'x-csrf-token': getCsrfToken() ?? '' },
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { code?: string; error?: string };
        setError(UPLOAD_ERRORS[body.code ?? body.error ?? ''] ?? `Erreur ${res.status}`);
        return;
      }
      toast('Fichier envoyé.', 'success');
      if (input.current) input.current.value = '';
      await list.reload();
    } catch {
      setError('Erreur réseau.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Fichiers"
        description="Téléversez un fichier et retrouvez vos envois récents."
      />
      <Card>
        <form onSubmit={onSubmit} className="flex flex-wrap items-end gap-3">
          <label className="flex flex-1 flex-col gap-1.5 text-sm font-medium text-slate-700">
            Choisir un fichier
            <input
              ref={input}
              type="file"
              required
              className="text-sm file:mr-3 file:min-h-10 file:cursor-pointer file:rounded-lg file:border-0 file:bg-slate-100 file:px-4 file:text-sm file:font-medium"
            />
          </label>
          <Button type="submit" disabled={busy}>
            {busy ? 'Envoi…' : 'Téléverser'}
          </Button>
        </form>
        {error && (
          <div className="mt-3">
            <ErrorNote message={error} />
          </div>
        )}
      </Card>

      <h2 className="mb-3 mt-8 text-lg font-semibold">Envois récents</h2>
      {list.error && <ErrorNote message={list.error} />}
      {list.loading && list.items.length === 0 ? (
        <Loading />
      ) : list.items.length === 0 ? (
        <EmptyState title="Aucun fichier" hint="Vos envois apparaîtront ici." />
      ) : (
        <Table head={['Nom', 'Type', 'Taille', 'Date']}>
          {list.items.map((u) => (
            <tr key={u.id}>
              <td className="px-4 py-3 font-medium">{u.filename}</td>
              <td className="px-4 py-3 text-slate-600">{u.mimeType}</td>
              <td className="px-4 py-3 text-slate-600">{formatBytes(u.sizeBytes)}</td>
              <td className="px-4 py-3 text-slate-600">{formatDate(u.createdAt)}</td>
            </tr>
          ))}
        </Table>
      )}
      {list.hasMore && (
        <Button
          variant="secondary"
          className="mt-4"
          onClick={list.loadMore}
          disabled={list.loading}
        >
          Charger plus
        </Button>
      )}
    </>
  );
}
