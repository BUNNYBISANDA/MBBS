import { redirect } from 'next/navigation';
import Shell from '@/components/Shell';
import AccountForm from './AccountForm';
import { getShell } from '@/lib/shell';

export default async function Account() {
  const { email, editor } = await getShell();
  if (!email) redirect('/login');
  return (
    <Shell>
      <div style={{ maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="page-h"><h1>Account<span>{editor ? 'editor' : 'reader'}</span></h1></div>
        <p className="meta">{email}</p>
        <AccountForm />
      </div>
    </Shell>
  );
}
