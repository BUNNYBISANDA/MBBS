'use client';
import { useActionState } from 'react';
import { savePaper, type FormState } from '../../actions';

export default function PaperForm({ depts, defaultId }: { depts: { id: string; name: string }[]; defaultId?: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(savePaper, undefined);
  return (
    <form className="form" action={action}>
      <label>Department<select name="department_id" defaultValue={defaultId ?? ''} required><option value="" disabled>Choose…</option>{depts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
      <div className="row"><label>Title<input name="title" required placeholder="e.g. Surgery finals 2024 paper 1" /></label><label>Year<input name="year" type="number" min="1990" max="2100" /></label></div>
      <label>File (PDF or image, up to 10 MB)<input type="file" name="file" accept="application/pdf,image/png,image/jpeg,image/webp" /></label>
      <label>Paper text (makes it searchable)<textarea name="body_text" rows={10} placeholder="Paste the questions here so search can find words inside this paper." /></label>
      {state?.error && <div className="confirm" role="alert" style={{ color: 'var(--danger)' }}>{state.error}</div>}
      <div><button className="btn" type="submit" disabled={pending}>{pending ? 'Saving…' : 'Save paper'}</button></div>
    </form>
  );
}
