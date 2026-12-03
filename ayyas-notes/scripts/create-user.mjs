// node --env-file=.env.local scripts/create-user.mjs <email> [role]  -> confirmed user with a random temp password
import { createClient } from '@supabase/supabase-js';
import crypto from 'node:crypto';
const [email, role = 'reader'] = process.argv.slice(2);
const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const password = crypto.randomBytes(9).toString('base64url');
const { data, error } = await sb.auth.admin.createUser({ email, password, email_confirm: true });
if (error) { console.error(error.message); process.exit(1); }
const up = await sb.from('profiles').update({ role }).eq('id', data.user.id);
if (up.error) { console.error(up.error.message); process.exit(1); }
console.log(JSON.stringify({ email, role, password }));
