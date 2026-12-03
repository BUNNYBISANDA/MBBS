import { NextResponse, type NextRequest } from 'next/server';
import { sb } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  const url = req.nextUrl.clone();
  url.search = '';
  if (code) {
    const s = await sb();
    const { error } = await s.auth.exchangeCodeForSession(code);
    url.pathname = error ? '/login' : '/account';
    return NextResponse.redirect(url);
  }
  url.pathname = '/login';
  return NextResponse.redirect(url);
}
