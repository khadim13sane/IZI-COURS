import { authReturnFromParams } from '@/lib/server/auth-return';
import { isGoogleSignInConfigured } from '@/lib/server/oauth/google-config';
import SignupForm from './SignupForm';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function SignupPage({ searchParams }: Props) {
  const returnTo = authReturnFromParams((await searchParams).next);
  return <SignupForm googleEnabled={isGoogleSignInConfigured()} returnTo={returnTo} />;
}
