-- New Supabase projects do not expose public tables to the API roles by default. RLS still decides what each role can do.
grant usage on schema public to authenticated, service_role;
grant select, insert, update, delete on all tables in schema public to authenticated, service_role;
grant execute on function public.search_all(text, int) to authenticated, service_role;
grant execute on function public.is_editor() to authenticated, service_role;
grant execute on function public.is_member() to authenticated, service_role;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated, service_role;
-- anon gets nothing: the app requires login even to read.
