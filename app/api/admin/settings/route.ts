import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin';
import { readDb, writeDb } from '@/lib/db';

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauth' }, { status: 401 });
  const db = readDb();
  return NextResponse.json(db.settings || {});
}

export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: 'unauth' }, { status: 401 });
  const body = await req.json();
  const db = readDb();
  db.settings = { ...(db.settings || {}), ...body };
  writeDb(db);
  return NextResponse.json({ ok: true });
}