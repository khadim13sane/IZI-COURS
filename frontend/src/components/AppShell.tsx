'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api';
import { fullName } from '@/lib/format';
import { cn } from '@/lib/utils';
import { clientRedirectTarget } from '@/lib/client-app';
import { Loading } from '@/components/ui';

const USER_NAV = [
  { href: '/dashboard', label: 'Tableau de bord' },
  { href: '/notifications', label: 'Notifications' },
  { href: '/uploads', label: 'Fichiers' },
  { href: '/emails', label: 'Emails' },
  { href: '/subscription', label: 'Souscription' },
  { href: '/profile', label: 'Profil' },
  { href: '/settings', label: 'Paramètres' },
];

const ADMIN_NAV = [
  { href: '/admin', label: 'Vue d’ensemble' },
  { href: '/admin/users', label: 'Utilisateurs' },
  { href: '/admin/subscriptions', label: 'Souscriptions' },
  { href: '/admin/orders', label: 'Commandes' },
  { href: '/admin/emails', label: 'File d’emails' },
];

export function AppShell({
  children,
  clientAppUrl = '',
}: {
  children: ReactNode;
  clientAppUrl?: string;
}) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);

  // izikit complements Daraji: everyone (students and admins) goes back to Daraji,
  // where the account, the progress and the administration live.
  const darajiTarget = clientRedirectTarget(clientAppUrl);
  useEffect(() => {
    if (darajiTarget) window.location.replace(darajiTarget);
  }, [darajiTarget]);

  useEffect(() => {
    if (!darajiTarget && !loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [darajiTarget, loading, user, pathname, router]);

  useEffect(() => {
    if (!user) return;
    api<{ count: number }>('/api/notifications/count')
      .then((r) => setUnread(r.count))
      .catch(() => setUnread(0));
  }, [user, pathname]);

  useEffect(() => setOpen(false), [pathname]);

  if (darajiTarget || loading || !user) return <Loading />;

  const isAdmin = user.role === 'ADMIN' || user.role === 'SUPERADMIN';

  const link = (item: { href: string; label: string }) => {
    const active =
      item.href === pathname ||
      (item.href !== '/admin' && item.href !== '/dashboard' && pathname.startsWith(item.href));
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? 'page' : undefined}
        className={cn(
          'flex min-h-10 items-center justify-between rounded-lg px-3 text-sm font-medium',
          active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-100',
        )}
      >
        {item.label}
        {item.href === '/notifications' && unread > 0 && (
          <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-xs text-white">
            {unread}
          </span>
        )}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:grid lg:grid-cols-[16rem_1fr]">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
        <Link href="/dashboard" className="font-semibold text-indigo-700">
          izi kit
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="sidebar"
          onClick={() => setOpen((o) => !o)}
          className="min-h-10 cursor-pointer rounded-lg border border-slate-300 px-3 text-sm"
        >
          Menu
        </button>
      </header>

      <aside
        id="sidebar"
        className={cn(
          'border-r border-slate-200 bg-white p-4 lg:block lg:min-h-screen',
          open ? 'block' : 'hidden',
        )}
      >
        <Link
          href="/dashboard"
          className="mb-6 hidden px-3 text-lg font-semibold text-indigo-700 lg:block"
        >
          izi kit
        </Link>
        <nav aria-label="Navigation principale" className="flex flex-col gap-1">
          {USER_NAV.map(link)}
        </nav>
        {isAdmin && (
          <nav aria-label="Administration" className="mt-6 flex flex-col gap-1">
            <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
              Administration
            </p>
            {ADMIN_NAV.map(link)}
          </nav>
        )}
        <div className="mt-6 border-t border-slate-200 pt-4">
          <p className="truncate px-3 text-sm font-medium">{fullName(user)}</p>
          <p className="truncate px-3 text-xs text-slate-500">{user.email}</p>
          <button
            type="button"
            onClick={async () => {
              await logout();
              router.replace('/login');
            }}
            className="mt-2 min-h-10 w-full cursor-pointer rounded-lg px-3 text-left text-sm text-slate-700 hover:bg-slate-100"
          >
            Se déconnecter
          </button>
        </div>
      </aside>

      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8">{children}</main>
    </div>
  );
}
