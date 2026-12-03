'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { sbBrowser } from '@/lib/supabase/client';
import { hitHref, KIND_LABEL, type Hit } from '@/lib/search';
import { Search } from './icons';

export function rememberSearch(q: string) {
  try {
    const cur: string[] = JSON.parse(localStorage.getItem('ayya-recent') ?? '[]');
    localStorage.setItem('ayya-recent', JSON.stringify([q, ...cur.filter(x => x.toLowerCase() !== q.toLowerCase())].slice(0, 6)));
  } catch { /* storage unavailable */ }
}

export default function SearchBox({ initial = '', big = false }: { initial?: string; big?: boolean }) {
  const [q, setQ] = useState(initial);
  const [hits, setHits] = useState<Hit[]>([]);
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) { setHits([]); return; }
    const t = setTimeout(async () => {
      const { data } = await sbBrowser().rpc('search_all', { q: term, lim: 8 });
      setHits((data as Hit[]) ?? []);
    }, 180);
    return () => clearTimeout(t);
  }, [q]);

  useEffect(() => {
    const off = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const slash = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(el.tagName) && !el.isContentEditable) { e.preventDefault(); input.current?.focus(); }
    };
    document.addEventListener('mousedown', off);
    document.addEventListener('keydown', slash);
    return () => { document.removeEventListener('mousedown', off); document.removeEventListener('keydown', slash); };
  }, []);

  return (
    <div className="search" ref={box}>
      <Search />
      <form role="search" onSubmit={e => { e.preventDefault(); setOpen(false); const t = q.trim(); if (t) { rememberSearch(t); router.push(`/search?q=${encodeURIComponent(t)}`); } }}>
        <input ref={input} type="search" value={q} onChange={e => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
          placeholder="Search any word, e.g. achalasia or bird beak" autoComplete="off" aria-label="Search notes and mind maps" style={big ? { minHeight: 60, fontSize: '1.1rem' } : undefined} />
      </form>
      <kbd aria-hidden="true">/</kbd>
      {open && q.trim().length >= 2 && (
        <div className="drop">
          {hits.length === 0 && <div className="dropempty">No match yet. Press Enter to search everything.</div>}
          {hits.map(h => (
            <Link key={h.kind + h.id + (h.node_id ?? '')} href={hitHref(h, q.trim())} className="dropitem" onClick={() => { rememberSearch(q.trim()); setOpen(false); }}>
              <span className="pill dept">{KIND_LABEL[h.kind]}</span>
              <span><b>{h.kind === 'map_node' ? h.snippet : h.title}</b>{h.kind === 'map_node' && <small> in {h.title}</small>}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
