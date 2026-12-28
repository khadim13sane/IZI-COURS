import { redirect } from 'next/navigation';
import { loginRedirectTarget } from '@/lib/client-app';
import { isGoogleSignInConfigured } from '@/lib/server/oauth/google-config';
import LoginClient from './LoginForm';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

// izikit complements Daraji: with no `next`, the sign-in happens on Daraji.
export default async function LoginPage({ searchParams }: Props) {
  const raw = (await searchParams).next;
  const next = Array.isArray(raw) ? raw[0] : raw;
  const target = loginRedirectTarget(next, process.env.CLIENT_APP_URL);
  if (target) redirect(target);
  return <LoginClient googleEnabled={isGoogleSignInConfigured()} />;
}
