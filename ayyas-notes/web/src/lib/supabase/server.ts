import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function sb() {
  const store = await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list: { name: string; value: string; options: CookieOptions }[]) => {
        try { list.forEach(({ name, value, options }) => store.set(name, value, options)); } catch { /* called from a Server Component */ }
      },
    },
  });
}

export type Sb = Awaited<ReturnType<typeof sb>>;

export async function getUser() {
  const s = await sb();
  const { data } = await s.auth.getUser();
  return data.user;
}

export async function isEditor(): Promise<boolean> {
  const s = await sb();
  const { data: u } = await s.auth.getUser();
  if (!u.user) return false;
  const { data } = await s.from('profiles').select('role').eq('id', u.user.id).maybeSingle();
  return data?.role === 'editor';
}
