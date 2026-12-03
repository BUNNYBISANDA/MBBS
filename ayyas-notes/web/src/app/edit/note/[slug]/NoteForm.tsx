'use client';
import { useActionState, useState } from 'react';
import { saveNote, deleteNote, type FormState } from '../../actions';
import { SECTIONS } from '@/lib/data';

type Img = { id: string; url: string; mime: string; caption: string; credit: string; source: string };

export default function NoteForm({ note, images, options, defaultCat, figures }: {
  note: Record<string, unknown> | null; images: Img[]; options: { id: string; label: string }[]; defaultCat?: string; figures: string[];
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveNote, undefined);
  const [newCount, setNewCount] = useState(1);
  const [confirm, setConfirm] = useState(false);
  const v = (k: string) => String(note?.[k] ?? '');
  return (
    <form className="form" action={action}>
      <input type="hidden" name="orig_slug" value={note ? v('slug') : ''} />
      <label>Title<input name="title" required defaultValue={v('title')} /></label>
      <label>Where it lives
        <select name="category_id" defaultValue={v('category_id') || defaultCat || ''}>
          <option value="">(no category)</option>
          {options.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
        </select>
      </label>
      <div className="row">
        <label>Aliases (comma separated)<input name="aliases" defaultValue={((note?.aliases as string[]) ?? []).join(', ')} /></label>
        <label>System tag (optional)<input name="system_tag" defaultValue={v('system_tag')} /></label>
      </div>
      <label>Inline figure key (optional)
        <select name="figure" defaultValue={v('figure')}><option value="">None</option>{figures.map(k => <option key={k} value={k}>{k}</option>)}</select>
      </label>
      {SECTIONS.map(([k, label]) => <label key={k}>{label}<textarea name={k} defaultValue={v(k)} rows={k === 'definition' ? 3 : 5} /></label>)}
      <p className="hint">Use “- ” for bullets and “Q: ” for question lines in Questions &amp; answers.</p>

      <h2 className="sect">Images <span>{images.length}</span></h2>
      {images.map(im => (
        <div key={im.id} className="sec" style={{ borderTop: '1px solid var(--line)', paddingTop: 10 }}>
          {im.mime.startsWith('image/') ? <img src={im.url} alt="" style={{ maxWidth: 160, maxHeight: 110, borderRadius: 8 }} /> : <span className="tag">PDF</span>}
          <label>Caption<input name={`cap_${im.id}`} defaultValue={im.caption} /></label>
          <div className="row">
            <label>Credit (required)<input name={`cred_${im.id}`} defaultValue={im.credit} placeholder="e.g. Surgery Cases Made Easy" /></label>
            <label>Source URL<input name={`src_${im.id}`} defaultValue={im.source} /></label>
          </div>
          <div className="row">
            <label>Replace image<input type="file" name={`rep_${im.id}`} accept="image/png,image/jpeg,image/webp,image/gif,application/pdf" /></label>
            <label style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}><input type="checkbox" name={`del_${im.id}`} style={{ width: 'auto' }} /> Delete this image</label>
          </div>
        </div>
      ))}
      {Array.from({ length: newCount }).map((_, i) => (
        <div key={i} className="sec" style={{ borderTop: '1px dashed var(--line)', paddingTop: 10 }}>
          <label>Add image<input type="file" name="new_file" accept="image/png,image/jpeg,image/webp,image/gif,application/pdf" /></label>
          <label>Caption<input name="new_caption" /></label>
          <div className="row">
            <label>Credit (required)<input name="new_credit" placeholder="Own photo / book / Wikimedia author + licence" /></label>
            <label>Source URL<input name="new_source" /></label>
          </div>
        </div>
      ))}
      <button className="btn ghost small" type="button" onClick={() => setNewCount(n => n + 1)} style={{ alignSelf: 'flex-start' }}>+ Another image</button>

      {state?.error && <div className="confirm" role="alert" style={{ color: 'var(--danger)' }}>{state.error}</div>}
      <div className="form-actions">
        {note ? (confirm
          ? <div className="confirm">Delete this card and its images? <button className="btn danger small" formAction={() => deleteNote(v('slug'))} type="submit">Yes, delete</button><button className="btn ghost small" type="button" onClick={() => setConfirm(false)}>No</button></div>
          : <button className="btn danger small" type="button" onClick={() => setConfirm(true)}>Delete</button>) : <span />}
        <div><button className="btn" type="submit" disabled={pending}>{pending ? 'Saving…' : 'Save'}</button></div>
      </div>
    </form>
  );
}
