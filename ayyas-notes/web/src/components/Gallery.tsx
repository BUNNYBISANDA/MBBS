'use client';
import { useState } from 'react';
import Viewer, { type ViewTarget } from './Viewer';

export type GImage = { url: string; mime: string; caption: string; credit: string; source: string };

export default function Gallery({ images, title }: { images: GImage[]; title: string }) {
  const [i, setI] = useState(0);
  const [view, setView] = useState<ViewTarget | null>(null);
  const im = images[i];
  const isPdf = im.mime === 'application/pdf';
  const open = () => setView({ url: im.url, kind: isPdf ? 'pdf' : 'image', label: im.caption || title });
  return (
    <figure className="fig">
      {isPdf
        ? <div className="empty" style={{ display: 'grid', placeItems: 'center', minHeight: 160, color: '#8c9aa3' }}>PDF document</div>
        : <img className="zoomable" src={im.url} alt={im.caption || title} onClick={open} role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') open(); }} title="Tap to view full size" />}
      {images.length > 1 && (
        <div className="strip">{images.map((x, k) => (
          <button key={k} type="button" aria-pressed={k === i} onClick={() => setI(k)} aria-label={`Image ${k + 1}`}>
            {x.mime.startsWith('image/') && <img src={x.url} alt="" />}
          </button>))}
        </div>
      )}
      <figcaption>
        {im.caption && <span>{im.caption}</span>}
        <small>
          {im.credit ? <>Credit: {im.credit}</> : <>No credit recorded</>}
          {/^https?:\/\//.test(im.source) && <> · <a href={im.source} target="_blank" rel="noreferrer noopener">source</a></>}
        </small>
      </figcaption>
      <div className="imgbar"><button className="btn small" type="button" onClick={open}>{isPdf ? 'Open PDF' : 'View full size'}</button></div>
      {view && <Viewer target={view} onClose={() => setView(null)} />}
    </figure>
  );
}
