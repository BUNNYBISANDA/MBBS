// Re-runnable: JSON snapshot of the live content tables BEFORE a content import.
// node --env-file=.env.local scripts/backup.mjs <label>
import fs from 'node:fs'; import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
const label = process.argv[2] ?? 'snapshot';
const out = path.resolve(import.meta.dirname, '..', 'export', `_backup_${label}`);
fs.mkdirSync(out, { recursive: true });
const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const counts = {};
for (const t of ['categories', 'notes', 'maps', 'media', 'media_refs']) {
  const rows = []; for (let from = 0; ; from += 500) {
    const r = await sb.from(t).select('*').range(from, from + 499); if (r.error) throw new Error(`${t}: ${r.error.message}`);
    rows.push(...r.data); if (r.data.length < 500) break; }
  if (t === 'notes') rows.forEach(r => delete r.tsv);   // generated search column
  fs.writeFileSync(path.join(out, `${t}.json`), JSON.stringify(rows, null, 1)); counts[t] = rows.length;
}
fs.writeFileSync(path.join(out, 'counts.json'), JSON.stringify({ taken: new Date().toISOString(), ...counts }, null, 1));
console.log(counts);
