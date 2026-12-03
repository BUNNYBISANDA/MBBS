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
