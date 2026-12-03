'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Cat } from '@/lib/data';
import { Search, Paper, Chevron, User } from './icons';
import ThemeToggle from './ThemeToggle';

type Props = { cats: Cat[]; counts: Record<string, number>; email: string | null; activeCatId?: string | null; onNavigate?: () => void };

const hrefOf = (cats: Cat[], c: Cat): string => {
  const segs: string[] = []; let cur: Cat | undefined = c;
  while (cur) { segs.unshift(cur.slug); const pid: string | null = cur.parent_id; cur = pid ? cats.find(x => x.id === pid) : undefined; }
  return '/c/' + segs.join('/');
};

export function CategoryTree({ cats, counts, activeCatId, onNavigate }: Omit<Props, 'email'>) {
  const ancestors = new Set<string>();
  let cur = cats.find(c => c.id === activeCatId);
  while (cur) { ancestors.add(cur.id); cur = cats.find(c => c.id === cur!.parent_id); }
  const roots = cats.filter(c => !c.parent_id);
  const top = [...roots].sort((a, b) => (counts[b.id] ?? 0) - (counts[a.id] ?? 0))[0];
  const [open, setOpen] = useState<Set<string>>(() => new Set(ancestors.size ? ancestors : top ? [top.id] : []));
  const toggle = (id: string) => setOpen(s => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  const render = (parent: string | null, depth: number): React.ReactNode => {
    const list = cats.filter(c => c.parent_id === parent);
    return list.map(c => {
      const kids = cats.some(k => k.parent_id === c.id);
      const n = counts[c.id] ?? 0;
      const isOpen = open.has(c.id);
      return (
        <div key={c.id}>
          <div className={`trow${c.id === activeCatId ? ' active' : ''}`}>
            {kids ? <button type="button" className="twist" aria-expanded={isOpen} aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${c.name}`} onClick={() => toggle(c.id)}><Chevron /></button> : <span style={{ width: 44, flex: 'none' }} />}
            <Link href={hrefOf(cats, c)} onClick={onNavigate} aria-current={c.id === activeCatId ? 'page' : undefined}>
              <span>{c.name}</span><span className={`cnt${n ? '' : ' zero'}`}>{n || '–'}</span>
            </Link>
          </div>
          {kids && isOpen && <div className="kids">{render(c.id, depth + 1)}</div>}
        </div>
      );
    });
  };
  return <nav className="browse" aria-label="Browse notes">{render(null, 0)}</nav>;
}

export default function SideContent({ cats, counts, email, activeCatId, onNavigate }: Props) {
  const path = usePathname();
  return (
    <>
      <Link href="/" className="logo" onClick={onNavigate}><b aria-hidden="true">A</b><span>Ayya&apos;s Finals Notes<small>MBBS Finals · Colombo</small></span></Link>
      <div>
        <Link href="/" className="navlink" aria-current={path === '/' || path === '/search' ? 'page' : undefined} onClick={onNavigate}><Search />Search</Link>
        <Link href="/past-papers" className="navlink" aria-current={path.startsWith('/past-papers') ? 'page' : undefined} onClick={onNavigate}><Paper />Past papers</Link>
      </div>
      <div className="side-h" id="browse-h">Browse</div>
      <CategoryTree cats={cats} counts={counts} activeCatId={activeCatId} onNavigate={onNavigate} />
      <div className="side-foot">
        <ThemeToggle />
        <Link href="/account" className="who" onClick={onNavigate}><b aria-hidden="true">{(email ?? '?')[0].toUpperCase()}</b><span>{email ?? 'Sign in'}</span></Link>
      </div>
    </>
  );
}

export function BottomNav() {
  const path = usePathname();
  const items = [
    { href: '/', label: 'Search', icon: <Search />, on: path === '/' || path === '/search' },
    { href: '/browse', label: 'Browse', icon: <User />, on: path.startsWith('/browse') || path.startsWith('/c/') },
    { href: '/past-papers', label: 'Papers', icon: <Paper />, on: path.startsWith('/past-papers') },
  ];
  return (
    <nav className="bottomnav" aria-label="Main">
      {items.map(i => <Link key={i.href} href={i.href} aria-current={i.on ? 'page' : undefined}>{i.icon}{i.label}</Link>)}
    </nav>
  );
}
