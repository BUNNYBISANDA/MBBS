'use client';
import { useEffect } from 'react';

export type ViewTarget = { url: string; kind: 'image' | 'video' | 'pdf' | 'link'; label: string };

function embed(url: string) {
  const m = url.match(/youtu\.be\/([\w-]{6,})/) ?? url.match(/[?&]v=([\w-]{6,})/) ?? url.match(/embed\/([\w-]{6,})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : url;
}

export default function Viewer({ target, onClose }: { target: ViewTarget; onClose: () => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={target.label}>
      <div className="viewerbox" onClick={e => e.stopPropagation()}>
        <div className="viewer-top"><h2>{target.label}</h2><button className="x" onClick={onClose} aria-label="Close">×</button></div>
        <div className="viewer-body">
          {target.kind === 'image' && <img src={target.url} alt={target.label} />}
          {target.kind === 'pdf' && <iframe src={target.url} title={target.label} />}
          {target.kind === 'video' && <iframe className="videoframe" src={embed(target.url)} title={target.label} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen />}
        </div>
      </div>
    </div>
  );
}
