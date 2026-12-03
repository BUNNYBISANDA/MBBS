'use client';
import { useEffect } from 'react';

// Remembers the last opened card on this device for the "Continue" tile on the home screen.
export default function TrackLast({ slug, title }: { slug: string; title: string }) {
  useEffect(() => { try { localStorage.setItem('ayya-last', JSON.stringify({ slug, title })); } catch { /* ignore */ } }, [slug, title]);
  return null;
}
