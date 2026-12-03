'use client';
import { useState } from 'react';
import Viewer from '@/components/Viewer';

export default function PaperLink({ url, mime, label }: { url: string; mime: string; label: string }) {
  const [open, setOpen] = useState(false);
  return (<>
    <button className="btn small" type="button" onClick={() => setOpen(true)}>Open</button>
    {open && <Viewer target={{ url, kind: mime === 'application/pdf' ? 'pdf' : 'image', label }} onClose={() => setOpen(false)} />}
  </>);
}
