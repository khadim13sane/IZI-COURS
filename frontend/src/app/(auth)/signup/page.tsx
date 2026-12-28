import { isGoogleSignInConfigured } from '@/lib/server/oauth/google-config';
import SignupForm from './SignupForm';

// Read Google's configuration per request, not once at build time.
export const dynamic = 'force-dynamic';

export default function SignupPage() {
  return <SignupForm googleEnabled={isGoogleSignInConfigured()} />;
}
