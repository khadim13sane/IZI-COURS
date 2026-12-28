import { authReturnFromParams } from '@/lib/server/auth-return';
import VerifyEmailForm from './VerifyForm';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function VerifyEmailPage({ searchParams }: Props) {
  return <VerifyEmailForm returnTo={authReturnFromParams((await searchParams).next)} />;
}
