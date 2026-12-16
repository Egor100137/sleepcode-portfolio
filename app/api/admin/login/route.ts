import { NextResponse } from 'next/server';
import { makeToken } from '@/lib/admin';

export async function POST(req: Request) {
  const { password } = await req.json();
  if (password !== (process.env.ADMIN_PASSWORD || 'eropuk10012012')) {
    return NextResponse.json({ error: 'bad' }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set('admin_token', makeToken(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7
  });
  return res;
}
