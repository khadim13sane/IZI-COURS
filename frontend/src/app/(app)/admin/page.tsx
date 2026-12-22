import Link from 'next/link';
import { Card, PageHeader } from '@/components/ui';

const SECTIONS = [
  { href: '/admin/users', title: 'Utilisateurs', desc: 'Prénom, nom, rôle, suspension.' },
  {
    href: '/admin/subscriptions',
    title: 'Souscriptions',
    desc: 'Activer ou annuler les souscriptions.',
  },
  { href: '/admin/orders', title: 'Commandes', desc: 'Paiements et statuts.' },
  {
    href: '/admin/emails',
    title: 'File d’emails',
    desc: 'Emails envoyés, en attente ou en échec.',
  },
];

export default function AdminHome() {
  return (
    <>
      <PageHeader title="Administration" description="Gérez les utilisateurs et l’activité." />
      <div className="grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="rounded-xl focus-visible:outline-2 focus-visible:outline-indigo-600"
          >
            <Card className="h-full transition-colors hover:border-indigo-300">
              <p className="font-semibold">{s.title}</p>
              <p className="mt-1 text-sm text-slate-600">{s.desc}</p>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
}
