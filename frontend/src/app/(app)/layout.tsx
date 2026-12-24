import type { ReactNode } from 'react';
import { AppShell } from '@/components/AppShell';

export default function AppLayout({ children }: { children: ReactNode }) {
  // Read at request time on the server: students are sent back to Daraji.
  return <AppShell clientAppUrl={process.env.CLIENT_APP_URL ?? ''}>{children}</AppShell>;
}
