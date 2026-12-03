-- Ayya's Finals Notes: core schema. Review before applying (nothing is applied yet).
create extension if not exists pg_trgm;

-- ---------- profiles / roles ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'reader' check (role in ('editor','reader')),
  display_name text,
  created_at timestamptz not null default now()
);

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

create or replace function public.notes_tsv() returns trigger language plpgsql as $$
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

create or replace function public.rebuild_map_nodes() returns trigger language plpgsql as $$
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
create or replace function public.past_papers_tsv() returns trigger language plpgsql as $$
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
language sql stable security invoker as $$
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
    execute format('create policy %I on public.%I for select to authenticated using (true)', t||'_read', t);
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
create policy media_read on storage.objects for select to authenticated using (bucket_id = 'media');
create policy media_write on storage.objects for all to authenticated
  using (bucket_id = 'media' and public.is_editor()) with check (bucket_id = 'media' and public.is_editor());
