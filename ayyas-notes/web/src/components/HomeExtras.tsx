'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// Recent searches and the last opened card live on this device (no database changes needed).
export default function HomeExtras() {
  const [recent, setRecent] = useState<string[]>([]);
  const [last, setLast] = useState<{ slug: string; title: string } | null>(null);
  useEffect(() => {
    try { setRecent(JSON.parse(localStorage.getItem('ayya-recent') ?? '[]')); const l = localStorage.getItem('ayya-last'); if (l) setLast(JSON.parse(l)); } catch { /* ignore */ }
  }, []);
  return (
    <>
      {recent.length > 0 && (
        <div>
          <h2 className="group-h" id="recent-h">Recent searches</h2>
          <div className="chips" role="list" aria-labelledby="recent-h" style={{ marginTop: 8 }}>
            {recent.map(r => <Link key={r} role="listitem" className="chip" href={`/search?q=${encodeURIComponent(r)}`}>{r}</Link>)}
          </div>
        </div>
      )}
      {last && (
        <Link href={`/card/${last.slug}`} className="cardx">
          <span className="meta">Continue where you left off</span>
          <h3>{last.title}</h3>
        </Link>
      )}
    </>
  );
}
