'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { sbBrowser } from '@/lib/supabase/client';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  // Invite / magic links may land here with tokens in the URL hash; the browser client picks them up.
  useEffect(() => {
    sbBrowser().auth.getSession().then(({ data }) => { if (data.session) { router.replace('/'); router.refresh(); } });
  }, [router]);

  async function withPassword(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg('');
    const { error } = await sbBrowser().auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMsg(error.message); else { router.replace('/'); router.refresh(); }
  }
  async function magic() {
    if (!email) { setMsg('Enter your email first.'); return; }
    setBusy(true); setMsg('');
    const { error } = await sbBrowser().auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: `${location.origin}/auth/callback` } });
    setBusy(false);
    setMsg(error ? error.message : 'Check your email for a sign-in link.');
  }

  return (
    <main id="main" style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 16 }}><div className="panel" style={{ width: "100%", maxWidth: 420, padding: 28, display: "flex", flexDirection: "column", gap: 16 }}>
      <div className="logo" style={{ padding: 0 }}><b aria-hidden="true">A</b><span>Ayya&apos;s Finals Notes<small>MBBS Finals · Colombo</small></span></div>
      <h1 style={{ fontSize: "1.6rem" }}>Sign in</h1>
      <p className="hint">Private notes. Sign in with the email you were invited with.</p>
      <form className="form" onSubmit={withPassword}>
        <label>Email<input type="email" required value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" /></label>
        <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" /></label>
        <button className="btn" disabled={busy || !password} type="submit">Sign in</button>
        <button className="btn ghost" disabled={busy} type="button" onClick={magic}>Email me a sign-in link instead</button>
        {msg && <div className="confirm" role="status">{msg}</div>}
      </form>
    </div></main>
  );
}
