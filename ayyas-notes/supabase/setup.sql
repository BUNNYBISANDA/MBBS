-- Ayya's Finals Notes: full setup for a fresh project. Paste into Supabase > SQL Editor and run once.
-- Ayya's Finals Notes: core schema. Review before applying (nothing is applied yet).
create extension if not exists pg_trgm with schema extensions;

-- ---------- profiles / roles ----------
-- pending = just signed up, reads nothing. reader = approved. editor = can write.
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'pending' check (role in ('pending','reader','editor')),
  display_name text,
  created_at timestamptz not null default now()
);

create or replace function public.is_member() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('reader','editor'));
$$;

create or replace function public.is_editor() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'editor');
$$;

-- every new auth user becomes a reader; promote Bunny and Ayya by hand.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, display_name) values (new.id, new.raw_user_meta_data->>'display_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- categories: self-nesting tree ----------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.categories(id) on delete restrict,
  slug text not null,
  name text not null,
  kind text not null default 'folder'
    check (kind in ('department','appointment','group','case_type','topic','folder')),
  sort int not null default 0,
  drive_folder_id text,
  unique nulls not distinct (parent_id, slug)
);
create index on public.categories (parent_id);

-- tags: modules (17 system folders) and free system tags. A tag is NOT a place.
create table public.tags (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('module','system')),
  slug text not null,
  name text not null,
  sort int not null default 0,
  unique (kind, slug)
);

-- ---------- media (images and PDFs), deduped by sha256 ----------
create table public.media (
  id uuid primary key default gen_random_uuid(),
  sha256 text not null unique,
  storage_path text not null,
  mime text not null,
  bytes bigint not null,
  width int,
  height int,
  legacy_ids text[] not null default '{}',   -- old /_blob/<id> ids that map to this row
  created_at timestamptz not null default now()
);

-- ---------- notes (cards) ----------
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,                 -- the old card id; map nodes link to this
  title text not null,
  category_id uuid references public.categories(id),
  system_tag text,                           -- old "system" value, kept raw
  aliases text[] not null default '{}',
  definition text, symptoms text, signs text, investigations text, management text,
  presentation text, examination text, qa text, other text,
  figure text,                               -- key into the inline-figure registry
  figure_caption text,
  tsv tsvector,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index notes_tsv_idx on public.notes using gin (tsv);
create index notes_title_trgm on public.notes using gin (title gin_trgm_ops);
create index notes_category_idx on public.notes (category_id);

create or replace function public.notes_tsv() returns trigger language plpgsql set search_path = public, extensions as $$
begin
  new.tsv :=
    setweight(to_tsvector('english', coalesce(new.title,'')), 'A') ||
    setweight(to_tsvector('english', coalesce(array_to_string(new.aliases,' '),'')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.definition,'')), 'B') ||
    setweight(to_tsvector('english', concat_ws(' ', new.symptoms, new.signs, new.investigations,
      new.management, new.presentation, new.examination, new.qa, new.other)), 'C');
  return new;
end $$;
create trigger notes_tsv_trg before insert or update on public.notes
  for each row execute function public.notes_tsv();

create table public.note_tags (
  note_id uuid references public.notes(id) on delete cascade,
  tag_id uuid references public.tags(id) on delete cascade,
  primary key (note_id, tag_id)
);

-- ---------- maps ----------
-- trees is always an array: [{tree:{label,note,sub,eyebrow,link,href,hrefType,mediaId,hot,n,color,id,children[]}, color, startDepth}]
create table public.maps (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text, legend text, abbreviations text,
  category_id uuid references public.categories(id),
  system_tag text,
  sort int not null default 0,
  trees jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index maps_category_idx on public.maps (category_id);

create table public.map_tags (
  map_id uuid references public.maps(id) on delete cascade,
  tag_id uuid references public.tags(id) on delete cascade,
  primary key (map_id, tag_id)
);

-- search index over node text; rebuilt by trigger. node_id is the stable id stored in the JSON,
-- so ?node=<node_id> keeps working after later map edits.
create table public.map_nodes (
  map_id uuid not null references public.maps(id) on delete cascade,
  node_id text not null,
  path text not null,
  label text, note text, sub text,
  tsv tsvector,
  primary key (map_id, node_id)
);
create index map_nodes_tsv_idx on public.map_nodes using gin (tsv);

create or replace function public.rebuild_map_nodes() returns trigger language plpgsql set search_path = public as $$
begin
  delete from public.map_nodes where map_id = new.id;
  insert into public.map_nodes (map_id, node_id, path, label, note, sub, tsv)
  select distinct on (coalesce(node->>'id', path)) new.id, coalesce(node->>'id', path), path,
         node->>'label', node->>'note', node->>'sub',
         to_tsvector('english', concat_ws(' ', node->>'label', node->>'note', node->>'sub'))
  from (
    with recursive walk(node, path) as (
      select x.e->'tree', x.ord::text
        from jsonb_array_elements(new.trees) with ordinality as x(e, ord)
      union all
      select y.c, w.path || '.' || y.ord::text
        from walk w, jsonb_array_elements(case when jsonb_typeof(w.node->'children') = 'array'
                                                then w.node->'children' else '[]'::jsonb end)
             with ordinality as y(c, ord)
    )
    select node, path from walk where jsonb_typeof(node) = 'object'
  ) s;
  return new;
end $$;
create trigger maps_nodes_trg after insert or update of trees on public.maps
  for each row execute function public.rebuild_map_nodes();

-- ---------- media references (credits live here, so dedupe never loses one) ----------
create table public.media_refs (
  id uuid primary key default gen_random_uuid(),
  media_id uuid not null references public.media(id) on delete restrict,
  note_id uuid references public.notes(id) on delete cascade,
  map_id uuid references public.maps(id) on delete cascade,
  node_id text,
  caption text, credit text, source text,
  sort int not null default 0,
  check ((note_id is not null)::int + (map_id is not null)::int = 1)
);
create index on public.media_refs (note_id);
create index on public.media_refs (map_id);
create index on public.media_refs (media_id);

-- ---------- past papers ----------
create table public.past_papers (
  id uuid primary key default gen_random_uuid(),
  department_id uuid not null references public.categories(id),
  title text not null,
  year int,
  media_id uuid references public.media(id),
  body_text text,
  tsv tsvector,
  created_at timestamptz not null default now()
);
create index past_papers_tsv_idx on public.past_papers using gin (tsv);
create or replace function public.past_papers_tsv() returns trigger language plpgsql set search_path = public as $$
begin
  new.tsv := setweight(to_tsvector('english', coalesce(new.title,'')), 'A')
          || setweight(to_tsvector('english', coalesce(new.body_text,'')), 'C');
  return new;
end $$;
create trigger past_papers_tsv_trg before insert or update on public.past_papers
  for each row execute function public.past_papers_tsv();

-- ---------- search: cards + map nodes + past papers ----------
create or replace function public.search_all(q text, lim int default 40)
returns table (kind text, id uuid, slug text, title text, snippet text, node_id text, rank real)
language sql stable security invoker set search_path = public, extensions as $$
  with tq as (select websearch_to_tsquery('english', q) as t)
  select * from (
    select 'note'::text, n.id, n.slug, n.title,
           ts_headline('english', coalesce(n.definition, n.symptoms, ''), tq.t, 'MaxFragments=1,MaxWords=18'),
           null::text,
           (ts_rank(n.tsv, tq.t) + case when n.title ilike '%'||q||'%' then 1 else 0 end
            + similarity(n.title, q))::real
    from public.notes n, tq
    where n.tsv @@ tq.t or n.title % q or n.title ilike '%'||q||'%'
       or exists (select 1 from unnest(n.aliases) a where a ilike '%'||q||'%')
    union all
    select 'map_node', m.id, m.slug, m.title, nd.label || coalesce(' — ' || nd.note, ''), nd.node_id,
           ts_rank(nd.tsv, tq.t)::real
    from public.map_nodes nd join public.maps m on m.id = nd.map_id, tq
    where nd.tsv @@ tq.t or nd.label ilike '%'||q||'%'
    union all
    select 'past_paper', p.id, null, p.title,
           ts_headline('english', coalesce(p.body_text, ''), tq.t, 'MaxFragments=1,MaxWords=18'),
           null, ts_rank(p.tsv, tq.t)::real
    from public.past_papers p, tq
    where p.tsv @@ tq.t
  ) r(kind, id, slug, title, snippet, node_id, rank)
  order by rank desc limit lim;
$$;

-- ---------- row-level security: signed-in users read, editors write ----------
do $$
declare t text;
begin
  foreach t in array array['categories','tags','media','notes','note_tags','maps','map_tags',
                            'map_nodes','media_refs','past_papers'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy %I on public.%I for select to authenticated using (public.is_member())', t||'_read', t);
    execute format('create policy %I on public.%I for all to authenticated using (public.is_editor()) with check (public.is_editor())', t||'_write', t);
  end loop;
end $$;

alter table public.profiles enable row level security;
create policy profiles_self_read on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_editor());
create policy profiles_editor_write on public.profiles for update to authenticated
  using (public.is_editor()) with check (public.is_editor());

-- ---------- storage: one private bucket ----------
insert into storage.buckets (id, name, public) values ('media', 'media', false) on conflict do nothing;
create policy media_read on storage.objects for select to authenticated using (bucket_id = 'media' and public.is_member());
create policy media_write on storage.objects for all to authenticated
  using (bucket_id = 'media' and public.is_editor()) with check (bucket_id = 'media' and public.is_editor());

-- Seed categories from the real Drive tree "4. FINAL MBBS" (1MIJIaJQmR6c5Ms0CQnTysN4mwh7kJCrP).
-- Skipped on purpose: Surgery > ... > "02. CLD", Pediatrics "CLD", SC "00. CONTENT LIST" (not on the approved list).
create or replace function pg_temp.cat(parent_path text, p_slug text, p_name text, p_kind text, p_sort int, p_drive text default null)
returns void language plpgsql as $$
declare pid uuid := null; seg text;
begin
  if parent_path <> '' then
    foreach seg in array string_to_array(parent_path, '/') loop
      select id into pid from public.categories where slug = seg and parent_id is not distinct from pid;
      if pid is null then raise exception 'missing parent segment % in %', seg, parent_path; end if;
    end loop;
  end if;
  insert into public.categories (parent_id, slug, name, kind, sort, drive_folder_id)
  values (pid, p_slug, p_name, p_kind, p_sort, p_drive)
  on conflict (parent_id, slug) do nothing;
end $$;

-- departments
select pg_temp.cat('', 'medicine',   'Medicine',  'department', 1, '1eRPGMRfX18vqEVv--EOq2xZBxckfHLym');
select pg_temp.cat('', 'surgery',    'Surgery',   'department', 2, '1yIc8hp0Fe1e2AooaNEAXKbHl0Ou0zT6m');
select pg_temp.cat('', 'pediatrics', 'Pediatrics','department', 3, '1INDXfyluX_gUdlvrRqpXGaH0QjbsUkpQ');
select pg_temp.cat('', 'gyn-obs',    'Gyn & Obs', 'department', 4, '1f4JIPEN9rlzevOZCUiIaKTSSMzA20LyQ');
select pg_temp.cat('', 'psychiatry', 'Psychiatry','department', 5, '10b4HgnekA3BLi41f861og45YccbHp4S2');

-- Surgery > Professorial appointment (Drive: 01. SURGE APP > 01. SURGE PROF)
select pg_temp.cat('surgery', 'professorial-appointment', 'Professorial appointment', 'appointment', 1, '1RSi84Ui04LkKUjjEjdwkKLZadsVdvarA');
-- empty folders from SURGE PROF (not case types)
select pg_temp.cat('surgery/professorial-appointment', 'master-dashboard',         'Master dashboard',         'folder', 0, '1SDI6cJS-lwJlHMSV6NRwfoRaxqNXfYdy');
select pg_temp.cat('surgery/professorial-appointment', 'surge',                    'SURGE',                    'group',  1, '15rba-JnH02lSlf6A5509drLov39jcThW');
select pg_temp.cat('surgery/professorial-appointment', 'instruments-and-procedures','Instruments & procedures','folder', 3, '1LQ64I2MR2peDY6nTm473xTHxzTOwaXFh');
select pg_temp.cat('surgery/professorial-appointment', 'drugs',                    'Drugs',                    'folder', 4, '1oiMB9DkekOOeIZnt9BFQGlSk1-tf3qhg');
select pg_temp.cat('surgery/professorial-appointment', 'visual-revision',          'Visual revision',          'folder', 5, '1XT2M-KVQfA0MeKjSojrWhAL-K_TpXiWV');
select pg_temp.cat('surgery/professorial-appointment', 'final-revision',           'Final revision',           'folder', 6, '1NekPtAz5PDzfwzCYOaV21IQezJUk3ueW');

-- SURGE > LC (long cases)
select pg_temp.cat('surgery/professorial-appointment/surge', 'lc', 'Long cases',  'case_type', 1, '1Kp2CymTjwAjEwE8WMsBbi-vOv8CoG_Wo');
select pg_temp.cat('surgery/professorial-appointment/surge', 'sc', 'Short cases', 'case_type', 2, '1fLUYMCE9Y9wqQ_-O4iNPfPo6sABuTvne');
select pg_temp.cat('surgery/professorial-appointment/surge', 'surgical-wt', 'Surgical W&T', 'group', 4, '1_BWUrBxjoIRtfT0FBnPyLv96iBBVYVT5');

select pg_temp.cat('surgery/professorial-appointment/surge/lc', 'dysphagia',           'Dysphagia',           'topic', 1, '11uWsM7gxQkM4L2ScBKN-X35C3awVMwz6');
select pg_temp.cat('surgery/professorial-appointment/surge/lc', 'dyspepsia',           'Dyspepsia',           'topic', 2, '19LEMoSP_t47r9LdsdSZQKxnfJWYY2Ion');
select pg_temp.cat('surgery/professorial-appointment/surge/lc', 'obstructive-jaundice','Obstructive jaundice','topic', 3, '1gCiBg0ejyDg7Z6j63U9kn31a6VpsE1uf');
select pg_temp.cat('surgery/professorial-appointment/surge/lc', 'pr-bleeding',         'PR bleeding',         'topic', 4, '1rEFYGpgjW_BahA4FEtuTb3TQebwdWT-R');
select pg_temp.cat('surgery/professorial-appointment/surge/lc', 'thyroid-lump',        'Thyroid lump',        'topic', 5, '10ss-D7YijZ-1hc5HmlURmqnu8FvDn7a8');
select pg_temp.cat('surgery/professorial-appointment/surge/lc', 'breast-lump',         'Breast lump',         'topic', 6, '1aUCzE-JGCXQw3VvqgSU-MOtsJ09i1K2v');
select pg_temp.cat('surgery/professorial-appointment/surge/lc', 'haematuria',          'Haematuria',          'topic', 7, '1fuDDq1uUdkLyF2yerK51eeBWXvUEXeDC');
select pg_temp.cat('surgery/professorial-appointment/surge/lc', 'luts',                'LUTS',                'topic', 8, '1hMVX4YJkWxGNQTL0HDkLRf9QFHTlkz0T');
select pg_temp.cat('surgery/professorial-appointment/surge/lc', 'pvd',                 'PVD',                 'topic', 9, '1DqsN5uFUAQbRRmhwFiQtnyd8GvHXwhR9');

-- SURGE > SC (short cases)
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'lumps',        'Lumps',        'topic',  1, '1zvECSGkZdMl7GkhGjTioi9kj_Aeqypzw');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'ulcers',       'Ulcers',       'topic',  2, '1krIyMAU2pgy6jIhcak6-rfC41TDwcPIM');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'thyroid',      'Thyroid',      'topic',  3, '1HQxlXWLGRpHaOtko0lZ-k5MuhF16ZqPB');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'breast',       'Breast',       'topic',  4, '1hziI2FZ4WRSHLma5UD8IhjAg8ffYGpit');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'hernia',       'Hernia',       'topic',  5, '1olO04H00aN75Phe30afw4U3S_SP82xVR');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'scrotal-lumps','Scrotal lumps','topic',  6, '1U1zqtmsuB5xUccTVMKuF7_pF98JGZdbK');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'ul-ll',        'UL & LL',      'topic',  7, '15fde77bzXSwAahVgzQgAxiSW-UJG1utC');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'head-neck',    'Head & Neck',  'topic',  8, '1PhmWE9FyR8IdnapyjT07fPWw8XPLnbSc');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'thorax',       'Thorax',       'topic',  9, '1kUa9HJU-sdiATe1mTaxQtkOFl5IzDX4K');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'nerve-palsies','Nerve palsies','topic', 10, '192nmeabhMbPtIiFPhPvVYnKrZVqdwD9w');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'stomas',       'Stomas',       'topic', 11, '17e8jIOZqtevj0y8CVBju5rlM-sWobVe7');
select pg_temp.cat('surgery/professorial-appointment/surge/sc', 'orthopaedics', 'Orthopaedics', 'topic', 12, '1xwNXTFdw3ilbg4Lu_V1JdrMCL9tCUUuI');

-- SURGE > SURGICAL W&T
select pg_temp.cat('surgery/professorial-appointment/surge/surgical-wt', 'ward',    'Ward',    'topic', 1, '16GFiUf7xhwtgKtHs0OCVt8gT7sSGVMsF');
select pg_temp.cat('surgery/professorial-appointment/surge/surgical-wt', 'theatre', 'Theatre', 'topic', 2, '1hPFu_f2zmadZnnkB39h9imidKmLPlWxc');

-- SURGE > 03. MODULES: 17 system folders, modelled as tags (not places)
insert into public.tags (kind, slug, name, sort) values
 ('module','e-m','E&M',1), ('module','ipd','IPD',2), ('module','cvs','CVS',3), ('module','rs','RS',4),
 ('module','nutrition','Nutrition',5), ('module','git','GIT',6), ('module','bls','B&LS',7), ('module','uro','URO',8),
 ('module','neurosurge','Neurosurge',9), ('module','ophthalmo','Ophthalmo',10), ('module','ent','ENT',11),
 ('module','dermat','Dermat',12), ('module','orthopedic','Orthopedic',13), ('module','trauma','Trauma',14),
 ('module','breast','Breast',15), ('module','pead-surge','Pead surge',16), ('module','surge-emergencies','Surge emergencies',17)
on conflict (kind, slug) do nothing;

-- hardening (from advisor): helper functions are not callable by anonymous users
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.is_editor() from public, anon;
revoke execute on function public.is_member() from public, anon;
grant execute on function public.is_editor() to authenticated;
grant execute on function public.is_member() to authenticated;

-- New Supabase projects do not expose public tables to the API roles by default. RLS still decides what each role can do.
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated, service_role;
grant execute on function public.search_all(text, int) to authenticated, service_role;
grant execute on function public.is_editor() to authenticated, service_role;
grant execute on function public.is_member() to authenticated, service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated, service_role;
-- anon gets nothing: the app requires login even to read.
