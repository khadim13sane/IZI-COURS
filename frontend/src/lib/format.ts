export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(
    new Date(iso),
  );
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} o`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} Ko`;
  return `${(n / (1024 * 1024)).toFixed(1)} Mo`;
}

export function fullName(u: {
  firstName?: string | null;
  lastName?: string | null;
  name?: string | null;
  email?: string;
}): string {
  const composed = [u.firstName, u.lastName].filter(Boolean).join(' ');
  return composed || u.name || u.email || '—';
}
