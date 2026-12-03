'use client';
import { useActionState, useState } from 'react';
import { saveMap, deleteMap, type FormState } from '../../actions';

// v1 map editor: metadata fields + the tree as JSON. Node ids are kept, new nodes get one on save.
export default function MapForm({ map, options }: { map: Record<string, unknown> | null; options: { id: string; label: string }[] }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveMap, undefined);
  const [confirm, setConfirm] = useState(false);
  const v = (k: string) => String(map?.[k] ?? '');
  return (
    <form className="form" action={action}>
      <input type="hidden" name="orig_slug" value={map ? v('slug') : ''} />
      <label>Title<input name="title" required defaultValue={v('title')} /></label>
      <div className="row">
        <label>Subtitle<input name="subtitle" defaultValue={v('subtitle')} /></label>
        <label>Order<input name="sort" type="number" defaultValue={v('sort') || 0} /></label>
      </div>
      <label>Where it lives
        <select name="category_id" defaultValue={v('category_id')}><option value="">(no category)</option>{options.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}</select>
      </label>
      <label>System tag (optional)<input name="system_tag" defaultValue={v('system_tag')} /></label>
      <label>Legend<textarea name="legend" defaultValue={v('legend')} /></label>
      <label>Abbreviations<textarea name="abbreviations" defaultValue={v('abbreviations')} /></label>
      <label>Trees (JSON)
        <textarea name="trees" required rows={22} spellCheck={false} style={{ fontFamily: 'var(--mono)', fontSize: '.8rem' }}
          defaultValue={map ? JSON.stringify(map.trees, null, 2) : '[{"tree":{"label":"Topic","children":[{"label":"Branch"}]}}]'} />
      </label>
      <p className="hint">Node fields: label, note, sub, link (a card slug), n, hot, color, children. Keep each node&apos;s <code>id</code> so search links keep pointing at it.</p>
      {state?.error && <div className="confirm" role="alert" style={{ color: 'var(--danger)' }}>{state.error}</div>}
      <div className="form-actions">
        {map ? (confirm
          ? <div className="confirm">Delete this map? <button className="btn danger small" formAction={() => deleteMap(v('slug'))} type="submit">Yes, delete</button><button className="btn ghost small" type="button" onClick={() => setConfirm(false)}>No</button></div>
          : <button className="btn danger small" type="button" onClick={() => setConfirm(true)}>Delete</button>) : <span />}
        <div><button className="btn" type="submit" disabled={pending}>{pending ? 'Saving…' : 'Save'}</button></div>
      </div>
    </form>
  );
}
