import { authReturnFromParams } from '@/lib/server/auth-return';
import { isGoogleSignInConfigured } from '@/lib/server/oauth/google-config';
import LoginClient from './LoginForm';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

// Every sign-in goes through this page: Daraji opens /login?next=<its page>
// and the person comes back there once signed in.
export default async function LoginPage({ searchParams }: Props) {
  const returnTo = authReturnFromParams((await searchParams).next);
  return <LoginClient googleEnabled={isGoogleSignInConfigured()} returnTo={returnTo} />;
}
