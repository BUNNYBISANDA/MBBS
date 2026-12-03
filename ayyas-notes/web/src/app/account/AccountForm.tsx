'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { sbBrowser } from '@/lib/supabase/client';

export default function AccountForm() {
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');
  const router = useRouter();
  async function save(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await sbBrowser().auth.updateUser({ password: pw });
    setMsg(error ? error.message : 'Password saved. You can now sign in with it.'); if (!error) setPw('');
  }
  async function out() { await sbBrowser().auth.signOut(); router.replace('/login'); router.refresh(); }
  return (
    <form className="form" onSubmit={save}>
      <label>Set or change password<input type="password" minLength={8} value={pw} onChange={e => setPw(e.target.value)} autoComplete="new-password" /></label>
      <div className="maptools"><button className="btn" type="submit" disabled={pw.length < 8}>Save password</button>
        <button className="btn ghost" type="button" onClick={out}>Sign out</button></div>
      {msg && <div className="confirm" role="status">{msg}</div>}
    </form>
  );
}
