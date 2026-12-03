revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.is_editor() from public, anon;
grant execute on function public.is_editor() to authenticated;
alter extension pg_trgm set schema extensions;
