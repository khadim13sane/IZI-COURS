'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { EmptyState, Loading } from '@/components/ui';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading || !user) return <Loading />;
  if (user.role !== 'ADMIN' && user.role !== 'SUPERADMIN') {
    return (
      <div className="flex flex-col items-start gap-3">
        <EmptyState title="Accès réservé aux administrateurs" />
        <Link href="/dashboard" className="text-sm text-indigo-700 underline">
          Retour au tableau de bord
        </Link>
      </div>
    );
  }
  return <>{children}</>;
}
