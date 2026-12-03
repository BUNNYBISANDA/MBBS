// Builds supabase/setup.sql: 0001 + 0002 + 0003 folded together, plus the "pending sign-ups" rule.
import fs from 'node:fs';
const d = new URL('../supabase/migrations/', import.meta.url);
const rd = f => fs.readFileSync(new URL(f, d), 'utf8');
let s1 = rd('0001_schema.sql')
  .replace('create extension if not exists pg_trgm;', 'create extension if not exists pg_trgm with schema extensions;')
  .replace("role text not null default 'reader' check (role in ('editor','reader'))", "role text not null default 'pending' check (role in ('pending','reader','editor'))")
  .replace(/language plpgsql as \$\$\nbegin\n  new\.tsv :=/, "language plpgsql set search_path = public, extensions as $$\nbegin\n  new.tsv :=")
  .replace('create or replace function public.rebuild_map_nodes() returns trigger language plpgsql as $$', 'create or replace function public.rebuild_map_nodes() returns trigger language plpgsql set search_path = public as $$')
  .replace('create or replace function public.past_papers_tsv() returns trigger language plpgsql as $$', 'create or replace function public.past_papers_tsv() returns trigger language plpgsql set search_path = public as $$')
  .replace('language sql stable security invoker as $$\n  with tq', 'language sql stable security invoker set search_path = public, extensions as $$\n  with tq');
// every signed-in *member* (reader/editor) may read; pending sign-ups read nothing
s1 = s1
  .replace("execute format('create policy %I on public.%I for select to authenticated using (true)', t||'_read', t);", "execute format('create policy %I on public.%I for select to authenticated using (public.is_member())', t||'_read', t);")
  .replace("create policy media_read on storage.objects for select to authenticated using (bucket_id = 'media');", "create policy media_read on storage.objects for select to authenticated using (bucket_id = 'media' and public.is_member());")
  .replace('-- ---------- profiles / roles ----------', `-- ---------- profiles / roles ----------
-- pending = just signed up, reads nothing. reader = approved. editor = can write.`)
  .replace("create or replace function public.is_editor()", `create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('reader','editor'));
$$;

create or replace function public.is_editor()`);
const hard = `
-- hardening (from advisor): helper functions are not callable by anonymous users
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.is_editor() from public, anon;
revoke execute on function public.is_member() from public, anon;
grant execute on function public.is_editor() to authenticated;
grant execute on function public.is_member() to authenticated;
`;
let out = `-- Ayya's Finals Notes: full setup for a fresh project. Paste into Supabase > SQL Editor and run once.\n` + s1 + '\n' + rd('0002_seed_categories.sql') + hard + '\n' + rd('0005_grants.sql');
// String.replace turns "$$" into "$" in replacement text, which broke the function bodies; restore them.
out = out.replace(/ as \$\r?\n/g, () => ' as $$\n').replace(/^\$;$/gm, () => '$$;');
fs.writeFileSync(new URL('../supabase/setup.sql', import.meta.url), out);
for (const k of ['is_member()', "with schema extensions", "default 'pending'", 'set search_path = public, extensions']) console.log(out.includes(k) ? 'ok  ' : 'MISSING', k);
console.log(out.length, 'bytes');
