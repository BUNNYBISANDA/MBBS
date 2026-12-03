'use client';
import { useState } from 'react';
import { Menu } from './icons';
import SideContent from './SideContent';
import type { Cat } from '@/lib/data';

// Owns the drawer state (sidebar is a slide-over below 1024px) and the top bar chrome.
export default function NavFrame({ cats, counts, email, activeCatId, search, status, children }: {
  cats: Cat[]; counts: Record<string, number>; email: string | null; activeCatId?: string | null;
  search: React.ReactNode; status?: React.ReactNode; children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      {open && <div className="scrim" onClick={close} aria-hidden="true" />}
      <aside className={`sidebar${open ? ' open' : ''}`} aria-label="Sidebar">
        <SideContent cats={cats} counts={counts} email={email} activeCatId={activeCatId} onNavigate={close} />
      </aside>
      <div className="main">
        <header className="topbar">
          <button type="button" className="iconbtn menu" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><Menu /></button>
          {search ? <div className="topsearch">{search}</div> : <div style={{ flex: 1 }} />}
          {status && <div className="topstatus" role="status">{status}</div>}
        </header>
        {children}
      </div>
    </>
  );
}
